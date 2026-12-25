import type { Illustration, LimbPose } from '../silhouette/types.ts';
import { face, foot, frontLeg, held, maker, profil, reps, stand, upright } from './build.ts';
import type { Exercise } from './types.ts';

/** Yoga et assouplissements, debout et au sol. Les postures assises sont dans assis.ts. */
const both = ['grossesse', 'post-partum'] as const;
const pose = maker({
	category: 'mobilite',
	posture: 'debout',
	places: ['maison', 'salle', 'exterieur'],
	pattern: 'mobilite',
	intensity: 'legere',
	measure: 'duree'
});
const mat = (from: number, to: number): Pick<Illustration, 'gear'> => ({ gear: [{ type: 'tapis', from, to }] });
const flat: LimbPose = { a: [-4, -2], end: 0 };

export const yoga: Exercise[] = [
	/* Debout */
	pose('montagne', {
		yoga: true,
		primary: ['dorsaux', 'mollets'],
		secondary: ['deltoides', 'abdominaux'],
		strains: ['bras-leves'],
		maternity: [...both],
		harderId: 'chaise-yoga',
		illustration: profil([stand({ a: [-88, -84] }), stand({ a: [84, 90] }, { torso: 90, curve: 3 })], held(4))
	}),
	pose('chaise-yoga', {
		yoga: true,
		primary: ['quadriceps', 'fessiers'],
		secondary: ['deltoides', 'lombaires', 'mollets'],
		strains: ['bras-leves', 'statique', 'hanche-profonde'],
		maternity: ['post-partum'],
		easierId: 'montagne',
		harderId: 'guerrier-un',
		illustration: profil([stand({ a: [40, 50] }), { hip: [-23, 62], torso: 60, head: 6, arm: { a: [62, 66] }, leg: foot() }], held(4))
	}),
	pose('guerrier-un', {
		yoga: true,
		primary: ['quadriceps', 'fessiers'],
		secondary: ['deltoides', 'mollets'],
		strains: ['bras-leves', 'statique', 'hanche-profonde'],
		maternity: ['post-partum'],
		unilateral: true,
		easierId: 'chaise-yoga',
		harderId: 'guerrier-trois',
		illustration: profil(
			[
				{ hip: [-4, 78], torso: 88, arm: { a: [-88, -84] }, leg: foot(38), leg2: { to: [-52, 9], end: -4 } },
				{ hip: [4, 60], torso: 90, curve: 5, arm: { a: [86, 90] }, leg: foot(38), leg2: { to: [-62, 11], end: -10 } }
			],
			held(4)
		)
	}),
	pose('guerrier-deux', {
		yoga: true,
		primary: ['quadriceps', 'adducteurs'],
		secondary: ['deltoides', 'fessiers'],
		strains: ['bras-horizontaux', 'statique', 'hanche-profonde'],
		maternity: ['post-partum'],
		unilateral: true,
		easierId: 'etirement-adducteurs',
		harderId: 'triangle',
		illustration: face(
			[
				{ hip: [0, 74], torso: 90, arm: { a: [-60, -66] }, arm2: { a: [240, 246] }, leg: { to: [46, 8], end: -40, scale: [0.9, 0.9] }, leg2: { to: [-60, 8], end: -110 } },
				{ hip: [4, 61], torso: 90, arm: { a: [0, 0] }, arm2: { a: [180, 180] }, leg: { to: [46, 8], end: -20 }, leg2: { to: [-60, 8], end: -110, scale: [0.91, 0.91] } }
			],
			held(4)
		)
	}),
	pose('triangle', {
		yoga: true,
		primary: ['obliques', 'adducteurs'],
		secondary: ['ischios', 'deltoides'],
		strains: ['bras-leves'],
		level: 2,
		unilateral: true,
		health: {
			hernie: { status: 'adapter', note: 'Pose la main sur un tabouret et tourne peu le buste.' },
			osteoporose: { status: 'adapter', note: 'Pose la main sur un tabouret et tourne peu le buste.' }
		},
		easierId: 'inclinaison-laterale',
		illustration: face(
			[
				{ hip: [0, 83], torso: 90, arm: { a: [0, 0] }, arm2: { a: [180, 180] }, leg: frontLeg([0, 83], [42, 8]), leg2: frontLeg([0, 83], [-42, 8], -1) },
				{ hip: [-4, 79], torso: 34, curve: -10, head: 4, arm: { a: [-84, -86] }, arm2: { a: [96, 92] }, leg: { to: [42, 8], end: -40 }, leg2: { to: [-42, 8], end: -110 } }
			],
			held(4)
		)
	}),
	pose('arbre', {
		yoga: true,
		primary: ['abducteurs', 'mollets'],
		secondary: ['fessiers', 'adducteurs'],
		strains: ['equilibre', 'sans-appui', 'statique'],
		level: 2,
		unilateral: true,
		easierId: 'montagne',
		harderId: 'guerrier-trois',
		illustration: face(
			[
				upright({ to: [5, 116], end: 92, bend: 1, scale: [0.95, 0.95] }, { leg: { to: [9, 8], end: -80 }, leg2: { to: [-9, 8], end: -96 } }),
				{ hip: [-3, 92.6], torso: 90, arm: { to: [2, 116], end: 92, bend: 1, scale: [0.95, 0.95] }, leg: { to: [-3, 46], end: -112, bend: 1, scale: [0.86, 0.92] }, leg2: { to: [-8, 8], end: -94 } }
			],
			held(4)
		)
	}),
	pose('guerrier-trois', {
		yoga: true,
		primary: ['fessiers', 'ischios'],
		secondary: ['lombaires', 'mollets', 'deltoides'],
		strains: ['equilibre', 'sans-appui', 'statique', 'buste-penche'],
		intensity: 'moderee',
		level: 3,
		unilateral: true,
		easierId: 'arbre',
		illustration: profil(
			[
				stand({ a: [-60, -50] }, { leg2: foot(), leg: { a: [-82, -134], end: -38 } }),
				{ hip: [-6, 92], torso: 7, head: 16, arm: { a: [2, 4] }, leg2: foot(2), leg: { a: [-177, -177], end: -95 } }
			],
			held(4)
		)
	}),
	pose('pince-debout', {
		yoga: true,
		primary: ['ischios', 'lombaires'],
		secondary: ['mollets', 'dorsaux'],
		strains: ['dos-arrondi', 'tete-basse', 'hanche-profonde'],
		easierId: 'etirement-ischios-debout',
		harderId: 'chien-tete-en-bas',
		illustration: profil(
			[stand({ to: [12, 90] }), { hip: [-12, 90], torso: -34, curve: -38, head: -14, arm: { to: [18, 7] }, leg: foot() }],
			held(4)
		)
	}),
	pose('salutation-soleil', {
		yoga: true,
		primary: ['ischios', 'dorsaux', 'deltoides'],
		secondary: ['pectoraux', 'fessiers', 'mollets', 'abdominaux'],
		posture: 'sol',
		strains: ['appui-mains', 'tete-basse', 'bras-leves', 'dos-arrondi', 'sur-le-ventre'],
		intensity: 'moderee',
		level: 2,
		easierId: 'montagne',
		illustration: profil(
			[
				{ hip: [-31, 92], torso: 88, arm: { to: [-16, 95], end: -70 }, leg: { to: [-30, 8], end: 0 } },
				{ hip: [-30, 92], torso: 91, curve: 5, arm: { to: [-29, 192], end: 92 }, leg: { to: [-30, 8], end: 0 } },
				{ hip: [-42, 90], torso: -34, curve: -38, head: -10, arm: { to: [-4, 16], end: -70 }, leg: { to: [-30, 8], end: 0 } },
				{ hip: [-16, 41], torso: 19, arm: { to: [32, 3], end: 0 }, leg: { to: [-90, 21], end: -54 } },
				{ hip: [-9, 21], torso: 22, curve: 32, head: 4, arm: { to: [34, 3], end: 0 }, leg: { to: [-90, 21], end: -54 } },
				{ hip: [-24, 86], torso: -52, head: -6, arm: { to: [32, 3], end: 0 }, leg: { to: [-58, 15], end: -22 } },
				{ hip: [-42, 90], torso: -34, curve: -38, head: -10, arm: { to: [-4, 16], end: -70 }, leg: { to: [-30, 8], end: 0 } },
				// Les bras passent par l'avant.
				{ hip: [-30, 92], torso: 89, curve: 2, arm: { to: [22, 150], end: 40 }, leg: { to: [-30, 8], end: 0 } }
			],
			[
				{ pose: 7, move: 0.7, hold: 0 },
				{ pose: 1, move: 0.8, hold: 0.8 },
				{ pose: 2, move: 1.4, hold: 0.8 },
				{ pose: 3, move: 1.2, hold: 0.8 },
				{ pose: 4, move: 1.1, hold: 1 },
				{ pose: 5, move: 1.2, hold: 1.6 },
				{ pose: 6, move: 1.2, hold: 0.6 },
				{ pose: 0, move: 1.4, hold: 0.8 }
			]
		)
	}),

	/* Au sol */
	pose('sphinx', {
		yoga: true,
		posture: 'sol',
		props: ['tapis'],
		primary: ['lombaires', 'abdominaux'],
		secondary: ['pectoraux'],
		strains: ['sur-le-ventre'],
		maternity: ['post-partum'],
		easierId: 'extension-dos-debout',
		harderId: 'cobra',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 3, curve: 8, arm: { a: [2, -3], end: 0 }, leg: { a: [180, 180], end: 180 } },
				{ hip: [0, 11], torso: 14, curve: 30, arm: { a: [-86, 2], end: 0 }, leg: { a: [181, 180], end: 180 } }
			],
			held(4),
			mat(-92, 92)
		)
	}),
	pose('papillon', {
		yoga: true,
		posture: 'sol',
		props: ['tapis'],
		primary: ['adducteurs'],
		secondary: ['fessiers', 'lombaires'],
		strains: ['hanche-profonde'],
		maternity: [...both],
		easierId: 'etirement-adducteurs',
		illustration: face(
			[
				{ hip: [0, 11], torso: 90, arm: { a: [-64, -128] }, leg: { a: [46, 226], end: 240 } },
				{ hip: [0, 11], torso: 90, arm: { a: [-60, -132] }, leg: { a: [13, 194], end: 220 } }
			],
			held(4),
			mat(-62, 62)
		)
	}),
	pose('bateau', {
		yoga: true,
		category: 'renforcement',
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['abdominaux'],
		secondary: ['quadriceps', 'obliques'],
		strains: ['statique'],
		intensity: 'moderee',
		level: 2,
		health: {
			lombaires: { status: 'adapter', note: 'Garde les pieds au sol et le dos long.' },
			hernie: { status: 'interdit', note: 'Cette position appuie sur les disques du bas du dos.' }
		},
		easierId: 'recul-assis',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 104, arm: { a: [-30, -10] }, leg: { a: [50, -52], end: 0 } },
				{ hip: [0, 11], torso: 124, head: -10, arm: { a: [0, 4] }, leg: { a: [44, 6], end: 80 } }
			],
			held(4),
			mat(-48, 84)
		)
	}),
	pose('ischios-allonge', {
		posture: 'sol',
		props: ['tapis'],
		primary: ['ischios'],
		secondary: ['mollets'],
		strains: ['sur-le-dos'],
		maternity: ['post-partum'],
		unilateral: true,
		easierId: 'ischios-assis',
		harderId: 'etirement-ischios-sol',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 180, arm: flat, leg: { a: [50, -55], end: 0 }, leg2: { a: [50, -55], end: 0 } },
				{ hip: [0, 10], torso: 180, arm: { a: [28, 44], end: 60 }, leg: { a: [96, 90], end: 182 }, leg2: { a: [50, -55], end: 0 } }
			],
			held(4),
			mat(-78, 74)
		)
	}),
	pose('fente-ouverture', {
		posture: 'sol',
		primary: ['quadriceps', 'fessiers', 'dorsaux'],
		secondary: ['pectoraux', 'obliques', 'adducteurs'],
		strains: ['hanche-profonde', 'appui-mains', 'bras-leves'],
		level: 2,
		measure: 'repetitions',
		unilateral: true,
		health: {
			hernie: { status: 'adapter', note: 'Tourne peu et lentement, sans jamais forcer.' },
			osteoporose: { status: 'adapter', note: 'Tourne peu et lentement, sans jamais forcer.' }
		},
		easierId: 'etirement-hanche',
		illustration: profil(
			[
				{ hip: [-8, 40], torso: 26, arm: { a: [-104, -64] }, arm2: { to: [34, 4], end: 0 }, leg: foot(24), leg2: { to: [-82, 18], end: -50 } },
				{ hip: [-8, 40], torso: 26, head: 14, arm: { a: [90, 90] }, arm2: { to: [34, 4], end: 0 }, leg: foot(24), leg2: { to: [-82, 18], end: -50 } }
			],
			reps(1.8, 1.8, 1.2)
		)
	}),
	pose('savasana', {
		yoga: true,
		posture: 'sol',
		props: ['tapis'],
		primary: ['abdominaux'],
		secondary: ['lombaires'],
		strains: ['sur-le-dos'],
		maternity: ['post-partum'],
		easierId: 'respiration-ventre',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 180, arm: flat, leg: { a: [44, -48], end: 0 } },
				{ hip: [0, 10], torso: 180, arm: flat, leg: { a: [0, 0], end: 70 } }
			],
			reps(2.4, 2.4, 6, 0.6),
			mat(-78, 104)
		)
	}),

	/* Avec un appui */
	pose('pectoraux-mur', {
		posture: 'appui',
		places: ['maison', 'salle', 'exterieur', 'travail'],
		discreet: true,
		props: ['mur'],
		primary: ['pectoraux'],
		secondary: ['deltoides', 'biceps'],
		strains: ['bras-horizontaux'],
		maternity: [...both],
		unilateral: true,
		easierId: 'poitrine-assise',
		illustration: profil(
			[
				{ hip: [-2, 91], torso: 92, arm: { to: [-50, 134], end: 92 }, arm2: { a: [-88, -84] }, leg: foot(14), leg2: foot(-14) },
				{ hip: [5, 89.5], torso: 90, curve: 6, head: 4, arm: { to: [-50, 134], end: 92 }, arm2: { a: [-96, -90] }, leg: foot(14), leg2: foot(-14) }
			],
			held(4),
			{ gear: [{ type: 'mur', x: -53, side: -1 }] }
		)
	}),
	pose('dos-appui', {
		posture: 'appui',
		places: ['maison', 'salle', 'exterieur', 'travail'],
		discreet: true,
		props: ['appui'],
		primary: ['dorsaux', 'ischios'],
		secondary: ['deltoides', 'lombaires'],
		strains: ['hanche-profonde', 'bras-leves'],
		maternity: [...both],
		easierId: 'etreinte-dos',
		harderId: 'chien-tete-en-bas',
		illustration: profil(
			[
				{ hip: [18, 92], torso: 80, arm: { to: [60, 92], end: 0 }, leg: foot(16) },
				{ hip: [-43, 86], torso: 6, curve: -4, arm: { to: [58, 92], end: 0 }, leg: foot(-34) }
			],
			held(4),
			{ gear: [{ type: 'plan', from: 52, to: 116, y: 88 }] }
		)
	})
];
