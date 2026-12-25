import { addDays, weekday } from './dates.ts';
import type { MiniLog } from './mini.ts';
import type { Session } from './program-types.ts';
import type { Day } from './types.ts';

/** Jours où quelque chose a été fait. `minis` : tout ce qui porte une date, historique compris. */
export const activeDays = (sessions: readonly Pick<Session, 'done'>[], minis: readonly Pick<MiniLog, 'date'>[]): Set<Day> =>
	new Set([...sessions.flatMap(({ done }) => (done ? [done.date] : [])), ...minis.map(({ date }) => date)]);

/** Jours actifs d'affilée. Une journée pas encore commencée ne casse rien. */
export function streak(days: ReadonlySet<Day>, today: Day): number {
	let count = 0;
	let day = days.has(today) ? today : addDays(today, -1);
	while (days.has(day)) {
		count++;
		day = addDays(day, -1);
	}
	return count;
}
/** Du lundi au dimanche de la semaine en cours. */
export const weekDays = (today: Day): Day[] =>
	Array.from({ length: 7 }, (_, i) => addDays(today, i + 1 - weekday(today)));
