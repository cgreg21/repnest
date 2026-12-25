import type { Exercise } from '../data/types.ts';
import type { Muscle } from '../silhouette/types.ts';
import type { Focus } from './program-types.ts';
import type { Goal } from './types.ts';

export type Zone = 'haut' | 'bas';
const UPPER: readonly Muscle[] = [
	'pectoraux', 'dorsaux', 'trapezes', 'deltoides', 'biceps', 'triceps', 'avant-bras'
];
/** Le centre du corps compte avec le bas : il n'est donc jamais chargé deux jours de suite. */
export const zoneOf = (muscle: Muscle): Zone => (UPPER.includes(muscle) ? 'haut' : 'bas');

/** Zones travaillées avec intensité. Cardio et mobilité restent modérés et n'en comptent aucune. */
export const TRAINS: Record<Focus, readonly Zone[]> = {
	corps: ['haut', 'bas'],
	haut: ['haut'],
	bas: ['bas'],
	cardio: [],
	mobilite: []
};
export const clash = (a: Focus, b: Focus) => TRAINS[a].some((zone) => TRAINS[b].includes(zone));
export const fits = (exercise: Pick<Exercise, 'primary'>, focus: Focus) =>
	exercise.primary.every((muscle) => TRAINS[focus].includes(zoneOf(muscle)));

/** Écarts en jours entre chaque séance et la suivante, semaine après semaine. */
const gaps = (days: readonly number[]) =>
	days.map((day, i) => (i + 1 < days.length ? days[i + 1]! : days[0]! + 7) - day);

/**
 * Choisit les jours de la semaine, comptés depuis son premier jour (0 à 6) : d'abord les jours
 * préférés, puis les séances les plus espacées possible.
 */
export function planDays(preferred: readonly number[], count: number, firstWeekday: number): number[] {
	const liked = preferred.map((day) => (day - firstWeekday + 7) % 7);
	let best: number[] = [];
	let bestScore = -Infinity;
	for (let mask = 1; mask < 128; mask++) {
		const days = [0, 1, 2, 3, 4, 5, 6].filter((day) => mask & (1 << day));
		if (days.length !== count) continue;
		const spread = gaps(days).reduce((sum, gap) => sum + gap * gap, 0);
		const score = 1000 * days.filter((day) => liked.includes(day)).length - spread - days[0]! / 10;
		if (score > bestScore) [best, bestScore] = [days, score];
	}
	return best;
}

/**
 * Répartit le travail : corps entier jusqu'à 3 séances, haut et bas à 4, équilibre avec cardio ou
 * mobilité à 5 et 6. Deux séances intenses de la même zone sont toujours séparées de 48 h.
 * Sans séance de jambes possible (`split` faux), le corps entier alterne avec des jours modérés.
 */
export function planFocus(days: readonly number[], goal: Goal, split = true): Focus[] {
	const count = days.length;
	const easy: Focus = goal === 'mobilite' ? 'mobilite' : 'cardio';
	const options: Focus[] = split ? [...(count <= 3 ? (['corps'] as const) : []), 'haut', 'bas', easy] : ['corps', easy];
	const between = gaps(days);
	let best: Focus[] = days.map(() => easy);
	let bestScore = -Infinity;
	const visit = (plan: Focus[]) => {
		const i = plan.length;
		if (i > 1 && between[i - 2]! < 2 && clash(plan[i - 2]!, plan[i - 1]!)) return;
		if (i < count) {
			for (const option of options) visit([...plan, option]);
			return;
		}
		if (count > 1 && between[count - 1]! < 2 && clash(plan[count - 1]!, plan[0]!)) return;
		const [up, low] = (['haut', 'bas'] as const).map(
			(zone) => plan.filter((focus) => TRAINS[focus].includes(zone)).length
		) as [number, number];
		const rest = plan.filter((focus) => TRAINS[focus].length === 0).length;
		const score =
			2 * (Math.min(up, 2) + Math.min(low, 2)) + (up + low) / 4 - Math.abs(up - low) -
			Math.abs(rest - Math.max(0, count - 4));
		if (score > bestScore) [best, bestScore] = [plan, score];
	};
	visit([]);
	if (!split) {
		// Souffle et souplesse à tour de rôle : les bras ne font pas du cardio tous les jours modérés.
		const calm: Focus[] = goal === 'mobilite' ? ['mobilite', 'cardio'] : ['cardio', 'mobilite'];
		let turn = 0;
		return best.map((focus) => (focus === easy ? calm[turn++ % 2]! : focus));
	}
	// À 6 séances avec un objectif de mobilité, un des deux jours modérés entretient le souffle.
	if (goal === 'mobilite' && best.filter((focus) => focus === easy).length > 1) {
		best = best.with(best.lastIndexOf(easy), 'cardio');
	}
	return best;
}
