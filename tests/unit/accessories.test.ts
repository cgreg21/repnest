import { describe, expect, it } from 'vitest';
import { ACCESSORIES, ACCESSORY_IDS, accessoriesFor, fitsAccessory, weightOf } from '../../src/lib/data/accessories.ts';
import { core, findExercise } from '../../src/lib/data/catalog.ts';
import { checkExercise } from '../../src/lib/engine/health.ts';
import { enAccessories } from '../../src/lib/i18n/en-accessories.ts';
import { esAccessories } from '../../src/lib/i18n/es-accessories.ts';
import { frAccessories } from '../../src/lib/i18n/fr-accessories.ts';
import { person, TODAY } from './people.ts';

describe.each(ACCESSORY_IDS)('accessoire %s', (id) => {
	const { loaded, exercises = [], props = [] } = ACCESSORIES[id];
	const mine = core.filter((exercise) => fitsAccessory(id, exercise));

	it('sert à au moins un exercice, et chaque exercice cité existe', () => {
		expect(mine.length).toBeGreaterThan(0);
		for (const one of exercises) expect(findExercise(one), one).toBeDefined();
		for (const prop of props) expect(core.some((exercise) => exercise.props.includes(prop)), prop).toBe(true);
	});
	it('un poids maison ne mène à aucun exercice avant 16 ans, le reste est ouvert à 14 ans', () => {
		const allowed = mine.filter((exercise) => checkExercise(exercise, person(14), TODAY).status !== 'interdit');
		if (loaded) expect(allowed.map((exercise) => exercise.id)).toEqual([]);
		else expect(allowed.length).toBeGreaterThan(0);
	});
	it('se fabrique en peu d’étapes, avec un contrôle avant usage', () => {
		for (const { items } of [frAccessories, enAccessories, esAccessories]) {
			const { materials, steps, check } = items[id];
			expect(materials.length).toBeGreaterThan(0);
			expect(steps.length).toBeGreaterThanOrEqual(3);
			expect(steps.length).toBeLessThanOrEqual(6);
			expect(check.length).toBeGreaterThanOrEqual(2);
			for (const list of [materials, steps, check]) expect(new Set(list).size).toBe(list.length);
			expect([materials, steps, check].map((list) => list.length)).toEqual([frAccessories.items[id].materials, frAccessories.items[id].steps, frAccessories.items[id].check].map((list) => list.length));
		}
	});
});

it('un litre d’eau pèse un kilo, le sable plus, le riz moins', () => {
	expect([weightOf(1, 'eau'), weightOf(1.5, 'eau'), weightOf(5, 'eau')]).toEqual([1, 1.5, 5]);
	expect(weightOf(1, 'sable')).toBeGreaterThan(1);
	expect(weightOf(1, 'riz')).toBeLessThan(1);
});
it('la fiche d’un exercice propose le bon accessoire', () => {
	expect(accessoriesFor(findExercise('curl-bouteilles')!)).toEqual(['bouteilles']);
	expect(accessoriesFor(findExercise('squat-sac')!)).toEqual(['sac']);
	expect(accessoriesFor(findExercise('fente-glissee')!)).toEqual(['glisseurs']);
	expect(accessoriesFor(findExercise('squat')!)).toEqual([]);
});
