import { describe, expect, it, test } from 'vitest';
import { ACCESSORIES, ACCESSORY_IDS, accessoriesFor } from '../../src/lib/data/accessories.ts';
import { catalog, core, findExercise } from '../../src/lib/data/catalog.ts';
import { CRAFTED } from '../../src/lib/data/types.ts';
import { checkExercise } from '../../src/lib/engine/health.ts';
import { painAlternatives } from '../../src/lib/engine/pain.ts';
import { alternatives, craftedOf, isBare, isCrafted, isDuo } from '../../src/lib/engine/select.ts';
import { person, TODAY } from './people.ts';
import { profileOf } from './program.ts';

const crafted = catalog.filter(isCrafted);

describe('exercices avec un accessoire à fabriquer', () => {
	it.each(CRAFTED)('« %s » a sa page de fabrication, et la fiche de chaque exercice y mène', (object) => {
		const mine = crafted.filter((item) => craftedOf(item) === object);
		expect(mine.length).toBeGreaterThan(0);
		const [accessory] = ACCESSORY_IDS.filter((id) => ACCESSORIES[id].props?.includes(object));
		expect(accessory).toBeDefined();
		for (const item of mine) {
			expect(accessoriesFor(item), item.id).toContain(accessory);
			expect(item.equipment, item.id).toEqual([]);
			expect(item.strains.includes('charge'), item.id).toBe(ACCESSORIES[accessory!].loaded === true);
		}
	});
	test('leur version plus facile existe et se fait sans rien fabriquer', () => {
		for (const { id, easierId } of crafted) if (easierId) expect(isCrafted(findExercise(easierId)!), id).toBe(false);
	});
	test('un poids maison est refusé avant 16 ans et pendant la grossesse', () => {
		const pregnant = person(30, ['grossesse'], { 'grossesse-semaine': '2026-05-01' }, { clearedOn: TODAY });
		const loaded = crafted.filter((item) => item.strains.includes('charge'));
		expect(loaded.length).toBeGreaterThan(10);
		for (const item of loaded) for (const who of [person(15), pregnant]) expect(checkExercise(item, who, TODAY).status, item.id).toBe('interdit');
	});
});

describe('jamais choisis d’office', () => {
	const all = profileOf({ level: 3, places: ['maison', 'exterieur', 'salle', 'travail'] });
	test('ni « sans matériel », ni variante conseillée d’un autre exercice', () => {
		expect(crafted.filter(isBare)).toEqual([]);
		for (const item of catalog) if (!isCrafted(item)) expect([item.easierId, item.harderId].filter((id) => id && isCrafted(findExercise(id)!)), item.id).toEqual([]);
	});
	test('un remplaçant ne demande jamais un autre objet que celui qu’on a en main', () => {
		for (const item of core) {
			const others = [
				...alternatives(item, core, 600),
				...painAlternatives(item, 'poignet', { profile: all, catalog: core, place: 'maison', day: TODAY, taken: [] }, 600)
			];
			expect(others.filter((other) => isCrafted(other) && craftedOf(other) !== craftedOf(item)).map(({ id }) => id), item.id).toEqual([]);
		}
	});
	test('ni exercice à deux', () => expect(crafted.filter(isDuo)).toEqual([]));
});
