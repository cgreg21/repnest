import { describe, expect, test } from 'vitest';
import { catalog, findExercise } from '../../src/lib/data/catalog.ts';
import { FLOW_AREAS, FLOWS, flows, isEffortFlow } from '../../src/lib/data/flows.ts';
import { OBJECT_FLOWS } from '../../src/lib/data/flows-objets.ts';
import { FLOW_GEAR } from '../../src/lib/data/flows-muscu.ts';
import { CRAFTED, type Crafted } from '../../src/lib/data/types.ts';
import { assess } from '../../src/lib/engine/assess.ts';
import { FLOW_PLACES, flowsFor, positionOf, type Flow } from '../../src/lib/engine/flow.ts';
import { checkExercise } from '../../src/lib/engine/health.ts';
import { act, clock, current, startRun, tally, tick, toLogs, type Run } from '../../src/lib/engine/player.ts';
import { isAvailable } from '../../src/lib/engine/select.ts';
import { ADAPTED, EQUIPMENT } from '../../src/lib/engine/types.ts';
import { person, random, TODAY } from './people.ts';
import { profileOf, randomProfile } from './program.ts';

const get = (id: string) => findExercise(id)!;
const T = 1_800_000_000_000;
const start = (flow: Flow): Run =>
	startRun('p', { kind: 'mini', place: 'maison', date: TODAY, minutes: flow.minutes, flow: 'dos' },
		{ warmup: flow.items, tests: [], main: [], cooldown: [] }, { find: findExercise, logs: [], longest: 60 }, TODAY, T);
const versionOf = (id: string, minutes = 10) => flowsFor(profileOf(), catalog, TODAY).find((item) => item.id === id)!.versions.find((item) => item.minutes === minutes)!;

/** Un sol mou est trop difficile pour un débutant : cette séance commence au niveau 2. */
const fits = (id: string, level: number) => id !== 'avec-carre' || level >= 2;

describe('données des enchaînements', () => {
	const poses = FLOWS.filter((id) => flows[id].kind !== 'muscu');
	const strength = FLOWS.filter((id) => flows[id].kind === 'muscu');
	test('des noms de séances uniques, et une partie du corps pour chaque séance de musculation', () => {
		expect(new Set(FLOWS).size).toBe(FLOWS.length);
		for (const id of strength) expect(FLOW_AREAS, id).toContain(flows[id].area);
		for (const area of FLOW_AREAS) expect(strength.filter((id) => flows[id].area === area).length, area).toBeGreaterThanOrEqual(4);
	});
	test.each(strength)('%s : exercices connus, avec toujours une solution sans matériel', (id) => {
		const { steps, close } = flows[id];
		for (const ids of [...steps.map((step) => step.ids), close]) {
			for (const one of ids) expect(findExercise(one), one).toBeDefined();
			expect(new Set(ids).size, ids.join()).toBe(ids.length);
			if (!(id in FLOW_GEAR)) expect(ids.some((one) => get(one).equipment.length === 0), ids.join()).toBe(true);
			for (const one of ids) expect(get(one).impact, one).toBe('faible');
		}
	});
	test.each(poses)('%s : exercices connus, sans matériel, à la maison, dans l’ordre des positions', (id) => {
		const { positions, steps, close } = flows[id];
		let at = 0;
		for (const ids of [...steps.map((step) => step.ids), close]) {
			for (const one of ids) {
				const exercise = findExercise(one);
				expect(exercise, one).toBeDefined();
				expect(exercise!.equipment.filter((item) => !flows[id].duo || item !== 'partenaire'), one).toEqual([]);
				expect(exercise!.places, one).toContain('maison');
			}
			// Un saut a toujours une version sans saut derrière lui.
			expect(get(ids.at(-1)!).impact, ids.join()).toBe('faible');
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
			const full = { level, equipment: [...EQUIPMENT], places: ['salle' as const], made: [...CRAFTED] };
			const bare = flowsFor(profileOf({ level, equipment: ['partenaire'], made: [...CRAFTED] }), catalog, TODAY);
			const choices = flowsFor(profileOf(full), catalog, TODAY);
			expect(choices.map(({ id }) => id)).toEqual(FLOWS.filter((id) => fits(id, level)));
			// Sans rien acheter, il ne manque que les séances d'un matériel précis.
			expect(bare.map(({ id }) => id)).toEqual(FLOWS.filter((id) => !(id in FLOW_GEAR) && fits(id, level)));
			for (const { id, versions, replaced, removed } of [...choices, ...bare]) {
				expect(versions.map(({ minutes }) => minutes), `${id} ${level}`).toEqual(expect.arrayContaining([10, 20]));
				expect([replaced, removed], id).toEqual([0, 0]);
			}
		}
	});
	test.each(OBJECT_FLOWS)('%s : seulement avec son objet, qui sert au moins deux fois', (id) => {
		const object = flows[id].object!;
		const crafted = (CRAFTED as readonly string[]).includes(object);
		const ids = (made: Crafted[]) => flowsFor(profileOf({ level: 2, made }), catalog, TODAY).map((item) => item.id);
		expect(ids([]).includes(id)).toBe(!crafted);
		if (crafted) expect(ids([object as Crafted])).toContain(id);
		for (const level of [1, 2, 3] as const) {
			// Depuis la page de l'accessoire, la séance se montre avant même de le fabriquer.
			const [choice] = flowsFor(profileOf({ level }), catalog, TODAY, undefined, id);
			expect(choice !== undefined).toBe(fits(id, level));
			const versions = choice?.versions ?? [];
			for (const { items, minutes } of versions) {
				expect(items.filter(({ exerciseId }) => get(exerciseId).props.includes(object)).length, `${minutes} min, niveau ${level}`).toBeGreaterThanOrEqual(2);
			}
		}
	});
	test('avant 16 ans : aucune séance avec un objet qui sert de poids', () => {
		const ids = flowsFor(profileOf({ ...person(14), level: 3, made: [...CRAFTED] }), catalog, TODAY).map(({ id }) => id);
		for (const id of ['avec-sac', 'avec-bouteilles', 'avec-boudin', 'avec-chevilleres'] as const) expect(ids).not.toContain(id);
		expect(ids).toContain('avec-echelle');
	});
	test('en fauteuil, sans les jambes : seulement assis, jusqu’à 30 minutes', () => {
		const profile = profileOf(person(40, ['fauteuil'], { 'jambes-actives': false, moelle: false }, { clearedOn: TODAY }));
		const choices = flowsFor(profile, catalog, TODAY);
		expect(choices.map(({ id }) => id)).toEqual(expect.arrayContaining(['yoga-chaise', 'epaules', 'renfo-assis', 'cardio-assis', 'dos-assis', 'buste-assis', 'rythme-assis', 'boxe-chaise', 'haut-assis', 'biceps']));
		for (const { versions } of choices) {
			expect(versions.length).toBeGreaterThan(0);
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
			for (const { id, versions } of flowsFor(profileOf({ level }), catalog, TODAY).filter((item) => ['renfo', 'cardio'].includes(flows[item.id].kind))) {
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
					}
				}
			}
		}
		const long = versionOf('abdos', 30).items;
		expect(Math.max(...long.map(({ sets }) => sets))).toBe(3);
	});
	test('musculation : le matériel du lieu, des séries plus nombreuses et plus de repos', () => {
		for (const place of FLOW_PLACES) {
			for (const equipment of [[], ['elastiques'], ['halteres'], [...EQUIPMENT]] as const) {
				const profile = profileOf({ level: 2, equipment: [...equipment], places: ['maison', 'salle'] });
				for (const { id, versions } of flowsFor(profile, catalog, TODAY, place).filter((item) => flows[item.id].kind === 'muscu')) {
					for (const { minutes, items } of versions) {
						const label = `${id} ${minutes} ${place} ${equipment}`;
						const planned = new Set(flows[id].steps.filter((step) => step.effort).flatMap((step) => step.ids));
						const efforts = items.filter(({ exerciseId, rest }) => planned.has(exerciseId) && rest > 0);
						expect(efforts.length, label).toBeGreaterThanOrEqual(4);
						for (const { rest, sets } of efforts) {
							expect(rest, label).toBeGreaterThanOrEqual(40);
							expect(sets, label).toBeLessThanOrEqual(4);
						}
						for (const { exerciseId } of items) expect(isAvailable(get(exerciseId), { equipment: profile.equipment, places: [place] }), `${label} ${exerciseId}`).toBe(true);
					}
				}
			}
		}
		const first = (place: 'maison' | 'salle') => flowsFor(profileOf({ equipment: ['halteres', 'machines'], places: ['maison', 'salle'] }), catalog, TODAY, place, 'pectoraux')[0]!.versions[0]!.items.map(({ exerciseId }) => exerciseId);
		expect(first('salle')).toContain('developpe-machine');
		expect(first('maison')).toContain('developpe-sol-halteres');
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
