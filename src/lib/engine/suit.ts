import type { Exercise } from '../data/types.ts';
import type { Muscle } from '../silhouette/types.ts';
import type { Item } from './program-types.ts';

/** Muscles travaillés par une séance, du plus au moins sollicité selon le nombre de séries. */
export type Work = ReadonlyMap<Muscle, number>;

/** Un muscle qui aide compte moins que celui que l'exercice vise. */
const HELPER = 0.3;
/** Un bloc de souffle d'une seule série compte comme une série toutes les deux minutes. */
const BLOCK = 120;

/** La souplesse ne fatigue pas les muscles : elle ne compte pas. */
export function workOf(items: readonly Pick<Item, 'exerciseId' | 'sets' | 'unit' | 'amount'>[], find: (id: string) => Exercise): Work {
	const work = new Map<Muscle, number>();
	const add = (muscle: Muscle, sets: number) => work.set(muscle, (work.get(muscle) ?? 0) + sets);
	for (const { exerciseId, sets, unit, amount } of items) {
		const { category, primary, secondary } = find(exerciseId);
		if (category === 'mobilite') continue;
		const load = sets * (unit === 'secondes' ? Math.max(1, amount[0] / BLOCK) : 1);
		for (const muscle of primary) add(muscle, load);
		for (const muscle of secondary) add(muscle, HELPER * load);
	}
	return work;
}

/** Repos et respiration : ils détendent tout le corps, sans étirer un muscle en particulier. */
export const REST: readonly string[] = ['respiration-ventre', 'savasana'];
/** Posture tenue par un effort, comme la chaise ou le guerrier, ou simplement debout : le muscle ne s'étire pas. */
export const isHeldByEffort = ({ id, measure, intensity, strains }: Pick<Exercise, 'id' | 'measure' | 'intensity' | 'strains'>) =>
	measure !== 'repetitions' && (id === 'montagne' || intensity !== 'legere' || strains.includes('statique') || strains.includes('sans-appui'));

/** En dessous de cette part du muscle le plus travaillé, comme les avant-bras qui tiennent un haltère, un muscle attend. */
const MINOR = 0.2;
/** Version assise ou avec appui, pour qui n'en a pas besoin : elle passe après les autres à utilité égale. */
const EASY = 0.4;

/**
 * Garde les mouvements d'échauffement ou les étirements qui servent aux muscles de la séance, et
 * les range : d'abord un mouvement pour le muscle le plus travaillé, puis pour le suivant, en
 * préférant ceux qui en servent plusieurs. À égalité, l'ordre reçu est gardé : il varie d'une phase à l'autre. Si rien ne sert, tout
 * est rendu : mieux vaut un mouvement doux sans rapport que pas de mouvement du tout.
 */
export function suited<T extends { exercise: Exercise }>(options: readonly T[], work: Work, isEasy: (exercise: Exercise) => boolean): T[] {
	const least = MINOR * Math.max(0, ...work.values());
	const serving = (from: number) =>
		options.filter(({ exercise }) => !REST.includes(exercise.id) && !isHeldByEffort(exercise) && exercise.primary.some((muscle) => (work.get(muscle) ?? 0) > from));
	const main = serving(least);
	const open = main.length > 1 ? main : serving(0);
	if (open.length === 0) return [...options];
	const need = new Map(work);
	const sum = (muscles: readonly Muscle[]) => {
		let total = 0;
		for (const muscle of muscles) total += need.get(muscle) ?? 0;
		return total;
	};
	const spend = (muscles: readonly Muscle[], part: number) => {
		for (const muscle of muscles) if (need.has(muscle)) need.set(muscle, need.get(muscle)! * part);
	};
	// Appelé pour chaque séance du semestre : aucune liste n'est refaite d'un tour à l'autre.
	const factors = new Map(open.map((option) => [option, isEasy(option.exercise) ? EASY : 1]));
	const left = new Map<Muscle, number>();
	for (const { exercise } of open) for (const muscle of exercise.primary) left.set(muscle, (left.get(muscle) ?? 0) + 1);
	const result: T[] = [];
	while (open.length > 0) {
		let first: Muscle | undefined;
		let most = 0;
		for (const [muscle, amount] of need) if (left.get(muscle) && (first === undefined || amount > most + 1e-9)) [first, most] = [muscle, amount];
		let best = -1;
		let gain = 0;
		for (const [i, option] of open.entries()) {
			const { primary, secondary } = option.exercise;
			if (!primary.includes(first!)) continue;
			const own = (sum(primary) + HELPER * sum(secondary)) * factors.get(option)!;
			if (best < 0 || own > gain + 1e-9) [best, gain] = [i, own];
		}
		const [option] = open.splice(best, 1) as [T];
		const { primary, secondary } = option.exercise;
		result.push(option);
		for (const muscle of primary) left.set(muscle, left.get(muscle)! - 1);
		// Ce muscle a eu sa part : la suite va d'abord aux autres.
		spend(primary, 0.25);
		spend(secondary, 0.8);
	}
	return result;
}

/**
 * Remplit le temps prévu : une série de chaque, puis une deuxième des plus utiles.
 * `dose` donne la série ; `time`, sa durée en secondes.
 */
export function fill<T>(options: readonly T[], room: number, most: number, dose: (option: T, sets: number) => Item, time: (item: Item) => number): Item[] {
	const chosen: { option: T; item: Item }[] = [];
	let left = room;
	for (const option of options) {
		if (chosen.length >= most) break;
		const item = dose(option, 1);
		if (time(item) > left) continue;
		chosen.push({ option, item });
		left -= time(item);
	}
	for (const one of chosen) {
		const twice = dose(one.option, 2);
		const more = time(twice) - time(one.item);
		if (more > left) continue;
		one.item = twice;
		left -= more;
	}
	return chosen.map(({ item }) => item);
}
