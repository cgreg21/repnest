import { describe, expect, test } from 'vitest';
import { findExercise } from '../../src/lib/data/catalog.ts';
import { backupDue } from '../../src/lib/engine/backup-due.ts';
import { addDays } from '../../src/lib/engine/dates.ts';
import type { Log } from '../../src/lib/engine/program-types.ts';
import { curve, levelOf, musclesSince, pointsOf, records, testTracks, threshold, tracks, weekly, weekReview } from '../../src/lib/engine/stats.ts';
import { TODAY } from './people.ts';

// Jeudi 24 décembre 2026.
const ago = (days: number) => addDays(TODAY, -days);
const log = (exerciseId: string, days: number, sets: Log['sets'], extra: Partial<Log> = {}): Log => ({
	profileId: 'p', programId: 'x', sessionId: 'w1s1', exerciseId, date: ago(days), unit: 'reps', sets, rating: 'bien', ...extra
});
const done = (days: number, minutes?: number) => ({ minutes: 30, done: { date: ago(days), rating: 'bien' as const, ...(minutes ? { minutes } : {}) } });
const mini = (days: number, exerciseIds = ['squat']) => ({ date: ago(days), minutes: 5, exerciseIds });

describe('progrès', () => {
	test('la semaine va du lundi au dimanche, et la durée réelle remplace la durée prévue', () => {
		const weeks = weekly(
			{
				sessions: [done(0, 41), done(3), done(4), { minutes: 30 }, done(400)],
				minis: [mini(0), mini(1)],
				logs: [log('squat', 0, [{ amount: 10 }, { amount: 9 }]), log('pompe', 4, [{ amount: 8 }]), log('squat', 3, [{ amount: 20 }], { test: true })]
			},
			findExercise, TODAY, 3
		);
		expect(weeks.map((week) => week.start)).toEqual(['2026-12-07', '2026-12-14', '2026-12-21']);
		// Lundi 21, mercredi 23 et jeudi 24 ; dimanche 20 appartient à la semaine d'avant.
		expect(weeks[2]).toMatchObject({ days: 3, sets: 2, minutes: 41 + 30 + 10 });
		expect(weeks[1]).toMatchObject({ days: 1, sets: 1, minutes: 30 });
		expect(weeks[0]).toMatchObject({ days: 0, sets: 0, minutes: 0 });
	});
	test('bilan de la semaine : séances et mini-séances à part, temps additionné', () => {
		const review = weekReview(
			[done(0, 41), done(3), done(4), { minutes: 30 }],
			[mini(0), mini(1), { ...mini(1), minutes: 20, flow: 'yoga-complet' as const }, { ...mini(2), minutes: 15, custom: 'Lundi' }, mini(4)],
			TODAY
		);
		// Dimanche 20 est exclu ; séances guidées et composées comptent comme des séances.
		expect(review).toEqual({ sessions: 4, minis: 2, minutes: 41 + 30 + 5 + 5 + 20 + 15 });
		expect(weekReview([], [], TODAY)).toEqual({ sessions: 0, minis: 0, minutes: 0 });
	});
	test('muscles : séries par muscle principal, sans la mobilité ni les jours trop anciens', () => {
		const { worked, helped } = musclesSince([log('squat', 1, [{ amount: 9 }, { amount: 9 }]), log('pompe', 9, [{ amount: 8 }])], [mini(2)], findExercise, ago(6));
		const { primary, secondary } = findExercise('squat')!;
		expect(worked).toEqual(primary.map((muscle) => ({ muscle, sets: 3 })));
		expect(helped).toEqual(secondary.filter((muscle) => !primary.includes(muscle)));
	});
	test('record : le plus lourd, puis le plus de répétitions ; jamais la première fois', () => {
		const logs = [
			log('squat-goblet', 1, [{ amount: 8, load: 12 }, { amount: 12, load: 10 }]),
			log('squat-goblet', 5, [{ amount: 12, load: 10 }]),
			log('squat-goblet', 9, [{ amount: 10, load: 10 }]),
			log('pompe', 2, [{ amount: 12 }])
		];
		expect(records(logs)).toEqual([
			{ exerciseId: 'squat-goblet', unit: 'reps', best: { date: ago(1), amount: 8, load: 12 }, previous: { date: ago(5), amount: 12, load: 10 } }
		]);
	});
	test('ni une séance supposée, ni une douleur, ni un bilan ne font un record', () => {
		const first = log('pompe', 9, [{ amount: 8 }]);
		for (const extra of [{ assumed: true }, { pain: true }, { test: true }] as const) {
			expect(records([log('pompe', 1, [{ amount: 30 }], extra), first])).toEqual([]);
		}
		expect(records([log('pompe', 1, [{ amount: 9 }]), first])).toHaveLength(1);
	});
	test('courbe : la charge si elle est notée au moins deux fois, une mesure par jour', () => {
		const [track] = tracks([
			log('squat-goblet', 1, [{ amount: 8, load: 12 }]), log('squat-goblet', 1, [{ amount: 8, load: 14 }]),
			log('squat-goblet', 5, [{ amount: 12, load: 10 }]), log('squat-goblet', 9, [{ amount: 10 }])
		]);
		expect(track!.points).toHaveLength(3);
		expect(curve(track!)).toEqual({ metric: 'charge', points: [{ date: ago(5), value: 10 }, { date: ago(1), value: 14 }] });
		expect(curve({ points: [{ date: ago(3), amount: 9 }] })).toEqual({ metric: 'quantite', points: [{ date: ago(3), value: 9 }] });
	});
	test('bilans : du premier au dernier', () => {
		const list = testTracks([log('pompe', 1, [{ amount: 14 }], { test: true }), log('pompe', 90, [{ amount: 9 }], { test: true }), log('pompe', 2, [{ amount: 40 }])]);
		expect(list.map(({ points }) => points.map(({ amount }) => amount))).toEqual([[9, 14]]);
	});
	test('niveaux : s’entraîner deux fois le même jour ne rapporte rien de plus', () => {
		expect(pointsOf([done(1), done(1), done(2), {}], [mini(1), mini(1)])).toBe(23);
		// Une séance de yoga vaut une séance, une fois par jour.
		expect(pointsOf([done(1)], [{ ...mini(1), flow: 'dos' }, { ...mini(2), flow: 'dos' }, mini(2)])).toBe(23);
		// Une séance composée par la personne aussi.
		expect(pointsOf([done(1)], [{ ...mini(1, []), custom: 'Force' }, { ...mini(2, []), custom: 'Force' }])).toBe(20);
		expect(levelOf(0)).toEqual({ level: 1, from: 0, to: 20 });
		for (let points = 0; points < 1_200; points++) {
			const { level, from, to } = levelOf(points);
			expect(points >= from && points < to && from === threshold(level)).toBe(true);
		}
	});
});

describe('rappel de sauvegarde', () => {
	const active = (...days: number[]) => new Set(days.map(ago));
	test('un mois après la première activité, puis un mois après la dernière sauvegarde', () => {
		expect(backupDue(active(), TODAY, {})).toBe(false);
		expect(backupDue(active(29, 1), TODAY, {})).toBe(false);
		expect(backupDue(active(30, 1), TODAY, {})).toBe(true);
		expect(backupDue(active(60, 1), TODAY, { last: ago(10) })).toBe(false);
		expect(backupDue(active(60, 1), TODAY, { last: ago(30) })).toBe(true);
	});
	test('rien de nouveau à garder, ou « plus tard » : silence', () => {
		expect(backupDue(active(60), TODAY, { last: ago(50) })).toBe(false);
		expect(backupDue(active(60), TODAY, { later: ago(6) })).toBe(false);
		expect(backupDue(active(60), TODAY, { later: ago(7) })).toBe(true);
	});
});
