import type { Exercise } from '../data/types.ts';
import type { Assessment } from './assess.ts';
import type { Note } from './health-rules.ts';
import { phaseOf, type Item, type Phase } from './program-types.ts';
import { LOADED, type Goal, type Level } from './types.ts';

/** Repères de docs/programme.md. Les fourchettes suivent l'ordre des phases. */
type ByPhase<T> = Record<Phase, T>;
type Range = [number, number];
const REPS: Record<Goal, ByPhase<Range>> = {
	force: { adaptation: [10, 15], construction: [6, 10], intensification: [5, 8], consolidation: [6, 10] },
	muscle: { adaptation: [10, 15], construction: [8, 12], intensification: [6, 10], consolidation: [10, 15] },
	endurance: { adaptation: [10, 15], construction: [12, 18], intensification: [15, 20], consolidation: [12, 18] },
	forme: { adaptation: [10, 15], construction: [10, 15], intensification: [8, 12], consolidation: [10, 15] },
	mobilite: { adaptation: [10, 15], construction: [10, 15], intensification: [10, 15], consolidation: [10, 15] }
};
const SETS: Record<Level, ByPhase<number>> = {
	1: { adaptation: 2, construction: 3, intensification: 3, consolidation: 2 },
	2: { adaptation: 2, construction: 3, intensification: 4, consolidation: 3 },
	3: { adaptation: 3, construction: 4, intensification: 4, consolidation: 3 }
};
const REST: Record<Goal, number> = { force: 120, muscle: 90, endurance: 45, forme: 60, mobilite: 60 };
const TEMPO: Record<Goal, NonNullable<Item['tempo']>> = {
	force: [2, 1, 1],
	muscle: [3, 0, 1],
	endurance: [2, 0, 1],
	forme: [2, 1, 1],
	mobilite: [3, 1, 1]
};
/** Séries hebdomadaires à ne pas dépasser pour un même muscle principal. */
export const WEEKLY_SETS: Record<Level, number> = { 1: 12, 2: 16, 3: 20 };

export interface DoseContext {
	goal: Goal;
	level: Level;
	week: number;
	limits: Assessment;
}

export const isLoaded = (exercise: Pick<Exercise, 'equipment' | 'strains'>) =>
	exercise.strains.includes('charge') || exercise.equipment.some((item) => LOADED.includes(item));

/** Geste explosif, comme le swing : le ralentir le fausserait. */
export const isSwift = ({ intensity, pattern }: Pick<Exercise, 'intensity' | 'pattern'>) => intensity === 'elevee' && pattern === 'charniere';

const atLeast = ([min, max]: Range, floor: number): Range =>
	min >= floor ? [min, max] : [floor, max + floor - min];

/** Séries d'un exercice de renforcement. */
export function strengthDose(exercise: Exercise, notes: ReadonlySet<Note>, context: DoseContext): Item {
	const { goal, level, week, limits } = context;
	const phase = phaseOf(week);
	const small = exercise.pattern === 'isolation';
	const loaded = isLoaded(exercise);

	let sets = SETS[level][phase];
	// Le volume monte au milieu de la phase de construction, pas d'un seul coup.
	if (phase === 'construction' && week <= 8) sets--;
	if (goal !== 'force' && goal !== 'muscle') sets = Math.min(sets, 3);
	if (small) sets--;
	sets = Math.max(2, sets);

	const reserve = Math.max(
		limits.minReserve,
		phase === 'adaptation' || notes.has('effort-modere') ? 3 : 2 - Number(phase === 'intensification' && goal === 'muscle' && level === 3)
	);
	const base = REST[goal];
	const rest = small || exercise.pattern === 'gainage' ? Math.min(base, 60) : phase === 'adaptation' ? Math.min(base, 90) : base;
	const common = { exerciseId: exercise.id, sets, rest };

	if (exercise.measure !== 'repetitions') {
		const start = 15 + 5 * level + (phase === 'adaptation' ? 0 : 5);
		const amount: Range = notes.has('court') ? [10, 15] : exercise.pattern === 'porter' ? [start + 10, start + 20] : [start, start + 15];
		return { ...common, rest: Math.min(rest, 60), unit: 'secondes', amount, effort: reserve > 2 ? 'leger' : 'modere' };
	}
	let amount = REPS[goal][phase];
	if (small) amount = atLeast(amount, 10);
	if (limits.noMax || (!loaded && exercise.level < 3)) amount = atLeast(amount, 8);
	if (loaded && (limits.loads !== 'normales' || notes.has('charge-legere') || notes.has('coude-doux'))) {
		amount = atLeast(amount, 12);
	}
	return {
		...common,
		unit: 'reps',
		amount: [...amount],
		reserve,
		...(isSwift(exercise) || exercise.tempo === null ? {} : { tempo: [...(exercise.tempo ?? (phase === 'adaptation' ? ([3, 1, 1] as const) : TEMPO[goal]))] as NonNullable<Item['tempo']> })
	};
}

/** Mouvement lent ou étirement, sans recherche d'effort. */
export function mobilityDose(exercise: Exercise, notes: ReadonlySet<Note>, sets = 1): Item {
	const timed = exercise.measure !== 'repetitions';
	const own = exercise.dose;
	if (own && timed && !notes.has('court')) {
		const least = Math.round((own.work * 2) / 3 / 5) * 5;
		return { exerciseId: exercise.id, sets: Math.min(own.sets, sets), unit: 'secondes', amount: [least, own.work], rest: own.rest, effort: 'leger' };
	}
	return {
		exerciseId: exercise.id,
		sets,
		unit: timed ? 'secondes' : 'reps',
		amount: timed ? (notes.has('court') ? [10, 15] : [30, 45]) : [6, 10],
		rest: sets > 1 ? 15 : 5,
		effort: 'leger'
	};
}

/**
 * Travail d'équilibre. Le programme Otago tient 10 s, puis 30 s une fois l'appui lâché, avec deux
 * séries. Les marches durent le temps d'une dizaine de pas dans chaque sens.
 */
export function balanceDose(exercise: Exercise, week: number): Item {
	const phase = phaseOf(week);
	const free = exercise.strains.includes('sans-appui');
	const hold: ByPhase<Range> = {
		adaptation: [10, 10],
		construction: free ? [10, 10] : [10, 20],
		intensification: free ? [10, 20] : [20, 30],
		consolidation: [20, 30]
	};
	const common = { exerciseId: exercise.id, sets: 2, rest: 10, effort: 'leger' as const };
	if (exercise.measure === 'repetitions') return { ...common, unit: 'reps', amount: [10, 10] };
	return { ...common, unit: 'secondes', amount: exercise.unilateral ? hold[phase] : [30, 30] };
}

/** Exercices de souffle qui se tiennent plusieurs minutes d'affilée. */
export const STEADY: readonly string[] = [
	'propulsion-fauteuil', 'marche-canne', 'marche-deambulateur', 'marche-bequilles',
	'velo', 'rameur', 'marche-rapide', 'course', 'elliptique', 'marche-nordique', 'marche-cote', 'marche-chien', 'course-chien',
	'fartlek', 'marche-nordique-cote'
];

/** Vrai aussi pour les variantes en continu : allure douce, longue durée. */
export const isSteady = ({ id, variantOf, dose }: Pick<Exercise, 'id' | 'variantOf' | 'dose'>) =>
	STEADY.includes(variantOf ?? id) && (dose?.sets ?? 1) === 1;

/** Cardio d'une durée donnée, en continu ou en intervalles. */
export function cardioDose(exercise: Exercise, seconds: number, context: DoseContext): Item {
	const { level, week, limits } = context;
	const hard = exercise.intensity === 'elevee';
	const effort = limits.maxIntensity === 'legere' ? 'leger' : hard ? 'soutenu' : 'modere';
	const item = (sets: number, work: number, rest: number): Item => ({
		exerciseId: exercise.id, sets, unit: 'secondes', amount: [work, work], rest, effort
	});
	const repeat = (work: number, rest: number, most: number) =>
		item(Math.min(most, Math.max(1, Math.floor(seconds / (work + rest)))), work, rest);
	const own = exercise.dose;
	// Des séries prévues par l'exercice lui-même, dans la durée disponible.
	if (own && own.sets > 1) return item(Math.max(1, Math.min(own.sets, Math.floor(seconds / (own.work + own.rest)))), own.work, own.rest);
	if (isSteady(exercise) || own) {
		// Un débutant alterne course et marche ; les autres gardent un effort continu.
		if (hard && level === 1) return repeat(phaseOf(week) === 'adaptation' ? 60 : 120, 60, 12);
		if (own && !isSteady(exercise)) return item(1, Math.min(300, seconds), own.rest);
		return item(1, Math.max(60, 60 * Math.floor((seconds - 30) / 60)), 30);
	}
	// En côte, le repos sert à redescendre en marchant.
	if (exercise.id === 'course-cote') return repeat(level < 3 ? 20 : 30, 75, 8);
	if (hard) return repeat([20, 30, 40][level - 1]!, [40, 30, 30][level - 1]!, 10);
	return repeat(week <= 12 ? 60 : 90, 20, 6);
}

/** Durée estimée d'un exercice, en secondes. */
export function itemSeconds(item: Item, exercise: Pick<Exercise, 'unilateral' | 'category'>): number {
	const middle = (item.amount[0] + item.amount[1]) / 2;
	const pace = item.tempo ? item.tempo[0] + item.tempo[1] + item.tempo[2] : exercise.category === 'mobilite' || exercise.category === 'equilibre' ? 4 : 2;
	const work = item.unit === 'secondes' ? middle : middle * pace;
	return item.sets * (work * (exercise.unilateral ? 2 : 1) + item.rest);
}

/** Dosage conseillé pour un exercice isolé, hors de toute séance. */
export function adviceDose(exercise: Exercise, notes: ReadonlySet<Note>, context: DoseContext): Item {
	if (exercise.category === 'mobilite') return mobilityDose(exercise, notes, 2);
	if (exercise.category === 'equilibre') return balanceDose(exercise, context.week);
	if (exercise.category === 'cardio') return cardioDose(exercise, exercise.dose ? exercise.dose.sets * (exercise.dose.work + exercise.dose.rest) : STEADY.includes(exercise.id) ? 630 : 400, context);
	return strengthDose(exercise, notes, context);
}
