import type { Exercise } from '../data/types.ts';
import { checkExercise } from './health.ts';
import { alternatives, isAvailable, isDuo } from './select.ts';
import type { Day, Joint, Place, Profile } from './types.ts';

/** Douleurs qui imposent d'arrêter et d'appeler les secours. Mêmes clés que le questionnaire. */
export const ALARMS = ['poitrine', 'malaise', 'souffle'] as const;
export type Alarm = (typeof ALARMS)[number];

type Zone = Joint | 'autre';

/**
 * Vrai si l'exercice ne sollicite pas la zone douloureuse. On applique les règles de santé comme
 * si la zone était déclarée, en refusant aussi ce qui serait seulement « à adapter ».
 */
export function sparesZone(exercise: Exercise, sore: Exercise, zone: Zone, profile: Profile, day: Day): boolean {
	if (checkExercise(exercise, profile, day).status === 'interdit') return false;
	if (zone === 'autre') {
		// Zone inconnue : aucun muscle en commun avec l'exercice qui a fait mal.
		const used = [...sore.primary, ...sore.secondary];
		return ![...exercise.primary, ...exercise.secondary].some((muscle) => used.includes(muscle));
	}
	const conditions = [...new Set([...profile.health.conditions, zone])];
	const verdict = checkExercise(exercise, { ...profile, health: { ...profile.health, conditions } }, day);
	return verdict.status !== 'interdit' && verdict.reasons.every((reason) => reason.from !== zone);
}

/** Remplaçants sûrs après une douleur : même type d'effort, jamais plus dur. */
export function painAlternatives(
	sore: Exercise,
	zone: Zone,
	{ profile, catalog, place, day, taken }: {
		profile: Profile;
		catalog: readonly Exercise[];
		place: Place;
		day: Day;
		taken: readonly string[];
	},
	count = 3
): Exercise[] {
	const pool = catalog.filter(
		(item) =>
			(!isDuo(item) || isDuo(sore)) &&
			item.id !== sore.id && !taken.includes(item.id) &&
			(item.category === 'mobilite') === (sore.category === 'mobilite') &&
			(item.category === 'cardio') === (sore.category === 'cardio') &&
			(item.category === 'equilibre') === (sore.category === 'equilibre') &&
			item.level <= sore.level && item.intensity !== 'elevee' &&
			isAvailable(item, { equipment: profile.equipment, places: [place] }) &&
			sparesZone(item, sore, zone, profile, day)
	);
	const near = alternatives(sore, pool, count);
	const others = pool
		.filter((item) => !near.includes(item))
		.sort((a, b) => a.level - b.level || a.id.localeCompare(b.id));
	return [...near, ...others].slice(0, count);
}
