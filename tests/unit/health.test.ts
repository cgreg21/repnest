import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
	healthDoc
} from '../../scripts/health-doc.mjs';
import {
	addDays,
	ageOn
} from '../../src/lib/engine/dates.ts';
import { askedConditions, assess } from '../../src/lib/engine/assess.ts';
import { checkExercise, safeExercises, settleHealth } from '../../src/lib/engine/health.ts';
import {
	EXTRA_RULES,
	RULES
} from '../../src/lib/engine/health-rules.ts';
import {
	finish,
	firstMissing,
	isAnswered,
	newDraft,
	stepsFor,
	type Draft
} from '../../src/lib/engine/questionnaire.ts';
import {
	profileSchema
} from '../../src/lib/engine/schema.ts';
import {
	CONDITIONS,
	LOADED,
	SCREENING
} from '../../src/lib/engine/types.ts';
import { TODAY, born, clear, exercise, person, random, randomExercise, randomPerson, status } from './people.ts';

describe('âge', () => {
	it('ne vieillit jamais trop tôt', () => {
		expect(ageOn('2013-12', '2026-12-31')).toBe(12);
		expect(ageOn('2013-12', '2027-01-01')).toBe(13);
		expect(ageOn('2013-01', '2026-02-01')).toBe(13);
	});
});

describe('questionnaire préalable', () => {
	it('laisse passer une personne sans réponse à risque', () => {
		expect(assess(person(), TODAY).blocks).toEqual([]);
	});

	it.each(SCREENING)('« %s » bloque tout sans accord médical', (question) => {
		const who = person(30, [], {}, { screening: { ...clear, [question]: true } });
		expect(assess(who, TODAY).blocks).toEqual(['accord']);
		expect(safeExercises([exercise()], who, TODAY)).toEqual([]);
		const cleared = { ...who, health: { ...who.health, clearedOn: TODAY } };
		expect(assess(cleared, TODAY).blocks).toEqual([]);
		expect(assess(cleared, TODAY).maxIntensity).toBe('moderee');
	});

	it('bloque si une réponse manque, ou si les réponses ont plus d’un an', () => {
		expect(assess(person(30, [], {}, { screening: {} }), TODAY).blocks).toEqual(['incomplet']);
		expect(assess(person(), addDays(TODAY, 366)).blocks).toEqual(['a-refaire']);
	});

	it('refuse les moins de 13 ans', () => {
		expect(assess(person(12), TODAY).blocks).toContain('trop-jeune');
	});

	it('annule l’accord médical quand un nouveau risque apparaît', () => {
		const before = person(30, ['grossesse'], { 'grossesse-semaine': '2026-09-01' }, { clearedOn: TODAY });
		const riskier = { ...before, health: { ...before.health, screening: { ...clear, coeur: true } } };
		expect(settleHealth(before, riskier, TODAY).clearedOn).toBeUndefined();
		expect(settleHealth(before, before, TODAY).clearedOn).toBe(TODAY);
	});

	it('oublie les précisions d’une condition retirée', () => {
		const before = person(30, ['asthme'], { 'asthme-controle': false });
		const after = { ...before, health: { ...before.health, conditions: [] } };
		expect(settleHealth(before, after, TODAY).details).toEqual({});
	});
});

describe('contre-indications temporaires', () => {
	it.each([
		['asthme', { 'asthme-controle': false }, 'asthme'],
		['arthrose', { 'arthrose-poussee': true }, 'poussee']
	] as const)('%s non stabilisé : même un accord médical ne débloque pas', (condition, details, block) => {
		const who = person(40, [condition], details, { clearedOn: TODAY });
		expect(assess(who, TODAY).blocks).toEqual([block]);
	});

	it('signale les alertes du dos comme urgentes', () => {
		expect(assess(person(40, ['hernie'], { 'dos-alerte': true }), TODAY).blocks).toContain('urgence-dos');
	});

	it('exige un accord pour une tension mal contrôlée', () => {
		expect(assess(person(50, ['hypertension'], { 'hypertension-stable': false }), TODAY).blocks).toEqual(['accord']);
		expect(assess(person(50, ['hypertension'], { 'hypertension-stable': true }), TODAY).blocks).toEqual([]);
	});
});

describe('adolescents', () => {
	it('interdit toute charge avant 16 ans, et la limite ensuite', () => {
		for (const item of LOADED) {
			expect(status({ equipment: [item] }, person(15))).toBe('interdit');
			expect(status({ equipment: [item] }, person(16))).toBe('adapter');
			expect(status({ equipment: [item] }, person(18))).toBe('permis');
		}
		expect(status({ equipment: ['elastiques'] }, person(13))).toBe('permis');
	});

	it.each([13, 15, 16, 17])('à %i ans : pas de maximum, 2 répétitions en réserve', (age) => {
		const result = assess(person(age), TODAY);
		expect(result.noMax).toBe(true);
		expect(result.minReserve).toBeGreaterThanOrEqual(2);
		expect(result.advice).toContain('ado');
	});

	it('ne parle ni de poids ni de corpulence', () => {
		const draft: Draft = { ...newDraft('a'), birth: born(15), sex: 'femme', weight: 60 };
		expect(stepsFor(draft, TODAY).map((step) => step.id)).not.toContain('morphologie');
		expect(askedConditions({ birth: born(15), sex: 'femme' }, TODAY)).not.toContain('surpoids');
	});

	it('respecte l’âge minimum d’un exercice', () => {
		expect(status({ minAge: 16 }, person(15))).toBe('interdit');
	});
});

describe('grossesse et post-partum', () => {
	const pregnant = (weeks: number) =>
		person(30, ['grossesse'], { 'grossesse-semaine': addDays(TODAY, -7 * weeks) }, { clearedOn: TODAY });

	it('exige toujours un accord médical', () => {
		const { health, ...rest } = pregnant(10);
		expect(assess({ ...rest, health: { ...health, clearedOn: undefined } }, TODAY).blocks).toEqual(['accord']);
	});

	it('ne garde que les exercices prévus pour cette période', () => {
		expect(status({ maternity: undefined }, pregnant(10))).toBe('interdit');
		expect(status({}, pregnant(10))).toBe('permis');
	});

	it('évite la position sur le dos à partir de 24 semaines', () => {
		expect(status({ strains: ['sur-le-dos'] }, pregnant(23))).toBe('adapter');
		expect(status({ strains: ['sur-le-dos'] }, pregnant(24))).toBe('interdit');
	});

	it('demande une mise à jour après le terme', () => {
		expect(assess(pregnant(43), TODAY).blocks).toEqual(['terme-depasse']);
	});

	it('interdit les chocs avant la rééducation du périnée', () => {
		const after = (perinee: boolean) =>
			person(
				30,
				['post-partum'],
				{ 'accouchement-date': addDays(TODAY, -200), cesarienne: false, perinee },
				{ clearedOn: TODAY }
			);
		expect(status({ impact: 'moyen' }, after(false))).toBe('interdit');
		expect(status({ impact: 'moyen' }, after(true))).toBe('permis');
	});

	it('limite à un effort léger les premières semaines, plus longtemps après une césarienne', () => {
		const at = (days: number, cesarienne: boolean) =>
			assess(
				person(30, ['post-partum'], { 'accouchement-date': addDays(TODAY, -days), cesarienne, perinee: false }, { clearedOn: TODAY }),
				TODAY
			).maxIntensity;
		expect(at(30, false)).toBe('legere');
		expect(at(50, false)).toBe('moderee');
		expect(at(50, true)).toBe('legere');
	});
});

describe('filtre', () => {
	it('retient la règle la plus restrictive quand plusieurs conditions se cumulent', () => {
		const who = person(40, ['lombaires', 'osteoporose'], { 'dos-alerte': false, 'osteoporose-fracture': false });
		expect(status({ strains: ['dos-arrondi'] }, person(40, ['lombaires'], { 'dos-alerte': false }))).toBe('adapter');
		expect(status({ strains: ['dos-arrondi'] }, who)).toBe('interdit');
	});

	it('laisse un exercice durcir une règle, jamais l’assouplir', () => {
		const who = person(40, ['genou']);
		const own = (state: 'interdit' | 'adapter') => ({ genou: { status: state, note: 'genou-court' as const } });
		expect(status({ health: own('interdit') }, who)).toBe('interdit');
		expect(status({ strains: ['genou-profond'], health: own('adapter') }, who)).toBe('interdit');
	});

	it('ne propose jamais un exercice interdit, sur 5 000 profils aléatoires', () => {
		const r = random(20261224);
		let proposed = 0;
		for (let i = 0; i < 5000; i++) {
			const who = randomPerson(r);
			const age = ageOn(who.birth, TODAY);
			const result = assess(who, TODAY);
			for (const { exercise: item } of safeExercises(Array.from({ length: 12 }, () => randomExercise(r)), who, TODAY)) {
				proposed++;
				const label = JSON.stringify({ who, item });
				expect(result.blocks, label).toEqual([]);
				expect(age, label).toBeGreaterThanOrEqual(item.minAge);
				if (age < 16) expect(item.equipment.some((e) => LOADED.includes(e)) || item.strains.includes('charge'), label).toBe(false);
				if (SCREENING.some((q) => who.health.screening[q])) expect(who.health.clearedOn, label).toBeDefined();
				for (const condition of who.health.conditions) {
					for (const [factor, rule] of Object.entries(RULES[condition].rules)) {
						if (rule[0] !== 'interdit') continue;
						const present =
							(item.strains as readonly string[]).includes(factor) ||
							factor === `impact-${item.impact}` ||
							factor === `intensite-${item.intensity}`;
						expect(present, `${condition} / ${factor} ${label}`).toBe(false);
					}
				}
			}
		}
		expect(proposed).toBeGreaterThan(1000);
	});

	it('ne rend jamais un exercice plus accessible en ajoutant une condition', () => {
		const r = random(7);
		const rank = { permis: 0, adapter: 1, interdit: 2 };
		for (let i = 0; i < 3000; i++) {
			const who = randomPerson(r);
			const item = randomExercise(r);
			const extra = r.pick(CONDITIONS);
			// Un exercice réservé à cette situation s'ouvre avec elle : c'est voulu.
			if ((item.aids as readonly string[] | undefined)?.includes(extra)) continue;
			const more = { ...who, health: { ...who.health, conditions: [...new Set([...who.health.conditions, extra])] } };
			expect(rank[checkExercise(item, more, TODAY).status], `${extra} ${JSON.stringify({ who, item })}`).toBeGreaterThanOrEqual(
				rank[checkExercise(item, who, TODAY).status]
			);
		}
	});

	it('déclenche chaque règle écrite', () => {
		for (const condition of CONDITIONS) expect(Object.keys(RULES[condition].rules).length, condition).toBeGreaterThan(0);
		for (const set of [...Object.values(RULES), ...Object.values(EXTRA_RULES)]) expect(set.sources.length).toBeGreaterThan(0);
	});
});

describe('questionnaire', () => {
	const complete = (): Draft => ({
		...newDraft('p1'),
		name: ' Sam ',
		birth: born(30),
		sex: 'femme',
		build: 'intermediaire',
		legs: 'moyennes',
		arms: 'moyennes',
		level: 1,
		goal: 'forme',
		places: ['maison'],
		equipment: ['halteres'],
		sessions: 3,
		minutes: 30,
		days: [5, 1],
		health: { screening: clear, conditions: [], details: {}, answeredOn: TODAY }
	});

	it('produit un profil valide', () => {
		const result = finish(complete(), TODAY, 1)!;
		expect(profileSchema.parse(result)).toEqual(result);
		expect(result.name).toBe('Sam');
		expect(result.days).toEqual([1, 5]);
	});

	it('pose une question à la fois, et s’arrête au premier oubli', () => {
		expect(firstMissing(newDraft('x'), TODAY)?.id).toBe('prenom');
		expect(firstMissing({ ...complete(), goal: undefined }, TODAY)?.id).toBe('objectif');
		expect(finish({ ...complete(), goal: undefined }, TODAY, 1)).toBeUndefined();
	});

	it('ajoute les précisions utiles seulement', () => {
		const ids = (draft: Draft) => stepsFor(draft, TODAY).map((step) => step.id);
		expect(ids(complete())).not.toContain('asthme-controle');
		const draft = complete();
		draft.health = { ...draft.health, conditions: ['asthme', 'grossesse'] };
		expect(ids(draft)).toEqual(expect.arrayContaining(['asthme-controle', 'grossesse-semaine', 'accord']));
	});

	it('s’arrête à la date de naissance avant 13 ans', () => {
		const draft = { ...complete(), birth: born(11) };
		expect(stepsFor(draft, TODAY).at(-1)?.id).toBe('naissance');
		expect(isAnswered('naissance', draft, TODAY)).toBe(false);
		expect(finish(draft, TODAY, 1)).toBeUndefined();
	});

	it('retire le poids et les charges du profil d’un ado', () => {
		const result = finish({ ...complete(), birth: born(14), weight: 50, build: undefined }, TODAY, 1)!;
		expect(result.weight).toBeUndefined();
		expect(result.equipment).toEqual([]);
	});

	it('ne propose pas la grossesse aux hommes', () => {
		expect(askedConditions({ birth: born(30), sex: 'homme' }, TODAY)).not.toContain('grossesse');
	});
});

describe('données et documentation', () => {
	it('docs/regles-sante.md est à jour (npm run docs:sante)', () => {
		expect(readFileSync('docs/regles-sante.md', 'utf8')).toBe(healthDoc());
	});
});
