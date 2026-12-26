import type { FlowId } from '../data/flows.ts';
import type { Exercise } from '../data/types.ts';
import { itemSeconds } from './dose.ts';
import { onlySideFor } from './health.ts';
import type { Item, Log, Rating, Session } from './program-types.ts';
import { nextTarget } from './progress.ts';
import type { Day, Joint, Place, Profile, Side } from './types.ts';

export const PARTS = ['warmup', 'balance', 'tests', 'main', 'cooldown'] as const;
export type Part = (typeof PARTS)[number];

/** Millisecondes de l'horloge réelle, passées par l'appelant. */
type Now = number;

export interface RunItem {
	part: Part;
	item: Item;
	/** Se fait un côté après l'autre. */
	sides: 1 | 2;
	/** Répétitions ou secondes visées à chaque série. Pour un chronomètre : durée maximale. */
	goal: number;
	/** Bilan compté : résultat proposé à la saisie, celui du bilan précédent s'il existe. */
	guess?: number;
	/** Charge en kilos, reprise d'une série à l'autre. */
	load?: number;
	/** Exercice quitté avant la fin. */
	left?: 'douleur' | 'passe';
}
export interface SetResult {
	index: number;
	set: number;
	side: 1 | 2;
	amount: number;
	load?: number;
}
export type RunSource =
	| { kind: 'seance'; programId: string; sessionId: string }
	/** `flow` : séance guidée. Les exercices se suivent sans toucher le téléphone. */
	| { kind: 'mini'; place: Place; date: Day; minutes: number; flow?: FlowId }
	/** Séance composée par la personne. */
	| { kind: 'perso'; customId: string; name: string };

/** Séance en cours. Tout est enregistré après chaque action, donc une fermeture ne perd rien. */
export interface Run {
	profileId: string;
	source: RunSource;
	startedOn: Day;
	startedAt: Now;
	items: RunItem[];
	index: number;
	set: number;
	side: 1 | 2;
	phase: 'pret' | 'decompte' | 'effort' | 'saisie' | 'repos' | 'fin';
	/** Fin du minuteur, ou début du chronomètre pendant un bilan tenu. */
	endsAt?: Now;
	since?: Now;
	/** Minuteur en pause : millisecondes restantes, ou déjà écoulées pour un chronomètre. */
	paused?: number;
	results: SetResult[];
	pains: { exerciseId: string; zone: Joint | 'autre'; side?: Side }[];
}

const COUNTDOWN = 5_000;
/** Le temps de poser le téléphone et de s'installer. */
const FLOW_COUNTDOWN = 10_000;
export const SWITCH_SIDE = 6;
/** Au-delà, l'application dormait : on n'enchaîne pas une série que personne n'a commencée. */
const ASLEEP = 3_000;

export const flowOf = ({ source }: Pick<Run, 'source'>) => (source.kind === 'mini' ? source.flow : undefined);
export const current = (run: Run) => run.items[run.index]!;
/** Bilan tenu le plus longtemps possible : le chronomètre monte. */
export const isStopwatch = ({ item }: RunItem) =>
	item.most === true && item.unit === 'secondes' && item.amount[0] !== item.amount[1];
/** Bilan au temps fixé : on compte ensuite les répétitions. */
export const countsReps = ({ item }: RunItem) =>
	item.most === true && (item.unit === 'reps' || item.amount[0] === item.amount[1]);
export const isTimed = ({ item }: RunItem) => item.unit === 'secondes';
/** Les séries d'échauffement et d'étirement ne demandent pas de saisie. */
export const isRecorded = ({ part, item }: RunItem) => (part === 'main' || part === 'tests') && item.unit === 'reps';

export interface RunContext {
	find: (id: string) => Exercise | undefined;
	logs: readonly Log[];
	/** Durée maximale d'un bilan tenu, en secondes. */
	longest: number;
	/** Seul côté à faire travailler, quand l'autre est douloureux. */
	only?: (exercise: Exercise) => Side | undefined;
}
export const contextFor = (profile: Profile, day: Day, find: RunContext['find'], logs: readonly Log[] = [], longest = 60): RunContext => ({
	find, logs, longest, only: (exercise) => onlySideFor(exercise, profile, day)
});

/** Répétitions proposées à la saisie d'un premier bilan. */
export const FIRST_GUESS = 10;

const middle = ([min, max]: Item['amount']) => Math.round((min + max) / 2);
export function toRunItem(part: Part, item: Item, exercise: Exercise, context: RunContext, light = false): RunItem {
	const base = { part, item, sides: exercise.unilateral && item.unit === 'secondes' && !context.only?.(exercise) ? (2 as const) : (1 as const) };
	if (item.most) {
		const minute = item.unit === 'secondes' && item.amount[0] === item.amount[1];
		const goal = item.unit === 'reps' ? FIRST_GUESS : minute ? item.amount[1] : context.longest;
		// Jamais la durée du test : « 60 » serait enregistré comme un vrai score.
		const last = context.logs.find((log) => log.test && log.exerciseId === item.exerciseId && log.unit === 'reps')?.sets[0];
		return { ...base, goal, ...(item.unit === 'reps' || minute ? { guess: last?.amount ?? FIRST_GUESS } : {}) };
	}
	if (part !== 'main' || exercise.category === 'mobilite') {
		return { ...base, goal: middle(item.amount) };
	}
	const target = nextTarget(item, exercise, context.logs, light);
	return { ...base, goal: target.amount, ...(target.load ? { load: target.load } : {}) };
}

export function startRun(
	profileId: string,
	source: RunSource,
	content: Pick<Session, Part> & { light?: boolean },
	context: RunContext,
	startedOn: Day,
	now: Now
): Run {
	const items = PARTS.flatMap((part) =>
		(content[part] ?? []).flatMap((item) => {
			const exercise = context.find(item.exerciseId);
			return exercise ? [toRunItem(part, item, exercise, context, content.light)] : [];
		})
	);
	return {
		profileId, source, startedOn, startedAt: now, items, index: 0, set: 1, side: 1,
		phase: items.length > 0 ? 'pret' : 'fin', results: [], pains: []
	};
}

const still = (run: Run): Run => {
	const { endsAt: _endsAt, since: _since, paused: _paused, ...rest } = run;
	return rest;
};
/** Place le curseur sur l'exercice suivant qui n'a pas été quitté. */
function nextItem(run: Run): Run {
	const index = run.items.findIndex((item, i) => i > run.index && !item.left);
	return index < 0 ? { ...still(run), phase: 'fin' } : { ...still(run), index, set: 1, side: 1, phase: 'pret' };
}
/** Série ou côté suivant, sans changer de phase. Indéfini si l'exercice est fini. */
function following(run: Run): Pick<Run, 'set' | 'side'> | undefined {
	const { sides, item } = current(run);
	if (run.side < sides) return { set: run.set, side: 2 };
	return run.set < item.sets ? { set: run.set + 1, side: 1 } : undefined;
}
/** Ce qui vient après le repos : la même série de l'autre côté, la suivante, ou un autre exercice. */
export function upcoming(run: Run): { item: RunItem; set: number; side: 1 | 2 } | undefined {
	const after = following(run);
	if (after) return { item: current(run), ...after };
	const item = run.items.find((one, i) => i > run.index && !one.left);
	return item && { item, set: 1, side: 1 };
}

/** Part faite de chaque exercice, de 0 à 1. Un exercice quitté est derrière nous. */
export const fillOf = (run: Run): number[] =>
	run.items.map((entry, index) => {
		if (index < run.index || entry.left) return 1;
		if (index > run.index) return 0;
		return (run.set - 1 + (run.phase === 'repos' ? 1 : 0)) / entry.item.sets;
	});
/** Temps estimé jusqu'à la fin, en secondes : même calcul que la durée annoncée des séances. */
export function secondsLeft(run: Run, find: (id: string) => Exercise | undefined): number {
	const fill = fillOf(run);
	return run.items.reduce((sum, { item }, index) => {
		const exercise = find(item.exerciseId);
		return exercise ? sum + itemSeconds(item, exercise) * (1 - fill[index]!) : sum;
	}, 0);
}
/** Durée totale du minuteur affiché, en secondes, pour en dessiner l'avancée. */
export function spanOf(run: Run): number {
	if (run.phase === 'decompte') return (flowOf(run) ? FLOW_COUNTDOWN : COUNTDOWN) / 1000;
	if (run.phase === 'repos') return run.side < current(run).sides ? SWITCH_SIDE : current(run).item.rest;
	return current(run).goal;
}

const begin = (run: Run, now: Now): Run => {
	const item = current(run);
	return isStopwatch(item)
		? { ...still(run), phase: 'effort', since: now }
		: { ...still(run), phase: 'effort', endsAt: now + item.goal * 1000 };
};
const countdown = (run: Run, now: Now): Run => ({
	...still(run), phase: 'decompte', endsAt: now + (flowOf(run) ? FLOW_COUNTDOWN : COUNTDOWN)
});
/** Fin du repos. Une série chronométrée s'enchaîne, sauf si l'application dormait. */
function afterRest(run: Run, at: Now, now: Now): Run {
	const after = following(run);
	if (!after) {
		const next = nextItem(run);
		return flowOf(run) && next.phase === 'pret' && isTimed(current(next)) && now - at <= ASLEEP ? begin(next, at) : next;
	}
	const next: Run = { ...still(run), ...after, phase: 'pret' };
	return isTimed(current(run)) && now - at <= ASLEEP ? begin(next, at) : next;
}
function record(run: Run, amount: number, at: Now): Run {
	const item = current(run);
	const result: SetResult = {
		index: run.index, set: run.set, side: run.side, amount: Math.max(0, Math.round(amount)),
		...(item.load ? { load: item.load } : {})
	};
	const next = { ...still(run), results: [...run.results, result] };
	if (!upcoming(next)) return { ...next, phase: 'fin' };
	const rest = run.side < item.sides ? SWITCH_SIDE : item.item.rest;
	return { ...next, phase: 'repos', endsAt: at + rest * 1000 };
}

/**
 * Met la séance à l'heure réelle. Après un passage en arrière-plan, une série terminée est
 * enregistrée et le repos a continué, mais aucune nouvelle série ne démarre toute seule.
 */
export function tick(run: Run, now: Now): Run {
	if (run.paused !== undefined) return run;
	if (run.phase === 'effort' && run.since !== undefined) {
		return now - run.since >= current(run).goal * 1000 ? record(run, current(run).goal, run.since + current(run).goal * 1000) : run;
	}
	if (run.endsAt === undefined || now < run.endsAt) return run;
	const at = run.endsAt;
	if (run.phase === 'decompte') return now - at > ASLEEP ? { ...still(run), phase: 'pret' } : begin(run, at);
	if (run.phase === 'effort') {
		if (countsReps(current(run))) return { ...still(run), phase: 'saisie' };
		return tick(record(run, current(run).goal, at), now);
	}
	return run.phase === 'repos' ? afterRest(run, at, now) : run;
}

/**
 * Reprise après une fermeture : une série interrompue est à refaire, un repos se termine à
 * l'heure prévue, et le minuteur en pause disparaît.
 */
export function reopen(run: Run, now: Now): Run {
	if (run.phase === 'effort' || run.phase === 'decompte') return { ...still(run), phase: 'pret' };
	if (run.phase !== 'repos') return run;
	if (run.paused !== undefined) return afterRest({ ...run, paused: undefined }, 0, Infinity);
	return run.endsAt !== undefined && now >= run.endsAt ? afterRest(run, run.endsAt, Infinity) : run;
}

export type Action =
	| { type: 'demarrer' }
	/** Série au compte de répétitions, ou série chronométrée arrêtée avant la fin. */
	| { type: 'fait'; amount?: number }
	| { type: 'corriger'; amount: number }
	| { type: 'charge'; load?: number }
	| { type: 'plus-de-repos' }
	| { type: 'fin-repos' }
	| { type: 'passer' }
	| { type: 'pause' }
	| { type: 'reprendre' }
	| { type: 'terminer' }
	/** Revient à la séance arrêtée trop tôt. */
	| { type: 'continuer' };

export function act(run: Run, action: Action, now: Now): Run {
	switch (action.type) {
		case 'demarrer':
			return run.phase === 'pret' && isTimed(current(run)) ? countdown(run, now) : run;
		case 'fait': {
			if (run.phase === 'decompte') return { ...still(run), phase: 'pret' };
			if (run.phase === 'effort') {
				const { goal } = current(run);
				const spent = run.since !== undefined ? now - run.since : goal * 1000 - (run.endsAt! - now);
				if (countsReps(current(run))) return { ...still(run), phase: 'saisie' };
				return record(run, Math.min(goal, spent / 1000), now);
			}
			if (run.phase === 'saisie') return record(run, action.amount ?? 0, now);
			if (run.phase !== 'pret' || isTimed(current(run))) return run;
			if (countsReps(current(run))) return { ...still(run), phase: 'saisie' };
			return record(run, action.amount ?? current(run).goal, now);
		}
		case 'corriger': {
			const last = run.results.at(-1);
			if (!last) return run;
			return { ...run, results: [...run.results.slice(0, -1), { ...last, amount: Math.max(0, action.amount) }] };
		}
		case 'charge': {
			const { load: _load, ...item } = current(run);
			const load = action.load && action.load > 0 ? Math.min(500, action.load) : undefined;
			return { ...run, items: run.items.with(run.index, { ...item, ...(load ? { load } : {}) }) };
		}
		case 'plus-de-repos':
			return run.phase === 'repos' && run.endsAt !== undefined ? { ...run, endsAt: Math.max(run.endsAt, now) + 15_000 } : run;
		case 'fin-repos':
			return run.phase === 'repos' ? afterRest(run, now, now) : run;
		case 'passer': {
			if (run.phase === 'fin') return run;
			// Pendant le repos, l'exercice fini l'est déjà : c'est le suivant qu'on attend.
			const next = run.phase === 'repos' && !following(run) ? nextItem(run) : nextItem(leave(run, 'passe'));
			// Un enchaînement déjà lancé continue seul.
			return flowOf(run) && run.phase !== 'pret' && next.phase === 'pret' && isTimed(current(next)) ? countdown(next, now) : next;
		}
		case 'pause': {
			if (run.paused !== undefined) return run;
			if (run.since !== undefined) return { ...run, paused: now - run.since };
			return run.endsAt !== undefined ? { ...run, paused: Math.max(0, run.endsAt - now) } : run;
		}
		case 'reprendre': {
			if (run.paused === undefined) return run;
			const { paused, ...rest } = run;
			return run.since !== undefined ? { ...rest, since: now - paused } : { ...rest, endsAt: now + paused };
		}
		case 'terminer':
			return { ...still(run), phase: 'fin' };
		case 'continuer': {
			if (run.phase !== 'fin' || run.items.length === 0) return run;
			if (current(run).left) return nextItem(run);
			const done = run.results.some(({ index, set, side }) => index === run.index && set === run.set && side === run.side);
			return done ? afterRest(run, 0, Infinity) : { ...run, phase: 'pret' };
		}
	}
}
const leave = (run: Run, why: 'douleur' | 'passe'): Run => ({
	...run,
	items: run.items.with(run.index, { ...current(run), left: why })
});

/** Temps affiché, en secondes : restant pour un minuteur, écoulé pour un chronomètre. */
export function clock(run: Run, now: Now): number | undefined {
	if (run.since !== undefined) return Math.floor((run.paused ?? now - run.since) / 1000);
	if (run.endsAt === undefined) return undefined;
	return Math.max(0, Math.ceil((run.paused ?? run.endsAt - now) / 1000));
}

/**
 * Douleur : quitte l'exercice, retire de la suite tout ce qui sollicite la zone, puis insère le
 * remplaçant choisi s'il y en a un. `safe` décide pour chaque exercice restant, et `only` dit
 * lesquels ne se font plus que d'un côté.
 */
export function painStop(
	run: Run,
	zone: Joint | 'autre',
	safe: (exerciseId: string) => boolean,
	instead?: RunItem,
	{ side, only }: { side?: Side; only?: (exerciseId: string) => boolean } = {}
): Run {
	const { exerciseId } = current(run).item;
	const stopped = leave(run, 'douleur');
	const items = stopped.items.flatMap((item, i) => {
		if (i > run.index) return safe(item.item.exerciseId) && item.item.exerciseId !== exerciseId ? [only?.(item.item.exerciseId) ? { ...item, sides: 1 as const } : item] : [];
		return i === run.index && instead ? [item, instead] : [item];
	});
	return nextItem({ ...stopped, items, pains: [...run.pains, { exerciseId, zone, ...(side ? { side } : {}) }] });
}

/** Séries prévues et faites pour les exercices de travail. */
export function tally(run: Run): { done: number; total: number } {
	const work = (item: RunItem) => item.part === 'main' || item.part === 'tests' || run.source.kind === 'mini';
	const total = run.items.reduce((sum, item) => sum + (work(item) && !item.left ? item.item.sets : 0), 0);
	const done = new Set(
		run.results.filter(({ index }) => work(run.items[index]!)).map(({ index, set }) => `${index}/${set}`)
	).size;
	return { done, total: Math.max(total, done) };
}

/** Historique à enregistrer : seulement les séries réellement faites. */
export function toLogs(run: Run, rating: Rating, date: Day): Omit<Log, 'id'>[] {
	const { source } = run;
	if (source.kind === 'mini') return [];
	const { programId, sessionId } = source.kind === 'perso' ? { programId: 'perso', sessionId: source.customId } : source;
	return run.items.flatMap((entry, index): Omit<Log, 'id'>[] => {
		if (entry.part !== 'main' && entry.part !== 'tests') return [];
		const { exerciseId } = entry.item;
		const mine = run.results.filter((result) => result.index === index);
		// Une série faite des deux côtés compte pour son côté le plus faible.
		const sets = [...new Set(mine.map((result) => result.set))].map((set) => {
			const sides = mine.filter((result) => result.set === set);
			const load = sides[0]!.load;
			return { amount: Math.min(...sides.map((side) => side.amount)), ...(load ? { load } : {}) };
		});
		const pain = entry.left === 'douleur';
		if (sets.length === 0) return [];
		return [{
			profileId: run.profileId, programId, sessionId, exerciseId, date, rating, sets,
			unit: countsReps(entry) ? 'reps' : entry.item.unit,
			...(entry.item.most ? { test: true as const } : {}),
			...(pain ? { pain } : {})
		}];
	});
}
