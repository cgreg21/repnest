import type { Profile } from './types.ts';

/** Réponses du profil qui changent le programme. Un partenaire n'en fait pas partie : rien à deux n'y est placé d'office. */
export const basisOf = (profile: Profile): string => {
	const { screening, conditions, details, clearedOn } = profile.health;
	return JSON.stringify([
		profile.birth, profile.sex, profile.level, profile.goal, [...profile.places].sort(),
		profile.equipment.filter((item) => item !== 'partenaire').sort(), profile.sessions, profile.minutes, [...profile.days].sort(),
		Object.entries(screening).sort(), [...conditions].sort(), Object.entries(details).sort(), clearedOn,
		// Rien de plus sans accessoire : les programmes déjà créés gardent la même empreinte.
		...(profile.made?.length ? [[...profile.made].sort()] : [])
	]);
};
