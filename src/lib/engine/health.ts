import { askedConditions, askedDetails, assess, type Person } from './assess.ts';
import { weeksSince } from './dates.ts';
import { EXTRA_RULES, RULES, type Factor, type Note, type RuleSet, type Status } from './health-rules.ts';
import { LIMITS } from './limits.ts';
import {
	INTENSITIES,
	LOADED,
	MATERNITY,
	type Condition,
	type Day,
	type Detail,
	type Equipment,
	type ExerciseSafety,
	type Profile
} from './types.ts';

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
	add(has('bequilles') && details['appui-jambes'] !== true, 'bequilles', 'appui-jambes');
	add(has('fauteuil') && details['jambes-actives'] !== true, 'fauteuil', 'jambes-actives');
	add(has('fauteuil') && details['debout-appui'] !== true, 'fauteuil', 'debout-appui');
	add(has('amputation-jambe') && details['prothese-jambe'] !== true, 'amputation-jambe', 'sans-prothese');
	add(has('hemiplegie') && details['debout-appui'] !== true, 'hemiplegie', 'reste-assis');
	add(has('hemiplegie'), 'hemiplegie', details['main-active'] === true ? 'main-active' : 'main-inactive');
	return sets;
}

const isLoaded = (exercise: ExerciseSafety) =>
	exercise.strains.includes('charge') || exercise.equipment.some((item) => LOADED.includes(item));
/** Il faut s'installer dessus. */
const SEATS: readonly Equipment[] = ['machines', 'velo', 'rameur', 'barre-banc'];

const factorsOf = (exercise: ExerciseSafety): Factor[] => [
	...exercise.strains,
	exercise.posture === 'appui' && exercise.aids ? 'avec-aide' : exercise.posture,
	...(exercise.posture === 'debout' && isLoaded(exercise) ? ['debout-charge' as const] : []),
	...(exercise.strains.includes('equilibre') && (exercise.posture === 'debout' || (exercise.posture === 'appui' && !exercise.aids))
		? [`${exercise.posture}-equilibre` as const]
		: []),
	...(exercise.posture.startsWith('assis') && exercise.equipment.some((item) => SEATS.includes(item)) ? ['transfert' as const] : []),
	...(exercise.hands === 0 ? [] : [exercise.hands === 1 ? ('une-main' as const) : ('deux-mains' as const)]),
	...(exercise.posture === 'sol' || exercise.posture === 'assis-jambes'
		? [exercise.oneLeg ? ('une-jambe' as const) : ('deux-jambes' as const)]
		: []),
	...(exercise.impact === 'faible' ? [] : [`impact-${exercise.impact}` as const]),
	...(exercise.intensity === 'legere' ? [] : [`intensite-${exercise.intensity}` as const])
];

export interface Reason {
	/** Origine : une condition, l'âge, ou les limites générales du profil. */
	from: Condition | 'age' | 'limite';
	status: Status;
	/** Consigne à afficher. Son texte est dans i18n. */
	note: Note;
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

	const loaded = isLoaded(exercise);
	const { aids } = exercise;
	if (aids && !person.health.conditions.some((item) => (aids as readonly Condition[]).includes(item))) forbid('limite', 'autre-aide');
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
		if (own) reasons.push({ from: condition, status: own.status, note: own.note });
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
			const key = `${reason.from}|${reason.note}`;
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
