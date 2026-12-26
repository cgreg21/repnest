import type { Exercise } from '../data/types.ts';
import { askedConditions, askedDetails, assess, type Person } from './assess.ts';
import { weeksSince } from './dates.ts';
import { EXTRA_RULES, RULES, type Factor, type Note, type RuleSet, type Status } from './health-rules.ts';
import { LIMITS } from './limits.ts';
import {
	INTENSITIES,
	LOADED,
	MATERNITY,
	PAIRED,
	type Condition,
	type Day,
	type Detail,
	type Equipment,
	type ExerciseSafety,
	type PairedJoint,
	type Profile,
	type Side,
	type Strain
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

type LimbKind = 'bras' | 'jambe';
const LIMB_JOINTS: Record<LimbKind, readonly PairedJoint[]> = { bras: PAIRED.slice(0, 3), jambe: PAIRED.slice(3) };
/** Ce qui ne pèse que sur le membre qui travaille : l'autre peut rester au repos. */
const LIMB_STRAINS: Record<LimbKind, readonly Strain[]> = {
	bras: ['bras-horizontaux', 'bras-leves', 'epaule-etiree', 'coude', 'charge'],
	jambe: ['genou-profond', 'hanche-profonde', 'cheville']
};
/** Contraintes qui chargent les deux bras à la fois, ou qu'on ne maîtrise pas seul. */
const BOTH_ARMS: readonly Strain[] = ['appui-mains', 'suspension', 'partenaire'];
/** Situations où le membre valide est peut-être déjà celui qui fait mal : aucune facilité. */
const ONE_LIMB: Record<LimbKind, readonly Condition[]> = {
	bras: ['un-bras', 'hemiplegie', 'bequilles', 'fauteuil'],
	jambe: ['amputation-jambe', 'hemiplegie', 'bequilles', 'fauteuil']
};
const ONLY = {
	bras: { gauche: 'bras-gauche-seul', droite: 'bras-droit-seul' },
	jambe: { gauche: 'jambe-gauche-seule', droite: 'jambe-droite-seule' }
} as const satisfies Record<LimbKind, Record<Side, Note>>;

/** Côté sans douleur, si toutes les articulations déclarées de ce membre sont du même côté. */
function soundSide({ health }: Person, limb: LimbKind): Side | undefined {
	if (health.conditions.some((item) => ONE_LIMB[limb].includes(item))) return undefined;
	const sore = new Set(LIMB_JOINTS[limb].filter((joint) => health.conditions.includes(joint)).map((joint) => health.sides?.[joint]));
	const [side] = sore;
	return sore.size === 1 && side ? (side === 'gauche' ? 'droite' : 'gauche') : undefined;
}
/** Vrai si l'exercice peut se faire en laissant un bras, ou une jambe, au repos. */
const spares = (exercise: ExerciseSafety, limb: LimbKind) =>
	limb === 'bras'
		? (exercise.hands === 0 || exercise.hands === 1) && !exercise.strains.some((item) => BOTH_ARMS.includes(item))
		: exercise.oneLeg === true && !exercise.strains.includes('appui-genoux');

const ARM_MUSCLES = ['pectoraux', 'dorsaux', 'trapezes', 'deltoides', 'biceps', 'triceps', 'avant-bras'];
const LEG_MUSCLES = ['fessiers', 'quadriceps', 'ischios', 'adducteurs', 'abducteurs', 'mollets'];
/** Seul côté à travailler dans un exercice « un côté après l'autre », quand l'autre est douloureux. */
export function onlySide(exercise: Pick<Exercise, 'unilateral' | 'primary'>, { reasons }: Verdict): Side | undefined {
	if (!exercise.unilateral) return undefined;
	const works = (muscles: readonly string[]) => exercise.primary.some((muscle) => muscles.includes(muscle));
	for (const { note } of reasons) {
		// Une fente avec un seul haltère se fait toujours des deux jambes.
		if (note === ONLY.bras.gauche || note === ONLY.bras.droite) {
			if (works(ARM_MUSCLES) && !works(LEG_MUSCLES)) return note === ONLY.bras.gauche ? 'gauche' : 'droite';
		} else if (note === ONLY.jambe.gauche || note === ONLY.jambe.droite) {
			if (works(LEG_MUSCLES)) return note === ONLY.jambe.gauche ? 'gauche' : 'droite';
		}
	}
	return undefined;
}
export const onlySideFor = (exercise: Exercise, person: Person, day: Day) =>
	exercise.unilateral ? onlySide(exercise, checkExercise(exercise, person, day)) : undefined;
export const ONLY_NOTES: readonly Note[] = [...Object.values(ONLY.bras), ...Object.values(ONLY.jambe)];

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
	return { result, sets: ruleSets(person, result.age, today), sound: { bras: soundSide(person, 'bras'), jambe: soundSide(person, 'jambe') } };
};

function judge(
	exercise: ExerciseSafety,
	person: Person,
	{ result, sets, sound }: ReturnType<typeof contextOf>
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
		const limb = (['bras', 'jambe'] as const).find((item) => (LIMB_JOINTS[item] as readonly string[]).includes(from));
		const side = limb && sound[limb] && spares(exercise, limb) ? sound[limb] : undefined;
		for (const factor of factors) {
			const rule = rules[factor];
			if (!rule) continue;
			// Un seul côté fait mal, et l'exercice se fait de l'autre : il reste permis.
			if (limb && side && (LIMB_STRAINS[limb] as readonly Factor[]).includes(factor)) reasons.push({ from, status: 'adapter', note: ONLY[limb][side] });
			else reasons.push({ from, status: rule[0], note: rule[1] });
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
	const { sides: chosen, ...rest } = after.health;
	const kept = PAIRED.filter((joint) => conditions.includes(joint) && chosen?.[joint]);
	const sides = kept.length > 0 ? { sides: Object.fromEntries(kept.map((joint) => [joint, chosen![joint]!])) } : {};
	const health = { ...rest, conditions, ...sides, details };
	const known = before ? assess(before, today).needsClearance : [];
	const needs = assess({ ...after, health }, today).needsClearance;
	const cleared = needs.length > 0 && (!before || needs.every((item) => known.includes(item)));
	return { ...health, clearedOn: cleared ? health.clearedOn : undefined };
}
