import { ageOn, daysBetween, weeksSince } from './dates.ts';
import {
	EXTRA_RULES,
	LIMITS,
	RULES,
	type Factor,
	type Note,
	type RuleSet,
	type Status
} from './health-rules.ts';
import {
	GENERAL,
	INTENSITIES,
	JOINTS,
	LOADED,
	MATERNITY,
	SCREENING,
	type Condition,
	type Day,
	type Detail,
	type ExerciseSafety,
	type Intensity,
	type Profile,
	type ScreeningQuestion
} from './types.ts';

type Person = Pick<Profile, 'birth' | 'sex' | 'health'>;

/** Raisons de ne pas proposer de programme. */
export type Block =
	| 'trop-jeune'
	| 'incomplet'
	| 'a-refaire'
	| 'accord'
	| 'urgence-dos'
	| 'asthme'
	| 'poussee'
	| 'terme-depasse';

/** Conditions sans conseil général : leurs consignes sont données exercice par exercice. */
const QUIET = ['hernie', 'epaule', 'coude', 'poignet', 'hanche', 'genou', 'cheville'] as const;
type Quiet = (typeof QUIET)[number];

export type Advice =
	| Exclude<Condition, Quiet>
	| 'diabete-hypo'
	| 'ado'
	| 'ado-charge'
	| 'senior'
	| 'chute'
	| 'reprise';

export interface Assessment {
	age: number;
	/** Vide : l'application peut proposer des exercices. */
	blocks: Block[];
	/** Réponses qui exigent un accord médical, même s'il a déjà été confirmé. */
	needsClearance: (ScreeningQuestion | Condition)[];
	maxIntensity: Intensity;
	/** Répétitions à toujours garder en réserve. */
	minReserve: number;
	loads: 'aucune' | 'legeres' | 'normales';
	/** Interdit les tests de charge maximale et les séries jusqu'à l'échec. */
	noMax: boolean;
	advice: Advice[];
}

export const isTeen = (person: Pick<Person, 'birth'>, today: Day) =>
	ageOn(person.birth, today) < LIMITS.adultAge;

/** Conditions à proposer : la grossesse ne concerne pas les hommes, et on ne parle pas de poids aux ados. */
export function askedConditions(person: Pick<Person, 'birth' | 'sex'>, today: Day): Condition[] {
	return [
		...JOINTS,
		...GENERAL.filter((item) => item !== 'surpoids' || !isTeen(person, today)),
		...(person.sex === 'homme' ? [] : MATERNITY)
	];
}

/** Précisions à demander, dans l'ordre. */
export function askedDetails(person: Person, today: Day): Detail[] {
	const { conditions } = person.health;
	const has = (condition: Condition) => conditions.includes(condition);
	const list: [Detail, boolean][] = [
		['dos-alerte', has('lombaires') || has('hernie') || has('cervicales')],
		['hypertension-stable', has('hypertension')],
		['asthme-controle', has('asthme')],
		['diabete-hypo', has('diabete')],
		['diabete-complication', has('diabete')],
		['arthrose-poussee', has('arthrose')],
		['osteoporose-fracture', has('osteoporose')],
		['grossesse-semaine', has('grossesse')],
		['accouchement-date', has('post-partum')],
		['cesarienne', has('post-partum')],
		['perinee', has('post-partum')],
		['chute', ageOn(person.birth, today) >= LIMITS.balanceAge]
	];
	return list.filter(([, asked]) => asked).map(([detail]) => detail);
}

export function assess(person: Person, today: Day): Assessment {
	const { health } = person;
	const { conditions, details, screening } = health;
	const has = (condition: Condition) => conditions.includes(condition);
	const age = ageOn(person.birth, today);
	const teen = age < LIMITS.adultAge;

	const needsClearance: Assessment['needsClearance'] = SCREENING.filter((item) => screening[item]);
	if (details['dos-alerte']) needsClearance.push(has('hernie') ? 'hernie' : has('lombaires') ? 'lombaires' : 'cervicales');
	if (has('hypertension') && !details['hypertension-stable']) needsClearance.push('hypertension');
	if (has('diabete') && details['diabete-complication']) needsClearance.push('diabete');
	if (has('osteoporose') && details['osteoporose-fracture']) needsClearance.push('osteoporose');
	for (const item of MATERNITY) if (has(item)) needsClearance.push(item);

	const blocks: Block[] = [];
	if (age < LIMITS.minAge) blocks.push('trop-jeune');
	const answered =
		SCREENING.every((item) => screening[item] !== undefined) &&
		askedDetails(person, today).every((item) => details[item] !== undefined);
	if (!answered || !health.answeredOn) blocks.push('incomplet');
	else if (daysBetween(health.answeredOn, today) > LIMITS.answersDays) blocks.push('a-refaire');
	if (details['dos-alerte'] && !health.clearedOn) blocks.push('urgence-dos');
	if (needsClearance.length > 0 && !health.clearedOn) blocks.push('accord');
	// Contre-indications temporaires : un accord médical ne les lève pas, seule la réponse le peut.
	if (has('asthme') && details['asthme-controle'] === false) blocks.push('asthme');
	if (has('arthrose') && details['arthrose-poussee']) blocks.push('poussee');
	const pregnancy = details['grossesse-semaine'];
	if (has('grossesse') && pregnancy && weeksSince(pregnancy, today) > LIMITS.pregnancyWeeks) {
		blocks.push('terme-depasse');
	}

	const birth = details['accouchement-date'];
	const early =
		has('post-partum') &&
		(!birth ||
			weeksSince(birth, today) <
				(details.cesarienne === false ? LIMITS.birthWeeks : LIMITS.cesareanWeeks));
	const moderate =
		needsClearance.length > 0 ||
		has('hypertension') ||
		age >= LIMITS.intenseAge ||
		has('grossesse') ||
		has('post-partum');
	const maxIntensity: Intensity = early ? 'legere' : moderate ? 'moderee' : 'elevee';

	const gentle = needsClearance.length > 0 || conditions.length > 0 || age >= LIMITS.balanceAge;
	const loads =
		age < LIMITS.loadAge ? 'aucune' : teen || needsClearance.length > 0 || early ? 'legeres' : 'normales';

	const advice: Advice[] = conditions.filter(
		(item): item is Exclude<Condition, Quiet> => !(QUIET as readonly Condition[]).includes(item)
	);
	if (has('hernie') && !has('lombaires')) advice.push('lombaires');
	if (has('diabete') && details['diabete-hypo']) advice.push('diabete-hypo');
	if (teen) advice.unshift('ado');
	if (teen && age >= LIMITS.loadAge) advice.push('ado-charge');
	if (age >= LIMITS.balanceAge) advice.push('senior');
	if (details.chute) advice.push('chute');
	if (needsClearance.length > 0) advice.push('reprise');

	return {
		age,
		blocks,
		needsClearance,
		maxIntensity,
		minReserve: has('grossesse') || early ? 3 : teen || gentle ? 2 : 1,
		loads,
		noMax: teen || gentle,
		advice
	};
}

/** Toutes les règles qui s'appliquent à cette personne aujourd'hui. */
function ruleSets(person: Person, age: number, today: Day): [Condition | 'age', RuleSet][] {
	const { conditions, details } = person.health;
	const has = (condition: Condition) => conditions.includes(condition);
	const sets: [Condition | 'age', RuleSet][] = conditions.map((item) => [item, RULES[item]]);
	const add = (when: boolean, from: Condition | 'age', extra: keyof typeof EXTRA_RULES) => {
		if (when) sets.push([from, EXTRA_RULES[extra]]);
	};
	const start = details['grossesse-semaine'];
	add(has('diabete') && details['diabete-complication'] !== false, 'diabete', 'diabete-complication');
	add(has('osteoporose') && details['osteoporose-fracture'] !== false, 'osteoporose', 'osteoporose-fracture');
	add(
		has('grossesse') && (!start || weeksSince(start, today) >= LIMITS.supineWeeks),
		'grossesse',
		'grossesse-24'
	);
	add(has('post-partum') && details.perinee !== true, 'post-partum', 'sans-perinee');
	add(age >= LIMITS.balanceAge || details.chute === true, 'age', 'equilibre');
	add(details.chute === true, 'age', 'chute');
	return sets;
}

const factorsOf = (exercise: ExerciseSafety): Factor[] => [
	...exercise.strains,
	...(exercise.impact === 'faible' ? [] : [`impact-${exercise.impact}` as const]),
	...(exercise.intensity === 'legere' ? [] : [`intensite-${exercise.intensity}` as const])
];

export interface Reason {
	/** Origine : une condition, l'âge, ou les limites générales du profil. */
	from: Condition | 'age' | 'limite';
	status: Status;
	/** Consigne prédéfinie, à traduire. */
	note?: Note;
	/** Consigne écrite dans l'exercice. */
	text?: string;
}
export interface Verdict {
	status: 'permis' | Status;
	reasons: Reason[];
}

/**
 * Décide si un exercice est sûr. La règle la plus restrictive l'emporte : un seul « interdit »
 * suffit, quelles que soient les autres conditions.
 */
export const checkExercise = (exercise: ExerciseSafety, person: Person, today: Day): Verdict =>
	judge(exercise, person, contextOf(person, today));

/** Ce qui ne dépend que de la personne et du jour, calculé une fois pour tous les exercices. */
const contextOf = (person: Person, today: Day) => {
	const result = assess(person, today);
	return { result, sets: ruleSets(person, result.age, today) };
};

function judge(
	exercise: ExerciseSafety,
	person: Person,
	{ result, sets }: ReturnType<typeof contextOf>
): Verdict {
	const reasons: Reason[] = [];
	const forbid = (from: Reason['from'], note: Note = 'pas-pour-toi') =>
		reasons.push({ from, status: 'interdit', note });

	const loaded =
		exercise.strains.includes('charge') || exercise.equipment.some((item) => LOADED.includes(item));
	if (result.age < Math.max(exercise.minAge, LIMITS.minAge)) forbid('age');
	if (loaded && result.loads === 'aucune') forbid('age');
	if (loaded && result.loads === 'legeres') {
		reasons.push({
			from: result.age < LIMITS.adultAge ? 'age' : 'limite',
			status: 'adapter',
			note: 'charge-legere'
		});
	}
	if (INTENSITIES.indexOf(exercise.intensity) > INTENSITIES.indexOf(result.maxIntensity)) {
		forbid('limite');
	}
	for (const period of MATERNITY) {
		if (person.health.conditions.includes(period) && !exercise.maternity?.includes(period)) forbid(period);
	}

	const factors = factorsOf(exercise);
	if (loaded && !factors.includes('charge')) factors.push('charge');
	for (const [from, { rules }] of sets) {
		for (const factor of factors) {
			const rule = rules[factor];
			if (rule) reasons.push({ from, status: rule[0], note: rule[1] });
		}
	}
	for (const condition of person.health.conditions) {
		const own = exercise.health?.[condition];
		if (own) reasons.push({ from: condition, status: own.status, text: own.note });
	}

	const forbidden = reasons.filter((reason) => reason.status === 'interdit');
	const relevant = forbidden.length > 0 ? forbidden : reasons;
	// Une limite générale n'apprend rien de plus quand une condition précise est déjà citée.
	const named = relevant.filter((reason) => reason.from !== 'limite');
	const kept = forbidden.length > 0 && named.length > 0 ? named : relevant;
	const seen = new Set<string>();
	return {
		status: forbidden.length > 0 ? 'interdit' : reasons.length > 0 ? 'adapter' : 'permis',
		reasons: kept.filter((reason) => {
			const key = `${reason.from}|${reason.note ?? reason.text}`;
			return !seen.has(key) && seen.add(key);
		})
	};
}

/**
 * Seule porte d'entrée vers les exercices pour les programmes, les remplacements et les
 * mini-séances. Un profil bloqué n'obtient rien.
 */
export function safeExercises<T extends ExerciseSafety>(
	exercises: readonly T[],
	person: Person,
	today: Day
): { exercise: T; verdict: Verdict }[] {
	const context = contextOf(person, today);
	if (context.result.blocks.length > 0) return [];
	return exercises
		.map((exercise) => ({ exercise, verdict: judge(exercise, person, context) }))
		.filter(({ verdict }) => verdict.status !== 'interdit');
}

/**
 * Remet à plat les réponses de santé après une modification : supprime les précisions sans objet,
 * et annule l'accord médical si une réponse à risque s'ajoute.
 */
export function settleHealth(before: Person | undefined, after: Person, today: Day): Profile['health'] {
	const allowed = askedConditions(after, today);
	const conditions = allowed.filter((item) => after.health.conditions.includes(item));
	const draft = { ...after, health: { ...after.health, conditions } };
	const asked = askedDetails(draft, today);
	const details = Object.fromEntries(
		Object.entries(after.health.details).filter(([key]) => asked.includes(key as Detail))
	) as Profile['health']['details'];
	const health = { ...after.health, conditions, details };
	const known = before ? assess(before, today).needsClearance : [];
	const needs = assess({ ...after, health }, today).needsClearance;
	const cleared = needs.length > 0 && (!before || needs.every((item) => known.includes(item)));
	return { ...health, clearedOn: cleared ? health.clearedOn : undefined };
}
