import type { Day } from './types.ts';

const time = (day: Day) => Date.parse(`${day}T00:00:00Z`);

export const daysBetween = (from: Day, to: Day) => Math.round((time(to) - time(from)) / 86_400_000);
export const addDays = (day: Day, days: number): Day =>
	new Date(time(day) + days * 86_400_000).toISOString().slice(0, 10);

/**
 * Âge en années révolues. Seul le mois de naissance est connu : l'anniversaire compte à partir
 * du mois suivant, pour ne jamais vieillir quelqu'un trop tôt.
 */
export function ageOn(birth: string, today: Day): number {
	const [year, month] = birth.split('-').map(Number) as [number, number];
	const [y, m] = today.split('-').map(Number) as [number, number];
	return y - year - (m > month ? 0 : 1);
}

export const weeksSince = (from: Day, today: Day) => Math.floor(daysBetween(from, today) / 7);

/** 1 = lundi, 7 = dimanche. */
export const weekday = (day: Day) => new Date(time(day)).getUTCDay() || 7;
