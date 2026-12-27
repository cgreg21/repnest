import type { Exercise } from '../data/types.ts';
import { assess, type Assessment } from './assess.ts';
import { adviceDose, isLoaded, itemSeconds, mobilityDose, isSteady, type DoseContext } from './dose.ts';
import type { Note } from './health-rules.ts';
import { safeExercises, type Reason } from './health.ts';
import { margins, RAMP } from './program.ts';
import type { Item, Session } from './program-types.ts';
import { isAvailable, isDuo, isReady, isTooEasy } from './select.ts';
import { fill, suited, workOf } from './suit.ts';
import type { Day, Profile } from './types.ts';

/** Exercice choisi par la personne. Sans nombre, le dosage conseillé s'applique, et progresse. */
export interface CustomItem {
	exerciseId: string;
	sets?: number;
	/** Répétitions ou secondes par série. */
	amount?: number;
}
/** Séance composée par la personne. */
export interface Custom {
	id: string;
	profileId: string;
	name: string;
	createdAt: number;
	items: CustomItem[];
}
export const CUSTOM_ITEMS = 15;
export const CUSTOM_NAME = 40;

export interface Bounds {
	min: number;
	max: number;
	step: number;
}
const MOST_SETS = 6;

/** Ce que la personne peut régler sans sortir de ce qui est sûr pour elle. */
export function boundsOf(exercise: Exercise, dose: Item, notes: ReadonlySet<Note>, { level, limits }: Pick<DoseContext, 'level' | 'limits'>): { sets: Bounds; amount: Bounds } {
	const sets = { min: 1, max: Math.max(MOST_SETS, dose.sets), step: 1 };
	const [least, most] = dose.amount;
	if (dose.unit === 'reps') {
		// Peu de répétitions veut dire lourd : pas en dessous du conseil si la santé ou l'âge limite la charge.
		const light = limits.noMax || (isLoaded(exercise) && (limits.loads !== 'normales' || notes.has('charge-legere') || notes.has('coude-doux')));
		return { sets, amount: { min: light ? least : Math.min(5, least), max: Math.max(30, most), step: 1 } };
	}
	if (exercise.category !== 'cardio') return { sets, amount: { min: 10, max: notes.has('court') ? most : 120, step: 5 } };
	const hard = exercise.intensity === 'elevee';
	if (isSteady(exercise) || exercise.dose?.sets === 1) {
		// Un débutant alterne course et marche : jamais une longue course d'un coup.
		return { sets, amount: hard && level === 1 ? { min: 30, max: most, step: 30 } : { min: 60, max: 3600, step: 60 } };
	}
	return { sets, amount: { min: 10, max: hard ? Math.max(60, most) : 120, step: 5 } };
}
const clamp = (value: number, { min, max }: Bounds) => Math.min(max, Math.max(min, Math.round(value)));

export interface CustomRow {
	exercise: Exercise;
	/** Dosage conseillé, puis celui qui sera fait. */
	advice: Item;
	item: Item;
	bounds: ReturnType<typeof boundsOf>;
	reasons: Reason[];
}
export interface CustomPlan {
	rows: CustomRow[];
	/** Exercices que la santé de la personne écarte aujourd'hui. */
	dropped: string[];
	content: Pick<Session, 'tests' | 'warmup' | 'main' | 'cooldown'>;
	/** Durée estimée, en minutes. */
	minutes: number;
}

/**
 * Séance prête à faire. Le filtre de santé passe à chaque ouverture : un exercice devenu interdit est
 * retiré, et chaque nombre choisi est ramené dans les bornes du jour.
 */
export function planCustom({ items }: Pick<Custom, 'items'>, profile: Profile, catalog: readonly Exercise[], day: Day, week = 1): CustomPlan {
	const limits = assess(profile, day);
	const options = safeExercises(catalog, profile, day);
	const safe = new Map(options.map((option) => [option.exercise.id, option]));
	const context: DoseContext = { goal: profile.goal, level: profile.level, week, limits };
	const rows = items.flatMap(({ exerciseId, sets, amount }): CustomRow[] => {
		const found = safe.get(exerciseId);
		if (!found) return [];
		const { exercise, verdict } = found;
		const notes = new Set(verdict.reasons.flatMap(({ note }) => (note ? [note] : [])));
		const advice = adviceDose(exercise, notes, context);
		const bounds = boundsOf(exercise, advice, notes, context);
		const wanted = amount === undefined ? undefined : clamp(amount, bounds.amount);
		const item: Item = {
			...advice,
			...(sets === undefined ? {} : { sets: clamp(sets, bounds.sets) }),
			...(wanted === undefined ? {} : { amount: [wanted, wanted] })
		};
		return [{ exercise, advice, item, bounds, reasons: verdict.reasons }];
	});
	const main = rows.map(({ item }) => item);
	const content = { tests: [], main, ...surround(rows, options, profile, limits) };
	const all = new Map(catalog.map((exercise) => [exercise.id, exercise]));
	const seconds = [...content.warmup, ...main, ...content.cooldown].reduce((sum, item) => sum + itemSeconds(item, all.get(item.exerciseId)!), 0);
	return {
		rows,
		dropped: items.flatMap(({ exerciseId }) => (safe.has(exerciseId) || !all.has(exerciseId) ? [] : [exerciseId])),
		content,
		minutes: rows.length > 0 ? Math.max(1, Math.round(seconds / 60)) : 0
	};
}

/** Échauffement et retour au calme, choisis pour les muscles de la séance. Rien autour d'une séance de souplesse. */
function surround(rows: readonly CustomRow[], options: ReturnType<typeof safeExercises<Exercise>>, profile: Profile, limits: Assessment): Pick<Session, 'warmup' | 'cooldown'> {
	const warmup: Item[] = [];
	const cooldown: Item[] = [];
	const first = rows.find(({ exercise }) => exercise.category !== 'mobilite');
	if (!first) return { warmup, cooldown };

	const taken = new Set(rows.map(({ exercise }) => exercise.id));
	const all = new Map(rows.map(({ exercise }) => [exercise.id, exercise]));
	const worked = workOf(rows.map(({ item }) => item), (id) => all.get(id)!);
	const open = options
		.filter(({ exercise }) => !taken.has(exercise.id) && !exercise.variantOf && !isDuo(exercise) && isReady(exercise, profile) && exercise.level <= profile.level && isAvailable(exercise, profile))
		.sort((a, b) => a.exercise.level - b.exercise.level || a.exercise.id.localeCompare(b.exercise.id));
	const isEasy = (exercise: Exercise) => isTooEasy(exercise, profile, limits.age);
	const calm = (measure: 'repetitions' | 'duree') =>
		suited(open.filter(({ exercise }) => exercise.category === 'mobilite' && exercise.measure === measure), worked, isEasy);
	const mild = ({ exercise }: (typeof open)[number]) =>
		exercise.category === 'cardio' && exercise.equipment.length === 0 && exercise.intensity === 'legere' && exercise.impact === 'faible' && !isEasy(exercise);
	const walk = suited(open.filter(mild), worked, isEasy)[0]?.exercise;

	const work = rows.reduce((sum, { item, exercise }) => sum + itemSeconds(item, exercise), 0) / 60;
	const { warm, cool } = margins({ ...profile, minutes: work }, limits.age);
	const calmly = (list: typeof open, room: number, most: number) =>
		fill(
			list, room, most,
			({ exercise, verdict }, sets) => mobilityDose(exercise, new Set(verdict.reasons.flatMap(({ note }) => (note ? [note] : []))), sets),
			(item) => itemSeconds(item, list.find(({ exercise }) => exercise.id === item.exerciseId)!.exercise)
		);
	const ramps = isLoaded(first.exercise) && first.item.unit === 'reps';
	const ramp: Item = { exerciseId: first.exercise.id, unit: 'reps', amount: [8, 10], ...RAMP };
	let room = warm - (ramps ? itemSeconds(ramp, first.exercise) : 0);
	if (walk) {
		const seconds = Math.max(60, 30 * Math.round((room * 0.5) / 30));
		warmup.push({ exerciseId: walk.id, sets: 1, unit: 'secondes', amount: [seconds, seconds], rest: 5, effort: 'leger' });
		room -= seconds + 5;
	}
	warmup.push(...calmly(calm('repetitions'), room, 6));
	if (ramps) warmup.push(ramp);

	room = cool;
	if (walk && rows.some(({ item, exercise }) => item.effort === 'soutenu' || isSteady(exercise))) {
		cooldown.push({ exerciseId: walk.id, sets: 1, unit: 'secondes', amount: [60, 60], rest: 5, effort: 'leger' });
		room -= 65;
	}
	cooldown.push(...calmly(calm('duree'), room, 5));
	return { warmup, cooldown };
}
