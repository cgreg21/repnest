import { addDays, daysBetween } from './dates.ts';
import type { Program, Session } from './program-types.ts';
import type { Day } from './types.ts';

export type Absence =
	| { kind: 'aucune' }
	/** Quelques jours : décaler la suite. */
	| { kind: 'decaler'; days: number }
	/** Deux semaines : décaler et reprendre plus léger. */
	| { kind: 'alleger'; days: number }
	/** Un mois : proposer un nouveau départ. */
	| { kind: 'recommencer'; days: number };

export const pending = (sessions: readonly Session[], today: Day) =>
	sessions.filter((item) => !item.done && item.date < today);

export function absence(sessions: readonly Session[], today: Day): Absence {
	const lastDone = sessions.reduce<Day | undefined>(
		(latest, { done }) => (done && (!latest || done.date > latest) ? done.date : latest),
		undefined
	);
	const missed = pending(sessions, today).filter((item) => !lastDone || item.date > lastDone);
	if (missed.length === 0) return { kind: 'aucune' };
	const days = daysBetween(lastDone ?? missed[0]!.date, today);
	if (days > 30) return { kind: 'recommencer', days };
	if (days >= 14) return { kind: 'alleger', days };
	return days >= 4 ? { kind: 'decaler', days } : { kind: 'aucune' };
}

/**
 * Décale la suite d'un nombre entier de semaines, pour garder les jours préférés. La première
 * séance manquée retombe dans les sept jours qui viennent.
 */
export function shiftProgram(
	{ program, sessions }: { program: Program; sessions: readonly Session[] },
	today: Day,
	easy: boolean
): { program: Program; sessions: Session[] } {
	const lastDone = sessions.findLast((item) => item.done);
	const first = pending(sessions, today).find((item) => !lastDone || item.date > lastDone.date);
	if (!first) return { program, sessions: [...sessions] };
	const days = 7 * Math.ceil(daysBetween(first.date, today) / 7);
	const weeks = program.weeks.map((week, i) => {
		if (i + 1 < first.week) return week;
		const moved = { ...week, start: addDays(week.start, days) };
		return easy && i + 1 === first.week ? { ...moved, comeback: true as const } : moved;
	});
	return {
		program: { ...program, weeks },
		sessions: sessions.map((item) =>
			item.done || item.date < first.date ? item : { ...item, date: addDays(item.date, days) }
		)
	};
}
