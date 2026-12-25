import { describe, expect, test } from 'vitest';
import { catalog, findExercise } from '../../src/lib/data/catalog.ts';
import { addDays, daysBetween } from '../../src/lib/engine/dates.ts';
import { refreshProgram } from '../../src/lib/engine/program.ts';
import type { Item, Log, Rating, Session } from '../../src/lib/engine/program-types.ts';
import { absence, shiftProgram } from '../../src/lib/engine/absence.ts';
import { addSwap, checkMove, nextTarget } from '../../src/lib/engine/progress.ts';
import { TODAY } from './people.ts';
import { generate, problems, profileOf } from './program.ts';

const item = (exerciseId: string, extra: Partial<Item> = {}): Item => ({ exerciseId, sets: 3, unit: 'reps', amount: [8, 12], rest: 90, reserve: 2, ...extra });
const log = (exerciseId: string, amounts: number[], rating: Rating = 'bien', load?: number, unit: Log['unit'] = 'reps'): Log => ({
	profileId: 'p', programId: 'prog', sessionId: 'w1s1', exerciseId, date: TODAY, unit, rating,
	sets: amounts.map((amount) => ({ amount, ...(load ? { load } : {}) }))
});
const target = (id: string, logs: Log[], extra?: Partial<Item>) => nextTarget(item(id, extra), findExercise(id)!, logs);

describe('progression', () => {
	test('première fois : bas de la fourchette', () => {
		expect(target('squat', [])).toEqual({ step: 'debut', amount: 8 });
	});
	test('d’abord des répétitions', () => {
		expect(target('squat', [log('squat', [9, 9, 8])])).toMatchObject({ step: 'repetitions', amount: 9 });
		expect(target('squat', [log('squat', [9, 9, 9], 'facile')])).toMatchObject({ step: 'repetitions', amount: 11 });
		expect(target('planche', [log('planche', [30, 30], 'bien', undefined, 'secondes')], { unit: 'secondes', amount: [30, 45] })).toMatchObject({ amount: 35 });
	});
	test('puis la charge, après deux séances réussies en haut de la fourchette', () => {
		const top = log('developpe-couche', [12, 12, 12], 'bien', 40);
		expect(target('developpe-couche', [top])).toMatchObject({ step: 'maintien', amount: 12, load: 40 });
		expect(target('developpe-couche', [top, top])).toMatchObject({ step: 'charge', amount: 8, load: 42 });
		expect(target('developpe-couche', [log('developpe-couche', [12, 12, 12], 'facile', 40)])).toMatchObject({ step: 'charge', load: 42 });
		expect(target('curl-halteres', [log('curl-halteres', [12, 12], 'facile', 8)])).toMatchObject({ step: 'charge', load: 8.5 });
	});
	test('ou une variante plus difficile au poids du corps', () => {
		const top = log('pompe-genoux', [12, 12, 12]);
		expect(target('pompe-genoux', [top, top])).toMatchObject({ step: 'variante', amount: 12 });
	});
	test('réduit si c’est trop dur ou raté deux fois', () => {
		expect(target('developpe-couche', [log('developpe-couche', [8, 8, 8], 'dur', 40)])).toMatchObject({ step: 'baisse', amount: 8, load: 36 });
		const failed = log('pompe', [6, 5, 5]);
		expect(target('pompe', [failed])).toMatchObject({ step: 'maintien', amount: 8 });
		expect(target('pompe', [failed, failed])).toMatchObject({ step: 'plus-facile' });
	});
	test('n’augmente rien en semaine allégée', () => {
		const top = log('squat', [12, 12, 12]);
		expect(nextTarget(item('squat'), findExercise('squat')!, [top, top], true)).toMatchObject({ step: 'allege', amount: 8 });
	});
});

describe('absences', () => {
	const profile = profileOf({ sessions: 3 });
	const built = generate(profile)!;
	const lived = { ...built, sessions: built.sessions.map((one, i): Session => (i < 5 ? { ...one, done: { date: one.date, rating: 'bien' } } : one)) };
	const last = lived.sessions[4]!.date;

	test.each([[3, 'aucune'], [8, 'decaler'], [13, 'decaler'], [14, 'alleger'], [30, 'alleger'], [31, 'recommencer']])('%i jours → %s', (days, kind) => {
		expect(absence(lived.sessions, addDays(last, days as number)).kind).toBe(kind);
	});
	test('à jour, il n’y a rien à proposer', () => {
		expect(absence(built.sessions, TODAY).kind).toBe('aucune');
		expect(absence(lived.sessions, last).kind).toBe('aucune');
	});
	test('décale toute la suite, sans perdre ni séance ni historique', () => {
		const now = addDays(last, 10);
		const shifted = shiftProgram(lived, now, false);
		const next = refreshProgram(shifted, profile, catalog, now)!;
		expect(next.sessions).toHaveLength(built.sessions.length);
		expect(next.sessions.slice(0, 5)).toEqual(lived.sessions.slice(0, 5));
		const first = next.sessions[5]!;
		expect(daysBetween(now, first.date)).toBeGreaterThanOrEqual(0);
		expect(daysBetween(now, first.date)).toBeLessThan(7);
		expect(daysBetween(lived.sessions[5]!.date, first.date) % 7).toBe(0);
		expect(absence(next.sessions, now).kind).toBe('aucune');
		expect(problems(profile, next)).toEqual([]);
	});
	test('après deux semaines, la première semaine est allégée', () => {
		const now = addDays(last, 20);
		const next = refreshProgram(shiftProgram(lived, now, true), profile, catalog, now)!;
		const week = next.sessions[5]!.week;
		const sets = (sessions: Session[], n: number) => sessions.filter((one) => one.week === n && !one.done).flatMap((one) => one.main).reduce((sum, one) => sum + one.sets, 0);
		expect(sets(next.sessions, week)).toBeLessThan(0.75 * sets(lived.sessions, week));
		expect(next.sessions[5]!.light).toBe(true);
	});
	test('un programme jamais commencé se décale aussi', () => {
		const now = addDays(TODAY, 9);
		expect(absence(built.sessions, now).kind).toBe('decaler');
		const next = shiftProgram(built, now, false);
		expect(next.sessions[0]!.date >= now).toBe(true);
		expect(next.sessions).toHaveLength(built.sessions.length);
	});
});

describe('déplacer et remplacer', () => {
	const { sessions } = generate(profileOf({ sessions: 3 }))!;
	const id = sessions[4]!.id;
	test('refuse le passé, un jour pris et moins de 48 h de récupération', () => {
		const now = sessions[4]!.date;
		expect(checkMove(sessions, id, addDays(now, -1), now)).toBe('passe');
		expect(checkMove(sessions, id, sessions[5]!.date, now)).toBe('occupe');
		expect(checkMove(sessions, id, addDays(sessions[5]!.date, -1), now)).toBe('recuperation');
		expect(checkMove(sessions, id, now, now)).toBeUndefined();
	});
	test('enchaîner les remplacements ne crée pas de boucle', () => {
		expect(addSwap({}, 'a', 'b')).toEqual({ a: 'b' });
		expect(addSwap({ a: 'b' }, 'b', 'c')).toEqual({ a: 'c', b: 'c' });
		expect(addSwap({ a: 'b' }, 'b', 'a')).toEqual({ b: 'a' });
	});
});
