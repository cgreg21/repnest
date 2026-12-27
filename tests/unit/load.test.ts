import { describe, expect, test } from 'vitest';
import { catalog, findExercise } from '../../src/lib/data/catalog.ts';
import { assess } from '../../src/lib/engine/assess.ts';
import { isLoaded } from '../../src/lib/engine/dose.ts';
import { checkExercise } from '../../src/lib/engine/health.ts';
import { loadOf, LOADS, suggestLoad } from '../../src/lib/engine/load.ts';
import { isMakeshift } from '../../src/lib/engine/select.ts';
import type { Item } from '../../src/lib/engine/program-types.ts';
import type { Profile } from '../../src/lib/engine/types.ts';
import { loadIn } from '../../src/lib/units.ts';
import { born, person, random, TODAY } from './people.ts';
import { profileOf, randomProfile } from './program.ts';

const loaded = catalog.filter((exercise) => loadOf(exercise));
const itemOf = (id: string, extra: Partial<Item> = {}): Item => ({
	exerciseId: id, sets: 3, unit: findExercise(id)!.measure === 'repetitions' ? 'reps' : 'secondes', amount: [10, 15], rest: 60, reserve: 2, ...extra
});
const kilos = (id: string, extra: Partial<Profile> = {}, item: Partial<Item> = {}) =>
	suggestLoad(findExercise(id)!, itemOf(id, item), profileOf({ sex: 'homme', weight: 80, level: 1, ...extra }), TODAY, 'metrique')?.load ?? 0;

describe('poids proposés', () => {
	test('chaque exercice avec charge a son repère, et une prise qui va avec son matériel', () => {
		expect(loaded.map(({ id }) => id)).toEqual(catalog.filter(isLoaded).map(({ id }) => id));
		expect(Object.keys(LOADS).filter((id) => !findExercise(id))).toEqual([]);
		for (const exercise of loaded) {
			const { id, equipment } = exercise;
			const hold = loadOf(exercise)![2];
			const needed = ({ un: 'halteres', deux: 'halteres', kettlebell: 'kettlebell', barre: 'barre-banc', machine: 'machines' } as const)[hold as 'un'];
			if (needed) expect(equipment, id).toContain(needed);
			else {
				expect(equipment, id).toEqual([]);
				// Rien ne remplace un poids aux chevilles : il sert même à qui a des haltères.
				expect(isMakeshift(exercise) || exercise.props.includes('chevilleres'), id).toBe(true);
			}
		}
	});

	test('des poids connus, calculés à la main', () => {
		// 56 kg une fois × 0,85, pour 12 répétitions possibles : 34 kg, donc 32,5 kg sur la barre.
		expect(kilos('developpe-couche')).toBe(32.5);
		// 15 × 0,85 / 1,4 = 9,1 kg.
		expect(kilos('squat-goblet')).toBe(9);
		expect(kilos('squat-goblet', { sex: 'femme', weight: 60 })).toBe(6);
	});

	test('plus lourd avec le niveau et le poids du corps, plus léger avec l’âge et les répétitions', () => {
		for (const { id } of loaded) {
			for (const sex of ['homme', 'femme', 'neutre'] as const) {
				const rising = (list: number[]) => expect(list, `${id} ${sex} ${list}`).toEqual([...list].sort((a, b) => a - b));
				rising([1, 2, 3].map((level) => kilos(id, { sex, level: level as 1 | 2 | 3 })));
				rising([40, 55, 70, 85, 100, 200].map((weight) => kilos(id, { sex, weight })));
				rising([85, 75, 65, 55, 45, 30].map((age) => kilos(id, { sex, birth: born(age) })));
				rising([20, 15, 10, 5].map((reps) => kilos(id, { sex }, { amount: [reps, reps] })));
			}
		}
	});

	test('600 personnes au hasard : jamais avant 16 ans ni pour un exercice écarté, et toujours un poids qui existe', () => {
		let count = 0;
		for (let seed = 1; seed <= 600; seed++) {
			const r = random(seed);
			const profile = { ...randomProfile(r), ...(r.next() < 0.5 ? { weight: r.pick([35, 60, 90, 180]) } : {}) };
			const { loads, age } = assess(profile, TODAY);
			for (const system of ['metrique', 'imperial'] as const) {
				const exercise = r.pick(loaded);
				const found = suggestLoad(exercise, itemOf(exercise.id), profile, TODAY, system);
				if (!found) continue;
				count++;
				const label = `graine ${seed} ${exercise.id} ${found.load}`;
				expect(loads, label).not.toBe('aucune');
				expect(checkExercise(exercise, profile, TODAY).status, label).not.toBe('interdit');
				const shown = loadIn(found.load, system);
				expect(shown > 0 && Number.isInteger(shown * 2), label).toBe(true);
				// Ado : jamais d'invitation à donner son poids.
				if (age < 18 || profile.weight) expect(found.rough, label).toBeUndefined();
				else expect(found.rough, label).toBe(true);
			}
		}
		expect(count).toBeGreaterThan(150);
	});

	test('charges légères quand la santé le demande, rien pour une série de préparation', () => {
		const careful = { health: person(30, ['hypertension']).health };
		expect(kilos('developpe-machine', careful)).toBeLessThan(kilos('developpe-machine'));
		expect(kilos('squat-goblet', { birth: born(16) })).toBeLessThan(kilos('squat-goblet', { birth: born(20) }));
		expect(kilos('squat-goblet', { birth: born(15) })).toBe(0);
		expect(kilos('squat-goblet', {}, { ramp: true })).toBe(0);
	});
});
