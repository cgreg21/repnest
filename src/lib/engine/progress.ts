import type { Exercise, Prop } from '../data/types.ts';
import { daysBetween } from './dates.ts';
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

/** Ce qu'un objet de la maison peut peser au plus, en kilos : au-delà, on change d'exercice. */
const HEAVIEST: Partial<Record<Prop, number>> = { bouteilles: 2, bidon: 10, cabas: 12, sac: 20, boudin: 15, chevilleres: 2, enrouleur: 2 };
const most = ({ props }: Exercise) => Math.min(...props.map((item) => HEAVIEST[item] ?? Infinity));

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
		const factor = exercise.pattern === 'isolation' ? 1.025 : 1.05;
		if (isLoaded(exercise) && !(load && step(load, factor) > most(exercise))) {
			return { step: 'charge', amount: min, last, ...(load ? { load: step(load, factor) } : {}) };
		}
		return { step: exercise.harderId ? 'variante' : 'maintien', amount: max, last };
	}
	const more = (item.unit === 'secondes' ? 5 : 1) * (last.rating === 'facile' ? 2 : 1);
	return { step: 'repetitions', amount: Math.min(max, Math.max(min, lowest(last) + more)), ...keep };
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
