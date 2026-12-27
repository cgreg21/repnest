import { describe, expect, it, test } from 'vitest';
import { ACCESSORIES, ACCESSORY_IDS, accessoriesFor } from '../../src/lib/data/accessories.ts';
import { catalog, core, findExercise } from '../../src/lib/data/catalog.ts';
import { CRAFTED, type Crafted } from '../../src/lib/data/types.ts';
import { basisOf } from '../../src/lib/engine/basis.ts';
import { checkExercise } from '../../src/lib/engine/health.ts';
import { MINI_MINUTES, MINI_PLACES, miniSession } from '../../src/lib/engine/mini.ts';
import { painAlternatives } from '../../src/lib/engine/pain.ts';
import { finish } from '../../src/lib/engine/questionnaire.ts';
import { alternatives, craftedOf, isBare, isCrafted, isDuo } from '../../src/lib/engine/select.ts';
import { person, TODAY } from './people.ts';
import { allItems, generate, profileOf } from './program.ts';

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

describe('jamais choisis d’office tant que rien n’est fabriqué', () => {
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

describe('« Je l’ai fabriqué »', () => {
	const objectsOf = (ids: string[]) => new Set(ids.flatMap((id) => craftedOf(findExercise(id)!) ?? []));
	const minis = (made: Crafted[], age = 30) => objectsOf(([1, 2, 3] as const).flatMap((level) => MINI_PLACES.flatMap((place) => MINI_MINUTES.flatMap((minutes) =>
		Array.from({ length: 30 }, (_, attempt) => miniSession(profileOf({ ...person(age), level, made }), core, { place, minutes, day: TODAY, seed: 1, attempt, recent: [], sessions: [] })?.items ?? []).flat().map((item) => item.exerciseId)))));
	const programs = (made: Crafted[]) => objectsOf([1, 2, 3, 4].flatMap((seed) => generate(profileOf({ level: 2, made }), seed)!.sessions.flatMap(allItems).map((item) => item.exerciseId)));

	test('mini-séances : aucun accessoire sans l’avoir dit, puis seulement celui-là', () => {
		expect(minis([])).toEqual(new Set());
		expect(minis(['brique'])).toEqual(new Set(['brique']));
	});
	test('programme : de même', () => {
		expect(programs([])).toEqual(new Set());
		expect(programs(['boudin'])).toEqual(new Set(['boudin']));
	});
	test('avant 16 ans, un poids fabriqué reste écarté', () => {
		const used = minis([...CRAFTED], 14);
		for (const object of ['boudin', 'chevilleres', 'enrouleur'] as const) expect(used).not.toContain(object);
	});
	test('un remplaçant peut alors s’en servir', () => {
		const found = (made: Crafted[]) => core.filter((item) => !isCrafted(item)).flatMap((item) => alternatives(item, core, 600, { made }));
		expect(new Set(found(['boudin']).flatMap((item) => craftedOf(item) ?? []))).toEqual(new Set(['boudin']));
	});
	test('le programme se recalcule, sauf si rien n’a été fabriqué', () => {
		const basis = basisOf(profileOf());
		expect(basisOf(profileOf({ made: [] }))).toBe(basis);
		expect(basisOf(profileOf({ made: ['boudin'] }))).not.toBe(basis);
		expect(basisOf(profileOf({ made: ['boudin', 'balle'] }))).toBe(basisOf(profileOf({ made: ['balle', 'boudin'] })));
	});
	test('refaire le questionnaire garde la liste', () => {
		expect(finish(profileOf({ made: ['boudin'] }), TODAY, 1)?.made).toEqual(['boudin']);
	});
});
