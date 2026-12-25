import type { LimbPose, Point, Pose } from '../silhouette/types.ts';
import { chair, dos, face, foot, frontLeg, loop, maker, profil, reps, stand, upright } from './build.ts';
import type { Exercise } from './types.ts';

/** Compléments : salle, haltères, kettlebell, poids du corps, cardio et équilibre. */
const free = maker({ category: 'musculation', posture: 'debout', places: ['maison', 'salle'], minAge: 16, strains: ['charge'] });
const light = maker({ category: 'musculation', posture: 'debout', places: ['maison', 'salle', 'exterieur'], equipment: ['elastiques'] });
const gym = maker({ category: 'musculation', posture: 'debout', places: ['salle'], equipment: ['machines'], minAge: 16, strains: ['charge'] });
const body = maker({ category: 'renforcement', posture: 'debout', places: ['maison', 'salle', 'exterieur'] });
const move = maker({ category: 'cardio', posture: 'debout', places: ['maison', 'salle', 'exterieur'], measure: 'duree', pattern: 'cardio' });
const steady = maker({
	category: 'equilibre',
	pattern: 'equilibre',
	posture: 'appui',
	places: ['maison', 'salle', 'exterieur', 'travail'],
	props: ['appui'],
	intensity: 'legere',
	strains: ['equilibre']
});

const down: LimbPose = { a: [-90, -88] };
const bells = { type: 'halteres', axis: 'long' } as const;
/** Allongé sur un banc de 42 cm, pieds au sol. */
const onBench = (arm: LimbPose): Pose => ({ hip: [0, 52], torso: 180, arm, leg: foot(40) });
const bench = { type: 'banc', from: -82, to: 14, y: 42 } as const;
/** Fente : pied avant en `front`, l'autre derrière, genou près du sol. */
const lunge = (arm: LimbPose, near: boolean): Pose => {
	const [front, back]: LimbPose[] = [foot(34), { to: [-44, 22], end: -60 }];
	return { hip: [0, 49], torso: 84, arm, leg: near ? front! : back!, leg2: near ? back! : front! };
};
/** Plan de travail le long du corps, du côté opposé au spectateur. */
const beside = { type: 'plan', from: -62, to: 62, y: 88 } as const;
const hand: LimbPose = { to: [21, 92], end: -10 };
const loose: LimbPose = { a: [-94, -76] };
const hips: LimbPose = { a: [-60, -140] };
const wide = (hip: Point) => ({ leg: frontLeg(hip, [24, 8]), leg2: frontLeg(hip, [-24, 8], -1) });

export const complements: Exercise[] = [
	/* Haltères */
	free('curl-marteau', {
		equipment: ['halteres'],
		pattern: 'isolation',
		primary: ['biceps', 'avant-bras'],
		secondary: [],
		intensity: 'legere',
		strains: ['charge', 'coude', 'debout-immobile'],
		maternity: ['grossesse', 'post-partum'],
		easierId: 'curl-elastique',
		illustration: profil([stand({ a: [-90, -84] }), stand({ a: [-84, 54] })], reps(1.2, 2), { gear: [bells] })
	}),
	free('developpe-couche-halteres', {
		posture: 'sol',
		equipment: ['barre-banc', 'halteres'],
		pattern: 'pousser',
		primary: ['pectoraux', 'triceps'],
		secondary: ['deltoides'],
		strains: ['charge', 'epaule-etiree', 'coude', 'sur-le-dos'],
		level: 2,
		easierId: 'developpe-sol-halteres',
		harderId: 'developpe-couche',
		illustration: profil(
			[onBench({ to: [-46, 114] }), onBench({ to: [-36, 68], scale: [0.6, 1] })],
			reps(2.2, 1.2, 0.4, 0.5),
			{ gear: [bench, { type: 'halteres', axis: 'bout' }] }
		)
	}),
	free('pullover-haltere', {
		posture: 'sol',
		equipment: ['barre-banc', 'halteres'],
		pattern: 'isolation',
		primary: ['pectoraux'],
		secondary: ['dorsaux', 'triceps'],
		strains: ['charge', 'bras-leves', 'epaule-etiree', 'sur-le-dos'],
		level: 2,
		easierId: 'developpe-sol-halteres',
		illustration: profil([onBench({ a: [84, 96] }), onBench({ a: [146, 164] })], reps(2.2, 1.6, 0.4), {
			gear: [bench, { ...bells, single: true }]
		})
	}),
	free('fente-marchee-halteres', {
		equipment: ['halteres'],
		places: ['salle', 'maison', 'exterieur'],
		pattern: 'fente',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'avant-bras', 'mollets'],
		strains: ['charge', 'genou-profond', 'hanche-profonde', 'equilibre'],
		level: 3,
		easierId: 'fente-arriere-halteres',
		illustration: profil(
			[
				{ hip: [0, 91], torso: 86, arm: down, leg: { to: [-2, 24], end: -24 }, leg2: foot() },
				lunge(down, true),
				{ hip: [0, 91], torso: 86, arm: down, leg: foot(), leg2: { to: [-2, 24], end: -24 } },
				lunge(down, false)
			],
			[
				{ pose: 1, move: 0.9, hold: 0.2 },
				{ pose: 2, move: 0.9 },
				{ pose: 3, move: 0.9, hold: 0.2 },
				{ pose: 0, move: 0.9 }
			],
			{ gear: [bells] }
		)
	}),
	free('montee-marche-halteres', {
		equipment: ['halteres'],
		props: ['marche'],
		pattern: 'fente',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'mollets', 'avant-bras'],
		strains: ['charge', 'equilibre', 'genou-profond'],
		level: 2,
		unilateral: true,
		easierId: 'montee-marche',
		harderId: 'fente-marchee-halteres',
		illustration: profil(
			[
				{ hip: [4, 88], torso: 80, arm: down, leg: { to: [38, 40], end: 0 }, leg2: { to: [-4, 9], end: -4 } },
				{ hip: [36, 124], torso: 88, arm: down, leg: { to: [38, 40], end: 0 }, leg2: { to: [30, 48], end: -20 } }
			],
			reps(1.1, 1.7),
			{ gear: [{ type: 'bloc', from: 26, to: 92, y: 32 }, bells] }
		)
	}),
	free('souleve-une-jambe-haltere', {
		equipment: ['halteres'],
		pattern: 'charniere',
		primary: ['ischios', 'fessiers'],
		secondary: ['lombaires', 'abducteurs'],
		strains: ['charge', 'equilibre', 'buste-penche', 'hanche-profonde'],
		level: 3,
		unilateral: true,
		easierId: 'souleve-une-jambe',
		illustration: profil(
			[
				stand({ a: [-86, -82] }, { leg2: { a: [-70, -105], end: -6 } }),
				{ hip: [-5, 91.5], torso: 60, head: 6, arm: { a: [-90, -86] }, leg: foot(), leg2: { a: [-115, -150], end: -50 } },
				{ hip: [-10, 89], torso: 14, head: 10, arm: { a: [-91, -89] }, leg: foot(), leg2: { a: [-180, -182], end: -98 } }
			],
			[
				{ pose: 1, move: 1 },
				{ pose: 2, move: 1.4, hold: 0.4 },
				{ pose: 1, move: 1 },
				{ pose: 0, move: 0.7, hold: 0.5 }
			],
			{ gear: [{ type: 'halteres', axis: 'bout' }] }
		)
	}),
	free('squat-presse-halteres', {
		equipment: ['halteres'],
		pattern: 'squat',
		primary: ['quadriceps', 'deltoides'],
		secondary: ['fessiers', 'triceps', 'abdominaux'],
		intensity: 'elevee',
		strains: ['charge', 'charge-axiale', 'genou-profond', 'hanche-profonde', 'cheville', 'bras-leves', 'coude'],
		level: 3,
		easierId: 'squat-goblet',
		illustration: profil(
			[
				stand({ to: [15, 142] }),
				{ hip: [-26, 48], torso: 66, head: 10, arm: { to: [9, 92] }, leg: foot() },
				stand({ to: [6, 197] }, { torso: 90 })
			],
			[
				{ pose: 1, move: 1.4, hold: 0.2 },
				{ pose: 0, move: 0.7 },
				{ pose: 2, move: 0.7, hold: 0.4 },
				{ pose: 0, move: 0.9, hold: 0.3 }
			],
			{ gear: [{ type: 'halteres', axis: 'bout' }] }
		)
	}),

	/* Kettlebell */
	free('fente-kettlebell', {
		equipment: ['kettlebell'],
		pattern: 'fente',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'abdominaux'],
		strains: ['charge', 'genou-profond', 'hanche-profonde', 'equilibre'],
		level: 2,
		unilateral: true,
		easierId: 'fente-arriere',
		illustration: profil(
			[
				stand({ to: [18, 112] }, { leg2: foot() }),
				{ hip: [-34, 49], torso: 84, arm: { to: [-10, 69] }, leg: foot(), leg2: { to: [-78, 22], end: -60 } }
			],
			reps(1.6, 1.2),
			{ gear: [{ type: 'kettlebell', single: true }] }
		)
	}),
	free('developpe-kettlebell', {
		equipment: ['kettlebell'],
		pattern: 'pousser',
		primary: ['deltoides', 'triceps'],
		secondary: ['trapezes', 'obliques'],
		strains: ['charge', 'charge-axiale', 'bras-leves', 'coude', 'debout-immobile'],
		level: 2,
		unilateral: true,
		easierId: 'developpe-epaules-elastique',
		illustration: face(
			[upright({ a: [-50, 96] }, { arm2: { a: [-120, -40] } }), upright({ a: [74, 92] }, { arm2: { a: [-120, -40] } })],
			reps(1.2, 2, 0.4, 0.4),
			{ gear: [{ type: 'kettlebell', single: true }] }
		)
	}),
	free('epaule-kettlebell', {
		equipment: ['kettlebell'],
		pattern: 'charniere',
		primary: ['fessiers', 'ischios'],
		secondary: ['trapezes', 'avant-bras', 'deltoides'],
		intensity: 'elevee',
		strains: ['charge', 'buste-penche', 'hanche-profonde', 'coude'],
		level: 3,
		unilateral: true,
		easierId: 'swing-kettlebell',
		illustration: profil(
			[
				{ hip: [-26, 79], torso: 28, head: 16, arm: { to: [-8, 46] }, arm2: { a: [-120, -100] }, leg: foot() },
				stand({ to: [15, 126] }, { arm2: { a: [-96, -84] } })
			],
			reps(0.9, 1.1, 0.5, 0.2),
			{ gear: [{ type: 'kettlebell', single: true }] }
		)
	}),

	/* Barre */
	free('squat-avant', {
		equipment: ['barre-banc'],
		pattern: 'squat',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['abdominaux', 'trapezes'],
		strains: ['charge', 'charge-axiale', 'genou-profond', 'hanche-profonde', 'cheville'],
		level: 3,
		easierId: 'squat-goblet',
		illustration: profil(
			[
				stand({ to: [11, 142], scale: [0.9, 0.6] }),
				{ hip: [-24, 46], torso: 69, head: 8, arm: { to: [3, 94], scale: [0.9, 0.6] }, leg: foot() }
			],
			reps(2.4, 1.4, 0.4, 0.6),
			{ gear: [{ type: 'barre' }] }
		)
	}),
	free('curl-barre', {
		equipment: ['barre-banc'],
		pattern: 'isolation',
		primary: ['biceps'],
		secondary: ['avant-bras'],
		strains: ['charge', 'coude', 'debout-immobile'],
		level: 2,
		easierId: 'curl-halteres',
		illustration: profil([stand({ a: [-88, -80] }), stand({ a: [-82, 52] })], reps(1.3, 2.2), { gear: [{ type: 'barre', radius: 12 }] })
	}),
	free('developpe-serre', {
		posture: 'sol',
		equipment: ['barre-banc'],
		pattern: 'pousser',
		primary: ['triceps', 'pectoraux'],
		secondary: ['deltoides'],
		strains: ['charge', 'coude', 'sur-le-dos'],
		level: 2,
		easierId: 'developpe-sol-halteres',
		illustration: profil([onBench({ to: [-44, 114] }), onBench({ to: [-26, 68] })], reps(2.2, 1.3, 0.4, 0.6), {
			gear: [bench, { type: 'barre', behind: true }]
		})
	}),
	free('flexion-buste-barre', {
		equipment: ['barre-banc'],
		pattern: 'charniere',
		primary: ['ischios', 'lombaires'],
		secondary: ['fessiers'],
		strains: ['charge', 'charge-axiale', 'nuque', 'buste-penche', 'hanche-profonde'],
		level: 3,
		easierId: 'souleve-roumain',
		illustration: profil(
			[
				stand({ to: [-7, 143], bend: 1, scale: [0.7, 0.6] }),
				{ hip: [-24, 84], torso: 28, head: 14, arm: { to: [16, 114], bend: 1, scale: [0.7, 0.6] }, leg: foot() }
			],
			reps(2.4, 1.5, 0.4, 0.6),
			{ gear: [{ type: 'barre', at: 'epaules' }] }
		)
	}),

	/* Machines */
	gym('tirage-visage-poulie', {
		pattern: 'tirer',
		primary: ['deltoides', 'trapezes'],
		secondary: ['biceps'],
		intensity: 'legere',
		strains: ['charge', 'bras-horizontaux', 'coude'],
		maternity: ['post-partum'],
		easierId: 'tirage-visage-elastique',
		illustration: profil(
			[
				stand({ to: [60, 148] }, { leg: foot(10), leg2: foot(-14) }),
				stand({ to: [20, 152], scale: [0.5, 0.95] }, { leg: foot(10), leg2: foot(-14) })
			],
			reps(1.2, 1.8, 0.6),
			{ gear: [{ type: 'poulie', mast: 112, pulley: [102, 160] }] }
		)
	}),
	gym('tirage-bras-tendus-poulie', {
		pattern: 'isolation',
		primary: ['dorsaux'],
		secondary: ['triceps', 'abdominaux'],
		strains: ['charge', 'bras-leves'],
		maternity: ['post-partum'],
		easierId: 'tirage-vertical-elastique',
		illustration: profil(
			[
				{ hip: [-10, 89], torso: 68, head: 6, arm: { a: [38, 43] }, leg: foot() },
				{ hip: [-10, 89], torso: 70, head: 6, arm: { a: [-92, -86] }, leg: foot() }
			],
			reps(1.4, 2),
			{ gear: [{ type: 'poulie', mast: 104, pulley: [66, 204] }] }
		)
	}),
	gym('developpe-epaules-machine', {
		posture: 'assis',
		pattern: 'pousser',
		primary: ['deltoides', 'triceps'],
		secondary: ['trapezes'],
		strains: ['charge', 'bras-leves', 'coude'],
		maternity: ['post-partum'],
		easierId: 'elevations-laterales',
		harderId: 'developpe-militaire',
		illustration: profil(
			[
				{ hip: [0, 52], torso: 98, arm: { to: [12, 108] }, leg: foot(42) },
				{ hip: [0, 52], torso: 98, arm: { to: [4, 157] }, leg: foot(42) }
			],
			reps(1.3, 2),
			{ gear: [{ type: 'siege' }, { type: 'levier', pivot: [-46, 122], to: 'mains' }] }
		)
	}),
	gym('enroulement-poulie', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['abdominaux'],
		secondary: ['obliques'],
		strains: ['charge', 'enroulement', 'appui-genoux'],
		level: 2,
		easierId: 'crunch',
		harderId: 'releve-genoux-suspendu',
		illustration: profil(
			[
				{ hip: [-6, 49], torso: 78, arm: { to: [22, 112] }, leg: { a: [-90, -179], end: -180 } },
				{ hip: [-6, 49], torso: 52, curve: -40, head: -16, arm: { to: [52, 78] }, leg: { a: [-90, -179], end: -180 } }
			],
			reps(1.4, 1.9, 0.5),
			{ gear: [{ type: 'tapis', from: -66, to: 34 }, { type: 'poulie', mast: 92, pulley: [40, 190] }] }
		)
	}),

	/* Élastiques */
	light('tirage-visage-elastique', {
		pattern: 'tirer',
		primary: ['deltoides', 'trapezes'],
		secondary: ['biceps'],
		intensity: 'legere',
		strains: ['bras-horizontaux', 'coude'],
		maternity: ['grossesse', 'post-partum'],
		easierId: 'ecarte-elastique',
		harderId: 'rowing-australien',
		illustration: profil(
			[
				stand({ to: [60, 148] }, { leg: foot(10), leg2: foot(-14) }),
				stand({ to: [20, 152], scale: [0.5, 0.95] }, { leg: foot(10), leg2: foot(-14) })
			],
			reps(1.2, 1.8, 0.6),
			{ gear: [{ type: 'elastique', from: [98, 156] }] }
		)
	}),
	light('developpe-epaules-elastique', {
		pattern: 'pousser',
		primary: ['deltoides', 'triceps'],
		secondary: ['trapezes'],
		strains: ['bras-leves', 'coude', 'debout-immobile'],
		maternity: ['post-partum'],
		easierId: 'pompe-mur',
		harderId: 'developpe-epaules-halteres',
		illustration: face([upright({ a: [-42, 84] }), upright({ a: [70, 98] })], reps(1.2, 2, 0.4, 0.4), {
			gear: [{ type: 'elastique', from: 'pieds' }]
		})
	}),
	light('diagonale-elastique', {
		pattern: 'rotation',
		primary: ['obliques'],
		secondary: ['abdominaux', 'deltoides', 'fessiers'],
		strains: ['torsion', 'bras-leves'],
		level: 2,
		unilateral: true,
		easierId: 'rotation-debout',
		illustration: face(
			[
				{ hip: [-3, 84], torso: 94, arm: { to: [-30, 84] }, arm2: { to: [-35, 84] }, ...wide([-3, 84]) },
				{ hip: [2, 88], torso: 87, arm: { to: [36, 172] }, arm2: { to: [30, 172] }, ...wide([2, 88]) }
			],
			reps(1.6, 2),
			{ gear: [{ type: 'elastique', from: [-88, 14] }] }
		)
	}),

	/* Poids du corps */
	body('pompe-serree', {
		posture: 'sol',
		pattern: 'pousser',
		primary: ['triceps', 'pectoraux'],
		secondary: ['deltoides', 'abdominaux'],
		intensity: 'elevee',
		strains: ['appui-mains', 'coude', 'statique', 'sur-le-ventre'],
		level: 3,
		easierId: 'pompe',
		illustration: profil(
			[
				{ hip: [-5.7, 43.6], torso: 18.2, arm: { to: [34, 3], end: 0 }, leg: { to: [-85.5, 21.6], end: -68 } },
				{ hip: [-2.4, 23], torso: 5, head: 6, arm: { to: [34, 3], end: 0 }, leg: { to: [-86.5, 21.8], end: -72 } }
			],
			reps(1.8, 1.1, 0.4)
		)
	}),
	body('rotation-russe', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'rotation',
		primary: ['obliques'],
		secondary: ['abdominaux', 'quadriceps'],
		strains: ['torsion', 'dos-arrondi', 'statique'],
		level: 2,
		easierId: 'rotation-assise',
		harderId: 'rotation-elastique',
		illustration: face(
			[-1, 0, 1].map((side) => ({
				hip: [0, 12] as const,
				torso: 90 - side * 5,
				arm: { to: [side * 36 + 3, 30 + (side ? 0 : 6)] as const },
				arm2: { to: [side * 36 - 3, 30 + (side ? 0 : 6)] as const },
				leg: { to: [17, 8] as const, end: -80, scale: [0.72, 0.8] as const }
			})),
			[
				{ pose: 1, move: 0.5 },
				{ pose: 2, move: 0.5, hold: 0.3 },
				{ pose: 1, move: 0.5 },
				{ pose: 0, move: 0.5, hold: 0.3 }
			],
			{ gear: [{ type: 'tapis', from: -62, to: 62 }] }
		)
	}),
	body('planche-dynamique', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['abdominaux', 'triceps'],
		secondary: ['deltoides', 'obliques'],
		intensity: 'elevee',
		strains: ['appui-mains', 'coude', 'statique', 'sur-le-ventre'],
		level: 3,
		easierId: 'planche',
		illustration: profil(
			[
				{ hip: [-15.7, 30], torso: 6.6, arm: { a: [-90, 0], end: 0 }, leg: { a: [-173.2, -173.2], end: -72 } },
				{ hip: [-17, 39], torso: 13.5, arm: { a: [-134, -26], end: 0 }, leg: { a: [-168.9, -168.9], end: -70 } },
				{ hip: [-18.5, 43.6], torso: 18.2, arm: { a: [-98, -90], end: 0 }, leg: { a: [-164.6, -164.6], end: -68 } }
			],
			[
				{ pose: 1, move: 0.7 },
				{ pose: 2, move: 0.7, hold: 0.5 },
				{ pose: 1, move: 0.8 },
				{ pose: 0, move: 0.8, hold: 0.5 }
			],
			{ gear: [{ type: 'tapis', from: -118, to: 70 }] }
		)
	}),
	body('coquille', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'isolation',
		primary: ['abducteurs', 'fessiers'],
		secondary: [],
		intensity: 'legere',
		strains: [],
		maternity: ['grossesse', 'post-partum'],
		unilateral: true,
		harderId: 'abduction-allongee',
		illustration: face(
			([[0.42, 0.5, 25], [0.8, 0.86, 26]] as const).map(([thigh, shin, y]) => ({
				hip: [0, 20] as const,
				torso: 0,
				arm: { a: [4, 4] as const },
				arm2: { to: [40, 5] as const, end: 0, scale: [0.6, 0.6] as const },
				leg: { to: [-38, 9] as const, end: -176, scale: [0.42, 0.5] as const },
				leg2: { to: [-38, y] as const, end: -176, scale: [thigh, shin] as const }
			})),
			reps(1.2, 1.7, 0.6),
			{ gear: [{ type: 'tapis', from: -66, to: 108 }] }
		)
	}),
	body('marche-crabe', {
		posture: 'sol',
		pattern: 'gainage',
		primary: ['triceps', 'fessiers'],
		secondary: ['deltoides', 'quadriceps', 'abdominaux'],
		strains: ['appui-mains', 'epaule-etiree', 'statique'],
		level: 2,
		measure: 'duree',
		easierId: 'pont-fessier',
		illustration: profil(
			[
				{ hip: [0, 34], torso: 152, head: -34, arm: { to: [-46, 3], end: 180 }, arm2: { to: [-56, 3], end: 180 }, leg: foot(48), leg2: foot(36) },
				{ hip: [2, 36], torso: 152, head: -34, arm: { to: [-51, 12], end: 180 }, arm2: { to: [-51, 3], end: 180 }, leg: foot(42), leg2: { to: [42, 20], end: 6 } },
				{ hip: [0, 34], torso: 152, head: -34, arm: { to: [-56, 3], end: 180 }, arm2: { to: [-46, 3], end: 180 }, leg: foot(36), leg2: foot(48) },
				{ hip: [2, 36], torso: 152, head: -34, arm: { to: [-51, 3], end: 180 }, arm2: { to: [-51, 12], end: 180 }, leg: { to: [42, 20], end: 6 }, leg2: foot(42) }
			],
			loop(4, 0.4),
			{ flow: true }
		)
	}),
	body('chenille', {
		posture: 'sol',
		pattern: 'gainage',
		primary: ['abdominaux', 'deltoides'],
		secondary: ['ischios', 'triceps', 'mollets'],
		strains: ['appui-mains', 'buste-penche', 'hanche-profonde', 'tete-basse', 'statique', 'sur-le-ventre'],
		level: 2,
		easierId: 'planche-genoux',
		harderId: 'planche-dynamique',
		illustration: profil(
			[
				{ hip: [-1, 92], torso: 88, arm: { to: [12, 84], end: -70 }, leg: foot() },
				{ hip: [-16, 87], torso: 10, arm: { to: [30, 58], end: -40 }, leg: foot() },
				{ hip: [-14, 86], torso: -46, head: -10, arm: { to: [26, 3], end: 0 }, leg: foot() },
				{ hip: [26, 78], torso: -26, arm: { to: [78, 3], end: 0 }, leg: { to: [0, 16], end: -34 } },
				{ hip: [79.8, 43.6], torso: 18.2, arm: { to: [119.5, 3], end: 0 }, leg: { to: [0, 21.6], end: -68 } }
			],
			[
				{ pose: 1, move: 0.7 },
				{ pose: 2, move: 0.7 },
				{ pose: 3, move: 0.9 },
				{ pose: 4, move: 0.9, hold: 0.5 },
				{ pose: 3, move: 0.9 },
				{ pose: 2, move: 0.9 },
				{ pose: 1, move: 0.7 },
				{ pose: 0, move: 0.7, hold: 0.4 }
			]
		)
	}),
	body('portefeuille', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['abdominaux'],
		secondary: ['quadriceps', 'obliques'],
		intensity: 'elevee',
		strains: ['enroulement', 'sur-le-dos', 'nuque'],
		level: 3,
		easierId: 'velo-au-sol',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 180, arm: { a: [174, 178] }, leg: { a: [0, 0], end: 70 } },
				{ hip: [0, 11], torso: 132, curve: -14, arm: { a: [28, 30] }, leg: { a: [50, 50], end: 122 } }
			],
			reps(1.2, 1.8, 0.4),
			{ gear: [{ type: 'tapis', from: -112, to: 94 }] }
		)
	}),

	/* Cardio */
	move('fente-sautee', {
		primary: ['quadriceps', 'fessiers'],
		secondary: ['mollets', 'ischios'],
		impact: 'eleve',
		intensity: 'elevee',
		strains: ['genou-profond', 'hanche-profonde', 'cheville', 'equilibre'],
		level: 3,
		easierId: 'fente-avant',
		illustration: profil(
			[
				{ hip: [0, 106], torso: 88, arm: { a: [-70, 40] }, leg: { to: [-4, 24], end: -40 }, leg2: { to: [4, 24], end: -40 } },
				lunge({ a: [-120, -20] }, true),
				{ hip: [0, 106], torso: 88, arm: { a: [-70, 40] }, leg: { to: [4, 24], end: -40 }, leg2: { to: [-4, 24], end: -40 } },
				lunge({ a: [-120, -20] }, false)
			],
			[
				{ pose: 1, move: 0.42, hold: 0.15 },
				{ pose: 2, move: 0.38 },
				{ pose: 3, move: 0.42, hold: 0.15 },
				{ pose: 0, move: 0.38 }
			]
		)
	}),
	move('saut-groupe', {
		primary: ['quadriceps', 'mollets'],
		secondary: ['fessiers', 'abdominaux'],
		impact: 'eleve',
		intensity: 'elevee',
		strains: ['genou-profond', 'hanche-profonde', 'cheville'],
		level: 3,
		easierId: 'squat-saute',
		illustration: profil(
			[
				{ hip: [-18, 68], torso: 60, head: 14, arm: { a: [-130, -110] }, leg: { a: [-31.4, -116.4], end: 0 } },
				{ hip: [0, 113], torso: 88, arm: { a: [-50, 30] }, leg: { a: [-84, -98], end: -34 } },
				{ hip: [0, 122], torso: 80, arm: { a: [-40, -10] }, leg: { a: [18, -104], end: -30 } }
			],
			[
				{ pose: 1, move: 0.24 },
				{ pose: 2, move: 0.22, hold: 0.08 },
				{ pose: 1, move: 0.22 },
				{ pose: 0, move: 0.28, hold: 0.25 }
			]
		)
	}),
	move('pas-croises', {
		primary: ['abducteurs', 'adducteurs'],
		secondary: ['mollets', 'quadriceps'],
		strains: ['equilibre', 'cheville'],
		easierId: 'pas-lateral',
		harderId: 'pas-chasses',
		illustration: face(
			(
				[
					[-24, -34, -14],
					[-10, -34, 8],
					[8, 18, 8],
					[24, 14, 34]
				] as const
			).map(([x, left, right]) => {
				const hip: Point = [x, 90];
				return upright(hips, { hip, leg: frontLeg(hip, [right, 8]), leg2: frontLeg(hip, [left, 8], -1) });
			}),
			[
				{ pose: 1, move: 0.4 },
				{ pose: 2, move: 0.4 },
				{ pose: 3, move: 0.4, hold: 0.15 },
				{ pose: 2, move: 0.4 },
				{ pose: 1, move: 0.4 },
				{ pose: 0, move: 0.4, hold: 0.15 }
			]
		)
	}),

	/* Équilibre */
	steady('pas-obstacle', {
		primary: ['quadriceps', 'abducteurs'],
		secondary: ['fessiers', 'mollets'],
		unilateral: true,
		harderId: 'marche-ligne',
		illustration: profil(
			[
				{ hip: [-3, 91.5], torso: 88, arm: loose, arm2: hand, leg: foot(-8), leg2: foot(-2) },
				{ hip: [-3, 91.5], torso: 88, arm: loose, arm2: hand, leg: { to: [22, 34], end: 4 }, leg2: foot(-2) },
				{ hip: [12, 86], torso: 88, arm: loose, arm2: hand, leg: foot(42), leg2: { to: [-3, 10], end: -8 } }
			],
			[
				{ pose: 1, move: 0.9 },
				{ pose: 2, move: 0.9, hold: 0.5 },
				{ pose: 1, move: 0.9 },
				{ pose: 0, move: 0.9, hold: 0.5 }
			],
			{ gear: [beside, { type: 'bloc', from: 20, to: 30, y: 10 }] }
		)
	}),
	steady('etoile-equilibre', {
		primary: ['abducteurs', 'quadriceps'],
		secondary: ['fessiers', 'mollets'],
		strains: ['equilibre', 'sans-appui'],
		level: 3,
		unilateral: true,
		easierId: 'une-jambe-appui',
		illustration: profil(
			[
				stand(loose, { arm2: { to: [34, 108], end: 10 }, leg: { to: [6, 16], end: -10 }, leg2: foot() }),
				{ hip: [-8, 84], torso: 84, arm: { a: [-60, -20] }, arm2: { to: [34, 104], end: 10 }, leg: { to: [40, 16], end: 8 }, leg2: foot() },
				{ hip: [2, 86], torso: 76, arm: { a: [-60, -20] }, arm2: { to: [38, 104], end: 10 }, leg: { to: [-46, 19], end: -46 }, leg2: foot() }
			],
			[
				{ pose: 1, move: 1.6, hold: 0.5 },
				{ pose: 0, move: 1.4, hold: 0.3 },
				{ pose: 2, move: 1.6, hold: 0.5 },
				{ pose: 0, move: 1.4, hold: 0.3 }
			],
			{ gear: [beside] }
		)
	}),
	steady('fente-genou-leve', {
		primary: ['fessiers', 'quadriceps'],
		secondary: ['abducteurs', 'mollets'],
		strains: ['equilibre', 'genou-profond'],
		level: 2,
		unilateral: true,
		easierId: 'une-jambe-appui',
		harderId: 'une-jambe',
		illustration: profil(
			[
				{ hip: [-14, 72], torso: 84, arm: loose, arm2: hand, leg: { to: [-58, 18], end: -46 }, leg2: foot() },
				stand(loose, { arm2: hand, leg: { to: [32, 52], end: -10 }, leg2: foot() })
			],
			reps(1.4, 1.6, 1, 0.4),
			{ gear: [beside] }
		)
	}),

	/* Suite : haltères et barre de traction */
	free('developpe-crush', {
		posture: 'sol',
		equipment: ['halteres'],
		props: ['tapis'],
		pattern: 'pousser',
		primary: ['pectoraux', 'triceps'],
		secondary: ['deltoides'],
		strains: ['charge', 'coude', 'sur-le-dos'],
		level: 2,
		easierId: 'developpe-sol-halteres',
		harderId: 'developpe-couche-halteres',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 180, arm: { to: [-44, 72] }, leg: foot(42) },
				{ hip: [0, 10], torso: 180, arm: { to: [-30, 43], scale: [0.9, 0.9] }, leg: foot(42) }
			],
			reps(2, 1.4, 0.4),
			{ gear: [{ type: 'tapis', from: -84, to: 74 }, bells] }
		)
	}),
	free('barre-front-halteres', {
		posture: 'sol',
		equipment: ['halteres'],
		props: ['tapis'],
		pattern: 'isolation',
		primary: ['triceps'],
		secondary: ['avant-bras'],
		strains: ['charge', 'coude', 'sur-le-dos'],
		level: 2,
		easierId: 'extension-triceps-elastique',
		harderId: 'developpe-serre',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 180, arm: { a: [94, 92] }, leg: foot(42) },
				{ hip: [0, 10], torso: 180, arm: { a: [100, 186] }, leg: foot(42) }
			],
			reps(2, 1.2, 0.3),
			{ gear: [{ type: 'tapis', from: -84, to: 74 }, { type: 'halteres', axis: 'bout' }] }
		)
	}),
	free('oiseau-halteres', {
		equipment: ['halteres'],
		pattern: 'tirer',
		primary: ['deltoides', 'trapezes'],
		secondary: ['lombaires'],
		intensity: 'legere',
		strains: ['charge', 'buste-penche', 'bras-horizontaux'],
		level: 2,
		easierId: 'ecarte-elastique',
		illustration: profil(
			[
				{ hip: [-24, 85], torso: 24, head: 10, arm: { to: [18, 42] }, leg: foot() },
				{ hip: [-24, 85], torso: 24, head: 10, arm: { to: [21, 92], scale: [0.4, 0.4] }, leg: foot() }
			],
			reps(1.2, 1.8, 0.4),
			{ gear: [{ type: 'halteres', axis: 'bout' }] }
		)
	}),
	free('elevations-frontales', {
		equipment: ['halteres'],
		pattern: 'isolation',
		primary: ['deltoides'],
		secondary: ['pectoraux', 'trapezes'],
		intensity: 'legere',
		strains: ['charge', 'bras-horizontaux', 'debout-immobile'],
		maternity: ['post-partum'],
		easierId: 'elevations-assises',
		harderId: 'developpe-epaules-halteres',
		illustration: profil([stand({ a: [-84, -80] }), stand({ a: [0, 3] })], reps(1.3, 2, 0.4), { gear: [{ type: 'halteres', axis: 'bout' }] })
	}),
	free('rowing-penche-halteres', {
		equipment: ['halteres'],
		pattern: 'tirer',
		primary: ['dorsaux', 'trapezes'],
		secondary: ['biceps', 'lombaires'],
		strains: ['charge', 'buste-penche', 'coude'],
		level: 2,
		easierId: 'rowing-haltere',
		harderId: 'rowing-barre',
		illustration: profil(
			[
				{ hip: [-26, 84], torso: 26, head: 10, arm: { a: [-90, -88] }, leg: foot() },
				{ hip: [-26, 84], torso: 26, head: 10, arm: { a: [-164, -86] }, leg: foot() }
			],
			reps(1.2, 1.9),
			{ gear: [bells] }
		)
	}),
	free('squat-sumo-haltere', {
		equipment: ['halteres'],
		pattern: 'squat',
		primary: ['adducteurs', 'quadriceps'],
		secondary: ['fessiers', 'avant-bras'],
		strains: ['charge', 'genou-profond', 'hanche-profonde'],
		maternity: ['post-partum'],
		easierId: 'squat-sumo',
		harderId: 'squat-barre',
		illustration: face(
			[
				{ hip: [0, 85], torso: 90, arm: { to: [3, 76] }, leg: frontLeg([0, 85], [36, 8], 1, 1.03) },
				{ hip: [0, 56], torso: 90, arm: { to: [3, 46] }, leg: { to: [36, 8], end: -64, scale: [0.72, 0.95] } }
			],
			reps(2, 1.2, 0.4),
			{ gear: [{ type: 'halteres', axis: 'bout', single: true }] }
		)
	}),
	free('pont-fessier-haltere', {
		posture: 'sol',
		equipment: ['halteres'],
		props: ['tapis'],
		pattern: 'charniere',
		primary: ['fessiers', 'ischios'],
		secondary: ['lombaires', 'abdominaux'],
		strains: ['charge', 'sur-le-dos'],
		maternity: ['post-partum'],
		easierId: 'pont-fessier',
		harderId: 'hip-thrust',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 180, arm: { to: [2, 26], scale: [0.85, 0.85] }, leg: foot(42) },
				{ hip: [-8.3, 37], torso: 216, head: -34, arm: { to: [-4, 54] }, leg: foot(42) }
			],
			reps(1.2, 1.8, 0.8, 0.4),
			{ gear: [{ type: 'tapis', from: -78, to: 74 }, { type: 'halteres', axis: 'bout', single: true }] }
		)
	}),
	free('curl-concentre', {
		posture: 'assis',
		equipment: ['halteres'],
		props: ['chaise'],
		pattern: 'isolation',
		primary: ['biceps'],
		secondary: ['avant-bras'],
		intensity: 'legere',
		strains: ['charge', 'coude'],
		maternity: ['post-partum'],
		unilateral: true,
		easierId: 'curl-assis',
		harderId: 'curl-barre',
		illustration: profil(
			[
				{ hip: [0, 52], torso: 60, head: 4, arm: { a: [-80, -78] }, arm2: { a: [-104, -20] }, leg: foot(42) },
				{ hip: [0, 52], torso: 60, head: 4, arm: { a: [-80, 70] }, arm2: { a: [-104, -20] }, leg: foot(42) }
			],
			reps(1.3, 2.2, 0.4),
			{ gear: [chair, { type: 'halteres', axis: 'bout', single: true }] }
		)
	}),
	light('traction-negative', {
		equipment: ['barre-traction'],
		props: ['marche'],
		pattern: 'tirer',
		primary: ['dorsaux', 'biceps'],
		secondary: ['trapezes', 'avant-bras'],
		strains: ['suspension', 'bras-leves', 'coude'],
		level: 2,
		easierId: 'suspension-active',
		harderId: 'traction',
		illustration: dos(
			[
				{ hip: [0, 163], torso: 90, arm: { to: [28, 220] }, leg: { a: [-88, -92], end: -88 } },
				{ hip: [0, 112], torso: 90, arm: { to: [28, 220] }, leg: { a: [-88, -92], end: -88 } }
			],
			reps(4, 0.9, 0.4, 0.8),
			{ gear: [{ type: 'barre-fixe', from: -62, to: 62, y: 220 }] }
		)
	}),

	/* Suite : poids du corps */
	body('mollets-une-jambe', {
		posture: 'appui',
		props: ['appui'],
		places: ['maison', 'salle', 'exterieur', 'travail'],
		pattern: 'isolation',
		primary: ['mollets'],
		secondary: ['abducteurs'],
		strains: ['equilibre', 'cheville'],
		level: 2,
		unilateral: true,
		easierId: 'mollets-appui',
		illustration: profil(
			[
				stand(loose, { arm2: hand, leg: foot(-1), leg2: { a: [-78, -150], end: -60 } }),
				stand(loose, { hip: [2, 99], arm2: hand, leg: { to: [-3, 16.5], end: -36 }, leg2: { a: [-78, -150], end: -60 } })
			],
			reps(1.1, 1.9, 0.6),
			{ gear: [beside] }
		)
	}),
	body('squat-cosaque', {
		pattern: 'fente',
		primary: ['adducteurs', 'quadriceps'],
		secondary: ['fessiers', 'ischios'],
		strains: ['genou-profond', 'hanche-profonde', 'cheville', 'equilibre'],
		level: 3,
		unilateral: true,
		easierId: 'fente-laterale',
		illustration: face(
			[
				{ hip: [-8, 77], torso: 90, arm: { a: [-52, -132] }, leg: { to: [42, 8], end: -56 }, leg2: { to: [-58, 8], end: -124 } },
				{ hip: [22, 44], torso: 82, arm: { a: [-52, -132] }, leg: { to: [42, 8], end: -56, scale: [0.6, 0.95] }, leg2: { to: [-58, 8], end: -150 } }
			],
			reps(1.9, 1.4, 0.4)
		)
	}),
	body('fente-croisee', {
		pattern: 'fente',
		primary: ['fessiers', 'quadriceps'],
		secondary: ['abducteurs', 'adducteurs'],
		strains: ['genou-profond', 'hanche-profonde', 'equilibre'],
		level: 2,
		unilateral: true,
		easierId: 'fente-arriere',
		illustration: face(
			[
				upright({ a: [-52, -132] }, { leg: frontLeg([0, 92.6], [10, 8]), leg2: frontLeg([0, 92.6], [-10, 8], -1) }),
				{ hip: [-2, 66], torso: 88, arm: { a: [-52, -132] }, leg: { to: [10, 8], end: -80, scale: [0.66, 0.95] }, leg2: { to: [38, 17], end: -96, bend: -1, scale: [0.82, 0.82] } }
			],
			reps(1.6, 1.2, 0.3)
		)
	}),
	body('pont-marche', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'charniere',
		primary: ['fessiers', 'ischios'],
		secondary: ['abdominaux', 'lombaires'],
		strains: ['sur-le-dos', 'statique'],
		level: 2,
		easierId: 'pont-fessier',
		harderId: 'pont-une-jambe',
		illustration: profil(
			(
				[
					[42, 8, 42, 8],
					[32, 54, 42, 8],
					[42, 8, 32, 54]
				] as const
			).map(([x, y, x2, y2]) => ({
				hip: [-8.3, 37] as const,
				torso: 216,
				head: -34,
				arm: { a: [-2, -4] as const, end: 0 },
				leg: { to: [x, y] as const, end: y > 8 ? 30 : 0 },
				leg2: { to: [x2, y2] as const, end: y2 > 8 ? 30 : 0 }
			})),
			[
				{ pose: 1, move: 0.7, hold: 0.3 },
				{ pose: 0, move: 0.7, hold: 0.2 },
				{ pose: 2, move: 0.7, hold: 0.3 },
				{ pose: 0, move: 0.7, hold: 0.2 }
			],
			{ gear: [{ type: 'tapis', from: -78, to: 74 }] }
		)
	}),
	body('adduction-allongee', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'isolation',
		primary: ['adducteurs'],
		secondary: ['obliques'],
		intensity: 'legere',
		strains: [],
		maternity: ['grossesse', 'post-partum'],
		unilateral: true,
		harderId: 'squat-sumo',
		illustration: face(
			[-178, -194].map((dir) => ({
				hip: [0, 20] as const,
				torso: 0,
				arm: { a: [4, 4] as const },
				arm2: { to: [40, 5] as const, end: 0, scale: [0.6, 0.6] as const },
				leg: { a: [dir, dir] as const, end: dir + 2 },
				leg2: { to: [-30, 8] as const, end: -100, bend: 1, scale: [0.62, 0.95] as const }
			})),
			reps(1.1, 1.7, 0.6),
			{ gear: [{ type: 'tapis', from: -92, to: 108 }] }
		)
	}),
	body('ischios-nordique', {
		posture: 'sol',
		props: ['tapis', 'support'],
		pattern: 'charniere',
		primary: ['ischios'],
		secondary: ['fessiers', 'lombaires', 'mollets'],
		intensity: 'elevee',
		strains: ['appui-genoux', 'statique'],
		level: 3,
		easierId: 'pont-une-jambe',
		illustration: profil(
			[
				{ hip: [0, 49.5], torso: 90, arm: { a: [-70, 40] }, leg: { a: [-90, -179], end: -180 } },
				{ hip: [22.8, 43.2], torso: 58, arm: { a: [-62, 24] }, leg: { a: [-122, -179], end: -180 } }
			],
			reps(3, 1.4, 0.2),
			{ gear: [{ type: 'tapis', from: -30, to: 96 }, { type: 'banc', from: -82, to: -34, y: 26 }] }
		)
	}),
	body('marche-ours', {
		category: 'cardio',
		posture: 'sol',
		pattern: 'cardio',
		primary: ['abdominaux', 'deltoides'],
		secondary: ['quadriceps', 'triceps', 'obliques'],
		intensity: 'elevee',
		strains: ['appui-mains', 'genou-profond', 'statique'],
		level: 2,
		measure: 'duree',
		easierId: 'gainage-ours',
		harderId: 'grimpeur',
		illustration: profil(
			[
				{ hip: [0, 56], torso: 0, arm: { to: [54, 3], end: 0 }, arm2: { to: [38, 3], end: 0 }, leg: { to: [-42, 20], end: -72 }, leg2: { to: [-22, 20], end: -66 } },
				{ hip: [0, 58], torso: -2, arm: { to: [46, 3], end: 0 }, arm2: { to: [46, 13], end: 0 }, leg: { to: [-32, 30], end: -72 }, leg2: { to: [-32, 20], end: -70 } },
				{ hip: [0, 56], torso: 0, arm: { to: [38, 3], end: 0 }, arm2: { to: [54, 3], end: 0 }, leg: { to: [-22, 20], end: -66 }, leg2: { to: [-42, 20], end: -72 } },
				{ hip: [0, 58], torso: -2, arm: { to: [46, 13], end: 0 }, arm2: { to: [46, 3], end: 0 }, leg: { to: [-32, 20], end: -70 }, leg2: { to: [-32, 30], end: -72 } }
			],
			loop(4, 0.36),
			{ flow: true }
		)
	}),

	/* Suite : cardio */
	move('talons-avant', {
		primary: ['quadriceps', 'mollets'],
		secondary: ['ischios', 'biceps'],
		intensity: 'legere',
		strains: [],
		maternity: ['grossesse', 'post-partum'],
		easierId: 'marche-sur-place',
		harderId: 'coups-de-pied',
		illustration: profil(
			[
				stand({ a: [-92, -70] }, { leg: foot(), leg2: foot() }),
				{ hip: [-4, 85], torso: 90, arm: { a: [-76, 60] }, leg: { to: [28, 11], end: 32 }, leg2: foot() },
				{ hip: [-4, 85], torso: 90, arm: { a: [-76, 60] }, leg: foot(), leg2: { to: [28, 11], end: 32 } }
			],
			[
				{ pose: 1, move: 0.38, hold: 0.08 },
				{ pose: 0, move: 0.38 },
				{ pose: 2, move: 0.38, hold: 0.08 },
				{ pose: 0, move: 0.38 }
			]
		)
	}),
	move('jack-sans-saut', {
		primary: ['deltoides', 'abducteurs'],
		secondary: ['mollets', 'adducteurs'],
		strains: ['bras-leves'],
		maternity: ['grossesse', 'post-partum'],
		easierId: 'pas-lateral',
		harderId: 'jumping-jack',
		illustration: face(
			(
				[
					[0, 9, -9, -74, -80],
					[8, 36, -9, 58, 80],
					[-8, 9, -36, 58, 80]
				] as const
			).map(([x, right, left, up, low]) => {
				const hip: Point = [x, x ? 89 : 92.6];
				return upright({ a: [up, low] }, { hip, leg: frontLeg(hip, [right, 8]), leg2: frontLeg(hip, [left, 8], -1) });
			}),
			[
				{ pose: 1, move: 0.45, hold: 0.08 },
				{ pose: 0, move: 0.45 },
				{ pose: 2, move: 0.45, hold: 0.08 },
				{ pose: 0, move: 0.45 }
			]
		)
	}),
	move('coups-de-pied', {
		primary: ['quadriceps', 'abdominaux'],
		secondary: ['fessiers', 'mollets'],
		strains: ['equilibre'],
		level: 2,
		easierId: 'boxe',
		harderId: 'montees-genoux',
		illustration: profil(
			[
				stand({ a: [-62, 66] }, { leg: { a: [-88, -92], end: 0 }, leg2: { a: [-88, -92], end: 0 } }),
				stand({ a: [-62, 66] }, { torso: 92, leg: { a: [14, -84], end: 10 }, leg2: { a: [-88, -92], end: 0 } }),
				stand({ a: [-70, 60] }, { torso: 98, leg: { a: [8, 2], end: 84 }, leg2: { a: [-88, -92], end: 0 } }),
				stand({ a: [-62, 66] }, { torso: 92, leg2: { a: [14, -84], end: 10 }, leg: { a: [-88, -92], end: 0 } }),
				stand({ a: [-70, 60] }, { torso: 98, leg2: { a: [8, 2], end: 84 }, leg: { a: [-88, -92], end: 0 } })
			],
			[
				{ pose: 1, move: 0.34 },
				{ pose: 2, move: 0.24, hold: 0.06 },
				{ pose: 1, move: 0.24 },
				{ pose: 0, move: 0.32, hold: 0.1 },
				{ pose: 3, move: 0.34 },
				{ pose: 4, move: 0.24, hold: 0.06 },
				{ pose: 3, move: 0.24 },
				{ pose: 0, move: 0.32, hold: 0.1 }
			]
		)
	}),
	move('burpee-marche', {
		posture: 'sol',
		primary: ['quadriceps', 'abdominaux'],
		secondary: ['deltoides', 'fessiers', 'triceps'],
		strains: ['appui-mains', 'genou-profond', 'hanche-profonde', 'sur-le-ventre'],
		level: 2,
		easierId: 'planche',
		harderId: 'burpee',
		illustration: profil(
			[
				{ hip: [-9, 92], torso: 88, arm: { to: [20, 104], end: -60 }, leg: foot(-8), leg2: foot(-8) },
				{ hip: [-26, 54], torso: -2, head: 16, arm: { to: [34, 3], end: 0 }, leg: { to: [-8, 17], end: -32 }, leg2: { to: [-8, 17], end: -32 } },
				{ hip: [-14, 56], torso: 0, head: 10, arm: { to: [34, 3], end: 0 }, leg: { to: [-85, 21.6], end: -68 }, leg2: { to: [-8, 17], end: -32 } },
				{ hip: [-5.7, 43.6], torso: 18.2, arm: { to: [34, 3], end: 0 }, leg: { to: [-85, 21.6], end: -68 }, leg2: { to: [-85, 21.6], end: -68 } }
			],
			[
				{ pose: 1, move: 0.9 },
				{ pose: 2, move: 0.6 },
				{ pose: 3, move: 0.6, hold: 0.4 },
				{ pose: 2, move: 0.6 },
				{ pose: 1, move: 0.6 },
				{ pose: 0, move: 0.9, hold: 0.3 }
			]
		)
	}),
	move('saut-etoile', {
		primary: ['quadriceps', 'fessiers'],
		secondary: ['deltoides', 'mollets', 'abducteurs'],
		impact: 'eleve',
		intensity: 'elevee',
		strains: ['genou-profond', 'hanche-profonde', 'cheville', 'bras-leves'],
		level: 3,
		easierId: 'jumping-jack',
		illustration: face(
			[
				{ hip: [0, 60], torso: 90, arm: { a: [-70, -110] }, leg: { to: [14, 8], end: -78, scale: [0.72, 0.92] } },
				{ hip: [0, 112], torso: 90, arm: { a: [46, 50] }, leg: { to: [46, 37], end: -60 } }
			],
			[
				{ pose: 1, move: 0.34, hold: 0.06 },
				{ pose: 0, move: 0.4, hold: 0.3 }
			]
		)
	})
];
