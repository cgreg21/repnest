import type { Exercise } from '../data/types.ts';
import { addDays, daysBetween } from './dates.ts';
import { isLoaded } from './dose.ts';
import type { Item, Log, Program, Session } from './program-types.ts';
import { clash } from './split.ts';
import type { Day } from './types.ts';

export type Step =
	/** Première fois : trouver la bonne difficulté. */
	| 'debut'
	| 'allege'
	/** Garder la même cible. */
	| 'maintien'
	| 'repetitions'
	| 'charge'
	| 'variante'
	| 'baisse'
	| 'plus-facile';
export interface Target {
	step: Step;
	/** Répétitions ou secondes à viser à chaque série. */
	amount: number;
	/** Charge conseillée, si elle a été notée la dernière fois. */
	load?: number;
	last?: Log;
}

const lowest = (log: Log) => Math.min(...log.sets.map((set) => set.amount));
const loadOf = (log: Log) => Math.max(0, ...log.sets.map((set) => set.load ?? 0)) || undefined;
/** Au demi-kilo près, avec toujours au moins un cran d'écart. */
const step = (load: number, factor: number) => {
	const next = Math.round(load * factor * 2) / 2;
	return next !== load ? next : load + (factor > 1 ? 0.5 : -0.5);
};

/**
 * Double progression : d'abord des répétitions, puis une charge ou une variante plus difficile.
 * `logs` : historique de cet exercice, du plus récent au plus ancien.
 */
export function nextTarget(item: Item, exercise: Exercise, logs: readonly Log[], light = false): Target {
	const [min, max] = item.amount;
	const [last, previous] = logs.filter((log) => log.exerciseId === exercise.id && log.unit === item.unit && !log.test && log.sets.length > 0);
	if (!last) return { step: 'debut', amount: min };
	const load = loadOf(last);
	const keep = { last, ...(load ? { load } : {}) };
	if (light) return { step: 'allege', amount: min, ...keep };
	const failed = (log?: Log) => log !== undefined && lowest(log) < min;
	const reached = (log?: Log) => log !== undefined && log.rating !== 'dur' && lowest(log) >= max;

	if (last.rating === 'dur' || last.pain || (failed(last) && failed(previous))) {
		if (isLoaded(exercise)) return { step: 'baisse', amount: min, last, ...(load ? { load: step(load, 0.9) } : {}) };
		return { step: failed(last) && failed(previous) && exercise.easierId ? 'plus-facile' : 'baisse', amount: min, last };
	}
	if (failed(last)) return { step: 'maintien', amount: min, ...keep };
	if (reached(last)) {
		// Deux séances de suite en haut de la fourchette avant d'augmenter, sauf si c'est jugé facile.
		if (!reached(previous) && last.rating !== 'facile') return { step: 'maintien', amount: max, ...keep };
		if (isLoaded(exercise)) {
			const factor = exercise.pattern === 'isolation' ? 1.025 : 1.05;
			return { step: 'charge', amount: min, last, ...(load ? { load: step(load, factor) } : {}) };
		}
		return { step: exercise.harderId ? 'variante' : 'maintien', amount: max, last };
	}
	const more = (item.unit === 'secondes' ? 5 : 1) * (last.rating === 'facile' ? 2 : 1);
	return { step: 'repetitions', amount: Math.min(max, Math.max(min, lowest(last) + more)), ...keep };
}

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

/** Pourquoi une séance ne peut pas aller à ce jour. */
export type MoveRefusal = 'passe' | 'occupe' | 'recuperation';
export function checkMove(sessions: readonly Session[], id: string, date: Day, today: Day): MoveRefusal | undefined {
	const session = sessions.find((item) => item.id === id)!;
	if (date < today) return 'passe';
	const others = sessions.filter((item) => item.id !== id && (item.done || item.date >= today));
	const dayOf = (item: Session) => item.done?.date ?? item.date;
	if (others.some((item) => dayOf(item) === date)) return 'occupe';
	if (others.some((item) => clash(item.focus, session.focus) && Math.abs(daysBetween(dayOf(item), date)) < 2)) {
		return 'recuperation';
	}
	return undefined;
}

/** Remplace un exercice dans toutes les séances à venir. Un remplacement annulé disparaît. */
export function addSwap(swaps: Program['swaps'], from: string, to: string): Program['swaps'] {
	const next = Object.fromEntries(
		Object.entries({ ...swaps, [from]: to }).map(([key, value]) => [key, value === from && key !== from ? to : value])
	);
	delete next[to];
	return next;
}
