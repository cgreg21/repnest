import { describe, expect, it, test } from 'vitest';
import { catalog, findExercise } from '../../src/lib/data/catalog.ts';
import { NO_HANDS, ONE_HAND, ONE_LEG } from '../../src/lib/data/membres.ts';
import { assess } from '../../src/lib/engine/assess.ts';
import { checkExercise, safeExercises } from '../../src/lib/engine/health.ts';
import { miniSession } from '../../src/lib/engine/mini.ts';
import { finish, newDraft, stepsFor } from '../../src/lib/engine/questionnaire.ts';
import { profileSchema } from '../../src/lib/engine/schema.ts';
import { isAvailable } from '../../src/lib/engine/select.ts';
import { planDays, planFocus } from '../../src/lib/engine/split.ts';
import { AIDS, GOALS, isAid, PLACES, type Aid, type Health, type Limb } from '../../src/lib/engine/types.ts';
import { unusedLimbs, withAid } from '../../src/lib/silhouette/aid.ts';
import { drawFigure } from '../../src/lib/silhouette/render.ts';
import { buildSkeleton } from '../../src/lib/silhouette/skeleton.ts';
import { clear, person, status, TODAY } from './people.ts';
import { allItems, generate, problems, profileOf } from './program.ts';

type Details = Health['details'];
const seatedOnly: Details = { 'jambes-actives': false, moelle: false };
const canStand: Details = { 'jambes-actives': true, 'debout-appui': true, moelle: false };
/** Toutes les situations que le questionnaire distingue. */
const CASES: [name: string, aid: Aid | Limb, details: Details][] = [
	['canne', 'canne', {}],
	['déambulateur', 'deambulateur', {}],
	['béquilles, les deux jambes portent', 'bequilles', { 'appui-jambes': true }],
	['béquilles, une jambe ne porte pas', 'bequilles', { 'appui-jambes': false }],
	['fauteuil, sans les jambes', 'fauteuil', seatedOnly],
	['fauteuil, les jambes bougent', 'fauteuil', { 'jambes-actives': true, 'debout-appui': false, moelle: false }],
	['fauteuil, debout avec un appui', 'fauteuil', canStand],
	['fauteuil, lésion haute de la moelle', 'fauteuil', { 'jambes-actives': false, moelle: true }],
	['un seul bras', 'un-bras', {}],
	['jambe amputée, avec une prothèse', 'amputation-jambe', { 'prothese-jambe': true }],
	['jambe amputée, sans prothèse', 'amputation-jambe', { 'prothese-jambe': false }],
	['hémiplégie, debout avec un appui, la main tient', 'hemiplegie', { 'debout-appui': true, 'main-active': true }],
	['hémiplégie, debout avec un appui, la main ne tient pas', 'hemiplegie', { 'debout-appui': true, 'main-active': false }],
	['hémiplégie, assis, la main ne tient pas', 'hemiplegie', { 'debout-appui': false, 'main-active': false }]
];
const who = (aid: Aid | Limb, details: Details, age = 30) =>
	person(age, [aid], age >= 65 && aid !== 'fauteuil' ? { ...details, chute: false } : details, { clearedOn: TODAY });
const allowed = (aid: Aid | Limb, details: Details = {}) =>
	safeExercises(catalog, who(aid, details), TODAY).map(({ exercise }) => exercise);

describe('exercices selon l’aide pour se déplacer', () => {
	it('canne : debout avec un appui proche, jamais en équilibre sans se tenir ni avec un poids', () => {
		const cane = who('canne', {});
		expect(status({ posture: 'debout' }, cane)).toBe('adapter');
		expect(status({ posture: 'debout', strains: ['equilibre'] }, cane)).toBe('interdit');
		expect(status({ posture: 'debout', equipment: ['halteres'] }, cane)).toBe('interdit');
		expect(status({ posture: 'assis', equipment: ['halteres'] }, cane)).toBe('permis');
		expect(status({ posture: 'sol' }, cane)).toBe('adapter');
	});

	it.each(['deambulateur', 'bequilles', 'fauteuil'] as const)('%s : jamais debout sans se tenir, ni en équilibre, ni au sol', (aid) => {
		const list = allowed(aid, { 'appui-jambes': true, ...canStand });
		expect(new Set(list.map((item) => item.posture))).toEqual(new Set(['assis', 'assis-jambes', 'appui']));
		expect(list.filter((item) => item.posture === 'appui' && item.strains.includes('equilibre'))).toEqual([]);
	});

	it('une jambe qui ne porte pas, ou des jambes qui ne bougent pas : seulement assis, sans les jambes', () => {
		for (const [aid, details] of [['bequilles', { 'appui-jambes': false }], ['fauteuil', seatedOnly]] as const) {
			expect(new Set(allowed(aid, details).map((item) => item.posture))).toEqual(new Set(['assis']));
		}
	});

	it('fauteuil : les jambes qui bougent travaillent assises, debout seulement si un appui suffit', () => {
		const seated = { 'jambes-actives': true, 'debout-appui': false, moelle: false };
		expect(new Set(allowed('fauteuil', seated).map((item) => item.posture))).toEqual(new Set(['assis', 'assis-jambes']));
		expect(status({ posture: 'appui' }, who('fauteuil', canStand))).toBe('adapter');
		expect(status({ posture: 'assis', equipment: ['machines'] }, who('fauteuil', canStand))).toBe('adapter');
	});

	it('une réponse manquante est lue de la façon la plus prudente', () => {
		expect(status({ posture: 'appui' }, who('bequilles', {}))).toBe('interdit');
		expect(status({ posture: 'assis-jambes' }, who('fauteuil', {}))).toBe('interdit');
		expect(assess(person(30, ['fauteuil']), TODAY).blocks).toEqual(['incomplet']);
	});

	it('un exercice avec une aide précise n’est proposé qu’à qui l’utilise', () => {
		const own = catalog.filter((item) => item.aids?.length === 1 && isAid(item.aids[0]!));
		expect(own.filter((item) => !item.variantOf).map((item) => item.id).sort()).toEqual(
			['marche-bequilles', 'marche-canne', 'marche-deambulateur', 'poussee-accoudoirs', 'propulsion-fauteuil', 'propulsion-intervalles']
		);
		for (const item of own) {
			expect(checkExercise(item, person(), TODAY).status).toBe('interdit');
			for (const aid of AIDS) {
				const verdict = checkExercise(item, who(aid, { 'appui-jambes': true, ...canStand }), TODAY).status;
				expect(verdict === 'interdit', `${item.id} ${aid}`).toBe(!item.aids!.includes(aid));
			}
		}
		expect(status({ aids: ['canne'] }, person())).toBe('interdit');
		expect(status({}, person())).toBe('permis');
	});

	it('lésion haute de la moelle : accord médical, conseils, et aucun effort intense', () => {
		const spine = person(30, ['fauteuil'], { 'jambes-actives': false, moelle: true });
		expect(assess(spine, TODAY).blocks).toEqual(['accord']);
		const cleared = assess(who('fauteuil', { 'jambes-actives': false, moelle: true }), TODAY);
		expect(cleared.blocks).toEqual([]);
		expect(cleared.advice).toContain('moelle');
		expect(cleared.maxIntensity).toBe('moderee');
	});

	it('en fauteuil, ni question ni conseil sur les chutes en marchant', () => {
		expect(assess(who('fauteuil', seatedOnly, 75), TODAY).blocks).toEqual([]);
		expect(assess(who('fauteuil', seatedOnly, 75), TODAY).advice).not.toContain('senior');
	});
});

describe('un bras, une jambe ou un côté en moins', () => {
	it('chaque exercice classé existe, et dans une seule liste de mains', () => {
		for (const id of [...NO_HANDS, ...ONE_HAND, ...ONE_LEG]) expect(findExercise(id), id).toBeDefined();
		expect([...NO_HANDS].filter((id) => ONE_HAND.has(id))).toEqual([]);
		// Ce qui charge les deux mains ne peut pas être classé « une main ».
		for (const { id, hands, strains, equipment, illustration } of catalog) {
			const drawn = illustration.gear?.map(({ type }) => type) ?? [];
			if (strains.includes('appui-mains') || strains.includes('suspension') || drawn.includes('barre') || equipment.includes('barre-traction')) expect(hands, id).toBe(2);
			if (drawn.includes('halteres') || drawn.includes('kettlebell')) expect(hands, id).toBeGreaterThan(0);
		}
		// Les jambes ne comptent qu'au sol et assis.
		for (const id of ONE_LEG) expect(['sol', 'assis-jambes'], id).toContain(findExercise(id)!.posture);
	});

	it('un seul bras : rien qui demande deux mains, et une consigne quand il en faut une', () => {
		const list = safeExercises(catalog, who('un-bras', {}), TODAY);
		expect(list.filter(({ exercise }) => exercise.hands === 2)).toEqual([]);
		for (const { exercise, verdict } of list) {
			if (exercise.hands === 1) expect(verdict.reasons.map(({ note }) => note), exercise.id).toContain('bras-valide');
		}
		const ids = list.map(({ exercise }) => exercise.id);
		expect(ids).toEqual(expect.arrayContaining(['squat', 'tirage-un-bras-assis', 'pompe-mur-un-bras', 'curl-halteres']));
		for (const id of ['pompe', 'traction', 'squat-barre', 'rameur', 'bras-joints-leves']) expect(ids).not.toContain(id);
	});

	it('jambe amputée : sans prothèse, assis ou allongé et jamais sur deux jambes', () => {
		const without = allowed('amputation-jambe', { 'prothese-jambe': false });
		expect(new Set(without.map((item) => item.posture))).toEqual(new Set(['assis', 'assis-jambes', 'sol']));
		expect(without.filter((item) => item.posture !== 'assis' && !item.oneLeg)).toEqual([]);
		expect(without.map((item) => item.id)).toEqual(expect.arrayContaining(['extension-hanche-ventre', 'repos-ventre', 'bassin-coussin']));
		const walking = allowed('amputation-jambe', { 'prothese-jambe': true });
		expect(walking.map((item) => item.id)).toEqual(expect.arrayContaining(['assis-debout', 'mini-squat-appui', 'pont-fessier']));
		expect(walking.filter((item) => item.impact !== 'faible' || item.strains.includes('sans-appui') || item.strains.includes('appui-genoux'))).toEqual([]);
	});

	it('hémiplégie : accord médical, pas de choc, l’épaule protégée, et la main faible jamais forcée', () => {
		const details = { 'debout-appui': true, 'main-active': false };
		expect(assess(person(50, ['hemiplegie'], details), TODAY).blocks).toEqual(['accord']);
		const cleared = assess(who('hemiplegie', details), TODAY);
		expect([cleared.blocks, cleared.maxIntensity, cleared.loads]).toEqual([[], 'moderee', 'legeres']);
		const weak = allowed('hemiplegie', details);
		expect(weak.filter((item) => item.hands === 2 || item.impact !== 'faible' || ['suspension', 'epaule-etiree', 'tete-basse'].some((strain) => item.strains.includes(strain as 'suspension')))).toEqual([]);
		expect(weak.map((item) => item.id)).toEqual(expect.arrayContaining(['bras-joints-leves', 'glisse-table', 'assis-debout-appui']));
		const strong = safeExercises(catalog, who('hemiplegie', { ...details, 'main-active': true }), TODAY);
		expect(strong.some(({ exercise }) => exercise.hands === 2)).toBe(true);
		for (const { exercise, verdict } of strong) if (exercise.hands) expect(verdict.reasons.map(({ note }) => note), exercise.id).toContain('cote-faible');
		const seated = allowed('hemiplegie', { ...details, 'debout-appui': false });
		expect(new Set(seated.map((item) => item.posture))).toEqual(new Set(['assis', 'assis-jambes']));
	});

	it('une réponse manquante est lue de la façon la plus prudente', () => {
		const ids = (limb: Limb, details: Details) => allowed(limb, details).map((item) => item.id);
		expect(status({ posture: 'appui', hands: 0 }, person(30, ['amputation-jambe']))).toBe('interdit');
		expect(status({ posture: 'appui', hands: 0 }, who('hemiplegie', {}))).toBe('interdit');
		expect(status({ posture: 'assis' }, who('un-bras', {}))).toBe('interdit');
		expect(ids('hemiplegie', {})).toEqual([]);
	});

	it('se cumule avec une aide pour se déplacer', () => {
		const both = person(40, ['fauteuil', 'un-bras'], seatedOnly);
		const list = safeExercises(catalog, both, TODAY).map(({ exercise }) => exercise);
		expect(list.length).toBeGreaterThan(25);
		expect(list.filter((item) => item.posture !== 'assis' || item.hands === 2)).toEqual([]);
	});

	it('le dessin estompe le membre absent, et ne montre qu’un poids pour une main', () => {
		const health = (limb: Limb, details: Details = {}) => ({ conditions: [limb], details });
		const { illustration } = findExercise('curl-assis')!;
		expect(unusedLimbs(illustration, health('un-bras'))).toEqual(['arm2']);
		expect(unusedLimbs(illustration, health('amputation-jambe', { 'prothese-jambe': false }))).toEqual(['leg2']);
		expect(unusedLimbs(illustration, health('amputation-jambe', { 'prothese-jambe': true }))).toEqual([]);
		expect(unusedLimbs(illustration, health('hemiplegie'))).toEqual([]);
		expect(unusedLimbs(illustration)).toEqual([]);
		// Ici c'est la jambe dessinée en second qui se lève : l'autre s'estompe.
		expect(unusedLimbs(findExercise('abduction-allongee')!.illustration, health('amputation-jambe'))).toEqual(['leg']);
		// Un poids ou un élastique tenu d'une main l'est par la main qui reste visible.
		for (const item of catalog.filter(({ hands, equipment }) => hands === 1 && equipment.length > 0)) {
			expect(unusedLimbs(item.illustration, health('un-bras')), item.id).toEqual(['arm2']);
		}
		expect(withAid(illustration, health('un-bras')).gear).toContainEqual({ type: 'halteres', axis: 'bout', single: true });
		expect(withAid(illustration, health('hemiplegie', { 'main-active': true }))).toBe(illustration);
		const layers = drawFigure(buildSkeleton(illustration.poses[0]!, illustration.view, 'neutre'), 'neutre', [], {}, ['arm2']);
		expect(layers.some(({ faint }) => faint)).toBe(true);
		expect(layers.filter(({ faint }) => faint).length).toBeLessThan(layers.length / 2);
	});
});

describe('position déclarée et dessin', () => {
	const SEATS = ['chaise', 'fauteuil', 'siege', 'banc', 'bloc', 'velo', 'rameur'];
	const HOLDS = ['chaise', 'plan', 'mur', 'banc', 'bureau', 'canne', 'deambulateur', 'bequilles'];
	it.each(catalog)('$id', ({ posture, illustration }) => {
		const gear = (illustration.gear ?? []).map((item) => item.type as string);
		const hips = illustration.poses.map((pose) => pose.hip[1]);
		if (posture.startsWith('assis')) expect(gear.some((type) => SEATS.includes(type))).toBe(true);
		else if (posture === 'appui') expect(gear.some((type) => HOLDS.includes(type))).toBe(true);
		// Debout : le bassin remonte à hauteur de jambes tendues, ou presque, à un moment du mouvement.
		else if (posture === 'debout') expect(Math.max(...hips)).toBeGreaterThan(70);
		// Au sol : allongé, à genoux ou en appui sur les mains.
		// La demi-pompe en V garde les hanches hautes, mains au sol.
	else expect(Math.min(...hips)).toBeLessThan(83);
	});

	it('la chaise devient le fauteuil de la personne, sans toucher aux autres dessins', () => {
		const seat = findExercise('chat-vache-assis')!.illustration;
		expect(withAid(seat, { conditions: ['fauteuil'], details: {} }).gear?.map((item) => item.type)).toEqual(['fauteuil']);
		expect(withAid(seat, { conditions: ['canne'], details: {} })).toBe(seat);
		// Ici la chaise sert d'appui : elle reste une chaise.
		const hold = findExercise('etirement-quadriceps')!.illustration;
		expect(withAid(hold, { conditions: ['fauteuil'], details: {} }).gear).toEqual(hold.gear);
		for (const item of catalog.filter(({ posture }) => posture === 'assis')) {
			expect(withAid(item.illustration, { conditions: ['fauteuil'], details: {} }).gear?.some(({ type }) => type === 'chaise') ?? false, item.id).toBe(false);
		}
	});
});

describe.each(CASES)('programme : %s', (_, aid, details) => {
	test('complet et sûr, quels que soient l’âge, le lieu, le rythme et l’objectif', () => {
		for (const age of [16, 30, 72]) {
			for (const place of PLACES) {
				for (const sessions of [2, 3, 4, 5, 6]) {
					const goal = GOALS[(sessions + age) % GOALS.length]!;
					const profile = profileOf({ ...who(aid, details, age), places: [place], sessions, goal });
					const built = generate(profile)!;
					const label = `${age} ans, ${place}, ${sessions} séances, ${goal}`;
					expect(problems(profile, built), label).toEqual([]);
					for (const session of built.sessions) {
						expect(session.main.length, label).toBeGreaterThan(0);
						expect(session.warmup.length, label).toBeGreaterThan(1);
						expect(session.cooldown.length, label).toBeGreaterThan(1);
					}
				}
			}
		}
	});

	test('un bilan complet, avec les mêmes trois mesures aux semaines 1, 13 et 26', () => {
		for (const [age, more] of [[16, []], [30, []], [30, ['epaule']], [72, ['poignet', 'coude']]] as const) {
			const who1 = who(aid, details, age);
			const profile = profileOf({ ...who1, health: { ...who1.health, conditions: [aid, ...more] }, sessions: 2, minutes: 20 });
			const { sessions, program } = generate(profile)!;
			const [first, ...others] = [1, 13, 26].map((week) => sessions.filter((item) => item.week === week).flatMap((item) => item.tests));
			expect(first).toHaveLength(3);
			for (const other of others) expect(other.map((item) => item.exerciseId).sort()).toEqual(first!.map((item) => item.exerciseId).sort());
			expect(program.notices.map((item) => item.code)).not.toContain('bilan-partiel');
			for (const item of first!) {
				const { posture } = findExercise(item.exerciseId)!;
				if (aid === 'fauteuil') expect(posture).toBe('assis');
				// Les mesures assises se comptent pendant une minute.
				if (posture === 'assis') expect([item.unit, item.amount]).toEqual(['secondes', [60, 60]]);
			}
		}
	});

	test('assez d’exercices sans matériel pour varier', () => {
		const profile = profileOf(who(aid, details));
		expect(safeExercises(catalog, profile, TODAY).filter(({ exercise }) => isAvailable(exercise, profile)).length).toBeGreaterThanOrEqual(36);
	});

	test('une mini-séance chaque jour, à la maison et au travail', () => {
		for (const place of ['maison', 'travail'] as const) {
			const profile = profileOf(who(aid, details));
			const mini = miniSession(profile, catalog, { minutes: 10, day: TODAY, seed: 4, recent: [], sessions: [], place })!;
			expect(mini.items.length).toBeGreaterThan(4);
			for (const item of mini.items) {
				const found = findExercise(item.exerciseId)!;
				expect(isAvailable(found, { ...profile, places: [place] })).toBe(true);
				expect(checkExercise(found, profile, TODAY).status).not.toBe('interdit');
			}
		}
	});
});

test('sans séance de jambes possible, le corps entier alterne avec le souffle et la souplesse', () => {
	for (const count of [2, 3, 4, 5, 6]) {
		for (const goal of GOALS) {
			const focus = planFocus(planDays([], count, 1), goal, false);
			expect(focus.filter((item) => item === 'haut' || item === 'bas')).toEqual([]);
			expect(focus).toContain('corps');
		}
	}
	const seated = generate(profileOf({ ...who('fauteuil', seatedOnly), sessions: 5 }))!;
	expect(new Set(seated.sessions.map((session) => session.focus))).toEqual(new Set(['corps', 'cardio', 'mobilite']));
});

test('à 70 ans sans aide, l’équilibre se travaille debout', () => {
	const profile = profileOf(person(70, [], { chute: false }));
	const ids = generate(profile)!.sessions.flatMap((session) => session.balance ?? []).map((item) => item.exerciseId);
	expect(ids.length).toBeGreaterThan(0);
	expect(ids.filter((id) => findExercise(id)!.posture === 'assis')).toEqual([]);
	for (let seed = 0; seed < 20; seed++) {
		const { items } = miniSession(profile, catalog, { minutes: 10, day: TODAY, seed, recent: [], sessions: [], place: 'maison' })!;
		const steady = items.filter((item) => findExercise(item.exerciseId)!.category === 'equilibre');
		expect(steady.map((item) => findExercise(item.exerciseId)!.posture)).toEqual(['appui', 'appui']);
	}
});

test('les versions assises restent réservées à qui en a besoin', () => {
	const ids = generate(profileOf({ sessions: 4, equipment: ['halteres', 'elastiques'] }))!.sessions.flatMap(allItems).map((item) => item.exerciseId);
	expect(ids.filter((id) => findExercise(id)!.aids)).toEqual([]);
	expect(ids.filter((id) => ['mini-squat-appui', 'assis-debout-appui', 'marche-assise', 'boxe-assise'].includes(id))).toEqual([]);
});

describe('questionnaire', () => {
	const steps = (health: Partial<Health>, birth = '1990-01') => {
		const draft = { ...newDraft('x'), birth, sex: 'femme' as const };
		return stepsFor({ ...draft, health: { ...draft.health, screening: clear, ...health } }, TODAY).map((step) => step.id);
	};

	it('demande l’aide avant les articulations, puis seulement les précisions utiles', () => {
		const list = steps({});
		expect(list.slice(list.indexOf('aide'), list.indexOf('articulations') + 1)).toEqual(['aide', 'membres', 'articulations']);
		expect(list).not.toContain('appui-jambes');
		expect(steps({ conditions: ['bequilles'] })).toContain('appui-jambes');
		const chair = steps({ conditions: ['fauteuil'], details: { 'jambes-actives': false } }, '1950-01');
		expect(chair).toEqual(expect.arrayContaining(['jambes-actives', 'moelle']));
		expect(chair).not.toContain('debout-appui');
		expect(chair).not.toContain('chute');
		expect(steps({ conditions: ['fauteuil'], details: { 'jambes-actives': true } })).toContain('debout-appui');
		expect(steps({ conditions: ['fauteuil'], details: { moelle: true } })).toContain('accord');
	});

	it('un membre en moins demande la prothèse, la main faible, et un accord pour l’hémiplégie', () => {
		for (const id of ['prothese-jambe', 'main-active', 'debout-appui', 'accord']) expect(steps({})).not.toContain(id);
		expect(steps({ conditions: ['amputation-jambe'] })).toContain('prothese-jambe');
		expect(steps({ conditions: ['hemiplegie'] })).toEqual(expect.arrayContaining(['debout-appui', 'main-active', 'accord']));
		expect(steps({ conditions: ['un-bras'] })).not.toContain('accord');
		const profile = profileOf(who('hemiplegie', { 'debout-appui': true, 'main-active': false }));
		expect(profileSchema.safeParse(profile).data).toEqual(profile);
	});

	it('un profil créé avant ces questions reste valable et complet', () => {
		const { id, createdAt: _createdAt, ...old } = profileOf();
		expect(profileSchema.safeParse(profileOf()).success).toBe(true);
		expect(finish({ ...old, id }, TODAY, 1)).toBeDefined();
	});

	it('un profil en fauteuil est enregistré tel quel', () => {
		const profile = profileOf(who('fauteuil', canStand));
		expect(profileSchema.safeParse(profile).data).toEqual(profile);
	});
});

