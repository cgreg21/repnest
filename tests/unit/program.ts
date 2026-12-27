import { core as catalog, findExercise } from '../../src/lib/data/catalog.ts';
import { CRAFTED, type Exercise } from '../../src/lib/data/types.ts';
import { daysBetween } from '../../src/lib/engine/dates.ts';
import { itemSeconds, WEEKLY_SETS } from '../../src/lib/engine/dose.ts';
import { assess } from '../../src/lib/engine/assess.ts';
import { checkExercise } from '../../src/lib/engine/health.ts';
import { generateProgram, type Built } from '../../src/lib/engine/program.ts';
import type { Item, Session } from '../../src/lib/engine/program-types.ts';
import { isAvailable, isDuo, isReady } from '../../src/lib/engine/select.ts';
import {
	BUILDS,
	EQUIPMENT,
	GOALS,
	LEVELS,
	PLACES,
	PROPORTIONS,
	type Profile
} from '../../src/lib/engine/types.ts';
import { person, random, randomPerson, TODAY } from './people.ts';

export const profileOf = (extra: Partial<Profile> = {}): Profile => ({
	...person(30),
	id: 'p', name: 'Sam', createdAt: 1, build: 'intermediaire', legs: 'moyennes', arms: 'moyennes',
	level: 1, goal: 'forme', places: ['maison'], equipment: [], sessions: 3, minutes: 30, days: [],
	...extra
});
export const generate = (profile: Profile, seed = 1, start = TODAY) =>
	generateProgram(profile, catalog, { id: 'prog', start, seed });

export function randomProfile(r: ReturnType<typeof random>): Profile {
	const places = r.some(PLACES, 0.4);
	return profileOf({
		...randomPerson(r),
		build: r.pick(BUILDS), legs: r.pick(PROPORTIONS), arms: r.pick(PROPORTIONS),
		level: r.pick(LEVELS), goal: r.pick(GOALS),
		places: places.length > 0 ? places : [r.pick(PLACES)],
		equipment: r.some(EQUIPMENT, 0.3),
		sessions: r.pick([2, 3, 4, 5, 6]), minutes: r.pick([15, 20, 30, 45, 60, 75]),
		days: r.some([1, 2, 3, 4, 5, 6, 7], 0.35),
		made: r.some(CRAFTED, 0.25)
	});
}

export const allItems = (session: Session): Item[] => [
	...session.warmup, ...(session.balance ?? []), ...session.tests, ...session.main, ...session.cooldown
];
const get = (item: Item): Exercise => findExercise(item.exerciseId)!;
const isStrength = (item: Item) => ['musculation', 'renforcement'].includes(get(item).category);
const isIntense = (item: Item) => isStrength(item) || get(item).intensity === 'elevee';

/** Tout ce qui ne doit jamais arriver, pour un programme donné. Une liste vide est attendue. */
export function problems(profile: Profile, { sessions }: Built): string[] {
	const bad: string[] = [];
	// Hors grossesse et post-partum, le verdict ne dépend que de l'âge : on ne le recalcule pas.
	const dated = profile.health.conditions.some((item) => item === 'grossesse' || item === 'post-partum');
	const verdicts = new Map<string, boolean>();
	const forbidden = (exercise: Exercise, day: string, age: number) => {
		const key = `${exercise.id} ${dated ? day : age}`;
		if (!verdicts.has(key)) verdicts.set(key, checkExercise(exercise, profile, day).status === 'interdit');
		return verdicts.get(key)!;
	};
	for (const session of sessions) {
		const say = (text: string) => bad.push(`${session.id} : ${text}`);
		const limits = assess(profile, session.date);
		if (limits.blocks.some((block) => block !== 'a-refaire')) say(`séance pendant un blocage (${limits.blocks})`);
		const teen = limits.age < 18;
		for (const item of allItems(session)) {
			const exercise = get(item);
			if (forbidden(exercise, session.date, limits.age)) say(`${exercise.id} interdit`);
			if (!isAvailable(exercise, { equipment: profile.equipment, places: [session.place] })) say(`${exercise.id} sans matériel ou lieu`);
			if (isDuo(exercise)) say(`${exercise.id} demande une autre personne`);
			if (!isReady(exercise, profile)) say(`${exercise.id} demande un accessoire à fabriquer`);
			if (limits.age < exercise.minAge) say(`${exercise.id} trop jeune`);
			if (item.sets < 1 || item.sets > 12 || item.amount[0] > item.amount[1] || item.amount[0] < 1) say(`${exercise.id} dosage absurde`);
			if (item.reserve !== undefined && item.reserve < limits.minReserve) say(`${exercise.id} réserve ${item.reserve}`);
			if ((teen || limits.noMax) && item.unit === 'reps' && isStrength(item) && !item.most && item.amount[0] < 8) say(`${exercise.id} trop lourd`);
			if (item.most && !(item.reserve! >= 2)) say('bilan jusqu’à l’échec');
		}
		if (!profile.places.includes(session.place)) say('lieu non choisi');
		const seconds = allItems(session).reduce((sum, item) => sum + itemSeconds(item, get(item)), 0);
		if (seconds > profile.minutes * 60 + 60) say(`dure ${Math.round(seconds / 60)} min au lieu de ${profile.minutes}`);
		const names = session.main.map((item) => item.exerciseId);
		if (new Set(names).size < names.length) say('exercice en double');
		if (session.warmup.length === 0) say('sans échauffement');
	}
	// 48 h entre deux séances intenses du même muscle, d'une semaine à l'autre compris.
	for (const [i, session] of sessions.entries()) {
		const next = sessions[i + 1];
		if (!next) continue;
		const gap = daysBetween(session.date, next.date);
		if (gap < 1) bad.push(`${session.id} : même jour ou désordre`);
		if (gap >= 2) continue;
		const worked = (one: Session) => new Set([...one.main, ...one.tests].filter(isIntense).flatMap((item) => get(item).primary));
		const both = [...worked(session)].filter((muscle) => worked(next).has(muscle));
		if (both.length > 0) bad.push(`${session.id} → ${next.id} : ${both} à moins de 48 h`);
	}
	for (let week = 1; week <= 26; week++) {
		const sets = new Map<string, number>();
		for (const item of sessions.filter((session) => session.week === week).flatMap((session) => session.main)) {
			if (isStrength(item)) for (const muscle of get(item).primary) sets.set(muscle, (sets.get(muscle) ?? 0) + item.sets);
		}
		for (const [muscle, count] of sets) if (count > WEEKLY_SETS[profile.level]) bad.push(`S${week} : ${count} séries de ${muscle}`);
	}
	return bad;
}

/** Vérifie un lot de profils aléatoires. Les lots tournent en parallèle, un fichier chacun. */
export function sweep(from: number, count: number) {
	const failures: string[] = [];
	let programs = 0;
	let empty = 0;
	for (let seed = from; seed < from + count; seed++) {
		const profile = randomProfile(random(seed));
		const built = generate(profile, seed);
		if (assess(profile, TODAY).blocks.length > 0) {
			if (built) failures.push(`graine ${seed} : programme malgré un blocage`);
			continue;
		}
		programs++;
		const list = problems(profile, built!);
		if (list.length > 0) failures.push(`graine ${seed} : ${list.slice(0, 3).join(' | ')} (${list.length})`);
		if (built!.sessions.some((item) => item.main.length === 0 && item.tests.length === 0)) empty++;
	}
	return { failures, programs, empty };
}
