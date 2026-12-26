import { describe, expect, test } from 'vitest';
import { catalog, findExercise } from '../../src/lib/data/catalog.ts';
import { basisOf } from '../../src/lib/engine/basis.ts';
import { flowsFor } from '../../src/lib/engine/flow.ts';
import { checkExercise } from '../../src/lib/engine/health.ts';
import { MINI_MINUTES, MINI_PLACES, miniSession } from '../../src/lib/engine/mini.ts';
import { painAlternatives } from '../../src/lib/engine/pain.ts';
import { alternatives, isAvailable, isBare, isDuo } from '../../src/lib/engine/select.ts';
import { EQUIPMENT, PLACES, type Condition } from '../../src/lib/engine/types.ts';
import { enDescribe } from '../../src/lib/i18n/en-describe.ts';
import { esDescribe } from '../../src/lib/i18n/es-describe.ts';
import { frDescribe } from '../../src/lib/i18n/fr-describe.ts';
import { describe as tell } from '../../src/lib/silhouette/describe.ts';
import { person, TODAY } from './people.ts';
import { profileOf } from './program.ts';

const duos = catalog.filter(isDuo);
const get = (id: string) => findExercise(id)!;
const all = profileOf({ level: 3, equipment: [...EQUIPMENT], places: [...PLACES] });

test('des exercices à deux pour tout le corps, le souffle et la souplesse', () => {
	expect(duos.length).toBeGreaterThanOrEqual(15);
	expect(new Set(duos.map(({ category }) => category))).toEqual(new Set(['renforcement', 'equilibre', 'cardio', 'mobilite']));
	for (const item of duos) {
		expect(item.illustration.partner, item.id).toBeDefined();
		expect(isBare(item), item.id).toBe(true);
		expect(isAvailable(item, profileOf()), item.id).toBe(false);
	}
	for (const item of catalog) if (!isDuo(item)) expect(item.illustration.partner, item.id).toBeUndefined();
});

describe('jamais choisis d’office : l’autre personne n’est pas toujours là', () => {
	test('un exercice à faire seul n’est pas remplacé par un exercice à deux', () => {
		for (const item of catalog) {
			if (isDuo(item)) continue;
			expect(alternatives(item, catalog, 400).filter(isDuo), item.id).toEqual([]);
			expect([item.easierId, item.harderId].filter((id) => id && isDuo(get(id))), item.id).toEqual([]);
			expect(painAlternatives(item, 'poignet', { profile: all, catalog, place: 'maison', day: TODAY, taken: [] }, 400).filter(isDuo), item.id).toEqual([]);
		}
	});
	test('ni dans les mini-séances', () => {
		for (const place of MINI_PLACES) for (const minutes of MINI_MINUTES) for (let attempt = 0; attempt < 20; attempt++) {
			const mini = miniSession(all, catalog, { place, minutes, day: TODAY, seed: 1, attempt, recent: [], sessions: [] });
			expect(mini!.items.filter(({ exerciseId }) => isDuo(get(exerciseId)))).toEqual([]);
		}
	});
	test('cocher un partenaire ne change donc pas le programme', () => {
		expect(basisOf(profileOf({ equipment: ['halteres', 'partenaire'] }))).toBe(basisOf(profileOf({ equipment: ['halteres'] })));
	});
});

describe('santé', () => {
	const verdict = (id: string, age: number, conditions: Condition[] = [], details = {}) =>
		checkExercise(get(id), profileOf(person(age, conditions, details, { clearedOn: TODAY })), TODAY);

	test.each(['hernie', 'canne', 'grossesse'] as const)('%s : personne ne pousse ni ne tire', (condition) => {
		for (const { id, strains } of duos) if (strains.includes('partenaire')) expect(verdict(id, 40, [condition]).status, id).toBe('interdit');
	});
	test('après une chute, à partir de 65 ans : interdit', () => {
		expect(verdict('squat-duo', 70, [], { chute: true }).status).toBe('interdit');
		expect(verdict('squat-duo', 70, [], { chute: false }).status).toBe('adapter');
	});
	test('douleur au dos : l’autre va doucement', () => {
		expect(verdict('squat-duo', 40, ['lombaires']).reasons.map(({ note }) => note)).toContain('partenaire-doux');
	});
	test('flexion nordique et brouette : pas avant 16 ans', () => {
		for (const id of ['nordique-duo', 'brouette']) expect([verdict(id, 14).status, verdict(id, 30).status], id).toEqual(['interdit', 'permis']);
	});
});

test('séance guidée à deux : seulement avec un partenaire, et surtout à deux', () => {
	const ids = (equipment: ('partenaire')[]) => flowsFor(profileOf({ equipment }), catalog, TODAY).map(({ id }) => id);
	expect(ids([])).not.toContain('a-deux');
	for (const level of [1, 2, 3] as const) {
		const choice = flowsFor(profileOf({ level, equipment: ['partenaire'] }), catalog, TODAY).find(({ id }) => id === 'a-deux')!;
		for (const { items, minutes } of choice.versions) {
			const together = items.filter(({ exerciseId }) => isDuo(get(exerciseId)));
			expect(together.length, `${minutes} min, niveau ${level}`).toBeGreaterThanOrEqual(items.length / 2);
			// Personne n'attend : aucun exercice où l'autre ne fait que tenir.
			expect(together.filter(({ exerciseId }) => get(exerciseId).illustration.partner!.way === 'aide')).toEqual([]);
		}
	}
});

test('le dessin raconté parle de la seconde personne, dans les trois langues', () => {
	const said = (id: string, t: typeof frDescribe) => tell(get(id), t, (length) => `${Math.round(length)}`)[0]!.text.toLowerCase();
	for (const t of [frDescribe, enDescribe, esDescribe]) {
		expect(said('squat-duo', t)).toContain(t.partner.face);
		expect(said('dos-a-dos', t)).toContain(t.partner.dos);
		expect(said('tirage-duo', t)).toContain(t.partner.inverse);
		expect(said('brouette', t)).toContain(t.partner.aide);
		for (const line of Object.values(t.partner)) expect(said('squat', t)).not.toContain(line);
	}
});
