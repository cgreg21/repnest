import { CRAFTED, type Category, type Crafted, type Exercise, type Trait } from '../data/types.ts';
import { LIMITS } from './limits.ts';
import { needsSeat, type Profile } from './types.ts';

type Kit = Pick<Profile, 'equipment' | 'places'>;

export const hasEquipment = (exercise: Pick<Exercise, 'equipment'>, { equipment }: Kit) =>
	exercise.equipment.every((item) => equipment.includes(item));

/** À faire à deux. Jamais choisi d'office : rien ne dit que l'autre personne sera là ce jour-là. */
export const isDuo = ({ equipment }: Pick<Exercise, 'equipment'>) => equipment.includes('partenaire');
/** L'accessoire à fabriquer avant l'exercice, s'il en faut un. */
export const craftedOf = ({ props }: Pick<Exercise, 'props'>) => props.find((item): item is Crafted => (CRAFTED as readonly string[]).includes(item));
export const isCrafted = (exercise: Pick<Exercise, 'props'>) => craftedOf(exercise) !== undefined;
/** Rien à fabriquer avant, ou déjà fait. Sinon, l'exercice n'est jamais choisi d'office. */
export const isReady = (exercise: Pick<Exercise, 'props'>, { made = [] }: Pick<Profile, 'made'>) => {
	const object = craftedOf(exercise);
	return !object || made.includes(object);
};
/** Rien à acheter, à fabriquer ni à sortir. */
export const isBare = ({ equipment, props }: Pick<Exercise, 'equipment' | 'props'>) => equipment.every((item) => item === 'partenaire') && !isCrafted({ props });

/** Poids de fortune : un sac à dos, des bouteilles d'eau, un bidon, des sacs de courses, ou un poids fabriqué. Rien ne remplace un poids aux chevilles. */
const MAKESHIFT: readonly string[] = ['sac', 'bouteilles', 'bidon', 'cabas', 'boudin', 'enrouleur'];
export const isMakeshift = ({ props }: Pick<Exercise, 'props'>) => props.some((item) => MAKESHIFT.includes(item));

/** Matériel présent, dans un des lieux de la personne. */
export const isAvailable = (exercise: Pick<Exercise, 'equipment' | 'places'>, kit: Kit) =>
	hasEquipment(exercise, kit) && exercise.places.some((place) => kit.places.includes(place));

/**
 * Version assise ou avec appui, trop facile pour cette personne : elle passe après les autres.
 * Dès 65 ans, elle devient utile, sauf l'équilibre assis, réservé à qui marche avec une aide, une prothèse ou un côté faible.
 */
export function isTooEasy({ category, posture, equipment, props }: Exercise, { health }: Pick<Profile, 'health'>, age: number): boolean {
	const seated = posture.startsWith('assis') && equipment.length === 0;
	if (health.conditions.some(needsSeat)) return false;
	if (category === 'equilibre') return seated;
	return age < LIMITS.balanceAge && (seated || props.includes('appui'));
}

/** Le souffle et l'équilibre ne se remplacent que par eux-mêmes. */
const APART: readonly Category[] = ['cardio', 'equilibre'];

/**
 * Remplaçants, du plus proche au plus éloigné : même mouvement, puis mêmes muscles.
 * `pool` doit déjà être passé par le filtre de santé. `made` : accessoires fabriqués par la personne.
 */
export function alternatives(exercise: Exercise, pool: readonly Exercise[], count = 4, { made }: Pick<Profile, 'made'> = {}): Exercise[] {
	const shared = (other: Exercise) =>
		other.primary.filter((muscle) => exercise.primary.includes(muscle)).length;
	return pool
		.filter(
			(other) =>
				other.id !== exercise.id &&
				// Un exercice à faire seul ne devient jamais un exercice à deux.
				(!isDuo(other) || isDuo(exercise)) &&
				(isReady(other, { made }) || craftedOf(other) === craftedOf(exercise)) &&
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
