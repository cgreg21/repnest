import { dos, face, foot, frontLeg, maker, profil, reps, stand, upright, walk } from './build.ts';
import type { Exercise } from './types.ts';

const free = maker({
	category: 'musculation',
	posture: 'debout',
	places: ['maison', 'salle'],
	minAge: 16,
	strains: ['charge']
});
/** Sans charge extérieure : élastiques et barre de traction, dès 13 ans. */
const light = maker({
	category: 'musculation',
	posture: 'debout',
	places: ['maison', 'salle', 'exterieur'],
	equipment: ['elastiques']
});
const gym = maker({
	category: 'musculation',
	posture: 'debout',
	places: ['salle'],
	equipment: ['machines'],
	minAge: 16,
	strains: ['charge']
});

const bent = { to: [48, 8] as const, end: 0 };
const squatDown = { hip: [-28, 46] as const, torso: 62, head: 12, leg: foot() };

export const musculation: Exercise[] = [
	/* Haltères */
	free('squat-goblet', {
		equipment: ['halteres'],
		pattern: 'squat',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'abdominaux'],
		strains: ['charge', 'genou-profond', 'hanche-profonde', 'cheville'],
		maternity: ['post-partum'],
		easierId: 'squat',
		harderId: 'squat-barre',
		illustration: profil(
			[stand({ to: [20, 122] }), { ...squatDown, arm: { to: [14, 72] } }],
			reps(2.2, 1.2, 0.5),
			{ gear: [{ type: 'halteres', axis: 'long', single: true }] }
		)
	}),
	free('fente-arriere-halteres', {
		equipment: ['halteres'],
		pattern: 'fente',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'avant-bras'],
		strains: ['charge', 'genou-profond', 'hanche-profonde', 'equilibre'],
		level: 2,
		unilateral: true,
		easierId: 'fente-arriere',
		harderId: 'squat-bulgare-halteres',
		illustration: profil(
			[
				stand({ a: [-88, -86] }, { leg2: foot() }),
				{
					hip: [-34, 49],
					torso: 84,
					arm: { a: [-90, -88] },
					leg: foot(),
					leg2: { to: [-78, 22], end: -60 }
				}
			],
			reps(1.6, 1.2),
			{ gear: [{ type: 'halteres', axis: 'long' }] }
		)
	}),
	free('souleve-roumain-halteres', {
		equipment: ['halteres'],
		pattern: 'charniere',
		primary: ['ischios', 'fessiers'],
		secondary: ['lombaires', 'avant-bras'],
		strains: ['charge', 'buste-penche', 'hanche-profonde'],
		maternity: ['post-partum'],
		easierId: 'charniere-hanche',
		harderId: 'souleve-roumain',
		illustration: profil(
			[
				stand({ a: [-83, -79] }),
				{ hip: [-22, 84], torso: 20, head: 14, arm: { a: [-95, -93] }, leg: foot() }
			],
			reps(2.4, 1.4),
			{ gear: [{ type: 'halteres', axis: 'bout' }] }
		)
	}),
	free('developpe-sol-halteres', {
		posture: 'sol',
		equipment: ['halteres'],
		props: ['tapis'],
		pattern: 'pousser',
		primary: ['pectoraux', 'triceps'],
		secondary: ['deltoides'],
		strains: ['charge', 'coude', 'sur-le-dos'],
		maternity: ['post-partum'],
		easierId: 'pompe-genoux',
		harderId: 'developpe-couche',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 180, arm: { to: [-44, 72] }, leg: bent },
				{ hip: [0, 10], torso: 180, arm: { to: [-34, 42], scale: [0.35, 1] }, leg: bent }
			],
			reps(2, 1.2),
			{ gear: [{ type: 'tapis', from: -78, to: 70 }, { type: 'halteres', axis: 'bout' }] }
		)
	}),
	free('developpe-epaules-halteres', {
		equipment: ['halteres'],
		pattern: 'pousser',
		primary: ['deltoides', 'triceps'],
		secondary: ['trapezes'],
		strains: ['charge', 'charge-axiale', 'bras-leves', 'coude', 'debout-immobile'],
		level: 2,
		easierId: 'elevations-laterales',
		harderId: 'developpe-militaire',
		illustration: face(
			[upright({ a: [-42, 84] }), upright({ a: [70, 98] })],
			reps(1.2, 2, 0.4, 0.4),
			{ gear: [{ type: 'halteres', axis: 'long' }] }
		)
	}),
	free('elevations-laterales', {
		equipment: ['halteres'],
		pattern: 'isolation',
		primary: ['deltoides'],
		secondary: ['trapezes'],
		intensity: 'legere',
		strains: ['charge', 'bras-horizontaux', 'debout-immobile'],
		maternity: ['grossesse', 'post-partum'],
		harderId: 'developpe-epaules-halteres',
		illustration: face([upright({ a: [-76, -80] }), upright({ a: [2, -4] })], reps(1.2, 2, 0.5, 0.4), {
			gear: [{ type: 'halteres', axis: 'bout' }]
		})
	}),
	free('rowing-haltere', {
		posture: 'appui',
		equipment: ['halteres'],
		props: ['support'],
		pattern: 'tirer',
		primary: ['dorsaux', 'biceps'],
		secondary: ['trapezes', 'lombaires'],
		strains: ['charge', 'coude'],
		maternity: ['post-partum'],
		unilateral: true,
		easierId: 'tirage-elastique-assis',
		harderId: 'rowing-barre',
		illustration: profil(
			[
				{
					hip: [-22, 84],
					torso: 15,
					head: 8,
					arm: { to: [20, 36] },
					arm2: { to: [40, 48], end: 0 },
					leg: foot(-16),
					leg2: foot(-34)
				},
				{
					hip: [-22, 84],
					torso: 15,
					head: 8,
					arm: { to: [2, 74] },
					arm2: { to: [40, 48], end: 0 },
					leg: foot(-16),
					leg2: foot(-34)
				}
			],
			reps(1.2, 1.8),
			{ gear: [{ type: 'banc', from: 26, to: 100, y: 45 }, { type: 'halteres', axis: 'long', single: true }] }
		)
	}),
	free('curl-halteres', {
		equipment: ['halteres'],
		pattern: 'isolation',
		primary: ['biceps'],
		secondary: ['avant-bras'],
		intensity: 'legere',
		strains: ['charge', 'coude', 'debout-immobile'],
		maternity: ['grossesse', 'post-partum'],
		easierId: 'curl-elastique',
		illustration: profil(
			[stand({ a: [-90, -84] }), stand({ a: [-82, 58] })],
			reps(1.2, 2),
			{ gear: [{ type: 'halteres', axis: 'bout' }] }
		)
	}),
	free('extension-triceps-haltere', {
		equipment: ['halteres'],
		pattern: 'isolation',
		primary: ['triceps'],
		secondary: ['deltoides'],
		intensity: 'legere',
		strains: ['charge', 'coude', 'bras-leves', 'debout-immobile'],
		easierId: 'extension-triceps-elastique',
		illustration: profil(
			[stand({ a: [84, 92] }), stand({ a: [82, 212] })],
			reps(1.8, 1.2),
			{ gear: [{ type: 'halteres', axis: 'long', single: true }] }
		)
	}),
	free('marche-fermier', {
		equipment: ['halteres'],
		pattern: 'porter',
		primary: ['avant-bras', 'trapezes'],
		secondary: ['abdominaux', 'mollets'],
		strains: ['charge', 'statique'],
		maternity: ['post-partum'],
		measure: 'duree',
		easierId: 'porter-sac',
		harderId: 'porter-valise',
		illustration: {
			...walk([{ a: [-88, -87] }, { a: [-90, -89] }], 0.42),
			gear: [{ type: 'halteres', axis: 'long' }]
		}
	}),
	free('mollets-halteres', {
		equipment: ['halteres'],
		pattern: 'isolation',
		primary: ['mollets'],
		secondary: ['avant-bras'],
		intensity: 'legere',
		strains: ['charge', 'cheville'],
		maternity: ['post-partum'],
		easierId: 'mollets-debout',
		illustration: profil(
			[
				stand({ a: [-88, -86] }),
				stand({ a: [-88, -86] }, { hip: [7, 101.5], leg: { to: [9.3, 17.9], end: -40 } })
			],
			reps(1, 1.8, 0.8),
			{ gear: [{ type: 'halteres', axis: 'long' }] }
		)
	}),
	free('squat-bulgare-halteres', {
		equipment: ['halteres'],
		props: ['support'],
		pattern: 'fente',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'adducteurs'],
		strains: ['charge', 'genou-profond', 'hanche-profonde', 'equilibre'],
		level: 3,
		unilateral: true,
		easierId: 'squat-bulgare',
		illustration: profil(
			[
				{
					hip: [-10, 89],
					torso: 84,
					arm: { a: [-90, -88] },
					leg: foot(10),
					leg2: { to: [-70, 50], end: 190 }
				},
				{
					hip: [-24, 52],
					torso: 78,
					arm: { a: [-92, -90] },
					leg: foot(10),
					leg2: { to: [-70, 50], end: 190 }
				}
			],
			reps(2, 1.3),
			{ gear: [{ type: 'banc', from: -128, to: -58, y: 44 }, { type: 'halteres', axis: 'long' }] }
		)
	}),

	/* Kettlebell */
	free('swing-kettlebell', {
		equipment: ['kettlebell'],
		pattern: 'charniere',
		primary: ['fessiers', 'ischios'],
		secondary: ['lombaires', 'deltoides'],
		intensity: 'elevee',
		impact: 'faible',
		strains: ['charge', 'buste-penche', 'bras-horizontaux'],
		level: 2,
		easierId: 'souleve-kettlebell',
		illustration: profil(
			[
				{ hip: [-26, 79], torso: 28, head: 16, arm: { a: [-122, -116] }, leg: foot() },
				stand({ a: [-8, -4] })
			],
			reps(0.6, 0.8, 0.15, 0.1),
			{ gear: [{ type: 'kettlebell' , single: true }] }
		)
	}),
	free('souleve-kettlebell', {
		equipment: ['kettlebell'],
		pattern: 'charniere',
		primary: ['fessiers', 'ischios'],
		secondary: ['quadriceps', 'lombaires'],
		strains: ['charge', 'buste-penche', 'hanche-profonde'],
		maternity: ['post-partum'],
		easierId: 'charniere-hanche',
		harderId: 'swing-kettlebell',
		illustration: profil(
			[
				{ hip: [-27, 60], torso: 40, head: 14, arm: { to: [10, 31] }, leg: foot() },
				stand({ to: [7, 77] })
			],
			reps(1.4, 2, 0.5, 0.3),
			{ gear: [{ type: 'kettlebell', single: true }] }
		)
	}),
	free('squat-kettlebell', {
		equipment: ['kettlebell'],
		pattern: 'squat',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'abdominaux'],
		strains: ['charge', 'genou-profond', 'hanche-profonde', 'cheville'],
		maternity: ['post-partum'],
		easierId: 'squat',
		illustration: profil(
			[stand({ to: [18, 112] }), { ...squatDown, arm: { to: [15, 62] } }],
			reps(2.2, 1.2, 0.5),
			{ gear: [{ type: 'kettlebell', single: true }] }
		)
	}),
	free('rowing-kettlebell', {
		equipment: ['kettlebell'],
		pattern: 'tirer',
		primary: ['dorsaux', 'biceps'],
		secondary: ['trapezes', 'lombaires'],
		strains: ['charge', 'coude', 'buste-penche'],
		level: 2,
		unilateral: true,
		easierId: 'rowing-haltere',
		illustration: profil(
			[
				{
					hip: [-28, 74],
					torso: 26,
					head: 10,
					arm: { to: [15, 34] },
					arm2: { to: [16, 58] },
					leg: foot(8),
					leg2: { to: [-52, 17], end: -40 }
				},
				{
					hip: [-28, 74],
					torso: 26,
					head: 10,
					arm: { to: [-6, 72] },
					arm2: { to: [16, 58] },
					leg: foot(8),
					leg2: { to: [-52, 17], end: -40 }
				}
			],
			reps(1.2, 1.8),
			{ gear: [{ type: 'kettlebell', single: true }] }
		)
	}),
	free('porter-valise', {
		equipment: ['kettlebell'],
		pattern: 'porter',
		primary: ['obliques', 'avant-bras'],
		secondary: ['trapezes', 'abducteurs'],
		strains: ['charge', 'statique'],
		level: 2,
		measure: 'duree',
		unilateral: true,
		easierId: 'marche-gainee',
		illustration: face(
			[
				upright({ a: [-84, -88] }, {
					arm2: { a: [-104, -98] },
					leg: frontLeg([0, 92.6], [9, 24]),
					leg2: { to: [-9, 8], end: -100 }
				}),
				upright({ a: [-84, -88] }, {
					arm2: { a: [-104, -98] },
					leg: { to: [9, 8], end: -80 },
					leg2: frontLeg([0, 92.6], [-9, 24], -1)
				})
			],
			reps(0.6, 0.6, 0.15, 0.15),
			{ gear: [{ type: 'kettlebell', single: true }] }
		)
	}),

	/* Barre et banc */
	free('developpe-couche', {
		posture: 'sol',
		equipment: ['barre-banc'],
		places: ['salle', 'maison'],
		pattern: 'pousser',
		primary: ['pectoraux', 'triceps'],
		secondary: ['deltoides'],
		strains: ['charge', 'epaule-etiree', 'coude', 'sur-le-dos'],
		level: 2,
		easierId: 'developpe-sol-halteres',
		illustration: profil(
			[
				{ hip: [0, 52], torso: 180, arm: { to: [-46, 114] }, leg: foot(40) },
				{ hip: [0, 52], torso: 180, arm: { to: [-34, 67], scale: [0.75, 1] }, leg: foot(40) }
			],
			reps(2.2, 1.2, 0.4, 0.6),
			{ gear: [{ type: 'banc', from: -82, to: 14, y: 42 }, { type: 'barre', behind: true }] }
		)
	}),
	free('developpe-incline-halteres', {
		posture: 'assis',
		equipment: ['barre-banc', 'halteres'],
		places: ['salle', 'maison'],
		pattern: 'pousser',
		primary: ['pectoraux', 'deltoides'],
		secondary: ['triceps'],
		strains: ['charge', 'bras-leves', 'coude', 'epaule-etiree'],
		level: 2,
		easierId: 'developpe-sol-halteres',
		illustration: profil(
			[
				{ hip: [0, 52], torso: 140, arm: { to: [-33, 143] }, leg: foot(42) },
				{ hip: [0, 52], torso: 140, arm: { to: [-20, 98], scale: [0.5, 1] }, leg: foot(42) }
			],
			reps(2, 1.2),
			{ gear: [{ type: 'siege' }, { type: 'halteres', axis: 'bout' }] }
		)
	}),
	free('squat-barre', {
		equipment: ['barre-banc'],
		places: ['salle', 'maison'],
		pattern: 'squat',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'lombaires'],
		strains: ['charge', 'charge-axiale', 'nuque', 'genou-profond', 'hanche-profonde', 'cheville'],
		level: 3,
		easierId: 'squat-goblet',
		illustration: profil(
			[
				stand({ to: [-7, 143], bend: 1, scale: [0.7, 0.6] }),
				{
					hip: [-30, 47],
					torso: 56,
					head: 14,
					arm: { to: [-8, 95], bend: 1, scale: [0.7, 0.6] },
					leg: foot()
				}
			],
			reps(2.4, 1.4, 0.4, 0.6),
			{ gear: [{ type: 'barre', at: 'epaules' }] }
		)
	}),
	free('squat-box', {
		equipment: ['barre-banc'],
		places: ['salle', 'maison'],
		pattern: 'squat',
		primary: ['fessiers', 'quadriceps'],
		secondary: ['ischios', 'lombaires'],
		strains: ['charge', 'charge-axiale', 'nuque', 'hanche-profonde'],
		level: 2,
		easierId: 'squat-goblet',
		harderId: 'squat-barre',
		illustration: profil(
			[
				stand({ to: [-7, 143], bend: 1, scale: [0.7, 0.6] }),
				{
					hip: [-36, 53],
					torso: 58,
					head: 14,
					arm: { to: [-12, 102], bend: 1, scale: [0.7, 0.6] },
					leg: foot()
				}
			],
			reps(2.4, 1.4, 0.8, 0.6),
			{ gear: [{ type: 'bloc', from: -66, to: -20, y: 42 }, { type: 'barre', at: 'epaules' }] }
		)
	}),
	free('souleve-de-terre', {
		equipment: ['barre-banc'],
		places: ['salle', 'maison'],
		pattern: 'charniere',
		primary: ['fessiers', 'ischios'],
		secondary: ['lombaires', 'quadriceps', 'avant-bras', 'trapezes'],
		strains: ['charge', 'charge-axiale', 'buste-penche', 'hanche-profonde'],
		level: 3,
		easierId: 'souleve-roumain',
		illustration: profil(
			[
				{ hip: [-29, 62], torso: 35, head: 12, arm: { to: [10, 31] }, leg: foot() },
				stand({ to: [8, 77] })
			],
			reps(1.6, 2.2, 0.6, 0.4),
			{ gear: [{ type: 'barre', radius: 20 }] }
		)
	}),
	free('souleve-roumain', {
		equipment: ['barre-banc'],
		places: ['salle', 'maison'],
		pattern: 'charniere',
		primary: ['ischios', 'fessiers'],
		secondary: ['lombaires', 'avant-bras'],
		strains: ['charge', 'buste-penche', 'hanche-profonde'],
		level: 2,
		easierId: 'souleve-roumain-halteres',
		harderId: 'souleve-de-terre',
		illustration: profil(
			[
				stand({ a: [-83, -79] }),
				{ hip: [-22, 84], torso: 18, head: 14, arm: { a: [-97, -95] }, leg: foot() }
			],
			reps(2.4, 1.4, 0.4, 0.6),
			{ gear: [{ type: 'barre' }] }
		)
	}),
	free('rowing-barre', {
		equipment: ['barre-banc'],
		places: ['salle', 'maison'],
		pattern: 'tirer',
		primary: ['dorsaux', 'trapezes'],
		secondary: ['biceps', 'lombaires'],
		strains: ['charge', 'coude', 'buste-penche', 'statique'],
		level: 2,
		easierId: 'rowing-haltere',
		illustration: profil(
			[
				{ hip: [-24, 82], torso: 27, head: 10, arm: { to: [15, 41] }, leg: foot() },
				{ hip: [-24, 82], torso: 27, head: 10, arm: { to: [1, 82] }, leg: foot() }
			],
			reps(1.2, 1.8),
			{ gear: [{ type: 'barre' }] }
		)
	}),
	free('developpe-militaire', {
		equipment: ['barre-banc'],
		places: ['salle', 'maison'],
		pattern: 'pousser',
		primary: ['deltoides', 'triceps'],
		secondary: ['trapezes', 'abdominaux'],
		strains: ['charge', 'charge-axiale', 'bras-leves', 'coude', 'debout-immobile'],
		level: 3,
		easierId: 'developpe-epaules-halteres',
		illustration: face(
			[
				upright({ to: [29, 146], scale: [0.8, 0.9] }),
				upright({ to: [27, 198] })
			],
			reps(1.3, 2, 0.4, 0.5),
			{ gear: [{ type: 'barre', radius: 15 }] }
		)
	}),
	free('hip-thrust', {
		posture: 'sol',
		equipment: ['barre-banc'],
		places: ['salle', 'maison'],
		pattern: 'charniere',
		primary: ['fessiers'],
		secondary: ['ischios', 'quadriceps'],
		strains: ['charge', 'sur-le-dos'],
		level: 2,
		easierId: 'pont-fessier',
		illustration: profil(
			[
				{ hip: [0, 25], torso: 146.5, arm: { to: [9, 40] }, leg: foot(46) },
				{ hip: [7.5, 51], torso: 180, head: -14, arm: { to: [9, 67] }, leg: foot(46) }
			],
			reps(1.2, 1.8, 0.8, 0.3),
			{ gear: [{ type: 'banc', from: -70, to: -26, y: 41 }, { type: 'barre', radius: 18 }] }
		)
	}),

	/* Barre de traction */
	light('traction', {
		equipment: ['barre-traction'],
		pattern: 'tirer',
		primary: ['dorsaux', 'biceps'],
		secondary: ['trapezes', 'avant-bras'],
		intensity: 'elevee',
		strains: ['suspension', 'bras-leves', 'coude'],
		level: 3,
		easierId: 'traction-elastique',
		illustration: dos(
			[
				{ hip: [0, 112], torso: 90, arm: { to: [30, 220] }, leg: { a: [-88, -92], end: -88 } },
				{ hip: [0, 163], torso: 90, arm: { to: [30, 220] }, leg: { a: [-88, -92], end: -88 } }
			],
			reps(1.2, 2.2, 0.5, 0.6),
			{ gear: [{ type: 'barre-fixe', from: -62, to: 62, y: 220 }] }
		)
	}),
	light('traction-supination', {
		equipment: ['barre-traction'],
		pattern: 'tirer',
		primary: ['biceps', 'dorsaux'],
		secondary: ['avant-bras', 'pectoraux'],
		intensity: 'elevee',
		strains: ['suspension', 'bras-leves', 'coude'],
		level: 3,
		easierId: 'traction-elastique',
		harderId: 'traction',
		illustration: face(
			[
				{ hip: [0, 112], torso: 90, arm: { to: [16, 220] }, leg: { a: [-88, -92], end: -84 } },
				{ hip: [0, 160], torso: 90, arm: { to: [16, 220] }, leg: { a: [-88, -92], end: -84 } }
			],
			reps(1.2, 2.2, 0.5, 0.6),
			{ gear: [{ type: 'barre-fixe', from: -62, to: 62, y: 220 }] }
		)
	}),
	light('traction-elastique', {
		equipment: ['barre-traction', 'elastiques'],
		pattern: 'tirer',
		primary: ['dorsaux', 'biceps'],
		secondary: ['trapezes', 'avant-bras'],
		strains: ['suspension', 'bras-leves', 'coude'],
		level: 2,
		easierId: 'rowing-australien',
		harderId: 'traction',
		illustration: dos(
			[
				{
					hip: [0, 112],
					torso: 90,
					arm: { to: [28, 220] },
					leg: frontLeg([0, 112], [7, 32]),
					leg2: frontLeg([0, 112], [-7, 32], -1)
				},
				{
					hip: [0, 160],
					torso: 90,
					arm: { to: [28, 220] },
					leg: frontLeg([0, 160], [7, 80]),
					leg2: frontLeg([0, 160], [-7, 80], -1)
				}
			],
			reps(1.2, 2.2, 0.5, 0.6),
			{
				gear: [
					{ type: 'barre-fixe', from: -62, to: 62, y: 220 },
					{ type: 'elastique', from: [0, 220], to: 'cheville' }
				]
			}
		)
	}),
	light('suspension-active', {
		equipment: ['barre-traction'],
		pattern: 'tirer',
		primary: ['avant-bras', 'trapezes'],
		secondary: ['dorsaux'],
		strains: ['suspension', 'bras-leves', 'statique'],
		level: 2,
		measure: 'duree',
		easierId: 'tirage-vertical-elastique',
		harderId: 'traction-elastique',
		illustration: dos(
			[
				{ hip: [0, 110], torso: 90, head: 0, arm: { to: [28, 220] }, leg: { a: [-88, -92], end: -88 } },
				{ hip: [0, 117], torso: 90, head: 0, arm: { to: [28, 220] }, leg: { a: [-88, -92], end: -88 } }
			],
			reps(1.2, 1.6, 3, 0.8),
			{ gear: [{ type: 'barre-fixe', from: -62, to: 62, y: 220 }] }
		)
	}),
	light('releve-genoux-suspendu', {
		equipment: ['barre-traction'],
		pattern: 'gainage',
		primary: ['abdominaux'],
		secondary: ['obliques', 'avant-bras'],
		strains: ['suspension', 'bras-leves', 'enroulement'],
		level: 3,
		easierId: 'abaisse-jambes',
		illustration: profil(
			[
				{ hip: [0, 112], torso: 90, arm: { to: [0, 220] }, leg: { a: [-86, -92], end: -30 } },
				{
					hip: [2, 113],
					torso: 100,
					curve: -20,
					arm: { to: [0, 220] },
					leg: { a: [28, -78], end: -10 }
				}
			],
			reps(1.4, 2),
			{ gear: [{ type: 'barre-fixe', from: -5, to: 5, y: 220 }] }
		)
	}),
	light('rowing-australien', {
		posture: 'sol',
		equipment: ['barre-traction'],
		pattern: 'tirer',
		primary: ['dorsaux', 'biceps'],
		secondary: ['trapezes', 'abdominaux'],
		strains: ['coude', 'bras-horizontaux', 'statique'],
		level: 2,
		easierId: 'tirage-elastique-assis',
		harderId: 'traction-elastique',
		illustration: profil(
			[
				{
					hip: [-12.8, 24.5],
					torso: 168.5,
					arm: { to: [-28, 84] },
					leg: { to: [70, 9], end: 76 }
				},
				{
					hip: [-2.5, 52],
					torso: 149,
					arm: { to: [-28, 84] },
					leg: { to: [70, 9], end: 60 }
				}
			],
			reps(1.2, 2),
			{ gear: [{ type: 'barre-fixe', from: -33, to: -23, y: 84 }] }
		)
	}),

	/* Élastiques */
	light('tirage-elastique-assis', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'tirer',
		primary: ['dorsaux', 'trapezes'],
		secondary: ['biceps'],
		intensity: 'legere',
		strains: ['coude'],
		maternity: ['grossesse', 'post-partum'],
		easierId: 'serrage-omoplates',
		harderId: 'rowing-australien',
		illustration: profil(
			[
				{ hip: [0, 11], torso: 86, arm: { to: [56, 46] }, leg: { to: [80, 11], end: 88 } },
				{ hip: [0, 11], torso: 94, arm: { to: [12, 32] }, leg: { to: [80, 11], end: 88 } }
			],
			reps(1.2, 1.8, 0.6),
			{ gear: [{ type: 'tapis', from: -30, to: 100 }, { type: 'elastique', from: 'pieds' }] }
		)
	}),
	light('tirage-vertical-elastique', {
		pattern: 'tirer',
		primary: ['dorsaux'],
		secondary: ['biceps', 'trapezes'],
		strains: ['coude', 'bras-leves'],
		maternity: ['post-partum'],
		easierId: 'tirage-elastique-assis',
		harderId: 'traction-elastique',
		illustration: dos(
			[
				{ hip: [0, 88], torso: 90, arm: { to: [34, 194] }, leg: frontLeg([0, 88], [14, 8]) },
				{ hip: [0, 88], torso: 90, arm: { to: [36, 143] }, leg: frontLeg([0, 88], [14, 8]) }
			],
			reps(1.2, 1.8, 0.6),
			{ gear: [{ type: 'elastique', from: [0, 216] }] }
		)
	}),
	light('developpe-elastique', {
		pattern: 'pousser',
		primary: ['pectoraux', 'triceps'],
		secondary: ['deltoides', 'abdominaux'],
		strains: ['coude', 'bras-horizontaux'],
		maternity: ['grossesse', 'post-partum'],
		easierId: 'pompe-mur',
		harderId: 'pompe',
		illustration: profil(
			[
				{ hip: [-1, 90], torso: 86, arm: { to: [22, 124] }, leg: foot(16), leg2: foot(-20) },
				{ hip: [-1, 90], torso: 86, arm: { to: [62, 128] }, leg: foot(16), leg2: foot(-20) }
			],
			reps(1.2, 1.8),
			{ gear: [{ type: 'elastique', from: [-72, 122] }] }
		)
	}),
	light('ecarte-elastique', {
		pattern: 'tirer',
		primary: ['deltoides', 'trapezes'],
		secondary: ['dorsaux'],
		intensity: 'legere',
		strains: ['bras-horizontaux'],
		maternity: ['grossesse', 'post-partum'],
		easierId: 'serrage-omoplates',
		harderId: 'tirage-elastique-assis',
		illustration: dos(
			[
				upright({ to: [15, 130], scale: [0.3, 0.3] }),
				upright({ to: [77, 137] })
			],
			reps(1.2, 1.8, 0.6),
			{ gear: [{ type: 'elastique', from: 'mains' }] }
		)
	}),
	light('curl-elastique', {
		pattern: 'isolation',
		primary: ['biceps'],
		secondary: ['avant-bras'],
		intensity: 'legere',
		strains: ['coude'],
		maternity: ['grossesse', 'post-partum'],
		harderId: 'curl-halteres',
		illustration: profil([stand({ a: [-90, -78] }), stand({ a: [-82, 56] })], reps(1.2, 2), {
			gear: [{ type: 'elastique', from: 'pieds' }]
		})
	}),
	light('extension-triceps-elastique', {
		pattern: 'isolation',
		primary: ['triceps'],
		secondary: ['avant-bras'],
		intensity: 'legere',
		strains: ['coude'],
		maternity: ['grossesse', 'post-partum'],
		harderId: 'dips-chaise',
		illustration: profil(
			[
				stand({ a: [-82, 34] }, { torso: 82 }),
				stand({ a: [-94, -84] }, { torso: 82 })
			],
			reps(1.2, 1.8),
			{ gear: [{ type: 'elastique', from: [36, 206] }] }
		)
	}),
	light('squat-elastique', {
		pattern: 'squat',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios'],
		strains: ['genou-profond', 'hanche-profonde', 'cheville'],
		maternity: ['post-partum'],
		easierId: 'assis-debout',
		harderId: 'squat-goblet',
		illustration: profil(
			[stand({ to: [16, 132] }), { ...squatDown, arm: { to: [12, 82] } }],
			reps(2.2, 1.2, 0.5),
			{ gear: [{ type: 'elastique', from: 'pieds' }] }
		)
	}),
	light('charniere-elastique', {
		pattern: 'charniere',
		primary: ['fessiers', 'ischios'],
		secondary: ['lombaires'],
		strains: ['buste-penche', 'hanche-profonde'],
		maternity: ['post-partum'],
		easierId: 'charniere-hanche',
		harderId: 'souleve-roumain-halteres',
		illustration: profil(
			[
				{ hip: [-26, 80], torso: 24, head: 14, arm: { a: [-124, -120] }, leg: foot() },
				stand({ a: [-92, -84] })
			],
			reps(1.2, 2, 0.5, 0.3),
			{ gear: [{ type: 'elastique', from: [-92, 34] }] }
		)
	}),
	light('pas-lateral-elastique', {
		pattern: 'isolation',
		primary: ['abducteurs'],
		secondary: ['fessiers', 'quadriceps'],
		intensity: 'legere',
		strains: [],
		maternity: ['grossesse', 'post-partum'],
		easierId: 'abduction-allongee',
		illustration: face(
			[
				{
					hip: [0, 82],
					torso: 90,
					arm: { a: [-60, -140] },
					leg: frontLeg([0, 82], [14, 8], 1, 1.004),
					leg2: frontLeg([0, 82], [-14, 8], -1, 1.004)
				},
				{
					hip: [10, 79],
					torso: 90,
					arm: { a: [-60, -140] },
					leg: frontLeg([10, 79], [48, 8], 1, 1.004),
					leg2: frontLeg([10, 79], [-14, 8], -1, 1.004)
				}
			],
			reps(0.8, 1.2, 0.3, 0.3),
			{ gear: [{ type: 'elastique', from: 'mains', to: 'genoux' }] }
		)
	}),
	light('rotation-elastique', {
		pattern: 'rotation',
		primary: ['obliques'],
		secondary: ['abdominaux', 'deltoides'],
		strains: ['torsion', 'bras-horizontaux'],
		level: 2,
		unilateral: true,
		easierId: 'rotation-debout',
		illustration: face(
			[
				{
					hip: [0, 88],
					torso: 90,
					arm: { to: [-28, 146] },
					arm2: { to: [-34, 144] },
					leg: frontLeg([0, 88], [24, 8]),
					leg2: frontLeg([0, 88], [-24, 8], -1)
				},
				{
					hip: [2, 87],
					torso: 88,
					arm: { to: [32, 92] },
					arm2: { to: [27, 92] },
					leg: frontLeg([2, 87], [24, 8]),
					leg2: frontLeg([2, 87], [-24, 8], -1)
				}
			],
			reps(1.1, 1.6),
			{ gear: [{ type: 'elastique', from: [-88, 172] }] }
		)
	}),
	light('kickback-elastique', {
		posture: 'appui',
		props: ['chaise'],
		pattern: 'isolation',
		primary: ['fessiers'],
		secondary: ['ischios'],
		intensity: 'legere',
		strains: ['equilibre'],
		maternity: ['post-partum'],
		unilateral: true,
		easierId: 'extension-hanche-bureau',
		illustration: profil(
			[
				{
					hip: [-1, 92],
					torso: 80,
					arm: { to: [46, 95] },
					leg: { a: [-70, -105], end: -6 },
					leg2: foot()
				},
				{
					hip: [-1, 92],
					torso: 76,
					arm: { to: [46, 95] },
					leg: { a: [-120, -126], end: -18 },
					leg2: foot()
				}
			],
			reps(1.1, 1.6, 0.6),
			{
				gear: [
					{ type: 'chaise', x: 62, y: 45 },
					{ type: 'elastique', from: 'pieds', to: 'cheville' }
				]
			}
		)
	}),
	light('rotation-externe-elastique', {
		pattern: 'isolation',
		primary: ['deltoides'],
		secondary: ['trapezes'],
		intensity: 'legere',
		strains: [],
		maternity: ['grossesse', 'post-partum'],
		harderId: 'ecarte-elastique',
		illustration: face(
			[
				upright({ to: [13, 104], scale: [1, 0.2] }),
				upright({ to: [47, 110] })
			],
			reps(1.1, 1.8, 0.6),
			{ gear: [{ type: 'elastique', from: 'mains' }] }
		)
	}),

	/* Machines */
	gym('presse-cuisses', {
		posture: 'assis-jambes',
		pattern: 'squat',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios'],
		strains: ['charge', 'hanche-profonde', 'genou-profond'],
		maternity: ['post-partum'],
		easierId: 'assis-debout',
		harderId: 'squat-barre',
		illustration: profil(
			[
				{ hip: [0, 38], torso: 130, arm: { to: [4, 28] }, leg: { to: [68, 82], end: 128 } },
				{ hip: [0, 38], torso: 130, arm: { to: [4, 28] }, leg: { to: [38, 57], end: 128 } }
			],
			reps(2.2, 1.3),
			{ gear: [{ type: 'siege' }, { type: 'presse' }] }
		)
	}),
	gym('extension-jambes-machine', {
		posture: 'assis-jambes',
		pattern: 'isolation',
		primary: ['quadriceps'],
		secondary: [],
		intensity: 'legere',
		strains: ['charge'],
		maternity: ['post-partum'],
		easierId: 'extension-genou-bureau',
		illustration: profil(
			[
				{ hip: [0, 54], torso: 98, arm: { to: [4, 42] }, leg: { a: [-2, -88], end: 0 } },
				{ hip: [0, 54], torso: 98, arm: { to: [4, 42] }, leg: { a: [0, -8], end: 76 } }
			],
			reps(1.3, 2, 0.6),
			{ gear: [{ type: 'siege' }, { type: 'levier', pivot: [43, 52], to: 'cheville', side: 1 }] }
		)
	}),
	gym('flexion-jambes-machine', {
		posture: 'assis-jambes',
		pattern: 'isolation',
		primary: ['ischios'],
		secondary: ['mollets'],
		intensity: 'legere',
		strains: ['charge'],
		maternity: ['post-partum'],
		easierId: 'pont-fessier',
		illustration: profil(
			[
				{ hip: [0, 58], torso: 98, arm: { to: [4, 46] }, leg: { a: [0, -8], end: 80 } },
				{ hip: [0, 58], torso: 98, arm: { to: [4, 46] }, leg: { a: [-2, -100], end: -8 } }
			],
			reps(1.3, 2, 0.6),
			{ gear: [{ type: 'siege' }, { type: 'levier', pivot: [43, 57], to: 'cheville', side: -1 }] }
		)
	}),
	gym('tirage-vertical-machine', {
		posture: 'assis',
		pattern: 'tirer',
		primary: ['dorsaux', 'biceps'],
		secondary: ['trapezes'],
		strains: ['charge', 'bras-leves', 'coude'],
		maternity: ['post-partum'],
		easierId: 'tirage-vertical-elastique',
		harderId: 'traction-elastique',
		illustration: profil(
			[
				{ hip: [0, 52], torso: 92, arm: { to: [14, 158] }, leg: foot(42) },
				{ hip: [0, 52], torso: 100, arm: { to: [12, 104] }, leg: foot(42) }
			],
			reps(1.3, 2),
			{ gear: [{ type: 'bloc', from: -16, to: 18, y: 42 }, { type: 'poulie', mast: 82, pulley: [16, 196] }] }
		)
	}),
	gym('tirage-horizontal-machine', {
		posture: 'assis',
		pattern: 'tirer',
		primary: ['dorsaux', 'trapezes'],
		secondary: ['biceps', 'lombaires'],
		strains: ['charge', 'coude'],
		maternity: ['post-partum'],
		easierId: 'tirage-elastique-assis',
		harderId: 'rowing-barre',
		illustration: profil(
			[
				{ hip: [0, 42], torso: 82, arm: { to: [64, 68] }, leg: { to: [72, 30], end: 72 } },
				{ hip: [0, 42], torso: 94, arm: { to: [14, 60] }, leg: { to: [72, 30], end: 72 } }
			],
			reps(1.3, 2, 0.5),
			{ gear: [{ type: 'banc', from: -34, to: 40, y: 32 }, { type: 'poulie', mast: 118, pulley: [108, 66] }] }
		)
	}),
	gym('developpe-machine', {
		posture: 'assis',
		pattern: 'pousser',
		primary: ['pectoraux', 'triceps'],
		secondary: ['deltoides'],
		strains: ['charge', 'coude', 'bras-horizontaux'],
		maternity: ['post-partum'],
		easierId: 'developpe-elastique',
		harderId: 'developpe-couche',
		illustration: profil(
			[
				{ hip: [0, 52], torso: 98, arm: { to: [16, 88] }, leg: foot(42) },
				{ hip: [0, 52], torso: 98, arm: { to: [53, 92] }, leg: foot(42) }
			],
			reps(1.3, 2),
			{ gear: [{ type: 'siege' }, { type: 'levier', pivot: [34, 168], to: 'mains' }] }
		)
	}),
	gym('triceps-poulie', {
		pattern: 'isolation',
		primary: ['triceps'],
		secondary: ['avant-bras'],
		intensity: 'legere',
		strains: ['charge', 'coude'],
		maternity: ['post-partum'],
		easierId: 'extension-triceps-elastique',
		illustration: profil(
			[
				stand({ a: [-82, 34] }, { torso: 82 }),
				stand({ a: [-94, -76] }, { torso: 82 })
			],
			reps(1.2, 1.8),
			{ gear: [{ type: 'poulie', mast: 78, pulley: [34, 200] }] }
		)
	})
];
