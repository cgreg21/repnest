import type { LimbPose, Pose } from '../silhouette/types.ts';
import { dos, face, foot, frontLeg, held, maker, profil, reps, stand, upright } from './build.ts';
import type { Exercise } from './types.ts';

const body = maker({ category: 'renforcement', posture: 'debout', places: ['maison', 'salle', 'exterieur'] });

const hips: LimbPose = { a: [-118, -38] };
const palms: LimbPose = { to: [34, 3], end: 0 };
const floorArm: LimbPose = { a: [-2, -4], end: 0 };
const mat = { type: 'tapis', from: -78, to: 74 } as const;
const supine = (more: Partial<Pose> = {}): Pose => ({
	hip: [0, 10],
	torso: 180,
	arm: floorArm,
	leg: { to: [42, 8], end: 0 },
	...more
});
const plank: Pose = {
	hip: [-5.7, 43.6],
	torso: 18.2,
	arm: palms,
	leg: { to: [-85.5, 21.6], end: -68 }
};

export const renforcement: Exercise[] = [
	/* Squat */
	body('assis-debout', {
		props: ['chaise'],
		places: ['maison', 'salle', 'exterieur', 'travail'],
		pattern: 'squat',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'lombaires'],
		intensity: 'legere',
		strains: [],
		maternity: ['grossesse', 'post-partum'],
		discreet: true,
		harderId: 'squat',
		illustration: profil(
			[
				{ hip: [0, 52], torso: 90, arm: { a: [-30, 20] }, leg: foot(38) },
				{ hip: [10, 57], torso: 52, head: 18, arm: { a: [-20, 20] }, leg: foot(38) },
				{ hip: [37, 92], torso: 88, arm: { a: [-60, 20] }, leg: foot(38) }
			],
			[
				{ pose: 1, move: 0.7 },
				{ pose: 2, move: 0.9, hold: 0.6 },
				{ pose: 1, move: 1.1 },
				{ pose: 0, move: 0.8, hold: 0.6 }
			],
			{ gear: [{ type: 'chaise', x: 0, y: 43 }] }
		)
	}),
	body('squat', {
		pattern: 'squat',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'lombaires'],
		strains: ['genou-profond', 'hanche-profonde', 'cheville'],
		maternity: ['post-partum'],
		easierId: 'assis-debout',
		harderId: 'squat-elastique',
		illustration: profil(
			[
				stand({ a: [-86, -80] }),
				{ hip: [-30, 44], torso: 52, head: 18, arm: { a: [8, 6] }, leg: foot() }
			],
			reps(2, 1.2, 0.6, 0.6)
		)
	}),
	body('squat-sumo', {
		pattern: 'squat',
		primary: ['adducteurs', 'quadriceps'],
		secondary: ['fessiers'],
		strains: ['genou-profond', 'hanche-profonde'],
		maternity: ['post-partum'],
		easierId: 'assis-debout',
		harderId: 'squat-goblet',
		illustration: face(
			[
				{ hip: [0, 85], torso: 90, arm: { a: [-52, -132] }, leg: frontLeg([0, 85], [36, 8], 1, 1.03) },
				{
					hip: [0, 56],
					torso: 90,
					arm: { a: [-52, -132] },
					leg: { to: [36, 8], end: -64, scale: [0.72, 0.95] }
				}
			],
			reps(2, 1.2, 0.6)
		)
	}),
	body('chaise-mur', {
		// Le dos est tenu, pas les mains : on ne peut pas se rattraper.
		posture: 'debout',
		props: ['mur'],
		pattern: 'squat',
		primary: ['quadriceps'],
		secondary: ['fessiers', 'mollets'],
		strains: ['statique', 'genou-profond'],
		maternity: ['post-partum'],
		measure: 'duree',
		easierId: 'assis-debout',
		harderId: 'squat',
		illustration: profil(
			[
				{ hip: [-36, 80], torso: 90, arm: { a: [-88, -86] }, leg: foot(5) },
				{ hip: [-36, 51], torso: 90, arm: { a: [-88, -86] }, leg: foot(5) }
			],
			held(),
			{ gear: [{ type: 'mur', x: -48, side: -1 }] }
		)
	}),

	/* Pousser */
	body('pompe', {
		posture: 'sol',
		pattern: 'pousser',
		primary: ['pectoraux', 'triceps'],
		secondary: ['deltoides', 'abdominaux'],
		strains: ['appui-mains', 'coude', 'bras-horizontaux', 'statique', 'sur-le-ventre'],
		level: 2,
		easierId: 'pompe-genoux',
		harderId: 'pompe-declinee',
		illustration: profil(
			[
				plank,
				{
					hip: [-2.4, 20.9],
					torso: 4,
					head: 6,
					arm: { ...palms, scale: [0.7, 1] },
					leg: { to: [-86.5, 21.8], end: -72 }
				}
			],
			reps(1.6, 1, 0.4)
		)
	}),
	body('pompe-genoux', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'pousser',
		primary: ['pectoraux', 'triceps'],
		secondary: ['deltoides', 'abdominaux'],
		strains: ['appui-mains', 'coude', 'bras-horizontaux', 'appui-genoux'],
		maternity: ['post-partum'],
		easierId: 'pompe-inclinee',
		harderId: 'pompe',
		illustration: profil(
			[
				{ hip: [-7, 31], torso: 35.7, head: -6, arm: palms, leg: { a: [-144.3, 160], end: 230 } },
				{
					hip: [0.3, 13.8],
					torso: 10.4,
					arm: { ...palms, scale: [0.7, 1] },
					leg: { a: [-169.6, 152], end: 222 }
				}
			],
			reps(1.6, 1),
			{ gear: [{ type: 'tapis', from: -66, to: 70 }] }
		)
	}),
	body('pompe-mur', {
		posture: 'appui',
		props: ['mur'],
		places: ['maison', 'salle', 'exterieur', 'travail'],
		pattern: 'pousser',
		primary: ['pectoraux', 'triceps'],
		secondary: ['deltoides'],
		intensity: 'legere',
		strains: [],
		maternity: ['grossesse', 'post-partum'],
		discreet: true,
		harderId: 'pompe-inclinee',
		illustration: profil(
			[
				{ hip: [-3.3, 91.2], torso: 80, arm: { to: [58, 128], end: 88 }, leg: foot(-18) },
				{ hip: [12.5, 86.5], torso: 68.7, arm: { to: [58, 128], end: 88 }, leg: foot(-18) }
			],
			reps(1.6, 1.2),
			{ gear: [{ type: 'mur', x: 62, side: 1 }] }
		)
	}),
	body('pompe-inclinee', {
		posture: 'appui',
		props: ['support'],
		pattern: 'pousser',
		primary: ['pectoraux', 'triceps'],
		secondary: ['deltoides', 'abdominaux'],
		strains: ['appui-mains', 'coude', 'bras-horizontaux'],
		maternity: ['post-partum'],
		easierId: 'pompe-mur',
		harderId: 'pompe-genoux',
		illustration: profil(
			[
				{ hip: [-9.7, 66.4], torso: 33.5, arm: { to: [59, 48], end: 0 }, leg: { to: [-80, 20], end: -62 } },
				{
					hip: [-0.7, 48.7],
					torso: 20,
					arm: { to: [59, 48], end: 0, scale: [0.8, 1] },
					leg: { to: [-80, 20], end: -64 }
				}
			],
			reps(1.6, 1),
			{ gear: [{ type: 'banc', from: 46, to: 112, y: 45 }] }
		)
	}),
	body('pompe-declinee', {
		posture: 'sol',
		props: ['support'],
		pattern: 'pousser',
		primary: ['pectoraux', 'deltoides'],
		secondary: ['triceps', 'abdominaux'],
		intensity: 'elevee',
		strains: ['appui-mains', 'coude', 'bras-horizontaux', 'statique', 'tete-basse', 'sur-le-ventre'],
		level: 3,
		easierId: 'pompe',
		harderId: 'pompe-pike',
		illustration: profil(
			[
				{ hip: [-13.5, 58.6], torso: 0, arm: palms, leg: { to: [-96, 63], end: -72 } },
				{
					hip: [-15, 40],
					torso: -14,
					head: 8,
					arm: { ...palms, scale: [0.7, 1] },
					leg: { to: [-96, 63], end: -80 }
				}
			],
			reps(1.6, 1),
			{ gear: [{ type: 'banc', from: -146, to: -84, y: 44 }] }
		)
	}),
	body('pompe-pike', {
		posture: 'sol',
		pattern: 'pousser',
		primary: ['deltoides', 'triceps'],
		secondary: ['trapezes', 'pectoraux'],
		intensity: 'elevee',
		strains: ['appui-mains', 'coude', 'bras-leves', 'tete-basse'],
		level: 3,
		easierId: 'pompe-inclinee',
		illustration: profil(
			[
				{ hip: [-4, 86], torso: -50, arm: palms, leg: { to: [-42, 19], end: -58 } },
				{ hip: [-2, 79], torso: -60, head: 20, arm: palms, leg: { to: [-42, 19], end: -58 } }
			],
			reps(1.8, 1.2)
		)
	}),
	body('dips-chaise', {
		// Bassin près du sol, sur les bras : difficile de se relever seul.
		posture: 'sol',
		props: ['chaise'],
		pattern: 'pousser',
		primary: ['triceps'],
		secondary: ['pectoraux', 'deltoides'],
		strains: ['appui-mains', 'coude', 'epaule-etiree'],
		level: 2,
		easierId: 'pompe-inclinee',
		illustration: profil(
			[
				{ hip: [5, 50], torso: 90, arm: { to: [-12, 46], end: 0 }, leg: { to: [70, 9], end: 20 } },
				{ hip: [7, 26], torso: 90, arm: { to: [-12, 46], end: 0 }, leg: { to: [70, 9], end: 20 } }
			],
			reps(1.6, 1.1),
			{ gear: [{ type: 'chaise', x: -25, y: 43 }] }
		)
	}),

	/* Tirer, sans charge */
	body('nageur', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'tirer',
		primary: ['trapezes', 'dorsaux'],
		secondary: ['lombaires', 'deltoides'],
		intensity: 'legere',
		strains: ['sur-le-ventre', 'bras-leves'],
		easierId: 'serrage-omoplates',
		harderId: 'tirage-serviette',
		illustration: profil(
			[
				{
					hip: [0, 10],
					torso: 5,
					curve: 14,
					head: 10,
					arm: { to: [104, 34] },
					leg: { a: [178, 178], end: 180 }
				},
				{
					hip: [0, 10],
					torso: 6,
					curve: 18,
					head: 8,
					arm: { to: [44, 30], scale: [0.12, 0.12] },
					leg: { a: [178, 178], end: 180 }
				},
				{
					hip: [0, 10],
					torso: 6,
					curve: 18,
					head: 8,
					arm: { to: [-17, 22] },
					leg: { a: [178, 178], end: 180 }
				}
			],
			[
				{ pose: 1, move: 0.9 },
				{ pose: 2, move: 0.9, hold: 0.8 },
				{ pose: 1, move: 0.9 },
				{ pose: 0, move: 0.9, hold: 0.5 }
			],
			{ gear: [{ type: 'tapis', from: -92, to: 104 }] }
		)
	}),
	body('tirage-serviette', {
		props: ['serviette'],
		pattern: 'tirer',
		primary: ['dorsaux', 'trapezes'],
		secondary: ['biceps', 'avant-bras'],
		strains: ['bras-leves', 'coude'],
		maternity: ['post-partum'],
		easierId: 'nageur',
		harderId: 'tirage-vertical-elastique',
		illustration: dos(
			[upright({ to: [27, 198] }), upright({ to: [38, 148] })],
			reps(1.8, 1.8, 1.2, 0.5),
			{ gear: [{ type: 'elastique', from: 'mains' }] }
		)
	}),

	/* Fentes */
	body('fente-appui', {
		posture: 'appui',
		props: ['chaise'],
		pattern: 'fente',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'mollets'],
		intensity: 'legere',
		strains: ['equilibre'],
		maternity: ['grossesse', 'post-partum'],
		unilateral: true,
		harderId: 'fente-arriere',
		illustration: profil(
			[
				{
					hip: [-14, 87],
					torso: 86,
					arm: { to: [35, 95] },
					leg: foot(6),
					leg2: { to: [-46, 18], end: -42 }
				},
				{
					hip: [-16, 72],
					torso: 86,
					arm: { to: [35, 95] },
					leg: foot(6),
					leg2: { to: [-46, 18], end: -44 }
				}
			],
			reps(1.6, 1.2),
			{ gear: [{ type: 'chaise', x: 51, y: 45 }] }
		)
	}),
	body('fente-arriere', {
		pattern: 'fente',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios'],
		strains: ['genou-profond', 'hanche-profonde', 'equilibre'],
		maternity: ['post-partum'],
		unilateral: true,
		easierId: 'fente-appui',
		harderId: 'fente-avant',
		illustration: profil(
			[
				stand(hips, { leg2: foot() }),
				{
					hip: [-34, 49],
					torso: 84,
					arm: hips,
					leg: foot(),
					leg2: { to: [-78, 22], end: -60 }
				}
			],
			reps(1.6, 1.2)
		)
	}),
	body('fente-avant', {
		pattern: 'fente',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'mollets'],
		strains: ['genou-profond', 'hanche-profonde', 'equilibre'],
		maternity: ['post-partum'],
		level: 2,
		unilateral: true,
		easierId: 'fente-arriere',
		harderId: 'squat-bulgare',
		illustration: profil(
			[
				stand(hips, { leg2: foot() }),
				{ hip: [20, 86], torso: 86, arm: hips, leg: { to: [46, 22], end: 8 }, leg2: { to: [1, 10], end: -10 } },
				{ hip: [46, 49], torso: 86, arm: hips, leg: foot(80), leg2: { to: [4, 22], end: -60 } }
			],
			[
				{ pose: 1, move: 0.6 },
				{ pose: 2, move: 0.9, hold: 0.4 },
				{ pose: 1, move: 0.7 },
				{ pose: 0, move: 0.6, hold: 0.5 }
			]
		)
	}),
	body('fente-laterale', {
		pattern: 'fente',
		primary: ['adducteurs', 'quadriceps'],
		secondary: ['abducteurs'],
		strains: ['genou-profond', 'hanche-profonde'],
		maternity: ['post-partum'],
		level: 2,
		unilateral: true,
		easierId: 'fente-appui',
		illustration: face(
			[
				{
					hip: [0, 81],
					torso: 90,
					arm: { a: [-52, -132] },
					leg: frontLeg([0, 81], [44, 8]),
					leg2: frontLeg([0, 81], [-44, 8], -1)
				},
				{
					hip: [26, 58],
					torso: 84,
					arm: { a: [-52, -132] },
					leg: { to: [44, 8], end: -72, scale: [0.66, 0.95] },
					leg2: { to: [-44, 8], end: -104 }
				}
			],
			reps(1.5, 1.2)
		)
	}),
	body('squat-bulgare', {
		props: ['support'],
		pattern: 'fente',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'adducteurs'],
		strains: ['genou-profond', 'hanche-profonde', 'equilibre'],
		level: 3,
		unilateral: true,
		easierId: 'fente-arriere',
		harderId: 'squat-bulgare-halteres',
		illustration: profil(
			[
				{ hip: [-10, 89], torso: 84, arm: hips, leg: foot(10), leg2: { to: [-70, 50], end: 190 } },
				{ hip: [-24, 52], torso: 78, arm: hips, leg: foot(10), leg2: { to: [-70, 50], end: 190 } }
			],
			reps(2, 1.3),
			{ gear: [{ type: 'banc', from: -128, to: -58, y: 44 }] }
		)
	}),
	body('montee-marche', {
		props: ['marche'],
		pattern: 'fente',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'mollets'],
		strains: ['equilibre'],
		maternity: ['post-partum'],
		unilateral: true,
		easierId: 'fente-appui',
		harderId: 'fente-avant',
		illustration: profil(
			[
				{ hip: [4, 88], torso: 80, arm: { a: [-100, -60] }, leg: { to: [38, 40], end: 0 }, leg2: { to: [-4, 9], end: -4 } },
				{ hip: [36, 124], torso: 88, arm: { a: [-70, -10] }, leg: { to: [38, 40], end: 0 }, leg2: { to: [30, 48], end: -20 } }
			],
			reps(1.1, 1.6),
			{ gear: [{ type: 'bloc', from: 26, to: 92, y: 32 }] }
		)
	}),

	/* Charnière de hanche */
	body('pont-fessier', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'charniere',
		primary: ['fessiers'],
		secondary: ['ischios', 'lombaires'],
		intensity: 'legere',
		strains: ['sur-le-dos'],
		maternity: ['grossesse', 'post-partum'],
		harderId: 'pont-une-jambe',
		illustration: profil(
			[supine(), supine({ hip: [-8.3, 37], torso: 216, head: -34 })],
			reps(1.2, 1.8, 1, 0.4),
			{ gear: [mat] }
		)
	}),
	body('pont-une-jambe', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'charniere',
		primary: ['fessiers', 'ischios'],
		secondary: ['lombaires', 'abdominaux'],
		strains: ['sur-le-dos'],
		level: 2,
		unilateral: true,
		easierId: 'pont-fessier',
		harderId: 'hip-thrust',
		illustration: profil(
			[
				supine({ leg2: { a: [44, 40], end: 130 } }),
				supine({ hip: [-8.3, 37], torso: 216, head: -34, leg2: { a: [30, 28], end: 118 } })
			],
			reps(1.2, 1.8, 0.8, 0.4),
			{ gear: [mat] }
		)
	}),
	body('charniere-hanche', {
		pattern: 'charniere',
		primary: ['ischios', 'fessiers'],
		secondary: ['lombaires'],
		intensity: 'legere',
		strains: ['hanche-profonde'],
		maternity: ['grossesse', 'post-partum'],
		easierId: 'pont-fessier',
		harderId: 'charniere-elastique',
		illustration: profil(
			[
				stand(hips),
				{ hip: [-22, 85], torso: 24, head: 10, arm: { a: [-182, -102] }, leg: foot() }
			],
			reps(2, 1.4)
		)
	}),
	body('souleve-une-jambe', {
		pattern: 'charniere',
		primary: ['ischios', 'fessiers'],
		secondary: ['lombaires', 'abducteurs'],
		strains: ['equilibre', 'buste-penche', 'hanche-profonde'],
		level: 2,
		unilateral: true,
		easierId: 'charniere-hanche',
		harderId: 'souleve-roumain',
		illustration: profil(
			[
				stand({ a: [-86, -82] }, { leg2: { a: [-70, -105], end: -6 } }),
				{ hip: [-5, 91.5], torso: 60, head: 6, arm: { a: [-88, -84] }, leg: foot(), leg2: { a: [-115, -150], end: -50 } },
				{
					hip: [-10, 89],
					torso: 10,
					head: 10,
					arm: { a: [-88, -86] },
					leg: foot(),
					leg2: { a: [-182, -184], end: -100 }
				}
			],
			[
				{ pose: 1, move: 0.9 },
				{ pose: 2, move: 1.3, hold: 0.4 },
				{ pose: 1, move: 1 },
				{ pose: 0, move: 0.7, hold: 0.5 }
			]
		)
	}),
	body('extension-hanche-sol', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'isolation',
		primary: ['fessiers'],
		secondary: ['ischios', 'lombaires'],
		intensity: 'legere',
		strains: ['appui-mains', 'appui-genoux'],
		maternity: ['grossesse', 'post-partum'],
		unilateral: true,
		easierId: 'pont-fessier',
		harderId: 'kickback-elastique',
		illustration: profil(
			[
				{
					hip: [0, 49],
					torso: 6,
					arm: { to: [45, 3], end: 0 },
					leg: { a: [-90, 181], end: 180 },
					leg2: { a: [-90, -179], end: -180 }
				},
				{
					hip: [0, 49],
					torso: 6,
					arm: { to: [45, 3], end: 0 },
					leg: { a: [-186, 95], end: 185 },
					leg2: { a: [-90, -179], end: -180 }
				}
			],
			reps(1.1, 1.6, 0.6),
			{ gear: [{ type: 'tapis', from: -70, to: 74 }] }
		)
	}),
	body('mollets-debout', {
		places: ['maison', 'salle', 'exterieur', 'travail'],
		pattern: 'isolation',
		primary: ['mollets'],
		secondary: [],
		intensity: 'legere',
		strains: ['cheville'],
		maternity: ['grossesse', 'post-partum'],
		discreet: true,
		easierId: 'mollets-assis',
		harderId: 'mollets-halteres',
		illustration: profil(
			[
				stand(hips),
				stand(hips, { hip: [7, 101.5], leg: { to: [9.3, 17.9], end: -40 } })
			],
			reps(1, 1.8, 0.8)
		)
	}),
	body('abduction-allongee', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'isolation',
		primary: ['abducteurs'],
		secondary: ['fessiers', 'obliques'],
		intensity: 'legere',
		strains: [],
		maternity: ['grossesse', 'post-partum'],
		unilateral: true,
		harderId: 'pas-lateral-elastique',
		illustration: face(
			[
				{
					hip: [0, 20],
					torso: 0,
					arm: { a: [4, 4] },
					arm2: { to: [40, 5], end: 0, scale: [0.6, 0.6] },
					leg: { a: [-178, -178], end: -176 },
					leg2: { a: [-176, -176], end: -176 }
				},
				{
					hip: [0, 20],
					torso: 0,
					arm: { a: [4, 4] },
					arm2: { to: [40, 5], end: 0, scale: [0.6, 0.6] },
					leg: { a: [-178, -178], end: -176 },
					leg2: { a: [-212, -212], end: -212 }
				}
			],
			reps(1.1, 1.7, 0.5),
			{ gear: [{ type: 'tapis', from: -92, to: 108 }] }
		)
	}),

	/* Gainage */
	body('planche-genoux', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['abdominaux'],
		secondary: ['obliques', 'deltoides'],
		intensity: 'legere',
		strains: ['statique', 'appui-genoux'],
		maternity: ['post-partum'],
		measure: 'duree',
		easierId: 'bird-dog',
		harderId: 'planche',
		illustration: profil(
			[
				{ hip: [-15.5, 41.5], torso: -8.1, arm: { a: [-90, 0], end: 0 }, leg: { a: [-125, -180], end: -180 } },
				{ hip: [-15.7, 29.7], torso: 6.6, arm: { a: [-90, 0], end: 0 }, leg: { a: [-147, -180], end: -180 } }
			],
			held(),
			{ gear: [{ type: 'tapis', from: -104, to: 70 }] }
		)
	}),
	body('planche', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['abdominaux'],
		secondary: ['obliques', 'deltoides', 'quadriceps'],
		strains: ['statique', 'sur-le-ventre'],
		level: 2,
		measure: 'duree',
		easierId: 'planche-genoux',
		harderId: 'planche-epaules',
		illustration: profil(
			[
				{ hip: [-15.7, 29.7], torso: 6.6, arm: { a: [-90, 0], end: 0 }, leg: { a: [-147, -180], end: -180 } },
				{ hip: [-15.7, 30], torso: 6.6, arm: { a: [-90, 0], end: 0 }, leg: { a: [-173.2, -173.2], end: -72 } }
			],
			held(),
			{ gear: [{ type: 'tapis', from: -118, to: 70 }] }
		)
	}),
	body('planche-laterale-genoux', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['obliques'],
		secondary: ['abducteurs', 'deltoides'],
		intensity: 'legere',
		strains: ['statique'],
		maternity: ['post-partum'],
		measure: 'duree',
		unilateral: true,
		harderId: 'planche-laterale',
		illustration: face(
			[
				{
					hip: [2, 20],
					torso: 38,
					arm: { to: [52, 3], end: 0, scale: [1, 0.2] },
					arm2: { a: [-120, -60] },
					leg: { to: [-36, 7], end: -170, scale: [1, 0.15] },
					leg2: { to: [-40, 16], end: -170, scale: [1, 0.15] }
				},
				{
					hip: [1, 33],
					torso: 21,
					arm: { to: [50, 3], end: 0, scale: [1, 0.2] },
					arm2: { a: [-120, -60] },
					leg: { to: [-40, 7], end: -170, scale: [1, 0.15] },
					leg2: { to: [-38, 17], end: -170, scale: [1, 0.15] }
				}
			],
			held(),
			{ gear: [{ type: 'tapis', from: -60, to: 90 }] }
		)
	}),
	body('planche-laterale', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['obliques'],
		secondary: ['abducteurs', 'deltoides', 'abdominaux'],
		strains: ['statique'],
		level: 2,
		measure: 'duree',
		unilateral: true,
		easierId: 'planche-laterale-genoux',
		illustration: face(
			[
				{
					hip: [0, 24],
					torso: 34,
					arm: { to: [52, 3], end: 0, scale: [1, 0.2] },
					arm2: { a: [-120, -60] },
					leg: { to: [-76, 7], end: -166, scale: [0.965, 0.965] },
					leg2: { to: [-76, 18], end: -166, scale: [0.86, 0.86] }
				},
				{
					hip: [0, 39],
					torso: 17,
					arm: { to: [52, 3], end: 0, scale: [1, 0.2] },
					arm2: { a: [-120, -60] },
					leg: { to: [-76, 7], end: -166, scale: [0.97, 0.97] },
					leg2: { to: [-76, 18], end: -166, scale: [0.94, 0.94] }
				}
			],
			held(),
			{ gear: [{ type: 'tapis', from: -92, to: 90 }] }
		)
	}),
	body('planche-epaules', {
		posture: 'sol',
		pattern: 'gainage',
		primary: ['abdominaux', 'obliques'],
		secondary: ['deltoides', 'triceps'],
		strains: ['appui-mains', 'statique', 'sur-le-ventre'],
		level: 3,
		easierId: 'planche',
		illustration: profil(
			[
				{ ...plank, arm: { to: [36, 3] }, arm2: palms },
				{ ...plank, arm: { to: [52, 52] }, arm2: palms }
			],
			reps(0.7, 0.7, 0.4, 0.4)
		)
	}),
	body('gainage-ours', {
		posture: 'sol',
		pattern: 'gainage',
		primary: ['abdominaux', 'quadriceps'],
		secondary: ['deltoides', 'obliques'],
		strains: ['appui-mains', 'statique', 'genou-profond'],
		level: 2,
		measure: 'duree',
		easierId: 'bird-dog',
		harderId: 'planche-epaules',
		illustration: profil(
			[
				{ hip: [0, 50], torso: 4, arm: { to: [45, 3], end: 0 }, leg: { to: [-40, 20], end: -72 } },
				{ hip: [0, 57], torso: -2, arm: { to: [45, 3], end: 0 }, leg: { to: [-40, 20], end: -72 } }
			],
			held(3)
		)
	}),
	body('dead-bug', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['abdominaux'],
		secondary: ['obliques', 'quadriceps'],
		intensity: 'legere',
		strains: ['sur-le-dos'],
		maternity: ['post-partum'],
		easierId: 'bascule-bassin',
		harderId: 'gainage-creux',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 180, arm: { a: [92, 90] }, arm2: { a: [92, 90] }, leg: { a: [92, 2], end: 88 }, leg2: { a: [92, 2], end: 88 } },
				{ hip: [0, 10], torso: 180, arm: { a: [160, 166] }, arm2: { a: [92, 90] }, leg: { a: [92, 2], end: 88 }, leg2: { a: [16, 8], end: 92 } }
			],
			reps(1.8, 1.4, 0.4, 0.3),
			{ gear: [{ type: 'tapis', from: -90, to: 92 }] }
		)
	}),
	body('bird-dog', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['lombaires', 'fessiers'],
		secondary: ['abdominaux', 'deltoides'],
		intensity: 'legere',
		strains: ['appui-mains', 'appui-genoux'],
		maternity: ['grossesse', 'post-partum'],
		unilateral: true,
		harderId: 'gainage-ours',
		illustration: profil(
			[
				{
					hip: [0, 49],
					torso: 8,
					arm: { to: [45, 3], end: 0 },
					arm2: { a: [-105, -62], end: 0 },
					leg: { a: [-90, -179], end: -180 },
					leg2: { a: [-90, -179], end: -180 }
				},
				{
					hip: [0, 49],
					torso: 6,
					arm: { to: [45, 3], end: 0 },
					arm2: { a: [8, 8], end: 8 },
					leg: { a: [-182, -182], end: -200 },
					leg2: { a: [-90, -179], end: -180 }
				}
			],
			reps(1.4, 1.4, 1.2),
			{ gear: [{ type: 'tapis', from: -70, to: 74 }] }
		)
	}),
	body('superman', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['lombaires', 'fessiers'],
		secondary: ['trapezes', 'ischios'],
		strains: ['sur-le-ventre'],
		level: 2,
		easierId: 'bird-dog',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 0, arm: { a: [0, -2] }, leg: { a: [180, 180], end: 180 } },
				{ hip: [0, 10], torso: 6, curve: 18, head: 6, arm: { a: [22, 20] }, leg: { a: [167, 167], end: 168 } }
			],
			reps(1.2, 1.6, 0.8),
			{ gear: [{ type: 'tapis', from: -96, to: 108 }] }
		)
	}),
	body('crunch', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['abdominaux'],
		secondary: ['obliques'],
		strains: ['enroulement', 'sur-le-dos', 'nuque'],
		easierId: 'dead-bug',
		harderId: 'velo-au-sol',
		illustration: profil(
			[
				supine({ arm: { a: [24, 20] } }),
				supine({ torso: 176, curve: -38, head: -12, arm: { a: [18, 16] } })
			],
			reps(1.2, 1.6, 0.5),
			{ gear: [mat] }
		)
	}),
	body('abaisse-jambes', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['abdominaux'],
		secondary: ['quadriceps', 'obliques'],
		strains: ['sur-le-dos'],
		level: 2,
		easierId: 'dead-bug',
		harderId: 'releve-genoux-suspendu',
		illustration: profil(
			[
				supine({ leg: { a: [90, 82], end: 160 } }),
				supine({ leg: { a: [14, 10], end: 88 } })
			],
			reps(2.4, 1.4, 0.3),
			{ gear: [{ type: 'tapis', from: -78, to: 92 }] }
		)
	}),
	body('gainage-creux', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['abdominaux'],
		secondary: ['obliques', 'quadriceps'],
		strains: ['statique', 'sur-le-dos', 'enroulement', 'nuque'],
		level: 3,
		measure: 'duree',
		easierId: 'dead-bug',
		illustration: profil(
			[
				supine({ arm: { a: [90, 90] }, leg: { a: [92, 2], end: 60 } }),
				supine({ torso: 178, curve: -26, head: -8, arm: { a: [152, 150] }, leg: { a: [18, 16], end: 60 } })
			],
			held(),
			{ gear: [{ type: 'tapis', from: -92, to: 92 }] }
		)
	}),

	/* Rotation */
	body('rotation-debout', {
		places: ['maison', 'salle', 'exterieur', 'travail'],
		pattern: 'rotation',
		primary: ['obliques'],
		secondary: ['deltoides'],
		intensity: 'legere',
		strains: [],
		health: {
			lombaires: { status: 'adapter', note: 'Tourne peu et lentement, sans élan.' },
			hernie: { status: 'adapter', note: 'Tourne peu et lentement, sans élan.' },
			osteoporose: { status: 'adapter', note: 'Tourne peu et lentement, sans élan.' }
		},
		maternity: ['grossesse', 'post-partum'],
		harderId: 'rotation-elastique',
		illustration: face(
			[
				{
					hip: [0, 90],
					torso: 90,
					arm: { to: [-24, 122], scale: [0.85, 0.85] },
					arm2: { to: [-54, 124] },
					leg: frontLeg([0, 90], [18, 8])
				},
				{
					hip: [0, 90],
					torso: 90,
					arm: { to: [54, 124] },
					arm2: { to: [24, 122], scale: [0.85, 0.85] },
					leg: frontLeg([0, 90], [18, 8])
				}
			],
			reps(1.4, 1.4, 0.3, 0.3)
		)
	}),
	body('velo-au-sol', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'rotation',
		primary: ['obliques', 'abdominaux'],
		secondary: ['quadriceps'],
		strains: ['enroulement', 'torsion', 'sur-le-dos', 'nuque'],
		level: 2,
		easierId: 'rotation-debout',
		illustration: profil(
			[
				{
					hip: [0, 10],
					torso: 176,
					curve: -34,
					head: -10,
					arm: { to: [-66, 48], scale: [0.8, 0.8] },
					leg: { a: [112, 8], end: 90 },
					leg2: { a: [22, 16], end: 90 }
				},
				{
					hip: [0, 10],
					torso: 176,
					curve: -34,
					head: -10,
					arm: { to: [-66, 48], scale: [0.8, 0.8] },
					leg: { a: [22, 16], end: 90 },
					leg2: { a: [112, 8], end: 90 }
				}
			],
			reps(0.9, 0.9, 0.2, 0.2),
			{ gear: [{ type: 'tapis', from: -78, to: 92 }] }
		)
	}),

	/* Porter */
	body('porter-sac', {
		props: ['sac'],
		pattern: 'porter',
		primary: ['abdominaux', 'biceps'],
		secondary: ['lombaires', 'quadriceps'],
		strains: ['charge', 'statique'],
		minAge: 16,
		maternity: ['post-partum'],
		measure: 'duree',
		easierId: 'marche-gainee',
		harderId: 'marche-fermier',
		illustration: profil(
			[
				{ hip: [0, 92], torso: 90, arm: { to: [28, 116] }, leg: { a: [-84, -96], end: 0 }, leg2: { a: [-36, -96], end: -10 } },
				{ hip: [0, 92], torso: 90, arm: { to: [28, 116] }, leg: { a: [-36, -96], end: -10 }, leg2: { a: [-84, -96], end: 0 } }
			],
			reps(0.7, 0.7, 0.15, 0.15),
			{ gear: [{ type: 'sac' }] }
		)
	}),
	body('marche-gainee', {
		places: ['maison', 'salle', 'exterieur', 'travail'],
		pattern: 'porter',
		primary: ['abdominaux', 'quadriceps'],
		secondary: ['fessiers', 'avant-bras'],
		intensity: 'legere',
		strains: ['equilibre'],
		maternity: ['post-partum'],
		measure: 'duree',
		harderId: 'porter-sac',
		illustration: profil(
			[
				{ hip: [0, 92], torso: 90, arm: { a: [-88, -84] }, leg: { a: [-84, -96], end: 0 }, leg2: { a: [-6, -90], end: 0 } },
				{ hip: [0, 92], torso: 90, arm: { a: [-88, -84] }, leg: { a: [-6, -90], end: 0 }, leg2: { a: [-84, -96], end: 0 } }
			],
			reps(1.4, 1.4, 0.8, 0.8)
		)
	})
];
