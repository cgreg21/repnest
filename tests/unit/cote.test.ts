import { describe, expect, test } from 'vitest';
import { catalog, findExercise } from '../../src/lib/data/catalog.ts';
import { checkExercise, ONLY_NOTES, onlySideFor, safeExercises, settleHealth } from '../../src/lib/engine/health.ts';
import { painAlternatives, sparesZone, withPain } from '../../src/lib/engine/pain.ts';
import { contextFor, painStop, startRun } from '../../src/lib/engine/player.ts';
import { profileSchema } from '../../src/lib/engine/schema.ts';
import { PAIRED, SIDES, type Condition, type Health, type PairedJoint } from '../../src/lib/engine/types.ts';
import { person, TODAY } from './people.ts';
import { generate, problems, profileOf } from './program.ts';

const get = (id: string) => findExercise(id)!;
const sore = (sides: Health['sides'], conditions: Condition[] = Object.keys(sides ?? {}) as PairedJoint[]) => person(30, conditions, {}, { sides });
const notes = (id: string, who: ReturnType<typeof person>) => {
	const { status, reasons } = checkExercise(get(id), who, TODAY);
	return [status, ...reasons.map(({ note }) => note)];
};

describe('douleur d’un seul côté', () => {
	test('un exercice qui se fait d’un bras ou d’une jambe reste possible de l’autre côté', () => {
		expect(notes('developpe-epaules-halteres', sore(undefined, ['epaule']))[0]).toBe('interdit');
		expect(notes('developpe-epaules-halteres', sore({ epaule: 'gauche' }))).toContain('bras-droit-seul');
		expect(notes('presse-cuisses', sore(undefined, ['genou']))[0]).toBe('interdit');
		expect(notes('presse-cuisses', sore({ genou: 'droite' }))).toContain('jambe-gauche-seule');
	});
	test('un exercice qui demande les deux garde les règles habituelles', () => {
		expect(notes('traction', sore({ epaule: 'gauche' }))[0]).toBe('interdit');
		expect(notes('squat', sore({ genou: 'gauche' }))[0]).toBe('interdit');
		expect(notes('pompe', sore({ poignet: 'gauche' }))[0]).toBe('interdit');
	});
	test('deux articulations de côtés opposés, ou un membre en moins : aucune facilité', () => {
		expect(notes('developpe-epaules-halteres', sore({ epaule: 'gauche', coude: 'droite' }))[0]).toBe('interdit');
		expect(notes('developpe-epaules-halteres', sore({ epaule: 'gauche' }, ['epaule', 'coude']))[0]).toBe('interdit');
		expect(notes('developpe-epaules-halteres', sore({ epaule: 'gauche' }, ['epaule', 'un-bras']))[0]).toBe('interdit');
		expect(notes('presse-cuisses', sore({ genou: 'gauche' }, ['genou', 'hemiplegie']))[0]).toBe('interdit');
	});
	test.each(PAIRED)('%s : un côté ne retire jamais plus que les deux, et garde toujours une consigne', (joint) => {
		const both = safeExercises(catalog, sore(undefined, [joint]), TODAY).map(({ exercise }) => exercise.id);
		for (const side of SIDES) {
			const one = safeExercises(catalog, sore({ [joint]: side }), TODAY);
			const ids = one.map(({ exercise }) => exercise.id);
			expect(both.filter((id) => !ids.includes(id))).toEqual([]);
			// Tout ce qui s'ajoute dit clairement quel membre faire travailler, et c'est le bon.
			for (const { exercise, verdict } of one.filter(({ exercise }) => !both.includes(exercise.id))) {
				const told = verdict.reasons.map(({ note }) => note).filter((note) => ONLY_NOTES.includes(note));
				expect(told.length, exercise.id).toBeGreaterThan(0);
				expect(told.every((note) => note.includes(side === 'gauche' ? 'droit' : 'gauche')), exercise.id).toBe(true);
			}
		}
	});
	test('un exercice « un côté après l’autre » ne se compte plus que d’un côté', () => {
		const who = profileOf(sore({ epaule: 'gauche' }));
		const context = contextFor(who, TODAY, findExercise);
		const item = (exerciseId: string) => ({ exerciseId, sets: 1, unit: 'secondes' as const, amount: [30, 30] as [number, number], rest: 10 });
		const arms = catalog.filter((one) => onlySideFor(one, who, TODAY));
		expect(arms.length).toBeGreaterThan(0);
		expect(arms.every((one) => onlySideFor(one, who, TODAY) === 'droite')).toBe(true);
		const run = startRun('p', { kind: 'perso', customId: 'c', name: 'n' }, { warmup: [], tests: [], main: [item(arms[0]!.id), item('chaise-une-jambe')], cooldown: [] }, context, TODAY, 0);
		expect(run.items.map(({ sides }) => sides)).toEqual([1, 2]);
	});
	test('le côté s’efface avec l’articulation, et le profil reste valide', () => {
		const before = profileOf(sore({ epaule: 'gauche', genou: 'droite' }));
		expect(profileSchema.parse(before).health.sides).toEqual({ epaule: 'gauche', genou: 'droite' });
		expect(settleHealth(before, { ...before, health: { ...before.health, conditions: ['genou'] } }, TODAY).sides).toEqual({ genou: 'droite' });
		expect(settleHealth(before, { ...before, health: { ...before.health, conditions: [] } }, TODAY)).not.toHaveProperty('sides');
	});
	test('le programme reste sûr', () => {
		for (const joint of PAIRED) {
			const who = profileOf({ ...sore({ [joint]: 'gauche' }), places: ['salle'], equipment: ['halteres', 'machines', 'tapis'] });
			expect(problems(who, generate(who)!)).toEqual([]);
		}
	});
});

describe('douleur d’un côté pendant une séance', () => {
	const profile = profileOf({ places: ['salle'], equipment: ['halteres', 'machines', 'tapis', 'elastiques', 'kettlebell'], level: 3 });
	const pool = { profile, catalog, place: 'salle' as const, day: TODAY, taken: [] };
	test('les remplaçants comptent aussi ceux de l’autre côté', () => {
		const both = painAlternatives(get('developpe-epaules-halteres'), 'epaule', pool, 500);
		const one = painAlternatives(get('developpe-epaules-halteres'), 'epaule', { ...pool, side: 'droite' }, 500);
		expect(one.length).toBeGreaterThan(both.length);
	});
	test('un côté puis l’autre : les deux font mal', () => {
		const left = withPain(profile, 'genou', 'gauche');
		expect(left.health.sides).toEqual({ genou: 'gauche' });
		expect(withPain(left, 'genou', 'gauche').health.sides).toEqual({ genou: 'gauche' });
		expect(withPain(left, 'genou', 'droite').health.sides).toEqual({});
		expect(withPain(profileOf(sore(undefined, ['genou'])), 'genou', 'droite').health.sides).toEqual({});
	});
	test('la suite de la séance ne garde que ce qui se fait de l’autre côté', () => {
		const item = (exerciseId: string) => ({ exerciseId, sets: 1, unit: 'secondes' as const, amount: [30, 30] as [number, number], rest: 10 });
		const start = startRun('p', { kind: 'perso', customId: 'c', name: 'n' }, { warmup: [], tests: [], main: ['curl-halteres', 'curl-concentre', 'pompe'].map(item), cooldown: [] }, contextFor(profile, TODAY, findExercise), TODAY, 0);
		const hurt = withPain(profile, 'poignet', 'gauche');
		const run = painStop(start, 'poignet', (id) => sparesZone(get(id), get('curl-halteres'), 'poignet', profile, TODAY, 'gauche'), undefined, {
			side: 'gauche', only: (id) => onlySideFor(get(id), hurt, TODAY) !== undefined
		});
		expect(run.items.map(({ item: { exerciseId }, sides }) => [exerciseId, sides])).toEqual([['curl-halteres', 1], ['curl-concentre', 1]]);
		expect(run.pains).toEqual([{ exerciseId: 'curl-halteres', zone: 'poignet', side: 'gauche' }]);
	});
});
