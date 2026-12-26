import { describe, expect, it } from 'vitest';
import { catalog, findExercise } from '../../src/lib/data/catalog.ts';
import { exerciseSchema, exerciseTextSchema } from '../../src/lib/data/schema.ts';
import { MAIN_PATTERNS, type Exercise } from '../../src/lib/data/types.ts';
import { ageOn } from '../../src/lib/engine/dates.ts';
import { assess } from '../../src/lib/engine/assess.ts';
import { checkExercise, safeExercises } from '../../src/lib/engine/health.ts';
import { alternatives, isAvailable, traitsOf } from '../../src/lib/engine/select.ts';
import { EQUIPMENT, LOADED, PLACES } from '../../src/lib/engine/types.ts';
import { frCatalog } from '../../src/lib/i18n/fr-catalog.ts';
import { drawFigure } from '../../src/lib/silhouette/render.ts';
import { buildSkeleton, endPose } from '../../src/lib/silhouette/skeleton.ts';
import { person, random, randomPerson, TODAY } from './people.ts';

const texts = frCatalog.exercises;
const all = [...catalog];
/** Douce pour les articulations : ni choc, ni charge, ni appui ou amplitude contraignante. */
const HARD = [
	'charge', 'charge-axiale', 'genou-profond', 'hanche-profonde', 'appui-mains', 'appui-genoux',
	'epaule-etiree', 'suspension', 'bras-leves', 'coude', 'torsion', 'enroulement', 'nuque'
];
const gentle = (item: Exercise) =>
	item.impact === 'faible' && item.intensity === 'legere' && !item.strains.some((s) => HARD.includes(s));

describe('contenu du catalogue', () => {
	it('atteint les minimums demandés, sans compter deux fois les exercices de bureau', () => {
		const count = (test: (item: Exercise) => boolean) => all.filter(test).length;
		const own = (category: string) => count((item) => item.category === category && !item.discreet);
		expect(all.length).toBeGreaterThanOrEqual(120);
		expect(own('musculation')).toBeGreaterThanOrEqual(45);
		expect(own('renforcement')).toBeGreaterThanOrEqual(35);
		expect(own('cardio')).toBeGreaterThanOrEqual(15);
		expect(own('mobilite')).toBeGreaterThanOrEqual(15);
		expect(count((item) => item.discreet)).toBeGreaterThanOrEqual(10);
	});

	it('donne un identifiant et un nom uniques à chaque exercice', () => {
		expect(new Set(all.map((item) => item.id)).size).toBe(all.length);
		expect(new Set(all.map((item) => texts[item.id]?.name)).size).toBe(all.length);
		expect(Object.keys(texts).sort()).toEqual(all.map((item) => item.id).sort());
	});

	it.each(MAIN_PATTERNS)('« %s » existe sans matériel et en version douce', (pattern) => {
		const items = all.filter((item) => item.pattern === pattern && item.equipment.length === 0);
		expect(items.length).toBeGreaterThan(0);
		expect(items.filter(gentle).map((item) => item.id)).not.toEqual([]);
	});
});

describe.each(all)('$id', (item) => {
	it('a des données et des textes valides', () => {
		expect(() => exerciseSchema.parse(item)).not.toThrow();
		expect(() => exerciseTextSchema.parse(texts[item.id])).not.toThrow();
		expect(item.primary.filter((muscle) => item.secondary.includes(muscle))).toEqual([]);
	});

	it('a des variantes valides, de difficulté cohérente', () => {
		const [easier, harder] = [findExercise(item.easierId), findExercise(item.harderId)];
		if (item.easierId) expect(easier, item.easierId).toBeDefined();
		if (item.harderId) expect(harder, item.harderId).toBeDefined();
		expect([item.easierId, item.harderId]).not.toContain(item.id);
		if (easier) expect(easier.level, easier.id).toBeLessThanOrEqual(item.level);
		if (harder) expect(harder.level, harder.id).toBeGreaterThanOrEqual(item.level);
	});

	it('déclare ses contraintes de sécurité', () => {
		const { strains, equipment, props, discreet, illustration } = item;
		if (equipment.some((name) => LOADED.includes(name))) expect(strains).toContain('charge');
		if (strains.includes('charge')) expect(item.minAge).toBeGreaterThanOrEqual(16);
		if (discreet) {
			expect(equipment).toEqual([]);
			expect(props).not.toContain('tapis');
			expect(item.places).toContain('travail');
			expect(item.intensity).toBe('legere');
			expect(item.impact).toBe('faible');
		}
		// Le matériel dessiné est annoncé.
		const drawn = new Set(illustration.gear?.map((gear) => gear.type));
		if (drawn.has('elastique')) expect(equipment.includes('elastiques') || props.includes('serviette')).toBe(true);
		if (drawn.has('halteres')) expect(equipment).toContain('halteres');
		if (drawn.has('kettlebell')) expect(equipment).toContain('kettlebell');
		if (drawn.has('barre')) expect(equipment).toContain('barre-banc');
		if (drawn.has('barre-fixe')) expect(equipment).toContain('barre-traction');
		if (drawn.has('mur')) expect(props).toContain('mur');
		if (drawn.has('chaise')) expect(props).toContain('chaise');
		if (drawn.has('tapis')) expect(props).toContain('tapis');
		if (drawn.has('poulie') || drawn.has('levier') || drawn.has('presse')) expect(equipment).toContain('machines');
	});

	it('se dessine pour chaque silhouette, départ et arrivée distincts', () => {
		const { illustration, primary, secondary } = item;
		const end = endPose(illustration);
		expect(end).toBeGreaterThan(0);
		for (const sex of ['femme', 'homme'] as const) {
			for (const pose of illustration.poses) {
				const layers = drawFigure(buildSkeleton(pose, illustration.view, sex), sex, illustration.gear, { primary, secondary });
				expect(layers.map((layer) => layer.d).join('')).not.toMatch(/NaN|undefined|Infinity/);
			}
		}
	});
});

describe('catalogue et santé', () => {
	const ids = (who: Parameters<typeof safeExercises>[1]) =>
		safeExercises(all, who, TODAY).map(({ exercise }) => exercise.id);

	it('écarte les exercices attendus', () => {
		expect(ids(person(30, ['genou']))).not.toContain('squat');
		expect(ids(person(30, ['genou']))).toContain('assis-debout');
		expect(ids(person(30, ['epaule']))).not.toContain('traction');
		expect(ids(person(30, ['hernie'], { 'dos-alerte': false }))).not.toContain('souleve-de-terre');
		expect(ids(person(30, ['hypertension'], { 'hypertension-stable': true }))).not.toContain('course');
		expect(ids(person(14))).not.toContain('curl-halteres');
		expect(ids(person(14))).toContain('traction');
	});

	it.each(['lombaires', 'hernie', 'cervicales', 'epaule', 'coude', 'poignet', 'hanche', 'genou', 'cheville'] as const)(
		'« %s » laisse de quoi composer une séance sans matériel',
		(joint) => {
			const list = safeExercises(all, person(40, [joint], { 'dos-alerte': false }), TODAY)
				.map(({ exercise }) => exercise)
				.filter((item) => isAvailable(item, { equipment: [], places: ['maison'] }));
			expect(new Set(list.map((item) => item.pattern)).size).toBeGreaterThanOrEqual(6);
			expect(list.length).toBeGreaterThanOrEqual(20);
		}
	);

	it('la grossesse et le post-partum gardent une vraie sélection', () => {
		const pregnant = person(30, ['grossesse'], { 'grossesse-semaine': '2026-05-01' }, { clearedOn: TODAY });
		expect(assess(pregnant, TODAY).blocks).toEqual([]);
		expect(ids(pregnant).length).toBeGreaterThanOrEqual(12);
		expect(ids(pregnant)).not.toContain('pont-fessier');
	});

	it('ne propose jamais, sur 2 000 profils, d’exercice ou de remplaçant interdit', () => {
		const r = random(2026);
		let proposed = 0;
		const wrong: string[] = [];
		for (let i = 0; i < 2_000; i++) {
			const who = randomPerson(r);
			const kit = { equipment: r.some(EQUIPMENT, 0.4), places: r.some(PLACES, 0.6) };
			const pool = safeExercises(all, who, TODAY)
				.map(({ exercise }) => exercise)
				.filter((item) => isAvailable(item, kit));
			const age = ageOn(who.birth, TODAY);
			const swaps = alternatives(r.pick(all), pool);
			for (const item of [...pool, ...swaps]) {
				proposed++;
				if (
					checkExercise(item, who, TODAY).status === 'interdit' ||
					item.minAge > age ||
					!item.equipment.every((name) => kit.equipment.includes(name))
				) {
					wrong.push(`profil ${i}, ${item.id}`);
				}
			}
		}
		expect(wrong).toEqual([]);
		expect(proposed).toBeGreaterThan(5_000);
	});
});

describe('remplaçants et morphologie', () => {
	it('propose d’abord le même mouvement', () => {
		const [first] = alternatives(findExercise('pompe')!, all);
		expect(first!.pattern).toBe('pousser');
		expect(alternatives(findExercise('course')!, all).every((item) => item.category === 'cardio')).toBe(true);
	});

	it('ne donne de conseil que pour un trait marqué', () => {
		expect(traitsOf({ build: 'intermediaire', legs: 'moyennes', arms: 'moyennes' })).toEqual([]);
		expect(traitsOf({ build: 'robuste', legs: 'longues', arms: 'courtes' })).toEqual([
			'robuste',
			'jambes-longues',
			'bras-courts'
		]);
	});
});
