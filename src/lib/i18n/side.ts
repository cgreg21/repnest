import type { Exercise } from '../data/types.ts';
import { onlySideFor } from '../engine/health.ts';
import type { Condition, Day, Health, Profile } from '../engine/types.ts';
import { isPaired } from '../engine/types.ts';
import { profileText } from './profile.ts';
import { programText } from './program.ts';

/** « par côté », ou le seul côté à faire travailler quand l'autre est douloureux. Vide sinon. */
export function sideText(exercise: Exercise, profile: Profile | undefined, day: Day): string {
	if (!exercise.unilateral) return '';
	const { set } = programText();
	const only = profile && onlySideFor(exercise, profile, day);
	return only ? set.onlySide[only] : set.perSide;
}
/** Nom d'une condition, avec le côté douloureux s'il est connu. */
export function conditionText(condition: Condition, health: Pick<Health, 'sides'>): string {
	const t = profileText();
	const side = isPaired(condition) ? health.sides?.[condition] : undefined;
	return side ? t.sided(t.conditions[condition], side) : t.conditions[condition];
}
