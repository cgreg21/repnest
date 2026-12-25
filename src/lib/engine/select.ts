import type { Category, Exercise, Trait } from '../data/types.ts';
import type { Profile } from './types.ts';

type Kit = Pick<Profile, 'equipment' | 'places'>;

export const hasEquipment = (exercise: Pick<Exercise, 'equipment'>, { equipment }: Kit) =>
	exercise.equipment.every((item) => equipment.includes(item));

/** Matériel présent, dans un des lieux de la personne. */
export const isAvailable = (exercise: Pick<Exercise, 'equipment' | 'places'>, kit: Kit) =>
	hasEquipment(exercise, kit) && exercise.places.some((place) => kit.places.includes(place));

/** Le souffle et l'équilibre ne se remplacent que par eux-mêmes. */
const APART: readonly Category[] = ['cardio', 'equilibre'];

/**
 * Remplaçants, du plus proche au plus éloigné : même mouvement, puis mêmes muscles.
 * `pool` doit déjà être passé par le filtre de santé.
 */
export function alternatives(exercise: Exercise, pool: readonly Exercise[], count = 4): Exercise[] {
	const shared = (other: Exercise) =>
		other.primary.filter((muscle) => exercise.primary.includes(muscle)).length;
	return pool
		.filter(
			(other) =>
				other.id !== exercise.id &&
				APART.every((category) => (other.category === category) === (exercise.category === category))
		)
		.map((other) => ({
			other,
			score:
				(other.pattern === exercise.pattern ? 3 : 0) +
				2 * shared(other) -
				Math.abs(other.level - exercise.level) / 2
		}))
		.filter(({ other, score }) => score > 0 && (other.pattern === exercise.pattern || shared(other) > 0))
		.sort((a, b) => b.score - a.score || a.other.id.localeCompare(b.other.id))
		.slice(0, count)
		.map(({ other }) => other);
}

/** Traits de morphologie qui donnent droit à un conseil. Aucun pour une valeur moyenne. */
export function traitsOf(person: Pick<Profile, 'build' | 'legs' | 'arms'>): Trait[] {
	const traits: Trait[] = [];
	if (person.build !== 'intermediaire') traits.push(person.build);
	if (person.legs !== 'moyennes') traits.push(`jambes-${person.legs}`);
	if (person.arms !== 'moyennes') traits.push(person.arms === 'longues' ? 'bras-longs' : 'bras-courts');
	return traits;
}
