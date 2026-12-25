import type { Illustration, LimbPose } from '../silhouette/types.ts';
import { face, foot, held, maker, profil, reps, upright } from './build.ts';
import type { Exercise } from './types.ts';

/** Suite du yoga et des étirements : ouvertures, hanches, dos et détente. */
const both = ['grossesse', 'post-partum'] as const;
const pose = maker({
	category: 'mobilite',
	posture: 'sol',
	places: ['maison', 'salle', 'exterieur'],
	props: ['tapis'],
	pattern: 'mobilite',
	intensity: 'legere',
	measure: 'duree'
});
const mat = (from: number, to: number): Pick<Illustration, 'gear'> => ({ gear: [{ type: 'tapis', from, to }] });
const flat: LimbPose = { a: [-4, -2], end: 0 };
const planted: LimbPose = { a: [50, -55], end: 0 };
/** Grande extension du dos : déconseillée si les vertèbres ou les disques sont fragiles. */
const deepBend: Exercise['health'] = {
	lombaires: { status: 'adapter', note: 'Monte peu et garde les fessiers serrés, sans pincement dans le dos.' },
	hernie: { status: 'interdit', note: 'Cette posture creuse beaucoup le bas du dos.' },
	osteoporose: { status: 'interdit', note: 'Cette posture creuse trop le dos pour des vertèbres fragiles.' },
	cervicales: { status: 'adapter', note: 'Regarde devant toi, sans renverser la tête.' }
};
const gentleTwist: Exercise['health'] = {
	hernie: { status: 'adapter', note: 'Tourne peu et lentement, sans jamais forcer.' },
	osteoporose: { status: 'adapter', note: 'Tourne peu et lentement, sans jamais forcer.' }
};

export const souplesse: Exercise[] = [
	/* Yoga debout */
	pose('angle-cote', {
		yoga: true,
		posture: 'debout',
		props: [],
		primary: ['obliques', 'adducteurs'],
		secondary: ['quadriceps', 'dorsaux', 'fessiers'],
		strains: ['bras-leves', 'statique', 'hanche-profonde'],
		level: 2,
		unilateral: true,
		health: gentleTwist,
		easierId: 'guerrier-deux',
		harderId: 'demi-lune',
		illustration: face(
			[
				{ hip: [0, 74], torso: 90, arm: { a: [0, 0] }, arm2: { a: [180, 180] }, leg: { to: [46, 8], end: -40, scale: [0.9, 0.9] }, leg2: { to: [-60, 8], end: -110 } },
				{ hip: [4, 61], torso: 42, head: 6, arm: { a: [-80, -168] }, arm2: { a: [62, 50] }, leg: { to: [46, 8], end: -20 }, leg2: { to: [-60, 8], end: -110, scale: [0.985, 0.985] } }
			],
			held(4)
		)
	}),
	pose('demi-lune', {
		yoga: true,
		posture: 'debout',
		props: ['support'],
		primary: ['abducteurs', 'fessiers'],
		secondary: ['obliques', 'ischios', 'mollets'],
		strains: ['equilibre', 'sans-appui', 'statique', 'bras-leves'],
		intensity: 'moderee',
		level: 3,
		unilateral: true,
		health: gentleTwist,
		easierId: 'triangle',
		illustration: face(
			[
				{ hip: [0, 94.5], torso: 72, arm: { a: [-60, -66] }, arm2: { a: [110, 104] }, leg: { to: [8, 8], end: -60 }, leg2: { a: [-112, -112], end: -112 } },
				{ hip: [0, 99.5], torso: 8, head: 4, arm: { a: [-88, -90] }, arm2: { a: [90, 90] }, leg: { to: [8, 8], end: -60 }, leg2: { a: [-184, -184], end: -184 } }
			],
			held(4),
			{ gear: [{ type: 'bloc', from: 30, to: 62, y: 23 }] }
		)
	}),

	/* Yoga au sol */
	pose('croissant-lune', {
		yoga: true,
		primary: ['quadriceps', 'fessiers'],
		secondary: ['dorsaux', 'deltoides'],
		strains: ['appui-genoux', 'hanche-profonde', 'bras-leves'],
		maternity: ['post-partum'],
		unilateral: true,
		easierId: 'etirement-hanche',
		harderId: 'fente-ouverture',
		illustration: profil(
			[
				{ hip: [-8, 48.5], torso: 90, arm: { a: [-88, -84] }, leg: foot(34), leg2: { a: [-104, -178], end: -180 } },
				{ hip: [9, 41], torso: 92, curve: 8, arm: { a: [88, 94] }, leg: foot(34), leg2: { a: [-128, -178], end: -180 } }
			],
			held(4),
			mat(-72, 62)
		)
	}),
	pose('demi-pont', {
		yoga: true,
		primary: ['fessiers', 'quadriceps'],
		secondary: ['ischios', 'pectoraux', 'lombaires'],
		strains: ['sur-le-dos', 'statique'],
		maternity: ['post-partum'],
		easierId: 'bascule-bassin',
		harderId: 'chameau',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 180, arm: flat, leg: foot(42) },
				{ hip: [-8.3, 37], torso: 216, head: -34, arm: flat, leg: foot(42) }
			],
			held(4),
			mat(-78, 74)
		)
	}),
	pose('chien-trois-pattes', {
		yoga: true,
		props: [],
		primary: ['ischios', 'fessiers'],
		secondary: ['deltoides', 'mollets', 'dorsaux'],
		strains: ['appui-mains', 'tete-basse', 'bras-leves', 'statique'],
		level: 2,
		unilateral: true,
		easierId: 'chien-tete-en-bas',
		illustration: profil(
			[
				{ hip: [-9, 76], torso: -33, arm: { to: [48, 3], end: 0 }, leg: { a: [-78, -160], end: -22 }, leg2: { to: [-39, 18], end: -36 } },
				{ hip: [-6, 87], torso: -53, head: -6, arm: { to: [48, 3], end: 0 }, leg: { a: [-105, -127], end: -17 }, leg2: { to: [-38, 12.5], end: -17 } },
				{ hip: [-6, 87], torso: -53, head: -6, arm: { to: [48, 3], end: 0 }, leg: { a: [-228, -228], end: -170 }, leg2: { to: [-38, 12.5], end: -17 } }
			],
			[
				{ pose: 1, move: 1.4, hold: 0.4 },
				{ pose: 2, move: 1.4, hold: 4 },
				{ pose: 1, move: 1.4 },
				{ pose: 0, move: 1.2, hold: 0.6 }
			]
		)
	}),
	pose('sauterelle', {
		yoga: true,
		primary: ['lombaires', 'fessiers'],
		secondary: ['trapezes', 'ischios'],
		strains: ['sur-le-ventre', 'statique'],
		level: 2,
		easierId: 'sphinx',
		harderId: 'arc',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 0, arm: { a: [178, 180] }, leg: { a: [180, 180], end: 180 } },
				{ hip: [0, 10], torso: 7, curve: 20, head: 4, arm: { a: [172, 172] }, leg: { a: [168, 168], end: 168 } }
			],
			held(3),
			mat(-96, 84)
		)
	}),
	pose('arc', {
		yoga: true,
		primary: ['quadriceps', 'lombaires'],
		secondary: ['pectoraux', 'deltoides', 'fessiers'],
		strains: ['sur-le-ventre', 'genou-profond', 'epaule-etiree', 'statique'],
		intensity: 'moderee',
		level: 3,
		health: deepBend,
		easierId: 'sauterelle',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 4, curve: 8, arm: { to: [-12, 26] }, leg: { a: [180, 62], end: 140 } },
				{ hip: [0, 14], torso: 28, curve: 34, arm: { to: [-26, 68] }, leg: { a: [157, 70], end: 150 } }
			],
			held(3),
			mat(-66, 84)
		)
	}),
	pose('chameau', {
		yoga: true,
		primary: ['quadriceps', 'pectoraux'],
		secondary: ['abdominaux', 'deltoides', 'lombaires'],
		strains: ['appui-genoux', 'epaule-etiree'],
		level: 2,
		health: deepBend,
		easierId: 'demi-pont',
		harderId: 'arc',
		illustration: profil(
			[
				{ hip: [0, 49], torso: 90, arm: { to: [-12, 60] }, leg: { a: [-90, -179], end: -180 } },
				{ hip: [7, 48.4], torso: 102, curve: 30, head: 8, arm: { to: [-7, 60] }, leg: { a: [-99, -179], end: -180 } }
			],
			held(3),
			mat(-72, 40)
		)
	}),
	pose('pigeon', {
		yoga: true,
		primary: ['fessiers'],
		secondary: ['quadriceps', 'adducteurs'],
		strains: ['hanche-profonde', 'genou-profond'],
		level: 2,
		unilateral: true,
		easierId: 'fessier-allonge',
		illustration: profil(
			[
				{ hip: [0, 14], torso: 80, arm: { to: [16, 5], end: 0 }, leg: { to: [18, 8], end: 0, scale: [0.805, 0.476] }, leg2: { a: [181, 180], end: 180 } },
				{ hip: [0, 14], torso: 24, curve: -14, head: 4, arm: { to: [94, 4], end: 0 }, leg: { to: [18, 8], end: 0, scale: [0.805, 0.476] }, leg2: { a: [181, 180], end: 180 } }
			],
			held(4),
			mat(-96, 112)
		)
	}),
	pose('tete-genou', {
		yoga: true,
		primary: ['ischios'],
		secondary: ['lombaires', 'mollets', 'adducteurs'],
		strains: ['dos-arrondi', 'hanche-profonde'],
		maternity: ['post-partum'],
		unilateral: true,
		easierId: 'ischios-allonge',
		harderId: 'etirement-ischios-sol',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 92, arm: { a: [-60, -20] }, leg: { to: [32, 7], end: 0, scale: [0.8, 0.45] }, leg2: { a: [1, 0], end: 92 } },
				{ hip: [0, 10], torso: 50, curve: -14, head: 4, arm: { a: [-26, -20] }, leg: { to: [32, 7], end: 0, scale: [0.8, 0.45] }, leg2: { a: [1, 0], end: 92 } }
			],
			held(4),
			mat(-36, 104)
		)
	}),
	pose('planche-inversee', {
		yoga: true,
		category: 'renforcement',
		pattern: 'gainage',
		primary: ['fessiers', 'ischios'],
		secondary: ['triceps', 'deltoides', 'lombaires'],
		strains: ['appui-mains', 'epaule-etiree', 'statique'],
		intensity: 'moderee',
		level: 2,
		easierId: 'pont-fessier',
		illustration: profil(
			[
				{ hip: [0, 11], torso: 116, arm: { to: [-43, 3], end: 0 }, leg: { to: [78, 8], end: 78 } },
				{ hip: [-0.3, 41], torso: 157, head: -8, arm: { to: [-43, 3], end: 0 }, leg: { to: [78, 8], end: 40 } }
			],
			held(4),
			mat(-66, 100)
		)
	}),
	pose('bebe-heureux', {
		yoga: true,
		primary: ['adducteurs', 'fessiers'],
		secondary: ['lombaires', 'ischios'],
		strains: ['sur-le-dos', 'hanche-profonde', 'genou-profond', 'dos-arrondi'],
		easierId: 'genou-poitrine',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 180, arm: { to: [2, 34] }, leg: { to: [30, 48], end: 80, scale: [0.9, 0.9] } },
				{ hip: [0, 12], torso: 182, arm: { to: [-22, 64] }, leg: { to: [-20, 66], end: 170, scale: [0.86, 0.86] } }
			],
			held(5),
			mat(-84, 50)
		)
	}),
	pose('jambes-au-mur', {
		yoga: true,
		props: ['tapis', 'mur'],
		places: ['maison', 'salle'],
		primary: ['ischios'],
		secondary: ['mollets', 'lombaires'],
		strains: ['sur-le-dos'],
		maternity: ['post-partum'],
		easierId: 'savasana',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 180, arm: { to: [-12, 5], end: 0, bend: 1, scale: [0.7, 0.7] }, leg: { a: [118, 58], end: 148 } },
				{ hip: [0, 10], torso: 180, arm: { to: [-12, 5], end: 0, bend: 1, scale: [0.7, 0.7] }, leg: { a: [87, 87], end: 176 } }
			],
			reps(1.8, 1.8, 6, 0.6),
			{ gear: [{ type: 'tapis', from: -84, to: 12 }, { type: 'mur', x: 14, side: 1 }] }
		)
	}),

	/* Souplesse */
	pose('fessier-allonge', {
		primary: ['fessiers'],
		secondary: ['abducteurs', 'lombaires'],
		strains: ['sur-le-dos', 'hanche-profonde'],
		maternity: ['post-partum'],
		unilateral: true,
		easierId: 'fessier-assis',
		harderId: 'pigeon',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 180, arm: { to: [8, 26] }, leg: { to: [26, 42], end: 70, scale: [0.6, 0.55] }, leg2: planted },
				{ hip: [0, 10], torso: 180, head: -6, arm: { to: [-6, 36] }, leg: { to: [-6, 52], end: 100, scale: [0.6, 0.55] }, leg2: { a: [106, 8], end: 90 } }
			],
			held(4),
			mat(-84, 74)
		)
	}),
	pose('quadriceps-ventre', {
		primary: ['quadriceps'],
		secondary: ['abdominaux'],
		strains: ['sur-le-ventre', 'genou-profond'],
		maternity: ['post-partum'],
		unilateral: true,
		easierId: 'etirement-quadriceps',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 0, arm: { to: [-8, 20] }, arm2: { to: [72, 5], end: 0, bend: 1, scale: [0.6, 0.6] }, leg: { a: [180, 118], end: 200 }, leg2: { a: [180, 180], end: 180 } },
				{ hip: [0, 10], torso: 2, curve: 4, arm: { to: [-9, 36] }, arm2: { to: [72, 5], end: 0, bend: 1, scale: [0.6, 0.6] }, leg: { a: [180, 36], end: 122 }, leg2: { a: [180, 180], end: 180 } }
			],
			held(4),
			mat(-96, 90)
		)
	}),
	pose('demi-grand-ecart', {
		primary: ['ischios'],
		secondary: ['mollets', 'fessiers'],
		strains: ['appui-genoux', 'hanche-profonde'],
		maternity: [...both],
		level: 2,
		unilateral: true,
		easierId: 'etirement-ischios-debout',
		illustration: profil(
			[
				{ hip: [-8, 48.5], torso: 88, arm: { to: [16, 56] }, leg: { to: [62, 9], end: 62 }, leg2: { a: [-91, -179], end: -180 } },
				{ hip: [-12, 48], torso: 40, curve: -4, head: 6, arm: { to: [40, 30] }, leg: { to: [62, 9], end: 78 }, leg2: { a: [-85, -179], end: -180 } }
			],
			held(4),
			mat(-66, 88)
		)
	}),
	pose('ecart-assis', {
		primary: ['adducteurs', 'obliques'],
		secondary: ['ischios', 'dorsaux'],
		strains: ['hanche-profonde', 'bras-leves'],
		maternity: ['post-partum'],
		unilateral: true,
		easierId: 'papillon',
		illustration: face(
			[
				{ hip: [0, 11], torso: 90, arm: { a: [-44, -40] }, arm2: { a: [224, 220] }, leg: { to: [80, 8], end: 50, scale: [0.85, 0.85] } },
				{ hip: [0, 11], torso: 72, curve: -22, head: -6, arm: { a: [-30, -14] }, arm2: { a: [88, 40] }, leg: { to: [80, 8], end: 50, scale: [0.85, 0.85] } }
			],
			held(4),
			mat(-100, 100)
		)
	}),
	pose('inclinaison-tailleur', {
		yoga: true,
		primary: ['obliques', 'dorsaux'],
		secondary: ['deltoides'],
		strains: ['bras-leves'],
		maternity: [...both],
		unilateral: true,
		easierId: 'inclinaison-assise',
		harderId: 'ecart-assis',
		illustration: face(
			[
				{ hip: [0, 11], torso: 90, arm: { a: [-56, -60] }, arm2: { a: [236, 240] }, leg: { a: [10, 192], end: 205 } },
				{ hip: [0, 11], torso: 78, curve: -20, head: -4, arm: { a: [-34, -42] }, arm2: { a: [94, 44] }, leg: { a: [10, 192], end: 205 } }
			],
			held(4),
			mat(-62, 62)
		)
	}),
	pose('torsion-allongee', {
		yoga: true,
		primary: ['obliques', 'fessiers'],
		secondary: ['lombaires', 'pectoraux'],
		strains: ['sur-le-dos'],
		maternity: ['post-partum'],
		unilateral: true,
		health: { ...gentleTwist, lombaires: { status: 'adapter', note: 'Pose un coussin sous les genoux et descends moins bas.' } },
		easierId: 'genou-poitrine',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 180, arm: flat, leg: { to: [41, 54], end: 70 } },
				{ hip: [0, 13], torso: 180, arm: flat, leg: { to: [34, 9], end: 0, scale: [0.6, 0.8] } }
			],
			held(4),
			mat(-84, 74)
		)
	}),
	pose('passage-serviette', {
		posture: 'debout',
		props: ['serviette'],
		places: ['maison', 'salle', 'exterieur', 'travail'],
		measure: 'repetitions',
		primary: ['pectoraux', 'deltoides'],
		secondary: ['dorsaux'],
		strains: ['bras-leves'],
		maternity: [...both],
		easierId: 'cercles-bras',
		illustration: face([upright({ a: [-50, -54] }), upright({ a: [56, 60] })], reps(2, 2, 0.8, 0.4), {
			gear: [{ type: 'elastique', from: 'mains' }]
		})
	})
];
