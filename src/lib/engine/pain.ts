import type { Exercise } from '../data/types.ts';
import { checkExercise, ONLY_NOTES } from './health.ts';
import { alternatives, craftedOf, isAvailable, isDuo, isReady } from './select.ts';
import { isPaired, type Day, type Joint, type Place, type Profile, type Side } from './types.ts';

/** Douleurs qui imposent d'arrêter et d'appeler les secours. Mêmes clés que le questionnaire. */
export const ALARMS = ['poitrine', 'malaise', 'souffle'] as const;
export type Alarm = (typeof ALARMS)[number];

type Zone = Joint | 'autre';

/** Profil avec la douleur du jour. Un côté déjà déclaré, puis l'autre : les deux font mal. */
export function withPain<P extends Pick<Profile, 'health'>>(profile: P, zone: Zone, side?: Side): P {
	if (zone === 'autre') return profile;
	const { conditions, sides } = profile.health;
	const known = conditions.includes(zone);
	const next = { ...sides };
	if (isPaired(zone)) {
		if (side && (!known || sides?.[zone] === side)) next[zone] = side;
		else delete next[zone];
	}
	return { ...profile, health: { ...profile.health, conditions: known ? conditions : [...conditions, zone], sides: next } };
}

/**
 * Vrai si l'exercice ne sollicite pas la zone douloureuse. On applique les règles de santé comme
 * si la zone était déclarée, en refusant aussi ce qui serait seulement « à adapter ».
 */
export function sparesZone(exercise: Exercise, sore: Exercise, zone: Zone, profile: Profile, day: Day, side?: Side): boolean {
	if (checkExercise(exercise, profile, day).status === 'interdit') return false;
	if (zone === 'autre') {
		// Zone inconnue : aucun muscle en commun avec l'exercice qui a fait mal.
		const used = [...sore.primary, ...sore.secondary];
		return ![...exercise.primary, ...exercise.secondary].some((muscle) => used.includes(muscle));
	}
	const verdict = checkExercise(exercise, withPain(profile, zone, side), day);
	// Avec un seul côté douloureux, un exercice fait uniquement de l'autre ne sollicite pas la zone.
	return verdict.status !== 'interdit' && verdict.reasons.every((reason) => reason.from !== zone || ONLY_NOTES.includes(reason.note));
}

/** Remplaçants sûrs après une douleur : même type d'effort, jamais plus dur. */
export function painAlternatives(
	sore: Exercise,
	zone: Zone,
	{ profile, catalog, place, day, taken, side }: {
		profile: Profile;
		catalog: readonly Exercise[];
		place: Place;
		day: Day;
		taken: readonly string[];
		side?: Side;
	},
	count = 3
): Exercise[] {
	const pool = catalog.filter(
		(item) =>
			(!isDuo(item) || isDuo(sore)) &&
			(isReady(item, profile) || craftedOf(item) === craftedOf(sore)) &&
			item.id !== sore.id && !taken.includes(item.id) &&
			(item.category === 'mobilite') === (sore.category === 'mobilite') &&
			(item.category === 'cardio') === (sore.category === 'cardio') &&
			(item.category === 'equilibre') === (sore.category === 'equilibre') &&
			item.level <= sore.level && item.intensity !== 'elevee' &&
			isAvailable(item, { equipment: profile.equipment, places: [place] }) &&
			sparesZone(item, sore, zone, profile, day, side)
	);
	const near = alternatives(sore, pool, count, profile);
	const others = pool
		.filter((item) => !near.includes(item))
		.sort((a, b) => a.level - b.level || a.id.localeCompare(b.id));
	return [...near, ...others].slice(0, count);
}
