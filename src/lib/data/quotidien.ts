import type { Gear } from '../silhouette/types.ts';
import { abdos } from './abdos.ts';
import { assis } from './assis.ts';
import { face, foot, maker, profil, reps, stand, upright } from './build.ts';
import { complements } from './complements.ts';
import { musculation } from './musculation.ts';
import { nouveautes } from './nouveautes.ts';
import type { Exercise, Prop } from './types.ts';

/* Ce qu'on a chez soi : sac à dos, bouteilles d'eau, bidon, sacs de courses, balai, livre, serviette. */

/** Un sac à dos rempli sert de poids : de quoi travailler le dos, les bras et les épaules sans matériel. */
const bag = maker({
	category: 'renforcement',
	posture: 'debout',
	places: ['maison', 'salle', 'exterieur'],
	props: ['sac'],
	minAge: 16
});
/** Tenu par la poignée : le sac pend sous la main. */
const hung = { type: 'sac', at: 'poignee' } as const;
/** Serré par les côtés : le sac prolonge les avant-bras. */
const gripped = { type: 'sac', at: 'mains' } as const;

const packed: Exercise[] = [
	bag('squat-sac', {
		pattern: 'squat',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'abdominaux'],
		strains: ['charge', 'genou-profond', 'hanche-profonde', 'cheville'],
		maternity: ['post-partum'],
		easierId: 'squat',
		harderId: 'squat-bulgare',
		illustration: profil(
			[stand({ to: [28, 116] }), { hip: [-28, 46], torso: 62, head: 12, arm: { to: [21, 74] }, leg: foot() }],
			reps(2.2, 1.2, 0.5),
			{ gear: [{ type: 'sac' }] }
		)
	}),
	bag('souleve-roumain-sac', {
		pattern: 'charniere',
		primary: ['ischios', 'fessiers'],
		secondary: ['lombaires', 'avant-bras'],
		strains: ['charge', 'buste-penche', 'hanche-profonde'],
		maternity: ['post-partum'],
		easierId: 'charniere-hanche',
		harderId: 'souleve-une-jambe',
		illustration: profil(
			[stand({ a: [-80, -74] }), { hip: [-22, 84], torso: 20, head: 14, arm: { a: [-92, -90] }, leg: foot() }],
			reps(2.4, 1.4),
			{ gear: [hung] }
		)
	}),
	bag('rowing-sac', {
		pattern: 'tirer',
		primary: ['dorsaux', 'trapezes'],
		secondary: ['biceps', 'lombaires'],
		strains: ['charge', 'buste-penche', 'coude'],
		easierId: 'tirage-serviette',
		illustration: profil(
			[
				{ hip: [-26, 84], torso: 26, head: 10, arm: { a: [-90, -88] }, leg: foot() },
				{ hip: [-26, 84], torso: 26, head: 10, arm: { a: [-164, -86] }, leg: foot() }
			],
			reps(1.2, 1.9),
			{ gear: [hung] }
		)
	}),
	bag('curl-sac', {
		pattern: 'isolation',
		primary: ['biceps'],
		secondary: ['avant-bras'],
		intensity: 'legere',
		strains: ['charge', 'coude', 'debout-immobile'],
		maternity: ['grossesse', 'post-partum'],
		easierId: 'curl-bouteilles',
		illustration: profil([stand({ a: [-86, -76] }), stand({ a: [-80, 52] })], reps(1.2, 2), { gear: [hung] })
	}),
	bag('developpe-sac', {
		pattern: 'pousser',
		primary: ['deltoides', 'triceps'],
		secondary: ['trapezes', 'abdominaux'],
		strains: ['charge', 'charge-axiale', 'bras-leves', 'coude', 'debout-immobile'],
		easierId: 'poussee-haute-assise',
		illustration: profil([stand({ a: [-50, 80] }), stand({ a: [80, 88] })], reps(1.4, 2), { gear: [gripped] })
	}),
	bag('extension-triceps-sac', {
		pattern: 'isolation',
		primary: ['triceps'],
		secondary: ['deltoides'],
		intensity: 'legere',
		strains: ['charge', 'coude', 'bras-leves', 'debout-immobile'],
		easierId: 'pompe-mur',
		illustration: profil([stand({ a: [84, 92] }), stand({ a: [82, 206] })], reps(1.8, 1.2), { gear: [gripped] })
	}),
	bag('developpe-sol-sac', {
		posture: 'sol',
		props: ['tapis', 'sac'],
		pattern: 'pousser',
		primary: ['pectoraux', 'triceps'],
		secondary: ['deltoides'],
		strains: ['charge', 'coude', 'sur-le-dos'],
		maternity: ['post-partum'],
		easierId: 'pompe-genoux',
		harderId: 'pompe',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 180, arm: { to: [-44, 72] }, leg: foot(48) },
				{ hip: [0, 10], torso: 180, arm: { to: [-34, 42], scale: [0.35, 1] }, leg: foot(48) }
			],
			reps(2, 1.2),
			{ gear: [{ type: 'tapis', from: -78, to: 70 }, gripped] }
		)
	})
];

const known = new Map([...musculation, ...complements, ...assis, ...abdos, ...nouveautes].map((exercise) => [exercise.id, exercise]));
const OBJECTS = { bouteilles: { type: 'bouteilles' }, bouteille: { type: 'bouteilles', single: true }, bidon: { type: 'bidon' }, cabas: { type: 'cabas' } } as const satisfies Record<string, Gear>;
/** Le même geste et les mêmes règles de santé que l'exercice avec haltères ou kettlebell, avec un objet de la maison. */
function like(from: string, id: string, object: keyof typeof OBJECTS, more: Partial<Exercise> = {}): Exercise {
	const { equipment: _equipment, harderId: _harderId, ...base } = known.get(from)!;
	const gear = base.illustration.gear!.map((item) => (item.type === 'halteres' || item.type === 'kettlebell' ? OBJECTS[object] : item));
	const prop: Prop = object === 'bouteille' ? 'bouteilles' : object;
	return {
		...base,
		category: 'renforcement',
		equipment: [],
		places: base.posture === 'assis' ? ['maison', 'salle', 'exterieur', 'travail'] : ['maison', 'salle', 'exterieur'],
		props: [...base.props, prop],
		illustration: { ...base.illustration, gear },
		...more,
		id
	};
}

const home = maker({ category: 'renforcement', posture: 'debout', places: ['maison', 'salle', 'exterieur'] });
const broom = maker({ category: 'mobilite', pattern: 'mobilite', posture: 'debout', places: ['maison', 'salle', 'exterieur'], props: ['balai'], intensity: 'legere' });
const wide = { to: [20, 8], end: -78 } as const;

export const quotidien: Exercise[] = [
	...packed,

	/* Bouteilles d'eau */
	like('curl-halteres', 'curl-bouteilles', 'bouteilles', { easierId: undefined, harderId: 'curl-sac' }),
	like('elevations-laterales', 'elevations-laterales-bouteilles', 'bouteilles', { harderId: 'developpe-epaules-bouteilles' }),
	like('elevations-frontales', 'elevations-frontales-bouteilles', 'bouteilles', { easierId: 'elevations-assises-bouteilles', harderId: 'developpe-epaules-bouteilles' }),
	like('developpe-epaules-halteres', 'developpe-epaules-bouteilles', 'bouteilles', { level: 1, easierId: 'poussee-haute-assise', harderId: 'developpe-sac' }),
	like('oiseau-halteres', 'oiseau-bouteilles', 'bouteilles', { level: 1, easierId: 'nageur' }),
	like('rowing-penche-halteres', 'rowing-penche-bouteilles', 'bouteilles', { level: 1, easierId: 'tirage-serviette', harderId: 'rowing-sac' }),
	like('kickback-halteres', 'kickback-bouteilles', 'bouteilles', { level: 1, easierId: 'pompe-mur', harderId: 'extension-triceps-sac' }),
	like('extension-triceps-haltere', 'extension-triceps-bouteille', 'bouteille', { easierId: 'pompe-mur', harderId: 'extension-triceps-sac' }),
	like('developpe-sol-halteres', 'developpe-sol-bouteilles', 'bouteilles', { easierId: 'pompe-mur', harderId: 'developpe-sol-sac' }),
	like('curl-poignets-halteres', 'curl-poignets-bouteilles', 'bouteilles', { easierId: 'essorage-serviette' }),
	like('fente-arriere-halteres', 'fente-arriere-bouteilles', 'bouteilles', { easierId: 'fente-arriere', harderId: 'squat-bulgare' }),
	like('squat-presse-halteres', 'squat-presse-bouteilles', 'bouteilles', { level: 2, easierId: 'squat-sac' }),
	like('crunch-haltere', 'crunch-bouteille', 'bouteille', { level: 2, easierId: 'crunch' }),
	like('rotation-russe', 'rotation-russe-bouteille', 'bouteille', {
		minAge: 16,
		strains: ['charge', 'torsion', 'dos-arrondi', 'statique'],
		easierId: 'rotation-russe',
		illustration: { ...known.get('rotation-russe')!.illustration, gear: [...known.get('rotation-russe')!.illustration.gear!, OBJECTS.bouteille] }
	}),
	like('curl-assis', 'curl-assis-bouteilles', 'bouteilles', { easierId: 'flexion-contre-main', harderId: 'curl-bouteilles' }),
	like('elevations-assises', 'elevations-assises-bouteilles', 'bouteilles', { easierId: 'ecarte-bras-assis', harderId: 'developpe-epaules-assis-bouteilles' }),
	like('developpe-epaules-assis', 'developpe-epaules-assis-bouteilles', 'bouteilles', { easierId: 'poussee-haute-assise' }),
	like('triceps-assis', 'triceps-assis-bouteille', 'bouteille', { easierId: 'poussee-haute-assise' }),

	/* Bidon d'eau, par la poignée */
	like('squat-kettlebell', 'squat-bidon', 'bidon', { easierId: 'squat', harderId: 'squat-sac' }),
	like('souleve-kettlebell', 'souleve-bidon', 'bidon', { easierId: 'charniere-hanche', harderId: 'souleve-roumain-sac' }),
	like('rowing-kettlebell', 'rowing-bidon', 'bidon', { level: 1, easierId: 'tirage-serviette', harderId: 'rowing-sac' }),
	like('porter-valise', 'porter-bidon', 'bidon', { level: 1, easierId: 'marche-gainee' }),

	/* Sacs de courses */
	like('marche-fermier', 'marche-cabas', 'cabas', { easierId: 'marche-gainee' }),
	like('haussement-epaules-halteres', 'haussement-cabas', 'cabas', { easierId: 'serrage-omoplates' }),
	like('mollets-halteres', 'mollets-cabas', 'cabas', { easierId: 'mollets-debout' }),

	/* Livre */
	home('presse-livre', {
		props: ['livre'],
		pattern: 'pousser',
		primary: ['pectoraux'],
		secondary: ['deltoides', 'triceps'],
		intensity: 'legere',
		minAge: 13,
		strains: ['bras-horizontaux', 'coude', 'debout-immobile'],
		maternity: ['grossesse', 'post-partum'],
		easierId: 'pression-paumes',
		harderId: 'pompe-mur',
		illustration: profil([stand({ to: [16, 126] }), stand({ to: [50, 137] })], reps(1.6, 1.6, 0.8), { gear: [{ type: 'livre' }] })
	}),

	/* Serviette sous les pieds, sur un sol qui glisse */
	home('fente-glissee', {
		props: ['serviette'],
		places: ['maison', 'salle'],
		pattern: 'fente',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'abdominaux'],
		strains: ['genou-profond', 'hanche-profonde', 'equilibre'],
		level: 2,
		unilateral: true,
		easierId: 'fente-arriere',
		harderId: 'squat-bulgare',
		illustration: profil(
			[
				stand({ a: [-118, -38] }, { leg2: foot(-4) }),
				{ hip: [-30, 53], torso: 82, arm: { a: [-118, -38] }, leg: foot(), leg2: { to: [-78, 22], end: -60 } }
			],
			reps(1.7, 1.4)
		)
	}),
	home('genoux-glisses', {
		posture: 'sol',
		props: ['serviette'],
		places: ['maison', 'salle'],
		pattern: 'gainage',
		primary: ['abdominaux'],
		secondary: ['quadriceps', 'deltoides'],
		strains: ['appui-mains', 'statique', 'sur-le-ventre'],
		level: 2,
		easierId: 'planche',
		harderId: 'portefeuille',
		illustration: profil(
			[
				{ hip: [-7, 46], torso: 15, arm: { to: [34, 3], end: 0 }, leg: { to: [-88, 21], end: -68 } },
				{ hip: [-9, 56], torso: 4, arm: { to: [34, 3], end: 0 }, leg: { to: [-55, 21], end: -66 } },
				{ hip: [-10, 56], torso: 3, arm: { to: [34, 3], end: 0 }, leg: { to: [-27, 21], end: -64 } }
			],
			[
				{ pose: 1, move: 0.7 },
				{ pose: 2, move: 0.6, hold: 0.3 },
				{ pose: 1, move: 0.7 },
				{ pose: 0, move: 0.7, hold: 0.5 }
			]
		)
	}),

	/* Manche à balai */
	broom('charniere-balai', {
		primary: ['ischios', 'lombaires'],
		secondary: ['fessiers'],
		strains: ['buste-penche', 'hanche-profonde'],
		maternity: ['post-partum'],
		easierId: 'demi-pince-debout',
		measure: 'repetitions',
		illustration: profil(
			[
				stand({ to: [-7, 143], bend: 1, scale: [0.7, 0.6] }),
				{ hip: [-24, 84], torso: 28, head: 14, arm: { to: [16, 114], bend: 1, scale: [0.7, 0.6] }, leg: foot() }
			],
			reps(2.4, 1.6, 0.6, 0.5),
			{ gear: [{ type: 'balai', at: 'epaules' }] }
		)
	}),
	broom('squat-balai', {
		primary: ['quadriceps', 'adducteurs'],
		secondary: ['deltoides', 'dorsaux'],
		strains: ['bras-leves', 'genou-profond', 'hanche-profonde', 'cheville'],
		maternity: ['post-partum'],
		level: 2,
		easierId: 'deesse',
		measure: 'repetitions',
		illustration: profil(
			[stand({ a: [86, 90] }, { torso: 90 }), { hip: [-28, 48], torso: 66, head: 8, arm: { a: [82, 88] }, leg: foot() }],
			reps(2.2, 1.5, 0.5),
			{ gear: [{ type: 'balai' }] }
		)
	}),
	broom('passage-balai', {
		primary: ['deltoides', 'pectoraux'],
		secondary: ['dorsaux'],
		strains: ['bras-leves'],
		maternity: ['grossesse', 'post-partum'],
		easierId: 'cercles-bras',
		measure: 'repetitions',
		illustration: face([upright({ a: [-50, -54] }), upright({ a: [56, 60] })], reps(2, 2, 0.8, 0.4), { gear: [{ type: 'balai' }] })
	}),
	broom('inclinaison-balai', {
		primary: ['obliques', 'dorsaux'],
		secondary: ['abdominaux'],
		strains: ['bras-leves'],
		health: { osteoporose: { status: 'adapter', note: 'incline-peu' } },
		maternity: ['grossesse', 'post-partum'],
		easierId: 'inclinaison-laterale',
		measure: 'repetitions',
		illustration: face(
			[-1, 0, 1].map((side) =>
				upright({ a: [62 - side * 20, 66 - side * 20] }, { hip: [0, 91], torso: 90 - side * 5, curve: -side * 12, arm2: { a: [118 - side * 20, 114 - side * 20] }, leg: wide })
			),
			[
				{ pose: 1, move: 1.2 },
				{ pose: 2, move: 1.2, hold: 0.8 },
				{ pose: 1, move: 1.2 },
				{ pose: 0, move: 1.2, hold: 0.8 }
			],
			{ gear: [{ type: 'balai' }] }
		)
	})
];
