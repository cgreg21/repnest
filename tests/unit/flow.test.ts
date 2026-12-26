import { describe, expect, test } from 'vitest';
import { catalog, findExercise } from '../../src/lib/data/catalog.ts';
import { FLOWS, flows, isEffortFlow } from '../../src/lib/data/flows.ts';
import { assess } from '../../src/lib/engine/assess.ts';
import { flowsFor, positionOf, type Flow } from '../../src/lib/engine/flow.ts';
import { checkExercise } from '../../src/lib/engine/health.ts';
import { act, clock, current, startRun, tally, tick, toLogs, type Run } from '../../src/lib/engine/player.ts';
import { ADAPTED } from '../../src/lib/engine/types.ts';
import { person, random, TODAY } from './people.ts';
import { profileOf, randomProfile } from './program.ts';

const get = (id: string) => findExercise(id)!;
const T = 1_800_000_000_000;
const start = (flow: Flow): Run =>
	startRun('p', { kind: 'mini', place: 'maison', date: TODAY, minutes: flow.minutes, flow: 'dos' },
		{ warmup: flow.items, tests: [], main: [], cooldown: [] }, { find: findExercise, logs: [], longest: 60 }, TODAY, T);
const versionOf = (id: string, minutes = 10) => flowsFor(profileOf(), catalog, TODAY).find((item) => item.id === id)!.versions.find((item) => item.minutes === minutes)!;

describe('données des enchaînements', () => {
	test.each(FLOWS)('%s : exercices connus, sans matériel, à la maison, dans l’ordre des positions', (id) => {
		const { positions, steps, close } = flows[id];
		let at = 0;
		for (const ids of [...steps.map((step) => step.ids), close]) {
			for (const one of ids) {
				const exercise = findExercise(one);
				expect(exercise, one).toBeDefined();
				expect(exercise!.equipment.filter((item) => !flows[id].duo || item !== 'partenaire'), one).toEqual([]);
				expect(exercise!.places, one).toContain('maison');
				expect(exercise!.impact, one).toBe('faible');
			}
			// Une posture de rechange garde la position : on ne se relève pas pour redescendre.
			const [position, ...others] = new Set(ids.map((one) => positionOf(get(one))));
			expect(others, ids.join()).toEqual([]);
			const next = positions.indexOf(position!);
			expect(next, ids.join()).toBeGreaterThanOrEqual(at);
			at = next;
		}
		expect(at).toBe(positions.length - 1);
	});
});

describe('enchaînements proposés', () => {
	// En trois parts, pour garder un délai raisonnable sur une machine occupée.
	test.each([0, 200, 400])('200 profils après %i : sûrs, à leur niveau, dans le temps, sans doublon', (from) => {
		const failures: string[] = [];
		let made = 0;
		for (let seed = from + 1; seed <= from + 200; seed++) {
			const profile = randomProfile(random(seed));
			const choices = flowsFor(profile, catalog, TODAY);
			if (assess(profile, TODAY).blocks.length > 0) {
				if (choices.length > 0) failures.push(`${seed} : proposé malgré un blocage`);
				continue;
			}
			for (const { id, versions } of choices) {
				for (const { minutes, seconds, items } of versions) {
					made++;
					const name = `${seed} : ${id} ${minutes}`;
					for (const { exerciseId, amount } of items) {
						const exercise = get(exerciseId);
						const { status, reasons } = checkExercise(exercise, profile, TODAY);
						if (status === 'interdit') failures.push(`${name} ${exerciseId} interdit`);
						if (exercise.level > profile.level) failures.push(`${name} ${exerciseId} trop difficile`);
						if (reasons.some(({ note }) => note === 'court') && amount[1] > 15) failures.push(`${name} ${exerciseId} trop long`);
					}
					if (new Set(items.map((item) => item.exerciseId)).size < items.length) failures.push(`${name} doublon`);
					if (seconds > minutes * 60 || seconds < minutes * 60 * 0.85) failures.push(`${name} dure ${seconds} s`);
				}
			}
		}
		expect(failures).toEqual([]);
		expect(made).toBeGreaterThan(200);
	}, 20_000);

	test('sans problème de santé : tout est proposé, en 10 et 20 minutes au moins', () => {
		for (const level of [1, 2, 3] as const) {
			const choices = flowsFor(profileOf({ level, equipment: ['partenaire'] }), catalog, TODAY);
			expect(choices.map(({ id }) => id)).toEqual([...FLOWS]);
			for (const { id, versions, replaced, removed } of choices) {
				expect(versions.map(({ minutes }) => minutes), `${id} ${level}`).toEqual(expect.arrayContaining([10, 20]));
				expect([replaced, removed], id).toEqual([0, 0]);
			}
		}
	});
	test('en fauteuil, sans les jambes : seulement assis, jusqu’à 30 minutes', () => {
		const profile = profileOf(person(40, ['fauteuil'], { 'jambes-actives': false, moelle: false }, { clearedOn: TODAY }));
		const choices = flowsFor(profile, catalog, TODAY);
		expect(choices.map(({ id }) => id)).toEqual(['yoga-chaise', 'epaules', 'renfo-assis', 'cardio-assis', 'dos-assis', 'buste-assis', 'rythme-assis']);
		for (const { versions } of choices) {
			expect(versions).toHaveLength(3);
			for (const { exerciseId } of versions.flatMap(({ items }) => items)) expect(get(exerciseId).posture, exerciseId).toBe('assis');
		}
	});
	test.each(ADAPTED)('%s : au moins quatre séances possibles, dont du renfo et du cardio', (aid) => {
		const profile = profileOf(person(70, [aid], { chute: false, 'appui-jambes': false, 'jambes-actives': false, moelle: false, 'prothese-jambe': false, 'debout-appui': false, 'main-active': false }, { clearedOn: TODAY }));
		const kinds = flowsFor(profile, catalog, TODAY).map(({ id }) => flows[id].kind);
		expect(kinds.length).toBeGreaterThanOrEqual(4);
		expect(kinds).toEqual(expect.arrayContaining(['renfo', 'cardio']));
	});
	test('renfo et cardio : mise en route, efforts en séries avec du repos, puis retour au calme', () => {
		for (const level of [1, 2, 3] as const) {
			for (const { id, versions } of flowsFor(profileOf({ level }), catalog, TODAY).filter((item) => isEffortFlow(item.id))) {
				for (const { minutes, items } of versions) {
					const label = `${id} ${minutes} niveau ${level}`;
					const planned = new Set(flows[id].steps.filter((step) => step.effort).flatMap((step) => step.ids));
					const calm = new Set(flows[id].steps.filter((step) => !step.effort).flatMap((step) => step.ids));
					const efforts = items.filter(({ rest }) => rest >= 20);
					expect(efforts.length, label).toBeGreaterThanOrEqual(5);
					expect(calm.has(items[0]!.exerciseId), label).toBe(true);
					expect(flows[id].close, label).toContain(items.at(-1)!.exerciseId);
					for (const { exerciseId, sets, amount } of items) {
						expect(sets, label).toBeLessThanOrEqual(planned.has(exerciseId) ? 3 : 1);
						if (planned.has(exerciseId)) expect([30, 40], label).toContain(amount[0]);
						if (flows[id].kind === 'cardio') expect(get(exerciseId).impact, label).toBe('faible');
					}
				}
			}
		}
		const long = versionOf('abdos', 30).items;
		expect(Math.max(...long.map(({ sets }) => sets))).toBe(3);
	});
	test('plus de temps pour changer de posture dès 65 ans, et pour aller au sol', () => {
		const rests = (age: number) => {
			const { items } = flowsFor(profileOf(person(age, [], age >= 65 ? { chute: false } : {})), catalog, TODAY).find(({ id }) => id === 'souplesse')!.versions[0]!;
			return new Set(items.map(({ rest }) => rest));
		};
		expect(rests(30)).toEqual(new Set([0, 10, 20]));
		expect(rests(70)).toEqual(new Set([0, 15, 25]));
	});
});

describe('déroulé', () => {
	test('tout se suit sans toucher le téléphone, dans la durée annoncée', () => {
		for (const [id, minutes] of [['souplesse', 10], ['dos', 20], ['abdos', 20], ['cardio-doux', 10]] as const) {
			const flow = versionOf(id, minutes);
			let run = act(start(flow), { type: 'demarrer' }, T);
			let second = 0;
			for (; second < 3600 && run.phase !== 'fin'; second++) {
				run = tick(run, T + second * 1000);
				expect(run.phase, `seconde ${second}`).not.toBe('pret');
			}
			// Dix secondes pour s'installer au départ.
			expect(Math.abs(second - 10 - flow.seconds)).toBeLessThanOrEqual(2);
			expect(tally(run)).toEqual({ done: tally(run).total, total: flow.items.reduce((sum, item) => sum + item.sets, 0) });
			expect(toLogs(run, 'bien', TODAY)).toEqual([]);
		}
	});
	test('après une mise en veille, rien ne se compte tout seul', () => {
		let run = act(start(versionOf('dos')), { type: 'demarrer' }, T);
		run = tick(run, T + 10_000);
		expect(run.phase).toBe('effort');
		run = tick(run, T + 900_000);
		expect(run).toMatchObject({ phase: 'pret', index: 1 });
		expect(run.results).toHaveLength(1);
	});
	test('passer une posture enchaîne après dix secondes ; avant le départ, rien ne démarre', () => {
		const waiting = act(start(versionOf('dos')), { type: 'passer' }, T);
		expect(waiting).toMatchObject({ phase: 'pret', index: 1 });
		let run = tick(act(waiting, { type: 'demarrer' }, T), T + 10_000);
		run = act(run, { type: 'passer' }, T + 12_000);
		expect(run).toMatchObject({ phase: 'decompte', index: 2 });
		expect(clock(run, T + 12_000)).toBe(10);
		expect(tick(run, T + 22_000)).toMatchObject({ phase: 'effort', index: 2 });
		expect(current(run).item.unit).toBe('secondes');
	});
	test('une mini-séance, elle, attend toujours entre deux exercices', () => {
		const flow = versionOf('dos');
		const plain: Run = { ...start(flow), source: { kind: 'mini', place: 'maison', date: TODAY, minutes: 10 } };
		let run = act(plain, { type: 'demarrer' }, T);
		for (let second = 0; second < 120 && run.phase !== 'pret'; second++) run = tick(run, T + second * 1000);
		expect(run).toMatchObject({ phase: 'pret', index: 1 });
	});
});
