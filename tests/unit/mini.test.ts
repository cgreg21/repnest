import { describe, expect, test } from 'vitest';
import { core as catalog, findExercise } from '../../src/lib/data/catalog.ts';
import { addDays, weekday } from '../../src/lib/engine/dates.ts';
import { itemSeconds } from '../../src/lib/engine/dose.ts';
import { assess } from '../../src/lib/engine/assess.ts';
import { checkExercise } from '../../src/lib/engine/health.ts';
import { busyZones, MINI_MINUTES, MINI_PLACES, miniSession, type MiniPlace } from '../../src/lib/engine/mini.ts';
import { activeDays, streak, weekDays } from '../../src/lib/engine/week.ts';
import { zoneOf } from '../../src/lib/engine/split.ts';
import { person, random, TODAY } from './people.ts';
import { generate, profileOf, randomProfile } from './program.ts';

const base = { minutes: 5, day: TODAY, seed: 4, recent: [], sessions: [] } as const;
const ids = (place: MiniPlace, extra = {}) => miniSession(profileOf(), catalog, { ...base, place, ...extra })!.items.map((item) => item.exerciseId);

describe('mini-séances', () => {
	test('même jour, même proposition ; « autre » en donne une différente', () => {
		expect(ids('maison')).toEqual(ids('maison'));
		expect(ids('maison', { attempt: 1 })).not.toEqual(ids('maison'));
		expect(ids('maison', { day: addDays(TODAY, 1) })).not.toEqual(ids('maison'));
	});
	// 600 profils en trois parts, pour garder un délai raisonnable sur une machine occupée.
	test.each([0, 200, 400])('200 profils après %i : sûr, sans matériel, silencieux, discret au travail, dans le temps', (from) => {
		let made = 0;
		const failures: string[] = [];
		for (let seed = from + 1; seed <= from + 200; seed++) {
			const r = random(seed);
			const profile = randomProfile(r);
			const place = r.pick(MINI_PLACES);
			const minutes = r.pick(MINI_MINUTES);
			const sessions = generate(profile, seed)?.sessions.slice(0, 8) ?? [];
			const day = addDays(TODAY, Math.floor(r.next() * 6));
			const mini = miniSession(profile, catalog, { ...base, place, minutes, day, sessions });
			const blocked = assess(profile, day).blocks.length > 0;
			if (blocked !== (mini === undefined)) failures.push(`${seed} : ${blocked ? 'proposée malgré un blocage' : 'absente'}`);
			if (!mini) continue;
			made++;
			const busy = busyZones(sessions, day);
			let seconds = 0;
			for (const item of mini.items) {
				const exercise = findExercise(item.exerciseId)!;
				seconds += itemSeconds(item, exercise);
				const wrong = [
					[checkExercise(exercise, profile, day).status === 'interdit', 'interdit'],
					[exercise.equipment.length > 0, 'matériel'],
					[exercise.impact !== 'faible', 'bruyant'],
					[!exercise.places.includes(place), 'lieu'],
					[place === 'travail' && (!exercise.discreet || exercise.strains.includes('sur-le-dos')), 'pas discret'],
					[exercise.intensity !== 'legere' && exercise.primary.some((muscle) => busy.has(zoneOf(muscle))), 'zone fatiguée']
				].filter(([bad]) => bad);
				if (wrong.length > 0) failures.push(`${seed} : ${exercise.id} ${wrong.map(([, why]) => why)}`);
			}
			if (seconds > minutes * 60) failures.push(`${seed} : trop longue`);
			if (new Set(mini.items.map((item) => item.exerciseId)).size < mini.items.length) failures.push(`${seed} : doublon`);
		}
		expect(failures).toEqual([]);
		expect(made).toBeGreaterThan(60);
	}, 20_000);
	test.each(MINI_PLACES)('%s : pas de répétition sur 7 jours tant que le choix le permet', (place) => {
		const recent: { date: string; exerciseIds: string[] }[] = [];
		for (let i = 0; i < 21; i++) {
			const day = addDays(TODAY, i);
			const mini = ids(place, { day, minutes: 3, recent });
			const last = new Set(recent.filter((log) => log.date > addDays(day, -(place === 'maison' ? 7 : 4))).flatMap((log) => log.exerciseIds));
			expect(mini.filter((id) => last.has(id)), `jour ${i}`).toEqual([]);
			recent.push({ date: day, exerciseIds: mini });
		}
	});
	test.each(MINI_PLACES)('%s : de l’équilibre avec appui dès 65 ans, jamais avant', (place) => {
		const kinds = (age: number) => [3, 5, 10].map((minutes) =>
			miniSession(profileOf({ ...person(age, [], age < 65 ? {} : { chute: false }), level: 3 }), catalog, { ...base, place, minutes: minutes as 3 })!.items
				.map((item) => findExercise(item.exerciseId)!)
				.filter((item) => item.category === 'equilibre'));
		expect(kinds(70).map((list) => list.length)).toEqual([1, 1, 2]);
		expect(kinds(70).flat().some((item) => item.strains.includes('sans-appui'))).toBe(false);
		expect(kinds(64).flat()).toEqual([]);
	});
	test('un profil bloqué n’a pas de mini-séance', () => {
		expect(miniSession(profileOf({ birth: '2016-01' }), catalog, { ...base, place: 'maison' })).toBeUndefined();
	});
});

describe('jours actifs', () => {
	test('la journée en cours ne casse pas la série', () => {
		const days = activeDays([{ done: { date: addDays(TODAY, -1), rating: 'bien' } }, {}], [{ date: addDays(TODAY, -2) }]);
		expect(streak(days, TODAY)).toBe(2);
		expect(streak(new Set([...days, TODAY]), TODAY)).toBe(3);
		expect(streak(new Set([addDays(TODAY, -2)]), TODAY)).toBe(0);
	});
	test('la semaine va du lundi au dimanche', () => {
		expect(weekDays(TODAY).map(weekday)).toEqual([1, 2, 3, 4, 5, 6, 7]);
		expect(weekDays(TODAY)).toContain(TODAY);
	});
});
