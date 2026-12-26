import { describe, expect, test } from 'vitest';
import { core as catalog, findExercise } from '../../src/lib/data/catalog.ts';
import { MAIN_PATTERNS } from '../../src/lib/data/types.ts';
import { addDays, daysBetween, weekday } from '../../src/lib/engine/dates.ts';
import { STEADY } from '../../src/lib/engine/dose.ts';
import { refreshProgram } from '../../src/lib/engine/program.ts';
import { isLight, phaseOf, WEEKS, type Session } from '../../src/lib/engine/program-types.ts';
import { addSwap } from '../../src/lib/engine/progress.ts';
import { alternatives } from '../../src/lib/engine/select.ts';
import { clash, planDays, planFocus } from '../../src/lib/engine/split.ts';
import { safeExercises } from '../../src/lib/engine/health.ts';
import { GOALS, PLACES, type Profile } from '../../src/lib/engine/types.ts';
import { born, clear, person, TODAY } from './people.ts';
import { allItems, generate, problems, profileOf } from './program.ts';

const gym = profileOf({
	level: 2, goal: 'muscle', places: ['salle'], sessions: 4, minutes: 60,
	equipment: ['halteres', 'barre-banc', 'machines', 'barre-traction', 'velo']
});
const setsOf = (sessions: Session[]) =>
	sessions.flatMap((item) => item.main).filter((item) => !(item.sets === 1 && item.amount[0] >= 120)).reduce((sum, item) => sum + item.sets, 0);
const ofWeek = (sessions: Session[], week: number) => sessions.filter((item) => item.week === week);
const done = (item: Session, date = item.date): Session => ({ ...item, done: { date, rating: 'bien' } });

describe('jours et répartition', () => {
	test('espace les séances et respecte les jours préférés', () => {
		expect(planDays([], 3, 4)).toEqual([0, 2, 4]);
		expect(planDays([], 2, 1)).toEqual([0, 3]);
		// Lundi, mercredi, vendredi pour une semaine qui commence un jeudi.
		expect(planDays([1, 3, 5], 3, 4)).toEqual([1, 4, 6]);
		expect(planDays([6, 7], 3, 1)).toHaveLength(3);
		expect(planDays([6, 7], 3, 1)).toEqual(expect.arrayContaining([5, 6]));
	});
	test('corps entier jusqu’à 3 séances, haut et bas à 4, équilibre au-delà', () => {
		for (const goal of GOALS) {
			expect(planFocus([0, 3], goal)).toEqual(['corps', 'corps']);
			expect(planFocus([0, 2, 4], goal)).toEqual(['corps', 'corps', 'corps']);
			expect(planFocus([0, 1, 3, 4], goal)).toEqual(['haut', 'bas', 'haut', 'bas']);
			for (const count of [5, 6]) {
				const plan = planFocus(planDays([], count, 1), goal);
				expect(plan.filter((item) => item === 'haut')).toHaveLength(2);
				expect(plan.filter((item) => item === 'bas')).toHaveLength(2);
			}
		}
	});
	test('jamais la même zone deux jours de suite, quels que soient les jours choisis', () => {
		for (let mask = 1; mask < 128; mask++) {
			const days = [0, 1, 2, 3, 4, 5, 6].filter((day) => mask & (1 << day));
			if (days.length < 2 || days.length > 6) continue;
			const plan = planFocus(days, 'force');
			days.forEach((day, i) => {
				const j = (i + 1) % days.length;
				const gap = (days[j]! - day + 7) % 7;
				if (gap < 2) expect(clash(plan[i]!, plan[j]!), days.join()).toBe(false);
			});
		}
	});
});

describe('programme', () => {
	const { program, sessions } = generate(gym)!;

	test('26 semaines, au bon rythme, à partir du jour demandé', () => {
		expect(program.weeks).toHaveLength(WEEKS);
		expect(sessions).toHaveLength(WEEKS * 4);
		expect(sessions[0]!.date).toBe(TODAY);
		expect(problems(gym, { program, sessions })).toEqual([]);
		const chosen = generate(profileOf({ days: [1, 3, 5] }))!.sessions;
		expect(new Set(chosen.map((item) => weekday(item.date)))).toEqual(new Set([1, 3, 5]));
	});
	test('même graine, même programme ; autre graine, autre programme', () => {
		expect(generate(gym)).toEqual({ program, sessions });
		expect(generate(gym, 2)!.sessions).not.toEqual(sessions);
	});
	test('se calcule en moins de 500 ms', () => {
		const start = performance.now();
		generate(profileOf({ sessions: 6, minutes: 75, level: 3, goal: 'muscle', places: ['salle', 'exterieur'], equipment: gym.equipment }), 9);
		expect(performance.now() - start).toBeLessThan(500);
	});
	test('semaines allégées : environ 40 % de séries en moins', () => {
		for (const profile of [gym, profileOf(), profileOf({ goal: 'mobilite', minutes: 45 })]) {
			const all = generate(profile)!.sessions;
			for (const week of [4, 8, 12, 16, 20, 24]) {
				expect(ofWeek(all, week).every((item) => item.light)).toBe(true);
				const ratio = setsOf(ofWeek(all, week)) / setsOf(ofWeek(all, week === 24 ? 22 : week - 1));
				expect(ratio, `${profile.goal} semaine ${week}`).toBeGreaterThanOrEqual(0.5);
				expect(ratio, `${profile.goal} semaine ${week}`).toBeLessThanOrEqual(0.7);
			}
		}
	});
	test('le volume monte pendant la construction et la fourchette baisse ensuite', () => {
		expect(setsOf(ofWeek(sessions, 10))).toBeGreaterThan(setsOf(ofWeek(sessions, 2)));
		const top = (week: number) => Math.max(...ofWeek(sessions, week).flatMap((item) => item.main).filter((item) => item.unit === 'reps').map((item) => item.amount[0]));
		const low = (week: number) => Math.min(...ofWeek(sessions, week).flatMap((item) => item.main).filter((item) => item.unit === 'reps').map((item) => item.amount[0]));
		expect(top(2)).toBe(10);
		expect(low(15)).toBe(6);
	});
	test('bilans aux semaines 1, 13 et 26, toujours avec les mêmes variantes', () => {
		for (const profile of [gym, profileOf(), profileOf({ sessions: 5 })]) {
			const all = generate(profile)!.sessions;
			const by = [1, 13, 26].map((week) => ofWeek(all, week).flatMap((item) => item.tests.map((test) => test.exerciseId)).sort());
			expect(by[0]).toHaveLength(3);
			expect(by[1]).toEqual(by[0]);
			expect(by[2]).toEqual(by[0]);
			expect(all.filter((item) => item.tests.length > 0 && ![1, 13, 26].includes(item.week))).toEqual([]);
		}
	});
	test('tous les grands mouvements reviennent dans la semaine', () => {
		for (const profile of [gym, profileOf(), profileOf({ sessions: 4, minutes: 45, goal: 'force' })]) {
			for (const week of [2, 10, 18]) {
				const patterns = new Set(ofWeek(generate(profile)!.sessions, week).flatMap((item) => item.main).map((item) => findExercise(item.exerciseId)!.pattern));
				for (const pattern of ['pousser', 'tirer', 'charniere'] as const) expect(patterns, `semaine ${week}`).toContain(pattern);
				expect(patterns.has('squat') || patterns.has('fente')).toBe(true);
				expect(patterns.has('gainage') || patterns.has('rotation')).toBe(true);
			}
		}
		expect(MAIN_PATTERNS).toContain('gainage');
	});
	test('les exercices restent les mêmes dans une phase, pour pouvoir progresser', () => {
		const names = (week: number) => ofWeek(sessions, week).map((item) => item.main.slice(0, 4).map((one) => one.exerciseId));
		expect(names(6)).toEqual(names(7));
		expect(names(14)).toEqual(names(15));
		expect(names(21)).not.toEqual(names(22));
	});
	test('ados : au moins 2 répétitions en réserve et jamais de charge avant 16 ans', () => {
		const teen = profileOf({ ...person(14), level: 3, goal: 'force', places: ['salle'], equipment: gym.equipment });
		const all = generate(teen)!.sessions.flatMap(allItems);
		expect(all.every((item) => item.reserve === undefined || item.reserve >= 2)).toBe(true);
		expect(all.some((item) => findExercise(item.exerciseId)!.equipment.includes('halteres'))).toBe(false);
	});
	test('grossesse : échauffement et retour au calme longs, arrêt au terme', () => {
		const start = addDays(TODAY, -7 * 25);
		const pregnant = profileOf({
			birth: born(30), sex: 'femme', minutes: 45,
			health: { screening: clear, answeredOn: TODAY, clearedOn: TODAY, conditions: ['grossesse'], details: { 'grossesse-semaine': start } }
		});
		const built = generate(pregnant)!;
		expect(problems(pregnant, built)).toEqual([]);
		expect(built.program.notices).toContainEqual({ code: 'pause' });
		expect(daysBetween(start, built.sessions.at(-1)!.date)).toBeLessThan(7 * 43);
	});
	test('trop peu d’exercices : séance plus courte, avec l’explication', () => {
		const built = generate(profileOf({ ...person(70, ['epaule', 'genou', 'poignet', 'hanche'], { chute: false }), places: ['travail'], minutes: 75 }))!;
		expect(built.program.notices.length).toBeGreaterThan(0);
		expect(built.program.notices.some((item) => item.code === 'sans-mouvement')).toBe(true);
	});
	test('un profil bloqué n’obtient rien', () => {
		expect(generate(profileOf({ ...person(12) }))).toBeUndefined();
		expect(generate(profileOf({ health: { screening: {}, conditions: [], details: {} } }))).toBeUndefined();
	});
	test('les exercices de souffle en continu existent dans le catalogue', () => {
		for (const id of STEADY) expect(findExercise(id)?.category).toBe('cardio');
	});
	test('phases et semaines allégées', () => {
		expect([1, 4, 5, 12, 13, 20, 21, 26].map(phaseOf)).toEqual([
			'adaptation', 'adaptation', 'construction', 'construction', 'intensification', 'intensification', 'consolidation', 'consolidation'
		]);
		expect([1, 13, 26].some(isLight)).toBe(false);
	});
});

describe('équilibre à partir de 65 ans', () => {
	const old = (extra: Partial<Profile> = {}, chute = false, age = 70) =>
		profileOf({ ...person(age, [], { chute }), ...extra });
	const balanceOf = (profile: Profile) => generate(profile)!.sessions.map((item) => item.balance ?? []);
	const strains = (id: string) => findExercise(id)!.strains;

	test('présent à chaque séance, quels que soient le lieu, la durée et l’objectif', () => {
		for (const place of PLACES) for (const minutes of [15, 30, 75]) for (const goal of ['force', 'endurance', 'mobilite'] as const) {
			for (const sessions of [2, 3, 6]) {
				const profile = old({ places: [place], minutes, goal, sessions });
				const built = generate(profile)!;
				const label = `${place} ${minutes} ${goal} ${sessions}`;
				expect(built.sessions.every((item) => item.balance!.length > 0), label).toBe(true);
				expect(problems(profile, built), label).toEqual([]);
				expect(built.sessions.flatMap((item) => item.balance!).every((item) => findExercise(item.exerciseId)!.category === 'equilibre')).toBe(true);
			}
		}
	});
	test('absent avant 65 ans, et il commence le mois de l’anniversaire', () => {
		expect(balanceOf(profileOf()).flat()).toEqual([]);
		const birthday = generate({ ...old(), birth: '1962-03' })!.sessions;
		expect(birthday[0]!.balance).toBeUndefined();
		expect(birthday.at(-1)!.balance!.length).toBeGreaterThan(0);
	});
	test('d’abord avec un appui et des tenues de 10 s, puis plus difficile', () => {
		const all = generate(old({ level: 2, minutes: 45 }))!.sessions;
		const of = (week: number) => ofWeek(all, week).flatMap((item) => item.balance!);
		const hardest = (week: number) => Math.max(...of(week).map((item) => findExercise(item.exerciseId)!.level));
		expect([1, 6, 14].map(hardest)).toEqual([1, 2, 3]);
		expect(of(1).filter((item) => findExercise(item.exerciseId)!.unilateral).every((item) => item.amount[1] === 10)).toBe(true);
		expect(of(12).some((item) => strains(item.exerciseId).includes('sans-appui'))).toBe(false);
	});
	test('un débutant ou une personne tombée dans l’année garde toujours un appui', () => {
		for (const profile of [old({ level: 1 }), old({ level: 3 }, true)]) {
			const used = balanceOf(profile).flat().map((item) => item.exerciseId);
			expect(used.length).toBeGreaterThan(0);
			expect(used.filter((id) => strains(id).includes('sans-appui'))).toEqual([]);
		}
	});
	test('avec 2 séances, le programme conseille une mini-séance en plus', () => {
		expect(generate(old({ sessions: 2 }))!.program.notices).toContainEqual({ code: 'equilibre' });
		expect(generate(old({ sessions: 3 }))!.program.notices).not.toContainEqual({ code: 'equilibre' });
	});
	test('le bilan reste complet dans une séance courte', () => {
		const all = generate(old({ minutes: 15, sessions: 2 }))!.sessions;
		expect(new Set(ofWeek(all, 1).flatMap((item) => item.tests.map((one) => one.exerciseId))).size).toBe(3);
	});
});

describe('dehors et avec un chien', () => {
	const walker = (extra: Partial<Profile> = {}) => profileOf({ places: ['exterieur'], equipment: ['chien'], sessions: 5, goal: 'endurance', minutes: 45, ...extra });
	const ids = (profile: Profile) => new Set(generate(profile)!.sessions.flatMap(allItems).map((item) => item.exerciseId));
	const dog = (list: Set<string>) => [...list].filter((id) => findExercise(id)!.equipment.includes('chien'));

	test('les sorties avec un chien ne sont proposées qu’à qui en a un', () => {
		expect(dog(ids(walker())).length).toBeGreaterThan(0);
		expect(dog(ids(walker({ equipment: [] })))).toEqual([]);
	});
	test('jamais de chien attaché à la taille dès 65 ans, ni de chien après une chute', () => {
		const at = (age: number, chute: boolean) => dog(new Set(safeExercises(catalog, person(age, [], { chute }), TODAY).map(({ exercise }) => exercise.id)));
		expect(at(40, false)).toContain('course-chien');
		expect(at(66, false)).toEqual(['marche-chien', 'marche-chien-rythmee']);
		expect(at(66, true)).toEqual([]);
	});
	test('le vélo elliptique sert à la maison', () => {
		expect([...ids(profileOf({ equipment: ['elliptique'], goal: 'endurance', minutes: 45 }))].some((id) => id.startsWith('elliptique'))).toBe(true);
	});
});

describe('le vérificateur repère les fautes', () => {
	const built = () => structuredClone(generate(gym)!);
	const spoil = (change: (sessions: Session[]) => unknown) => {
		const copy = built();
		change(copy.sessions);
		return problems(gym, copy).join('\n');
	};
	test.each([
		['matériel absent', (s: Session[]): unknown => (s[4]!.main[0]!.exerciseId = 'swing-kettlebell'), 'sans matériel'],
		['séance trop longue', (s: Session[]): unknown => (s[4]!.main[0]!.sets = 12), 'au lieu de 60'],
		['récupération', (s: Session[]): unknown => (s[4]!.date = addDays(s[6]!.date, -1)), 'désordre'],
		['même zone le lendemain', (s: Session[]): unknown => (s[5]!.main = s[4]!.main), 'moins de 48 h'],
		['échec', (s: Session[]): unknown => (s[4]!.main[0]!.reserve = 0), 'réserve 0'],
		['volume', (s: Session[]): unknown => s.slice(4, 8).forEach((one) => one.main.forEach((item) => (item.sets = 9))), 'séries de']
	] as const)('%s', (_, change, expected) => expect(spoil(change)).toContain(expected));
	test('exercice interdit', () => {
		const hurt = profileOf({ ...person(30, ['genou']) });
		const copy = structuredClone(generate(hurt)!);
		copy.sessions[3]!.main[0]!.exerciseId = 'squat-saute';
		expect(problems(hurt, copy).join()).toContain('squat-saute interdit');
	});
});

describe('changements en cours de route', () => {
	const start = generate(gym)!;
	const now = addDays(TODAY, 16);
	const lived = { ...start, sessions: start.sessions.map((item) => (item.date < now ? done(item) : item)) };
	const past = (sessions: Session[]) => sessions.filter((item) => item.date < now);

	test('sans changement, rien ne bouge', () => {
		expect(refreshProgram(lived, gym, catalog, now)).toEqual(lived);
	});
	test('changer de matériel garde l’historique et adapte la suite', () => {
		const home = { ...gym, places: ['maison' as const], equipment: ['elastiques' as const] };
		const next = refreshProgram(lived, home, catalog, now)!;
		expect(past(next.sessions)).toEqual(past(lived.sessions));
		expect(next.sessions).toHaveLength(lived.sessions.length);
		const later = next.sessions.filter((item) => item.date >= now);
		expect(problems(home, { ...next, sessions: later })).toEqual([]);
	});
	test('changer de rythme garde l’historique et la récupération', () => {
		for (const sessions of [2, 3, 5, 6]) {
			const next = refreshProgram(lived, { ...gym, sessions }, catalog, now)!;
			expect(past(next.sessions)).toEqual(past(lived.sessions));
			expect(ofWeek(next.sessions, 10)).toHaveLength(sessions);
			next.sessions.slice(1).forEach((item, i) => {
				const before = next.sessions[i]!;
				if (daysBetween(before.date, item.date) < 2) expect(clash(before.focus, item.focus), item.id).toBe(false);
			});
		}
	});
	test('un problème de santé retire tout de suite les exercices devenus interdits', () => {
		const hurt = { ...gym, health: { ...gym.health, conditions: ['epaule' as const] } };
		const next = refreshProgram(lived, hurt, catalog, now)!;
		expect(problems(hurt, { ...next, sessions: next.sessions.filter((item) => item.date >= now) })).toEqual([]);
		expect(refreshProgram(lived, { ...gym, health: { ...gym.health, screening: { ...clear, coeur: true } } }, catalog, now)).toBeUndefined();
	});
	test('remplacer un exercice partout, puis revenir en arrière', () => {
		const from = lived.sessions.find((item) => item.date >= now)!.main[0]!.exerciseId;
		const pool = catalog.filter((item) => !item.aids && item.places.includes('salle') && item.equipment.every((name) => gym.equipment.includes(name)));
		const to = alternatives(findExercise(from)!, pool)[0]!.id;
		const swapped = refreshProgram({ ...lived, program: { ...lived.program, swaps: addSwap({}, from, to) } }, gym, catalog, now)!;
		const later = swapped.sessions.filter((item) => item.date >= now);
		const used = new Set(later.flatMap((item) => item.main).map((item) => item.exerciseId));
		expect(used).toContain(to);
		expect(used).not.toContain(from);
		expect(problems(gym, { ...swapped, sessions: later })).toEqual([]);
		expect(past(swapped.sessions)).toEqual(past(lived.sessions));
	});
	test('une séance déplacée garde sa date', () => {
		const target = lived.sessions.find((item) => item.date >= now)!;
		const moved = { ...lived, sessions: lived.sessions.map((item) => (item.id === target.id ? { ...item, date: addDays(item.date, 1) } : item)) };
		expect(refreshProgram(moved, gym, catalog, now)!.sessions.find((item) => item.id === target.id)!.date).toBe(addDays(target.date, 1));
	});
});
