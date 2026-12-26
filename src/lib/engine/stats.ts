import type { Exercise } from '../data/types.ts';
import type { Muscle } from '../silhouette/types.ts';
import { addDays, daysBetween, weekday } from './dates.ts';
import { isSession, type MiniLog } from './mini.ts';
import type { Item, Log, Session } from './program-types.ts';
import type { Day } from './types.ts';

type Find = (id: string) => Exercise | undefined;
type Done = Pick<Session, 'done' | 'minutes'>;
type Mini = Pick<MiniLog, 'date' | 'minutes' | 'exerciseIds'>;

const isStrength = (exercise?: Exercise) => exercise?.category === 'musculation' || exercise?.category === 'renforcement';
export const monday = (day: Day): Day => addDays(day, 1 - weekday(day));

export interface WeekStats {
	/** Lundi. */
	start: Day;
	/** Jours où quelque chose a été fait. */
	days: number;
	/** Séries de renforcement et de musculation, bilans exclus. */
	sets: number;
	minutes: number;
}
/** Une ligne par semaine, de la plus ancienne à celle en cours. */
export function weekly(
	{ sessions, minis, logs }: { sessions: readonly Done[]; minis: readonly Mini[]; logs: readonly Log[] },
	find: Find,
	today: Day,
	count: number
): WeekStats[] {
	const first = addDays(monday(today), -7 * (count - 1));
	const weeks = Array.from({ length: count }, (_, i) => ({ start: addDays(first, 7 * i), active: new Set<Day>(), sets: 0, minutes: 0 }));
	const at = (day: Day) => weeks[Math.floor(daysBetween(first, day) / 7)];
	for (const { done, minutes } of sessions) {
		const week = done && at(done.date);
		if (!week) continue;
		week.active.add(done.date);
		week.minutes += done.minutes ?? minutes;
	}
	for (const { date, minutes } of minis) {
		const week = at(date);
		if (!week) continue;
		week.active.add(date);
		week.minutes += minutes;
	}
	for (const log of logs) {
		const week = at(log.date);
		if (!week) continue;
		week.active.add(log.date);
		if (!log.test && isStrength(find(log.exerciseId))) week.sets += log.sets.length;
	}
	return weeks.map(({ start, active, sets, minutes }) => ({ start, days: active.size, sets, minutes }));
}

/** Bilan de la semaine en cours : séances terminées, mini-séances, et temps d'entraînement des deux. */
export function weekReview(sessions: readonly Done[], minis: readonly Pick<MiniLog, 'date' | 'minutes' | 'flow' | 'custom'>[], today: Day) {
	const inWeek = (day: Day) => day >= monday(today) && day <= today;
	const done = sessions.filter((item) => item.done && inWeek(item.done.date));
	const others = minis.filter(({ date }) => inWeek(date));
	const full = others.filter(isSession).length;
	return {
		sessions: done.length + full,
		minis: others.length - full,
		minutes: done.reduce((sum, item) => sum + (item.done!.minutes ?? item.minutes), 0) + others.reduce((sum, item) => sum + item.minutes, 0)
	};
}

/** Muscles travaillés depuis ce jour, du plus au moins sollicité, et ceux qui n'ont fait qu'aider. */
export function musclesSince(logs: readonly Log[], minis: readonly Mini[], find: Find, from: Day) {
	const sets = new Map<Muscle, number>();
	const helped = new Set<Muscle>();
	const add = (exercise: Exercise | undefined, count: number) => {
		if (!exercise || exercise.category === 'mobilite' || exercise.category === 'equilibre') return;
		for (const muscle of exercise.primary) sets.set(muscle, (sets.get(muscle) ?? 0) + count);
		for (const muscle of exercise.secondary) helped.add(muscle);
	};
	for (const log of logs) if (log.date >= from) add(find(log.exerciseId), log.sets.length);
	for (const mini of minis) if (mini.date >= from) for (const id of mini.exerciseIds) add(find(id), 1);
	return {
		worked: [...sets].map(([muscle, count]) => ({ muscle, sets: count })).sort((a, b) => b.sets - a.sets),
		helped: [...helped].filter((muscle) => !sets.has(muscle))
	};
}

/** Une vraie mesure : ni supposée, ni arrêtée par une douleur. */
const isMeasured = (log: Log) => !log.assumed && !log.pain && log.sets.length > 0;
export interface Best {
	date: Day;
	amount: number;
	load?: number;
}
/** Meilleure série : la plus lourde, puis la plus longue. */
const bestOf = (log: Log): Best => {
	const top = log.sets.reduce((best, set) =>
		(set.load ?? 0) > (best.load ?? 0) || ((set.load ?? 0) === (best.load ?? 0) && set.amount > best.amount) ? set : best
	);
	return { date: log.date, amount: top.amount, ...(top.load ? { load: top.load } : {}) };
};
const beats = (a: Best, b: Best) => (a.load ?? 0) > (b.load ?? 0) || ((a.load ?? 0) === (b.load ?? 0) && a.amount > b.amount);

export interface Track {
	exerciseId: string;
	unit: Item['unit'];
	/** Du plus ancien au plus récent, une mesure par jour. */
	points: Best[];
}
/** Mesures par exercice. `logs` : du plus récent au plus ancien. */
function tracksOf(logs: readonly Log[]): Track[] {
	const tracks = new Map<string, Track>();
	for (const log of logs.toReversed()) {
		const key = `${log.exerciseId} ${log.unit}`;
		const track = tracks.get(key) ?? { exerciseId: log.exerciseId, unit: log.unit, points: [] };
		tracks.set(key, track);
		const best = bestOf(log);
		const last = track.points.at(-1);
		if (last?.date !== best.date) track.points.push(best);
		else if (beats(best, last)) track.points[track.points.length - 1] = best;
	}
	return [...tracks.values()];
}
/** Exercices suivis, les plus pratiqués d'abord. Les bilans ont leur propre vue. */
export const tracks = (logs: readonly Log[]) =>
	tracksOf(logs.filter((log) => isMeasured(log) && !log.test)).sort((a, b) => b.points.length - a.points.length);

export interface PersonalBest {
	exerciseId: string;
	unit: Item['unit'];
	best: Best;
	/** Ce que ce record a dépassé. */
	previous: Best;
}
/** Records battus, du plus récent au plus ancien. Une première fois n'est pas encore un record. */
export function records(logs: readonly Log[]): PersonalBest[] {
	return tracks(logs)
		.flatMap(({ exerciseId, unit, points }): PersonalBest[] => {
			let best = points[0]!;
			let previous: Best | undefined;
			for (const point of points.slice(1)) {
				if (beats(point, best)) [previous, best] = [best, point];
			}
			return previous ? [{ exerciseId, unit, best, previous }] : [];
		})
		.sort((a, b) => b.best.date.localeCompare(a.best.date));
}
/** Résultats des bilans, exercice par exercice. */
export const testTracks = (logs: readonly Log[]) => tracksOf(logs.filter((log) => isMeasured(log) && log.test));

/** Points d'une courbe : la charge si elle est notée, sinon les répétitions ou la durée. */
export function curve({ points }: Pick<Track, 'points'>): { metric: 'charge' | 'quantite'; points: { date: Day; value: number }[] } {
	const loaded = points.filter((point) => point.load);
	return loaded.length >= 2
		? { metric: 'charge', points: loaded.map(({ date, load }) => ({ date, value: load! })) }
		: { metric: 'quantite', points: points.map(({ date, amount }) => ({ date, value: amount })) };
}

export const POINTS = { session: 10, mini: 3 } as const;
/** Une séance, yoga et séances composées compris, et une mini-séance au plus comptent par jour : s'entraîner deux fois ne rapporte rien. */
export function pointsOf(sessions: readonly Pick<Session, 'done'>[], minis: readonly Pick<MiniLog, 'date' | 'flow' | 'custom'>[]): number {
	const full = minis.filter(isSession);
	const days = new Set([...sessions.flatMap(({ done }) => (done ? [done.date] : [])), ...full.map(({ date }) => date)]);
	return days.size * POINTS.session + new Set(minis.filter((item) => !isSession(item)).map(({ date }) => date)).size * POINTS.mini;
}
/** Points nécessaires pour atteindre un niveau : 0, 20, 60, 120, 200… */
export const threshold = (level: number) => 10 * level * (level - 1);
export function levelOf(points: number): { level: number; from: number; to: number } {
	let level = 1;
	while (points >= threshold(level + 1)) level++;
	return { level, from: threshold(level), to: threshold(level + 1) };
}
