import type { Profile } from './types.ts';

/** Réponses du profil qui changent le programme. */
export const basisOf = (profile: Profile): string => {
	const { screening, conditions, details, clearedOn } = profile.health;
	return JSON.stringify([
		profile.birth, profile.sex, profile.level, profile.goal, [...profile.places].sort(),
		[...profile.equipment].sort(), profile.sessions, profile.minutes, [...profile.days].sort(),
		Object.entries(screening).sort(), [...conditions].sort(), Object.entries(details).sort(), clearedOn
	]);
};
