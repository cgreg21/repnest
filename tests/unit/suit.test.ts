import { describe, expect, test } from 'vitest';
import { core as catalog, findExercise } from '../../src/lib/data/catalog.ts';
import type { Exercise } from '../../src/lib/data/types.ts';
import { planCustom } from '../../src/lib/engine/custom.ts';
import { safeExercises } from '../../src/lib/engine/health.ts';
import type { Item } from '../../src/lib/engine/program-types.ts';
import { isAvailable, isDuo, isReady } from '../../src/lib/engine/select.ts';
import { fill, isHeldByEffort, REST, suited, workOf, type Work } from '../../src/lib/engine/suit.ts';
import { random, TODAY } from './people.ts';
import { generate, profileOf, randomProfile } from './program.ts';

const get = (id: string) => findExercise(id)!;
const options = (...ids: string[]) => ids.map((id) => ({ exercise: get(id) }));
const ids = (list: { exercise: Exercise }[]) => list.map(({ exercise }) => exercise.id);
const never = () => false;

describe('choix des mouvements', () => {
	test('le muscle le plus travaillé d’abord, puis les autres ; rien sans rapport', () => {
		const work: Work = new Map([['pectoraux', 6], ['ischios', 3]]);
		expect(ids(suited(options('etirement-mollets', 'ischios-allonge', 'pectoraux-mur', 'etirement-ischios-sol'), work, never)))
			.toEqual(['pectoraux-mur', 'ischios-allonge', 'etirement-ischios-sol']);
	});
	test('un effort tenu n’est pas un étirement, le repos allongé non plus', () => {
		expect(['chaise-yoga', 'guerrier-deux', 'demi-pont'].every((id) => isHeldByEffort(get(id)))).toBe(true);
		expect(['etirement-quadriceps', 'papillon', 'pigeon'].some((id) => isHeldByEffort(get(id)))).toBe(false);
		expect(ids(suited(options('chaise-yoga', 'savasana', 'etirement-quadriceps'), new Map([['quadriceps', 4], ['abdominaux', 9]]), never))).toEqual(['etirement-quadriceps']);
	});
	test('un muscle à peine sollicité attend : pas de poignets après les jambes', () => {
		const work: Work = new Map([['quadriceps', 8], ['fessiers', 6], ['avant-bras', 1]]);
		expect(ids(suited(options('cercles-poignets', 'balancement-jambe', 'fente-ouverture'), work, never))).toEqual(['balancement-jambe', 'fente-ouverture']);
	});
	test('si rien ne sert, tout est rendu', () => {
		expect(ids(suited(options('etirement-mollets', 'papillon'), new Map([['biceps', 4]]), never))).toEqual(['etirement-mollets', 'papillon']);
	});
	test('le travail compte les séries, moins pour les muscles qui aident, et pas la souplesse', () => {
		const item = (exerciseId: string, sets: number, amount: number, unit: Item['unit'] = 'reps') => ({ exerciseId, sets, unit, amount: [amount, amount] as [number, number] });
		const work = workOf([item('squat', 4, 10), item('marche-rapide', 1, 600, 'secondes'), item('papillon', 2, 30, 'secondes')], get);
		expect(work.get('quadriceps')).toBeGreaterThanOrEqual(4);
		expect(work.get('mollets')).toBeGreaterThanOrEqual(5);
		expect([...work.values()].every((value) => value > 0)).toBe(true);
		const helped = get('squat').secondary.find((muscle) => !get('marche-rapide').primary.includes(muscle) && !get('marche-rapide').secondary.includes(muscle));
		if (helped) expect(work.get(helped)).toBeLessThan(4);
	});
	test('le temps qui reste sert à une deuxième série des plus utiles', () => {
		const dose = (exerciseId: string, sets: number): Item => ({ exerciseId, sets, unit: 'secondes', amount: [30, 30], rest: 0, effort: 'leger' });
		const time = ({ sets }: Item) => 30 * sets;
		expect(fill(['a', 'b', 'c'], 130, 2, dose, time).map(({ exerciseId, sets }) => [exerciseId, sets])).toEqual([['a', 2], ['b', 2]]);
		expect(fill(['a', 'b', 'c'], 130, 3, dose, time).map(({ sets }) => sets)).toEqual([2, 1, 1]);
		expect(fill(['a'], 20, 3, dose, time)).toEqual([]);
	});
});

/** Mouvements de souplesse d'un bloc qui ne servent à aucun muscle travaillé. */
const useless = (block: readonly Item[], worked: Work) =>
	block.map(({ exerciseId }) => get(exerciseId)).filter((item) => item.category === 'mobilite' && !REST.includes(item.id) && !item.primary.some((muscle) => worked.has(muscle)));

test('programmes au hasard : l’échauffement et les étirements suivent les muscles de chaque séance', { timeout: 60_000 }, () => {
	const failures: string[] = [];
	let [sessions, asked, stretched, ready, moved, effort, calm] = [0, 0, 0, 0, 0, 0, 0];
	for (let seed = 1; seed <= 420; seed++) {
		const profile = randomProfile(random(seed));
		// Pendant une grossesse, la liste des exercices sûrs change d'une semaine à l'autre.
		if (profile.health.conditions.some((item) => item === 'grossesse' || item === 'post-partum')) continue;
		const built = generate(profile, seed);
		if (!built) continue;
		// Une fois au début, une fois à la fin : l'âge ne change la liste que d'un an.
		const [start, end] = [built.sessions[0]!, built.sessions.at(-1)!].map(({ date }) => new Set(safeExercises(catalog, { ...profile, health: { ...profile.health, answeredOn: date } }, date).map(({ exercise }) => exercise)));
		const safe = [...start!].filter((item) => end!.has(item) && item.category === 'mobilite' && item.level <= profile.level && !isDuo(item) && !REST.includes(item.id) && !isHeldByEffort(item));
		for (const session of built.sessions) {
			const items = [...session.tests, ...session.main];
			const worked = workOf(items, get);
			if (worked.size === 0) continue;
			sessions++;
			const taken = new Set(items.map(({ exerciseId }) => exerciseId));
			const mine = safe.filter((item) => !taken.has(item.id) && isReady(item, profile) && isAvailable(item, { equipment: profile.equipment, places: [session.place] }));
			const [most] = [...worked].sort((a, b) => b[1] - a[1])[0]!;
			for (const [name, held] of [['warmup', false], ['cooldown', true]] as const) {
				const fitting = mine.filter((item) => (item.measure !== 'repetitions') === held);
				const lost = useless(session[name], worked);
				// Un seul, quand aucun mouvement utile ne tient dans le temps. Plusieurs, seulement s'il n'en existe pas.
				if (lost.length > 1 && fitting.some((item) => item.primary.some((muscle) => worked.has(muscle)))) {
					failures.push(`graine ${seed} ${session.id} ${name} : ${lost.map(({ id }) => id)}`);
				}
				if (fitting.some((item) => item.primary.includes(most))) {
					const served = session[name].some(({ exerciseId }) => get(exerciseId).category === 'mobilite' && get(exerciseId).primary.includes(most));
					if (held) [asked, stretched] = [asked + 1, stretched + Number(served)];
					else [ready, moved] = [ready + 1, moved + Number(served)];
				}
			}
			const held = session.cooldown.map(({ exerciseId }) => get(exerciseId)).filter((item) => item.category === 'mobilite');
			calm += held.length;
			effort += held.filter(isHeldByEffort).length;
		}
	}
	expect(failures.slice(0, 5)).toEqual([]);
	expect(sessions).toBeGreaterThan(10_000);
	expect(stretched / asked).toBeGreaterThan(0.98);
	expect(moved / ready).toBeGreaterThan(0.98);
	expect(effort / calm).toBeLessThan(0.01);
});

test('séance composée : mêmes règles', () => {
	const profile = profileOf({ level: 2 });
	const compose = (...list: string[]) => {
		const { content } = planCustom({ items: list.map((exerciseId) => ({ exerciseId })) }, profile, catalog, TODAY);
		const worked = workOf(content.main, get);
		expect([...useless(content.warmup, worked), ...useless(content.cooldown, worked)].map(({ id }) => id), list.join()).toEqual([]);
		return content.cooldown.flatMap(({ exerciseId }) => get(exerciseId).primary);
	};
	expect(compose('pompe', 'dips-chaise')).toContain('triceps');
	expect(compose('squat', 'fente-arriere')).toContain('quadriceps');
});
