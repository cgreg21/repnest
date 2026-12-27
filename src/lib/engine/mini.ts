import type { FlowId } from '../data/flows.ts';
import type { Exercise } from '../data/types.ts';
import { ageOn, daysBetween } from './dates.ts';
import { balanceDose, itemSeconds, mobilityDose, strengthDose } from './dose.ts';
import { assess } from './assess.ts';
import { safeExercises } from './health.ts';
import { LIMITS } from './limits.ts';
import type { Focus, Item, Session } from './program-types.ts';
import { draws } from './random.ts';
import { isReady, isTooEasy } from './select.ts';
import { TRAINS, zoneOf, type Zone } from './split.ts';
import type { Day, Profile } from './types.ts';

export const MINI_PLACES = ['maison', 'travail'] as const;
export type MiniPlace = (typeof MINI_PLACES)[number];
export const MINI_MINUTES = [3, 5, 10] as const;
export type MiniMinutes = (typeof MINI_MINUTES)[number];

/** Mini-séance faite. */
export interface MiniLog {
	id?: number;
	profileId: string;
	date: Day;
	place: MiniPlace;
	minutes: number;
	exerciseIds: string[];
	/** Enchaînement de yoga ou de souplesse, et non une mini-séance. */
	flow?: FlowId;
	/** Nom d'une séance composée par la personne. Ses séries sont dans l'historique. */
	custom?: string;
}
/** Une vraie séance, et non quelques minutes en plus : elle compte autant qu'une séance du programme. */
export const isSession = ({ flow, custom }: Pick<MiniLog, 'flow' | 'custom'>) => flow !== undefined || custom !== undefined;

const dayOf = (session: Pick<Session, 'date' | 'done'>) => session.done?.date ?? session.date;

/** Zones travaillées la veille, le jour même ou le lendemain : on ne les fatigue pas davantage. */
export function busyZones(sessions: readonly Pick<Session, 'date' | 'done' | 'focus'>[], day: Day): Set<Zone> {
	const near = sessions.filter((item) => Math.abs(daysBetween(dayOf(item), day)) <= 1 && (item.done || item.date >= day));
	return new Set(near.flatMap((item): readonly Zone[] => TRAINS[item.focus as Focus]));
}

/** Allongé, à quatre pattes ou au sol : pas au bureau. */
const FLOOR = ['sur-le-dos', 'sur-le-ventre', 'appui-genoux', 'tete-basse'] as const;

/** Exercices possibles : sans matériel, sans bruit, et discrets au travail. Un accessoire doit déjà être fabriqué. */
export function miniPool(profile: Profile, catalog: readonly Exercise[], place: MiniPlace, day: Day, busy: ReadonlySet<Zone>) {
	const senior = ageOn(profile.birth, day) >= LIMITS.balanceAge;
	return safeExercises(catalog, profile, day).filter(({ exercise }) => {
		if (!isReady(exercise, profile)) return false;
		// Équilibre : à partir de 65 ans, et toujours avec un appui hors d'une séance.
		if (exercise.category === 'equilibre' && (!senior || exercise.strains.includes('sans-appui'))) return false;
		if (exercise.equipment.length > 0 || exercise.category === 'cardio' || !exercise.places.includes(place)) return false;
		if (exercise.impact !== 'faible' || exercise.intensity === 'elevee' || exercise.level > profile.level) return false;
		if (place === 'travail' && (!exercise.discreet || exercise.intensity !== 'legere' || FLOOR.some((item) => exercise.strains.includes(item)))) {
			return false;
		}
		// Un effort modéré demande une zone reposée ; un geste léger est possible tous les jours.
		return exercise.intensity === 'legere' || !exercise.primary.some((muscle) => busy.has(zoneOf(muscle)));
	});
}

export interface Mini {
	place: MiniPlace;
	minutes: number;
	items: Item[];
}

/**
 * Mini-séance du jour. Même jour, même lieu et même essai : même proposition. Les exercices des
 * sept derniers jours ne reviennent que s'il n'en reste pas d'autres, les plus anciens d'abord.
 */
export function miniSession(
	profile: Profile,
	catalog: readonly Exercise[],
	options: {
		place: MiniPlace;
		minutes: MiniMinutes;
		day: Day;
		seed: number;
		/** Numéro de la proposition, si la première ne plaît pas. */
		attempt?: number;
		recent: readonly Pick<MiniLog, 'date' | 'exerciseIds'>[];
		sessions: readonly Pick<Session, 'date' | 'done' | 'focus'>[];
	}
): Mini | undefined {
	const { place, minutes, day, seed, attempt = 0, recent, sessions } = options;
	const limits = assess(profile, day);
	if (limits.blocks.length > 0) return undefined;
	const pool = miniPool(profile, catalog, place, day, busyZones(sessions, day));
	const draw = draws(seed, `mini/${day}/${place}/${attempt}`);
	/** Jours depuis la dernière fois, 7 si c'est plus ancien. */
	const rested = (id: string) =>
		recent.reduce((least, log) => {
			const days = daysBetween(log.date, day);
			return days >= 0 && days < 7 && log.exerciseIds.includes(id) ? Math.min(least, days) : least;
		}, 7);
	const ranked = pool
		// Au travail, rester assis est justement ce qu'on cherche.
		.map((option) => ({
			...option,
			score: 10 * rested(option.exercise.id) + draw() - (place === 'maison' && isTooEasy(option.exercise, profile, limits.age) ? 15 : 0)
		}))
		.sort((a, b) => b.score - a.score || a.exercise.id.localeCompare(b.exercise.id));
	const moves = ranked.filter(({ exercise }) => exercise.category === 'mobilite');
	const work = ranked.filter(({ exercise }) => exercise.category !== 'mobilite' && exercise.category !== 'equilibre');
	const steady = ranked.filter(({ exercise }) => exercise.category === 'equilibre' && !isTooEasy(exercise, profile, limits.age));

	const items: Item[] = [];
	const used = new Set<string>();
	let left = minutes * 60;
	// Dès 65 ans, l'équilibre d'abord : c'est ce qui permet d'atteindre 3 fois par semaine.
	for (const { exercise } of steady.slice(0, minutes >= 10 ? 2 : 1)) {
		const item = balanceDose(exercise, 1);
		items.push(item);
		for (const muscle of exercise.primary) used.add(muscle);
		left -= itemSeconds(item, exercise);
	}
	// Un mouvement de mobilité, un de renforcement, et ainsi de suite.
	for (let turn = 0; moves.length + work.length > 0; turn++) {
		const [first, second] = turn % 2 === 0 ? [moves, work] : [work, moves];
		// L'alternance cède si elle obligeait à refaire un exercice récent.
		const list = (second[0]?.score ?? -Infinity) - (first[0]?.score ?? -Infinity) >= 10 ? second : first;
		// À fraîcheur égale, on évite de cibler deux fois les mêmes muscles.
		const fresh = list.findIndex(({ exercise }) => !exercise.primary.some((muscle) => used.has(muscle)));
		const best = list[0]!.score;
		const at = fresh >= 0 && best - list[fresh]!.score < 10 ? fresh : 0;
		const [{ exercise, verdict }] = list.splice(at, 1) as [(typeof ranked)[number]];
		// Mieux vaut finir un peu plus tôt que refaire un geste des trois derniers jours.
		if (items.length >= 2 && rested(exercise.id) < 4) continue;
		const notes = new Set(verdict.reasons.flatMap(({ note }) => (note ? [note] : [])));
		const dose = exercise.category === 'mobilite'
			? mobilityDose(exercise, notes)
			: strengthDose(exercise, notes, { goal: 'forme', level: profile.level, week: 1, limits });
		const item: Item = { ...dose, sets: 1, rest: 10 };
		if (itemSeconds(item, exercise) > left) continue;
		items.push(item);
		for (const muscle of exercise.primary) used.add(muscle);
		left -= itemSeconds(item, exercise);
		if (left < 25) break;
	}
	if (items.length === 0) return undefined;
	return { place, minutes: Math.max(1, Math.round(minutes - left / 60)), items };
}
