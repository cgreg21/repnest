import { describe, expect, test } from 'vitest';
import { catalog, findExercise } from '../../src/lib/data/catalog.ts';
import { assess } from '../../src/lib/engine/assess.ts';
import { CUSTOM_ITEMS, planCustom } from '../../src/lib/engine/custom.ts';
import { checkExercise } from '../../src/lib/engine/health.ts';
import { act, startRun, toLogs, toRunItem } from '../../src/lib/engine/player.ts';
import type { Log } from '../../src/lib/engine/program-types.ts';
import { isAvailable } from '../../src/lib/engine/select.ts';
import { person, random, TODAY } from './people.ts';
import { profileOf, randomProfile } from './program.ts';

const fit = profileOf({ level: 3, goal: 'force', places: ['maison', 'salle'], equipment: ['halteres', 'barre-banc'] });
const plan = (items: { exerciseId: string; sets?: number; amount?: number }[], profile = fit) => planCustom({ items }, profile, catalog, TODAY, 14);

describe('séance composée', () => {
	test('400 personnes, exercices au hasard et réglages absurdes : jamais rien d’interdit, toujours dans les bornes', () => {
		let [kept, dropped, around] = [0, 0, 0];
		for (let seed = 1; seed <= 400; seed++) {
			const r = random(seed);
			const profile = randomProfile(r);
			const blocked = assess(profile, TODAY).blocks.length > 0;
			const ids = new Set(Array.from({ length: CUSTOM_ITEMS }, () => r.pick(catalog).id));
			const items = [...ids].map((exerciseId) => ({ exerciseId, ...(r.next() < 0.5 ? { sets: r.pick([0, 1, 3, 40]) } : {}), ...(r.next() < 0.5 ? { amount: r.pick([0, 1, 7, 33, 5000]) } : {}) }));
			const built = planCustom({ items }, profile, catalog, TODAY, r.pick([1, 9, 20]));
			if (blocked) {
				expect(built).toMatchObject({ rows: [], minutes: 0, content: { warmup: [], main: [], cooldown: [] } });
				continue;
			}
			expect(built.rows.length + built.dropped.length).toBe(items.length);
			kept += built.rows.length;
			dropped += built.dropped.length;
			const { warmup, main, cooldown } = built.content;
			for (const { exerciseId } of [...warmup, ...main, ...cooldown]) expect(checkExercise(findExercise(exerciseId)!, profile, TODAY).status, `graine ${seed} ${exerciseId}`).not.toBe('interdit');
			for (const { exerciseId } of [...warmup, ...cooldown]) {
				if (!main.some((item) => item.exerciseId === exerciseId)) expect(isAvailable(findExercise(exerciseId)!, profile)).toBe(true);
			}
			for (const { item, bounds, exercise } of built.rows) {
				const label = `graine ${seed} ${exercise.id}`;
				expect(bounds.amount.min, label).toBeLessThanOrEqual(bounds.amount.max);
				expect(item.sets >= bounds.sets.min && item.sets <= bounds.sets.max, label).toBe(true);
				expect(item.amount[0] >= bounds.amount.min && item.amount[1] <= bounds.amount.max, `${label} ${item.amount} ${JSON.stringify(bounds.amount)}`).toBe(true);
			}
			if (warmup.length > 0 && cooldown.length > 0) around++;
		}
		expect(kept).toBeGreaterThan(800);
		expect(dropped).toBeGreaterThan(300);
		expect(around).toBeGreaterThan(150);
	}, 20_000);

	test('sans réglage, le dosage conseillé ; avec un nombre, ce nombre', () => {
		const [free, set] = plan([{ exerciseId: 'squat-goblet' }, { exerciseId: 'pompe', sets: 5, amount: 12 }]).rows;
		expect(free!.item).toEqual(free!.advice);
		expect(set!.item).toMatchObject({ sets: 5, amount: [12, 12], reserve: set!.advice.reserve });
	});
	test('à 16 ans, on ne peut pas choisir une série courte et lourde', () => {
		const teen = { ...fit, ...person(16) };
		const [row] = plan([{ exerciseId: 'squat-goblet', amount: 1 }], teen).rows;
		expect(row!.item.amount[0]).toBeGreaterThanOrEqual(12);
		expect(plan([{ exerciseId: 'squat-goblet', amount: 1 }]).rows[0]!.item.amount[0]).toBe(5);
	});
	test('l’échauffement prépare la charge, et une séance de souplesse n’en a pas besoin', () => {
		const { warmup, cooldown } = plan([{ exerciseId: 'squat-goblet' }, { exerciseId: 'pompe' }]).content;
		expect(warmup.length).toBeGreaterThan(2);
		expect(warmup.at(-1)).toMatchObject({ exerciseId: 'squat-goblet', ramp: true });
		expect(cooldown.length).toBeGreaterThan(0);
		const ids = [...warmup.slice(0, -1), ...cooldown].map(({ exerciseId }) => exerciseId);
		expect(new Set(ids).size).toBe(ids.length);
		expect(plan([{ exerciseId: 'etirement-mollets' }]).content).toMatchObject({ warmup: [], cooldown: [] });
	});
	test('la dernière charge revient, même avec un nombre de répétitions fixe', () => {
		const { item, exercise } = plan([{ exerciseId: 'squat-goblet', amount: 9 }]).rows[0]!;
		const log: Log = { profileId: 'p', programId: 'x', sessionId: 'y', exerciseId: 'squat-goblet', date: TODAY, unit: 'reps', sets: [{ amount: 9, load: 14 }], rating: 'bien' };
		expect(toRunItem('main', item, exercise, { find: findExercise, logs: [log], longest: 60 })).toMatchObject({ goal: 9, load: 14 });
	});
	test('l’historique garde les séries, sans l’échauffement', () => {
		const { content } = plan([{ exerciseId: 'pompe', sets: 1 }]);
		let run = startRun('p', { kind: 'perso', customId: 'c1', name: 'Force' }, { ...content, warmup: content.warmup.slice(0, 1), cooldown: [] }, { find: findExercise, logs: [], longest: 60 }, TODAY, 1);
		run = act(act(run, { type: 'passer' }, 2), { type: 'fait', amount: 11 }, 3);
		expect(run.phase).toBe('fin');
		expect(toLogs(run, 'bien', TODAY)).toMatchObject([{ programId: 'perso', sessionId: 'c1', exerciseId: 'pompe', sets: [{ amount: 11 }] }]);
	});
});
