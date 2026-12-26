import { describe, expect, test } from 'vitest';
import { catalog, findExercise } from '../../src/lib/data/catalog.ts';
import { checkExercise } from '../../src/lib/engine/health.ts';
import { painAlternatives, sparesZone } from '../../src/lib/engine/pain.ts';
import {
	act, clock, current, fillOf, painStop, reopen, secondsLeft, spanOf, startRun, tally, tick, toLogs, toRunItem, upcoming,
	type Action, type Run, type RunContext
} from '../../src/lib/engine/player.ts';
import type { Item, Session } from '../../src/lib/engine/program-types.ts';
import { nextTarget } from '../../src/lib/engine/progress.ts';
import { JOINTS } from '../../src/lib/engine/types.ts';
import { person, random, TODAY } from './people.ts';
import { generate, profileOf, randomProfile } from './program.ts';

const T = 1_800_000_000_000;
const context: RunContext = { find: findExercise, logs: [], longest: 180 };
const reps = (exerciseId: string, extra: Partial<Item> = {}): Item => ({ exerciseId, sets: 2, unit: 'reps', amount: [8, 12], rest: 60, reserve: 2, ...extra });
const timed = (exerciseId: string, extra: Partial<Item> = {}): Item => ({ exerciseId, sets: 2, unit: 'secondes', amount: [20, 20], rest: 40, ...extra });
const make = (parts: Partial<Pick<Session, 'warmup' | 'tests' | 'main' | 'cooldown'>>, logs = context.logs) =>
	startRun('p', { kind: 'seance', programId: 'prog', sessionId: 'w1s1' }, { warmup: [], tests: [], main: [], cooldown: [], ...parts }, { ...context, logs }, TODAY, T);
/** Enchaîne des actions ou des sauts dans le temps (en secondes depuis le début). */
const play = (run: Run, ...steps: (readonly [number, Action | 'tick' | 'reopen'])[]) =>
	steps.reduce((state, [second, step]) => {
		const now = T + second * 1000;
		if (step === 'tick') return tick(state, now);
		return step === 'reopen' ? reopen(state, now) : act(tick(state, now), step, now);
	}, run);
const go = { type: 'demarrer' } as const;
const ok = (amount?: number) => ({ type: 'fait', ...(amount === undefined ? {} : { amount }) }) as const;
const skip = { type: 'fin-repos' } as const;

describe('déroulé d’une séance', () => {
	test('série, repos, série, puis exercice suivant', () => {
		let run = make({ main: [reps('squat'), reps('pompe')] });
		expect(run).toMatchObject({ phase: 'pret', index: 0, set: 1 });
		run = play(run, [30, ok(9)]);
		expect(run).toMatchObject({ phase: 'repos', results: [{ index: 0, set: 1, amount: 9 }] });
		expect(clock(run, T + 40_000)).toBe(50);
		expect(play(run, [89, 'tick']).phase).toBe('repos');
		run = play(run, [90, 'tick']);
		expect(run).toMatchObject({ phase: 'pret', index: 0, set: 2 });
		run = play(run, [120, ok(8)]);
		expect(upcoming(run)).toMatchObject({ set: 1, item: { item: { exerciseId: 'pompe' } } });
		run = play(run, [125, skip]);
		expect(run).toMatchObject({ phase: 'pret', index: 1, set: 1 });
		run = play(run, [150, ok()], [151, skip], [170, ok()]);
		expect(run.phase).toBe('fin');
		expect(tally(run)).toEqual({ done: 4, total: 4 });
	});
	test('un exercice chronométré : décompte, effort, repos, puis enchaînement automatique', () => {
		let run = play(make({ main: [timed('jumping-jack')] }), [0, go]);
		expect(run.phase).toBe('decompte');
		run = play(run, [5, 'tick']);
		expect(run.phase).toBe('effort');
		expect(clock(run, T + 15_000)).toBe(10);
		run = play(run, [25, 'tick']);
		expect(run).toMatchObject({ phase: 'repos', results: [{ amount: 20 }] });
		run = play(run, [65, 'tick']);
		expect(run).toMatchObject({ phase: 'effort', set: 2 });
		expect(play(run, [85, 'tick']).phase).toBe('fin');
	});
	test('un étirement se fait des deux côtés', () => {
		const run = play(make({ cooldown: [timed('etirement-mollets', { sets: 1 })] }), [0, go], [5, 'tick'], [25, 'tick']);
		expect(run).toMatchObject({ phase: 'repos', side: 1 });
		expect(play(run, [31, 'tick'])).toMatchObject({ phase: 'effort', side: 2 });
		expect(play(run, [31, 'tick'], [51, 'tick']).phase).toBe('fin');
	});
	test('série chronométrée arrêtée plus tôt : seul le temps fait est noté', () => {
		const run = play(make({ main: [timed('jumping-jack')] }), [0, go], [5, 'tick'], [17, ok()]);
		expect(run.results[0]!.amount).toBe(12);
	});
	test('bilans : chronomètre, minute à compter et pompes à compter', () => {
		let run = make({ tests: [
			reps('pompe-genoux', { sets: 1, amount: [5, 25], most: true }),
			timed('planche-genoux', { sets: 1, amount: [20, 60], most: true }),
			timed('assis-debout', { sets: 1, amount: [60, 60], most: true })
		] });
		run = play(run, [30, ok()]);
		expect(run.phase).toBe('saisie');
		run = play(run, [35, ok(14)], [36, skip], [40, go], [45, 'tick']);
		expect(clock(run, T + 60_000)).toBe(15);
		run = play(run, [77, ok()]);
		expect(run.results[1]!.amount).toBe(32);
		run = play(run, [78, skip], [80, go], [85, 'tick'], [145, 'tick']);
		expect(run.phase).toBe('saisie');
		run = play(run, [150, ok(22)]);
		expect(run.phase).toBe('fin');
		const logs = toLogs(run, 'bien', TODAY);
		expect(logs.map(({ unit, sets, test: flag }) => [unit, sets[0]!.amount, flag])).toEqual([['reps', 14, true], ['secondes', 32, true], ['reps', 22, true]]);
		// Un bilan ne change pas le dosage des séances suivantes.
		expect(nextTarget(reps('pompe-genoux'), findExercise('pompe-genoux')!, logs)).toMatchObject({ step: 'debut' });
	});
	test('bilan compté : propose le résultat précédent, jamais la durée du test', () => {
		const tests = [timed('assis-debout', { sets: 1, amount: [60, 60], most: true }), reps('pompe-genoux', { sets: 1, amount: [5, 25], most: true })];
		const first = make({ tests });
		expect(first.items.map(({ guess }) => guess)).toEqual([10, 10]);
		const done = play(first, [0, go], [5, 'tick'], [65, 'tick'], [70, ok(22)], [71, skip], [90, ok()], [95, ok(14)]);
		expect(done.phase).toBe('fin');
		expect(make({ tests }, toLogs(done, 'bien', TODAY)).items.map(({ guess }) => guess)).toEqual([22, 14]);
	});
	test('corriger, charger, prolonger et passer', () => {
		let run = make({ main: [reps('squat-goblet'), reps('pompe')] });
		run = play(run, [1, { type: 'charge', load: 12 }], [30, ok(10)], [31, { type: 'corriger', amount: 11 }], [32, { type: 'plus-de-repos' }]);
		expect(run.results).toEqual([{ index: 0, set: 1, side: 1, amount: 11, load: 12 }]);
		expect(clock(run, T + 90_000)).toBe(15);
		run = play(run, [40, skip]);
		expect(current(run).load).toBe(12);
		run = play(run, [41, { type: 'passer' }]);
		expect(run).toMatchObject({ index: 1, phase: 'pret' });
		expect(tally(run)).toEqual({ done: 1, total: 2 });
		expect(play(run, [50, { type: 'terminer' }]).phase).toBe('fin');
	});
	test('pause : le temps s’arrête vraiment', () => {
		let run = play(make({ main: [timed('jumping-jack')] }), [0, go], [5, 'tick'], [10, { type: 'pause' }]);
		expect(clock(run, T + 500_000)).toBe(15);
		expect(play(run, [500, 'tick'])).toEqual(run);
		run = play(run, [500, { type: 'reprendre' }]);
		expect(clock(run, T + 505_000)).toBe(10);
	});
	test('l’objectif et la charge viennent de la dernière séance', () => {
		const logs = [{ profileId: 'p', programId: 'x', sessionId: 'w1s1', exerciseId: 'squat-goblet', date: TODAY, unit: 'reps' as const, rating: 'bien' as const, sets: [{ amount: 9, load: 14 }] }];
		expect(make({ main: [reps('squat-goblet')] }, logs).items[0]).toMatchObject({ goal: 10, load: 14 });
	});
});

describe('arrière-plan et fermeture', () => {
	const working = () => play(make({ main: [timed('jumping-jack', { sets: 3 })] }), [0, go], [5, 'tick']);
	test('minuteur juste au retour d’arrière-plan', () => {
		expect(clock(working(), T + 18_400)).toBe(7);
	});
	test('une série finie pendant l’absence est notée, le repos a continué', () => {
		const run = play(working(), [45, 'tick']);
		expect(run).toMatchObject({ phase: 'repos', results: [{ amount: 20 }] });
		expect(clock(run, T + 45_000)).toBe(20);
	});
	test('aucune série ne démarre pendant que l’application dormait', () => {
		const run = play(working(), [600, 'tick']);
		expect(run).toMatchObject({ phase: 'pret', set: 2 });
		expect(run.results).toHaveLength(1);
	});
	test('fermée pendant une série : on la refait', () => {
		expect(play(working(), [12, 'reopen'])).toMatchObject({ phase: 'pret', set: 1, results: [] });
	});
	test('fermée à n’importe quel moment, la séance reprend à la bonne série', () => {
		const actions: Action[] = [go, ok(8), skip, ok(9), { type: 'passer' }, { type: 'pause' }, { type: 'reprendre' }];
		for (let seed = 1; seed <= 200; seed++) {
			const r = random(seed);
			let run = startRun('p', { kind: 'seance', programId: 'prog', sessionId: 'w1s1' }, generate(profileOf(), 3)!.sessions[seed % 9]!, context, TODAY, T);
			let now = T;
			for (let i = 0; i < 40; i++) {
				now += Math.floor(r.next() * 60_000);
				run = act(tick(run, now), r.pick(actions), now);
				const restored = reopen(JSON.parse(JSON.stringify(run)) as Run, now + 86_400_000);
				expect(restored.results).toEqual(run.results);
				expect(['pret', 'saisie', 'fin']).toContain(restored.phase);
				if (run.phase !== 'repos') expect([restored.index, restored.set, restored.side]).toEqual([run.index, run.set, run.side]);
				else {
					const next = upcoming(run)!;
					expect([current(restored), restored.set, restored.side]).toEqual([next.item, next.set, next.side]);
				}
				expect(restored.endsAt).toBeUndefined();
				expect(restored.paused).toBeUndefined();
			}
		}
	});
	test('un repos pas encore fini continue après une fermeture', () => {
		const run = play(make({ main: [reps('squat')] }), [10, ok()]);
		expect(clock(reopen(run, T + 30_000), T + 30_000)).toBe(40);
	});
});

describe('historique', () => {
	test('seules les séries faites sont enregistrées', () => {
		const run = play(make({ warmup: [reps('chat-vache', { sets: 1 })], main: [reps('squat'), reps('pompe')] }), [5, ok()], [6, skip], [30, ok(10)], [31, { type: 'terminer' }]);
		expect(toLogs(run, 'bien', TODAY)).toEqual([
			expect.objectContaining({ exerciseId: 'squat', sets: [{ amount: 10 }], rating: 'bien' })
		]);
	});
	test('des deux côtés, c’est le plus faible qui compte', () => {
		const side = timed('planche-laterale', { sets: 1, amount: [20, 35] });
		const run = play(make({ main: [side] }), [0, go], [5, 'tick'], [25, 'tick'], [31, 'tick'], [43, ok()]);
		expect(toLogs(run, 'bien', TODAY)[0]!.sets).toEqual([{ amount: 12 }]);
	});
});

describe('« J’ai mal »', () => {
	test('quitte l’exercice, nettoie la suite et insère le remplaçant', () => {
		const start = play(make({ main: [reps('squat'), reps('fente-arriere'), reps('pompe')] }), [20, ok(8)]);
		const profile = profileOf();
		const sore = findExercise('squat')!;
		const safe = (id: string) => sparesZone(findExercise(id)!, sore, 'genou', profile, TODAY);
		const instead = toRunItem('main', reps('pont-fessier'), findExercise('pont-fessier')!, context);
		const run = painStop(start, 'genou', safe, instead);
		expect(run).toMatchObject({ phase: 'pret', index: 1, pains: [{ exerciseId: 'squat', zone: 'genou' }] });
		expect(run.items.map((item) => item.item.exerciseId)).toEqual(['squat', 'pont-fessier', 'pompe']);
		const [log] = toLogs(run, 'bien', TODAY);
		expect(log).toMatchObject({ exerciseId: 'squat', pain: true });
		// La prochaine fois, l'objectif baisse.
		expect(nextTarget(reps('squat'), sore, [log!])).toMatchObject({ step: 'baisse', amount: 8 });
	});
	test('« Terminer » touché trop tôt : on reprend sans refaire ni perdre une série', () => {
		const start = make({ main: [reps('squat'), reps('pompe')] });
		const stop = (run: Run) => act(act(run, { type: 'terminer' }, 0), { type: 'continuer' }, 0);
		expect(stop(start)).toEqual(start);
		const rest = act(start, { type: 'fait', amount: 10 }, 0);
		expect(stop(rest)).toMatchObject({ phase: 'pret', index: 0, set: 2, results: [{ set: 1, amount: 10 }] });
		let run = start;
		while (run.phase !== 'fin') run = act(run, { type: run.phase === 'repos' ? 'fin-repos' : 'fait', amount: 8 }, 0);
		expect(stop(run)).toMatchObject({ phase: 'fin' });
	});
	test('si tout sollicite la zone, la séance s’arrête', () => {
		const run = painStop(make({ main: [reps('squat'), reps('fente-avant')] }), 'genou', () => false);
		expect(run.phase).toBe('fin');
	});
	test('sur 400 profils : jamais de remplaçant interdit, qui touche la zone, ou plus dur', () => {
		let offered = 0;
		for (let seed = 1; seed <= 400; seed++) {
			const r = random(seed);
			const profile = randomProfile(r);
			const place = r.pick(profile.places);
			const sore = r.pick(catalog);
			const zone = r.pick([...JOINTS, 'autre' as const]);
			for (const item of painAlternatives(sore, zone, { profile, catalog, place, day: TODAY, taken: ['pompe'] })) {
				offered++;
				expect(checkExercise(item, profile, TODAY).status, item.id).not.toBe('interdit');
				expect(item.places).toContain(place);
				expect(item.level).toBeLessThanOrEqual(sore.level);
				expect(item.id).not.toBe(sore.id);
				expect(item.id).not.toBe('pompe');
				if (zone === 'autre') expect(item.primary.some((muscle) => sore.primary.includes(muscle))).toBe(false);
				else expect(checkExercise(item, { ...profile, health: { ...profile.health, conditions: [zone] } }, TODAY).reasons.filter((one) => one.from === zone)).toEqual([]);
			}
		}
		expect(offered).toBeGreaterThan(300);
	});
	test('une épaule douloureuse aux pompes laisse un vrai choix', () => {
		const options = painAlternatives(findExercise('pompe')!, 'epaule', { profile: profileOf({ ...person(30), level: 2 }), catalog, place: 'maison', day: TODAY, taken: [] });
		expect(options.length).toBeGreaterThan(0);
	});
});

describe('avancée affichée', () => {
	const run = make({ main: [reps('squat'), reps('pompe')] });
	test('les segments suivent les séries faites, et un exercice quitté est plein', () => {
		expect(fillOf(run)).toEqual([0, 0]);
		const resting = play(run, [30, ok(9)]);
		expect(fillOf(resting)).toEqual([0.5, 0]);
		// La fin du repos ne compte pas une série de plus.
		expect(fillOf(play(resting, [35, skip]))).toEqual([0.5, 0]);
		expect(fillOf(play(resting, [35, skip], [60, ok(9)], [65, skip]))).toEqual([1, 0]);
	});
	test('le temps restant part de la durée de la séance et ne remonte jamais', () => {
		let state = run;
		let before = secondsLeft(state, findExercise);
		expect(before).toBeGreaterThan(120);
		for (let second = 30; state.phase !== 'fin' && second < 900; second += 30) {
			state = play(state, [second, state.phase === 'repos' ? skip : ok(8)]);
			const left = secondsLeft(state, findExercise);
			expect(left).toBeLessThanOrEqual(before);
			before = left;
		}
		expect(state.phase).toBe('fin');
		expect(before).toBeLessThan(secondsLeft(run, findExercise) / 2);
		// Un exercice retiré du catalogue ne casse pas l'accueil.
		expect(secondsLeft(run, () => undefined)).toBe(0);
	});
	test('l’anneau d’un minuteur commence plein', () => {
		const resting = play(run, [30, ok(9)]);
		expect(clock(resting, T + 30_000)).toBe(spanOf(resting));
		const longer = act(resting, { type: 'plus-de-repos' }, T + 31_000);
		expect(clock(longer, T + 31_000)! / spanOf(longer)).toBeGreaterThan(0.9);
		const counting = play(make({ main: [timed('planche')] }), [1, go]);
		expect(clock(counting, T + 1000)).toBe(spanOf(counting));
	});
});
