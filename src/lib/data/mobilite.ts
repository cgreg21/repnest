import type { LimbPose, Pose } from '../silhouette/types.ts';
import { dos, face, foot, frontLeg, held, maker, profil, reps, seatedFront, stand, upright } from './build.ts';
import type { Exercise } from './types.ts';

const ease = maker({
	category: 'mobilite',
	posture: 'debout',
	places: ['maison', 'salle', 'exterieur'],
	intensity: 'legere',
	maternity: ['grossesse', 'post-partum']
});
const office = maker({
	category: 'mobilite',
	posture: 'debout',
	places: ['maison', 'travail'],
	intensity: 'legere',
	maternity: ['grossesse', 'post-partum'],
	discreet: true
});

const hips: LimbPose = { a: [-118, -38] };
const kneeling: LimbPose = { a: [-90, -179], end: -180 };
const onHands: LimbPose = { to: [45, 3], end: 0 };
const sitting: LimbPose = { a: [-3, -90], end: 0 };
const chair = { type: 'chaise', x: 0, y: 43 } as const;
const desk = { type: 'bureau', from: 56, to: 126, y: 74 } as const;
const seated = (more: Partial<Pose> = {}): Pose => ({
	hip: [0, 52],
	torso: 90,
	arm: { to: [24, 62] },
	leg: sitting,
	...more
});

export const mobilite: Exercise[] = [
	/* Au sol */
	ease('chat-vache', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'mobilite',
		primary: ['lombaires', 'abdominaux'],
		secondary: ['trapezes'],
		strains: ['dos-arrondi', 'appui-mains', 'appui-genoux'],
		easierId: 'chat-vache-assis',
		illustration: profil(
			[
				{ hip: [0, 49], torso: 50, curve: -76, head: -30, arm: onHands, leg: kneeling },
				{ hip: [0, 49], torso: -8, curve: 32, head: 28, arm: onHands, leg: kneeling }
			],
			reps(2.4, 2.4, 0.6, 0.6),
			{ gear: [{ type: 'tapis', from: -70, to: 74 }] }
		)
	}),
	ease('posture-enfant', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'mobilite',
		primary: ['dorsaux', 'lombaires'],
		secondary: ['fessiers'],
		strains: ['dos-arrondi', 'appui-genoux', 'genou-profond'],
		measure: 'duree',
		easierId: 'chat-vache',
		illustration: profil(
			[
				{ hip: [0, 49], torso: 8, arm: { a: [-105, -62], end: 0 }, leg: { a: [-90, -180], end: -180 } },
				{ hip: [-21, 45], torso: 4, curve: -6, arm: { a: [-56, -34], end: 0 }, leg: { a: [-58, -180], end: -180 } },
				{ hip: [-37, 25], torso: 0, curve: -14, head: 0, arm: { a: [-14, -16], end: -4 }, leg: { a: [-26, -180], end: -180 } }
			],
			[
				{ pose: 1, move: 0.9 },
				{ pose: 2, move: 1, hold: 5 },
				{ pose: 1, move: 1 },
				{ pose: 0, move: 0.9, hold: 0.8 }
			],
			{ gear: [{ type: 'tapis', from: -76, to: 74 }] }
		)
	}),
	ease('cobra', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'mobilite',
		primary: ['lombaires', 'abdominaux'],
		secondary: ['pectoraux', 'triceps'],
		strains: ['sur-le-ventre'],
		maternity: ['post-partum'],
		measure: 'duree',
		easierId: 'extension-dos-debout',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 0, arm: { to: [29, 3], end: 0 }, leg: { a: [180, 180], end: 180 } },
				{ hip: [0, 11], torso: 20, curve: 32, head: 4, arm: { to: [29, 3], end: 0 }, leg: { a: [181, 180], end: 180 } }
			],
			held(3),
			{ gear: [{ type: 'tapis', from: -92, to: 78 }] }
		)
	}),
	ease('chien-tete-en-bas', {
		posture: 'sol',
		pattern: 'mobilite',
		primary: ['ischios', 'mollets'],
		secondary: ['deltoides', 'dorsaux'],
		strains: ['appui-mains', 'tete-basse', 'bras-leves'],
		maternity: ['post-partum'],
		measure: 'duree',
		level: 2,
		easierId: 'etirement-ischios-debout',
		illustration: profil(
			[
				{ hip: [-12, 64], torso: -14, arm: { to: [48, 3], end: 0 }, leg: { to: [-40, 20], end: -58 } },
				{ hip: [-6, 87], torso: -53, head: -6, arm: { to: [48, 3], end: 0 }, leg: { to: [-38, 12.5], end: -17 } }
			],
			held(4)
		)
	}),
	ease('rotation-thoracique', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'mobilite',
		primary: ['obliques', 'deltoides'],
		secondary: ['trapezes', 'lombaires'],
		strains: ['appui-mains', 'appui-genoux'],
		health: {
			osteoporose: { status: 'adapter', note: 'Tourne peu et lentement, sans jamais forcer.' },
			hernie: { status: 'adapter', note: 'Tourne peu et lentement, sans jamais forcer.' }
		},
		unilateral: true,
		easierId: 'rotation-debout',
		illustration: profil(
			[
				{ hip: [0, 49], torso: 8, arm: { a: [-105, -62], end: 0 }, arm2: onHands, leg: kneeling },
				{ hip: [0, 49], torso: 8, head: 14, arm: { a: [92, 92], end: 92 }, arm2: onHands, leg: kneeling }
			],
			reps(1.8, 1.8, 1),
			{ gear: [{ type: 'tapis', from: -70, to: 74 }] }
		)
	}),
	ease('genou-poitrine', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'mobilite',
		primary: ['fessiers', 'lombaires'],
		secondary: ['ischios'],
		strains: ['sur-le-dos', 'dos-arrondi'],
		measure: 'duree',
		unilateral: true,
		easierId: 'bascule-bassin',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 180, arm: { to: [2, 22], scale: [0.75, 1] }, leg: { a: [50, -55], end: 0 }, leg2: { a: [50, -55], end: 0 } },
				{ hip: [0, 10], torso: 180, arm: { to: [-16, 44], scale: [0.75, 1] }, leg: { a: [124, 10], end: 100 }, leg2: { a: [50, -55], end: 0 } }
			],
			held(4),
			{ gear: [{ type: 'tapis', from: -78, to: 74 }] }
		)
	}),
	ease('bascule-bassin', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'mobilite',
		primary: ['abdominaux', 'lombaires'],
		secondary: ['fessiers'],
		strains: ['sur-le-dos'],
		harderId: 'pont-fessier',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 170, curve: 14, arm: { a: [-2, -4], end: 0 }, leg: foot(42) },
				{ hip: [-1, 14], torso: 192, curve: -14, arm: { a: [-2, -4], end: 0 }, leg: foot(42) }
			],
			reps(1.6, 1.6, 0.8),
			{ gear: [{ type: 'tapis', from: -78, to: 74 }] }
		)
	}),
	ease('etirement-ischios-sol', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'mobilite',
		primary: ['ischios'],
		secondary: ['mollets', 'lombaires'],
		strains: ['dos-arrondi', 'hanche-profonde'],
		measure: 'duree',
		easierId: 'etirement-ischios-debout',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 96, arm: { a: [-60, -20] }, leg: { a: [1, 0], end: 92 } },
				{ hip: [0, 10], torso: 52, curve: -12, head: 6, arm: { a: [-26, -22] }, leg: { a: [1, 0], end: 92 } }
			],
			held(5),
			{ gear: [{ type: 'tapis', from: -36, to: 104 }] }
		)
	}),
	ease('etirement-hanche', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'mobilite',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['adducteurs'],
		strains: ['appui-genoux', 'hanche-profonde'],
		measure: 'duree',
		unilateral: true,
		easierId: 'balancement-jambe',
		illustration: profil(
			[
				{ hip: [-8, 48.5], torso: 90, arm: hips, leg: foot(34), leg2: { a: [-104, -178], end: -180 } },
				{ hip: [9, 41], torso: 94, arm: hips, leg: foot(34), leg2: { a: [-128, -178], end: -180 } }
			],
			held(5),
			{ gear: [{ type: 'tapis', from: -72, to: 62 }] }
		)
	}),
	/* Debout */
	ease('etirement-adducteurs', {
		pattern: 'mobilite',
		primary: ['adducteurs'],
		secondary: ['ischios'],
		strains: [],
		measure: 'duree',
		unilateral: true,
		easierId: 'balancement-jambe',
		harderId: 'squat-profond-tenu',
		illustration: face(
			[
				{
					hip: [0, 81],
					torso: 90,
					arm: { a: [-52, -132] },
					leg: frontLeg([0, 81], [42, 8]),
					leg2: frontLeg([0, 81], [-42, 8], -1)
				},
				{
					hip: [19, 72],
					torso: 86,
					arm: { a: [-52, -132] },
					leg: { to: [42, 8], end: -76, scale: [0.8, 0.95] },
					leg2: { to: [-42, 8], end: -102 }
				}
			],
			held(5)
		)
	}),
	ease('etirement-ischios-debout', {
		props: ['marche'],
		pattern: 'mobilite',
		primary: ['ischios'],
		secondary: ['mollets'],
		strains: [],
		measure: 'duree',
		unilateral: true,
		harderId: 'etirement-ischios-sol',
		illustration: profil(
			[
				{ hip: [-4, 91], torso: 88, arm: hips, leg: { to: [60, 44], end: 58 }, leg2: foot(-8) },
				{ hip: [-11, 90], torso: 56, head: 6, arm: { a: [-140, -60] }, leg: { to: [60, 44], end: 66 }, leg2: foot(-8) }
			],
			held(5),
			{ gear: [{ type: 'bloc', from: 42, to: 100, y: 36 }] }
		)
	}),
	ease('etirement-quadriceps', {
		posture: 'appui',
		props: ['chaise'],
		pattern: 'mobilite',
		primary: ['quadriceps'],
		secondary: ['fessiers'],
		strains: ['genou-profond', 'equilibre'],
		maternity: ['post-partum'],
		measure: 'duree',
		unilateral: true,
		easierId: 'balancement-jambe',
		illustration: profil(
			[
				{ hip: [-1, 92], torso: 88, arm: { to: [-6, 78] }, arm2: { to: [40, 95] }, leg: { a: [-70, -105], end: -6 }, leg2: foot() },
				{ hip: [-1, 92], torso: 86, arm: { to: [-31, 85] }, arm2: { to: [40, 95] }, leg: { a: [-100, -232], end: -142 }, leg2: foot() }
			],
			held(5),
			{ gear: [{ type: 'chaise', x: 56, y: 45 }] }
		)
	}),
	ease('etirement-mollets', {
		posture: 'appui',
		props: ['mur'],
		pattern: 'mobilite',
		primary: ['mollets'],
		secondary: ['ischios'],
		strains: [],
		measure: 'duree',
		unilateral: true,
		easierId: 'mobilite-cheville',
		illustration: profil(
			[
				{ hip: [-21, 87], torso: 82, arm: { to: [36, 124], end: 88 }, leg: foot(6), leg2: foot(-44) },
				{ hip: [-9, 84], torso: 74, arm: { to: [36, 124], end: 88 }, leg: foot(6), leg2: foot(-44) }
			],
			held(5),
			{ gear: [{ type: 'mur', x: 40, side: 1 }] }
		)
	}),
	ease('mobilite-cheville', {
		posture: 'appui',
		props: ['mur'],
		pattern: 'mobilite',
		primary: ['mollets'],
		secondary: ['quadriceps'],
		strains: ['cheville'],
		unilateral: true,
		harderId: 'etirement-mollets',
		illustration: profil(
			[
				{ hip: [-14, 87], torso: 84, arm: { to: [42, 126], end: 88 }, leg: foot(12), leg2: { to: [-34, 13.5], end: -20 } },
				{ hip: [0, 75], torso: 84, arm: { to: [42, 126], end: 88 }, leg: foot(12), leg2: { to: [-34, 18], end: -34 } }
			],
			reps(1.4, 1.4, 0.8),
			{ gear: [{ type: 'mur', x: 46, side: 1 }] }
		)
	}),
	ease('squat-profond-tenu', {
		pattern: 'mobilite',
		primary: ['adducteurs', 'fessiers', 'quadriceps'],
		secondary: ['mollets'],
		strains: ['genou-profond', 'hanche-profonde', 'cheville'],
		level: 2,
		measure: 'duree',
		easierId: 'assis-debout',
		illustration: profil(
			[
				stand({ to: [22, 120] }),
				{ hip: [-24, 30], torso: 68, head: 6, arm: { to: [16, 62] }, leg: foot() }
			],
			held(4)
		)
	}),
	ease('balancement-jambe', {
		posture: 'appui',
		props: ['chaise'],
		pattern: 'mobilite',
		primary: ['fessiers', 'quadriceps'],
		secondary: ['ischios'],
		strains: ['equilibre'],
		maternity: ['post-partum'],
		unilateral: true,
		harderId: 'etirement-hanche',
		illustration: profil(
			[
				{ hip: [-1, 92], torso: 88, arm: hips, arm2: { to: [-38, 95] }, leg: { a: [-40, -70], end: 20 }, leg2: foot() },
				{ hip: [-1, 92], torso: 86, arm: hips, arm2: { to: [-38, 95] }, leg: { a: [-110, -140], end: -34 }, leg2: foot() }
			],
			reps(0.9, 0.9, 0.05, 0.05),
			{ gear: [{ type: 'chaise', x: -23, y: 45 }] }
		)
	}),
	ease('ouverture-poitrine', {
		pattern: 'mobilite',
		primary: ['pectoraux', 'deltoides'],
		secondary: ['biceps'],
		strains: [],
		measure: 'duree',
		easierId: 'serrage-omoplates',
		illustration: profil(
			[
				stand({ a: [-100, -92] }),
				stand({ a: [-136, -130] }, { torso: 86, curve: 10, head: -4 })
			],
			held(4)
		)
	}),
	ease('cercles-bras', {
		pattern: 'mobilite',
		primary: ['deltoides', 'trapezes'],
		secondary: ['pectoraux'],
		strains: ['bras-leves'],
		easierId: 'serrage-omoplates',
		illustration: profil(
			[
				stand({ a: [-90, -88] }),
				stand({ a: [0, 2] }),
				stand({ a: [88, 90] }),
				stand({ a: [180, 182] }),
				stand({ a: [270, 272] })
			],
			[
				{ pose: 1, move: 0.7 },
				{ pose: 2, move: 0.7 },
				{ pose: 3, move: 0.7 },
				{ pose: 4, move: 0.7 },
				{ pose: 0, move: 0 }
			],
			{ flow: true }
		)
	}),
	ease('inclinaison-laterale', {
		places: ['maison', 'salle', 'exterieur', 'travail'],
		pattern: 'mobilite',
		primary: ['obliques', 'dorsaux'],
		secondary: ['abdominaux'],
		strains: ['bras-leves'],
		health: {
			osteoporose: { status: 'adapter', note: 'Incline-toi peu et lentement, sans élan.' }
		},
		unilateral: true,
		easierId: 'inclinaison-assise',
		illustration: face(
			[
				upright({ a: [-78, -82] }, { arm2: { a: [-102, -98] }, leg: { to: [20, 8], end: -78 } }),
				upright({ a: [-84, -88] }, {
					torso: 88,
					curve: -24,
					head: -6,
					arm2: { a: [-272, -316] },
					leg: { to: [20, 8], end: -78 }
				})
			],
			reps(1.8, 1.8, 1.2)
		)
	}),
	ease('etirement-triceps', {
		places: ['maison', 'salle', 'exterieur', 'travail'],
		pattern: 'mobilite',
		primary: ['triceps'],
		secondary: ['dorsaux'],
		strains: ['bras-leves'],
		measure: 'duree',
		unilateral: true,
		easierId: 'ouverture-poitrine',
		illustration: dos(
			[
				upright({ a: [84, 92] }, { arm2: { to: [-26, 80] } }),
				upright({ a: [80, 236] }, { arm2: { to: [13, 170] } })
			],
			held(4)
		)
	}),
	ease('extension-dos-debout', {
		places: ['maison', 'salle', 'exterieur', 'travail'],
		pattern: 'mobilite',
		primary: ['lombaires', 'abdominaux'],
		secondary: ['fessiers'],
		strains: [],
		harderId: 'cobra',
		illustration: profil(
			[
				stand({ a: [-128, -32] }),
				stand({ a: [-124, -26] }, { hip: [6, 91.5], torso: 96, curve: 18, head: 4 })
			],
			reps(1.6, 1.6, 0.8)
		)
	}),

	/* Au bureau, en tenue de ville */
	office('extension-genou-bureau', {
		posture: 'assis-jambes',
		props: ['chaise'],
		category: 'renforcement',
		pattern: 'isolation',
		primary: ['quadriceps'],
		secondary: ['abdominaux'],
		strains: [],
		unilateral: true,
		harderId: 'assis-debout',
		illustration: profil(
			[
				seated({ leg2: sitting }),
				seated({ leg: { a: [-1, -10], end: 74 }, leg2: sitting })
			],
			reps(1.4, 1.6, 1.2, 0.5),
			{ gear: [chair, desk] }
		)
	}),
	office('mollets-assis', {
		posture: 'assis-jambes',
		props: ['chaise'],
		category: 'renforcement',
		pattern: 'isolation',
		primary: ['mollets'],
		secondary: [],
		strains: [],
		harderId: 'mollets-debout',
		illustration: profil(
			[
				seated({ leg: foot(41) }),
				seated({ leg: { to: [49, 17.9], end: -40 } })
			],
			reps(0.8, 1, 0.6),
			{ gear: [chair, desk] }
		)
	}),
	office('marche-assise', {
		posture: 'assis-jambes',
		props: ['chaise'],
		category: 'renforcement',
		pattern: 'gainage',
		primary: ['quadriceps', 'abdominaux'],
		secondary: [],
		strains: [],
		measure: 'duree',
		harderId: 'marche-gainee',
		illustration: profil(
			[
				seated({ torso: 92, leg: { a: [24, -88], end: 2 }, leg2: sitting }),
				seated({ torso: 92, leg: sitting, leg2: { a: [24, -88], end: 2 } })
			],
			reps(0.9, 0.9, 0.2, 0.2),
			{ gear: [chair] }
		)
	}),
	office('serrage-omoplates', {
		posture: 'assis',
		props: ['chaise'],
		category: 'renforcement',
		pattern: 'tirer',
		primary: ['trapezes', 'dorsaux'],
		secondary: ['deltoides'],
		strains: [],
		harderId: 'ecarte-elastique',
		illustration: dos(
			[seatedFront({ a: [-20, 112] }), seatedFront({ a: [-64, 66] })],
			reps(1.2, 1.4, 1.4),
			{ gear: [chair] }
		)
	}),
	office('pompe-bureau', {
		posture: 'appui',
		props: ['bureau'],
		category: 'renforcement',
		pattern: 'pousser',
		primary: ['pectoraux', 'triceps'],
		secondary: ['deltoides', 'abdominaux'],
		strains: ['appui-mains'],
		easierId: 'pompe-mur',
		harderId: 'pompe-inclinee',
		illustration: profil(
			[
				{ hip: [-14.4, 79.5], torso: 47, arm: { to: [57, 77], end: 0 }, leg: { to: [-72, 18], end: -48 } },
				{ hip: [-2.4, 65], torso: 34, arm: { to: [57, 77], end: 0, scale: [0.8, 1] }, leg: { to: [-72, 18], end: -50 } }
			],
			reps(1.6, 1.1),
			{ gear: [{ type: 'bureau', from: 44, to: 122, y: 74 }] }
		)
	}),
	office('extension-hanche-bureau', {
		posture: 'appui',
		props: ['bureau'],
		category: 'renforcement',
		pattern: 'charniere',
		primary: ['fessiers'],
		secondary: ['ischios', 'lombaires'],
		strains: [],
		unilateral: true,
		easierId: 'pont-fessier',
		harderId: 'kickback-elastique',
		illustration: profil(
			[
				{ hip: [-1, 92], torso: 52, arm: { to: [46, 77], end: 0 }, leg: { a: [-70, -105], end: -6 }, leg2: foot() },
				{ hip: [-1, 92], torso: 46, arm: { to: [46, 77], end: 0 }, leg: { a: [-122, -126], end: -20 }, leg2: foot() }
			],
			reps(1.1, 1.5, 0.8),
			{ gear: [{ type: 'bureau', from: 34, to: 112, y: 74 }] }
		)
	}),
	office('abduction-bureau', {
		posture: 'appui',
		props: ['bureau'],
		category: 'renforcement',
		pattern: 'isolation',
		primary: ['abducteurs', 'fessiers'],
		secondary: ['mollets'],
		strains: [],
		unilateral: true,
		harderId: 'pas-lateral-elastique',
		illustration: dos(
			[
				upright({ to: [30, 80] }, { leg: { a: [-86, -90], end: -86 }, leg2: { a: [-91, -91], end: -94 } }),
				upright({ to: [30, 80] }, { leg: { a: [-58, -60], end: -58 }, leg2: { a: [-91, -91], end: -94 } })
			],
			reps(1.1, 1.5, 0.6),
			{ gear: [{ type: 'banc', from: -70, to: 70, y: 77 }] }
		)
	}),
	office('pression-paumes', {
		posture: 'assis',
		props: ['chaise'],
		category: 'renforcement',
		pattern: 'pousser',
		primary: ['pectoraux'],
		secondary: ['biceps', 'deltoides'],
		strains: ['statique'],
		maternity: ['post-partum'],
		measure: 'duree',
		harderId: 'pompe-mur',
		illustration: face(
			[
				seatedFront({ to: [10, 65], end: 96, bend: 1, scale: [0.85, 0.8] }),
				seatedFront({ to: [5, 75], end: 92, bend: 1, scale: [0.95, 0.95] })
			],
			held(4),
			{ gear: [chair] }
		)
	}),
	office('inclinaison-cou', {
		posture: 'assis',
		props: ['chaise'],
		pattern: 'mobilite',
		primary: ['trapezes'],
		secondary: [],
		strains: [],
		health: {
			cervicales: {
				status: 'adapter',
				note: 'Reste dans un petit mouvement. Arrête si tu sens des fourmis dans un bras.'
			}
		},
		measure: 'duree',
		unilateral: true,
		illustration: dos(
			[
				seatedFront({ a: [-80, -84] }, { head: 24 }),
				seatedFront({ a: [-80, -84] }, { head: 0 }),
				seatedFront({ a: [-80, -84] }, { head: -24 })
			],
			[
				{ pose: 1, move: 1.2, hold: 0.2 },
				{ pose: 2, move: 1.2, hold: 2.4 },
				{ pose: 1, move: 1.2, hold: 0.2 },
				{ pose: 0, move: 1.2, hold: 2.4 }
			],
			{ gear: [chair] }
		)
	}),
	office('chat-vache-assis', {
		posture: 'assis',
		props: ['chaise'],
		pattern: 'mobilite',
		primary: ['lombaires', 'abdominaux'],
		secondary: ['trapezes'],
		strains: ['dos-arrondi'],
		harderId: 'chat-vache',
		illustration: profil(
			[
				seated({ torso: 74, curve: 26, head: 10, arm: { to: [34, 62] } }),
				seated({ torso: 112, curve: -52, head: -24, arm: { to: [34, 62] } })
			],
			reps(2.2, 2.2, 0.6, 0.6),
			{ gear: [chair] }
		)
	}),
	office('inclinaison-assise', {
		posture: 'assis',
		props: ['chaise'],
		pattern: 'mobilite',
		primary: ['fessiers', 'lombaires'],
		secondary: ['ischios'],
		strains: ['dos-arrondi', 'hanche-profonde', 'tete-basse'],
		measure: 'duree',
		easierId: 'chat-vache-assis',
		illustration: profil(
			[
				seated({ arm: { a: [-60, -20] } }),
				seated({ torso: 34, curve: -24, head: -20, arm: { a: [-84, -80] } })
			],
			held(4),
			{ gear: [chair] }
		)
	}),
	office('etirement-poignets', {
		posture: 'assis',
		props: ['chaise'],
		pattern: 'mobilite',
		primary: ['avant-bras'],
		secondary: ['biceps'],
		strains: [],
		measure: 'duree',
		unilateral: true,
		illustration: profil(
			[
				seated({ arm: { a: [-14, -6], end: 74 }, arm2: { to: [30, 62], end: -8 } }),
				seated({ arm: { a: [-14, -6], end: -84 }, arm2: { to: [30, 62], end: -8 } })
			],
			reps(1.6, 1.6, 2.4, 2.4),
			{ gear: [chair] }
		)
	})
];
