import type { LimbPose, Point, Pose } from '../silhouette/types.ts';
import { face, foot, frontLeg, loop, maker, profil, reps, stand, upright, walk } from './build.ts';
import type { Exercise } from './types.ts';

const move = maker({
	category: 'cardio',
	posture: 'debout',
	places: ['maison', 'salle', 'exterieur'],
	measure: 'duree'
});

const armBack: LimbPose = { a: [-138, -48] };
const armFront: LimbPose = { a: [-58, 38] };

/** Pédalage : le pied décrit un cercle autour de l'axe. */
const CRANK: Point = [16, 34];
const pedaling = (hip: Point, torso: number, hands: Point, head: number): Pose[] =>
	Array.from({ length: 8 }, (_, i) => {
		const at = (turn: number): LimbPose => {
			const angle = ((90 - turn) * Math.PI) / 180;
			return {
				to: [CRANK[0] - 6 + Math.cos(angle) * 16, CRANK[1] + 10 + Math.sin(angle) * 16],
				end: -8 - 8 * Math.cos(angle)
			};
		};
		return { hip, torso, head, arm: { to: hands }, leg: at(i * 45), leg2: at(i * 45 + 180) };
	});

/** Course sur place ou en avant : appui, envol, puis l'autre côté. */
export function run(knee: LimbPose, under: LimbPose, lift = 5): Pose[] {
	const flight: LimbPose = { a: [-108, -140], end: -50 };
	const ahead: LimbPose = { a: [-44, -98], end: -8 };
	const at = (hip: Point, arm: LimbPose, arm2: LimbPose, leg: LimbPose, leg2: LimbPose): Pose => ({
		hip,
		torso: 82,
		arm,
		arm2,
		leg,
		leg2
	});
	return [
		at([0, 92.2], armFront, armBack, under, knee),
		at([0, 91.5 + lift], armFront, armBack, flight, ahead),
		at([0, 92.2], armBack, armFront, knee, under),
		at([0, 91.5 + lift], armBack, armFront, ahead, flight)
	];
}

export const cardio: Exercise[] = [
	move('marche-sur-place', {
		pattern: 'cardio',
		places: ['maison', 'salle', 'exterieur', 'travail'],
		primary: ['quadriceps', 'mollets'],
		secondary: ['fessiers'],
		intensity: 'legere',
		strains: [],
		maternity: ['grossesse', 'post-partum'],
		discreet: true,
		harderId: 'marche-rapide',
		illustration: profil(
			[
				{ hip: [0, 92], torso: 88, arm: { a: [-112, -70] }, arm2: { a: [-66, -14] }, leg: { a: [-84, -96], end: 0 }, leg2: { a: [-40, -98], end: -10 } },
				{ hip: [0, 92], torso: 88, arm: { a: [-66, -14] }, arm2: { a: [-112, -70] }, leg: { a: [-40, -98], end: -10 }, leg2: { a: [-84, -96], end: 0 } }
			],
			reps(0.45, 0.45, 0.05, 0.05)
		)
	}),
	move('marche-rapide', {
		pattern: 'cardio',
		places: ['exterieur', 'salle'],
		primary: ['mollets', 'fessiers'],
		secondary: ['quadriceps', 'ischios'],
		intensity: 'legere',
		strains: [],
		maternity: ['grossesse', 'post-partum'],
		easierId: 'marche-sur-place',
		harderId: 'course',
		illustration: walk([{ a: [-60, 22] }, { a: [-132, -52] }], 0.27)
	}),
	move('course', {
		pattern: 'cardio',
		places: ['exterieur', 'salle'],
		primary: ['quadriceps', 'mollets'],
		secondary: ['ischios', 'fessiers'],
		impact: 'eleve',
		intensity: 'elevee',
		strains: ['cheville'],
		easierId: 'marche-rapide',
		harderId: 'montees-genoux',
		illustration: profil(
			run({ a: [-42, -128], end: -34 }, { a: [-80, -100], end: 0 }),
			loop(4, 0.19),
			{ flow: true }
		)
	}),
	move('montees-genoux', {
		pattern: 'cardio',
		primary: ['quadriceps', 'abdominaux'],
		secondary: ['mollets', 'fessiers'],
		impact: 'eleve',
		intensity: 'elevee',
		strains: ['cheville'],
		level: 2,
		easierId: 'marche-sur-place',
		harderId: 'squat-saute',
		illustration: profil(
			[
				{ hip: [0, 92], torso: 88, arm: armFront, arm2: armBack, leg: { a: [-84, -96], end: 0 }, leg2: { a: [2, -96], end: -10 } },
				{ hip: [0, 99], torso: 88, arm: { a: [-98, -5] }, arm2: { a: [-98, -5] }, leg: { a: [-66, -112], end: -30 }, leg2: { a: [-66, -112], end: -30 } },
				{ hip: [0, 92], torso: 88, arm: armBack, arm2: armFront, leg: { a: [2, -96], end: -10 }, leg2: { a: [-84, -96], end: 0 } },
				{ hip: [0, 99], torso: 88, arm: { a: [-98, -5] }, arm2: { a: [-98, -5] }, leg: { a: [-66, -112], end: -30 }, leg2: { a: [-66, -112], end: -30 } }
			],
			loop(4, 0.17)
		)
	}),
	move('talons-fesses', {
		pattern: 'cardio',
		primary: ['ischios', 'mollets'],
		secondary: ['quadriceps'],
		impact: 'eleve',
		intensity: 'elevee',
		strains: ['cheville'],
		easierId: 'marche-sur-place',
		harderId: 'montees-genoux',
		illustration: profil(
			[
				{ hip: [0, 92.6], torso: 84, arm: armFront, arm2: armBack, leg: { a: [-84, -96], end: 0 }, leg2: { a: [-92, -200], end: -110 } },
				{ hip: [0, 97], torso: 84, arm: { a: [-98, -5] }, arm2: { a: [-98, -5] }, leg: { a: [-84, -126], end: -40 }, leg2: { a: [-84, -126], end: -40 } },
				{ hip: [0, 92.6], torso: 84, arm: armBack, arm2: armFront, leg: { a: [-92, -200], end: -110 }, leg2: { a: [-84, -96], end: 0 } },
				{ hip: [0, 97], torso: 84, arm: { a: [-98, -5] }, arm2: { a: [-98, -5] }, leg: { a: [-84, -126], end: -40 }, leg2: { a: [-84, -126], end: -40 } }
			],
			loop(4, 0.17)
		)
	}),
	move('jumping-jack', {
		pattern: 'cardio',
		primary: ['mollets', 'deltoides'],
		secondary: ['abducteurs', 'adducteurs'],
		impact: 'eleve',
		intensity: 'elevee',
		strains: ['bras-leves', 'cheville'],
		easierId: 'pas-lateral',
		harderId: 'burpee',
		illustration: face(
			[
				{ hip: [0, 92.6], torso: 90, arm: { a: [-74, -80] }, leg: { to: [9, 8], end: -84 } },
				{ hip: [0, 96], torso: 90, arm: { a: [0, 14] }, leg: { to: [22, 15], end: -76 } },
				{ hip: [0, 85], torso: 90, arm: { a: [62, 84] }, leg: { to: [36, 8], end: -70 } }
			],
			[
				{ pose: 1, move: 0.24 },
				{ pose: 2, move: 0.24, hold: 0.06 },
				{ pose: 1, move: 0.24 },
				{ pose: 0, move: 0.24, hold: 0.06 }
			]
		)
	}),
	move('pas-lateral', {
		pattern: 'cardio',
		primary: ['abducteurs', 'mollets'],
		secondary: ['adducteurs', 'deltoides'],
		intensity: 'legere',
		strains: [],
		maternity: ['grossesse', 'post-partum'],
		easierId: 'marche-sur-place',
		harderId: 'patineur',
		illustration: face(
			[
				upright({ a: [-70, -84] }, {
					hip: [-18, 91],
					leg: frontLeg([-18, 91], [-8, 8]),
					leg2: frontLeg([-18, 91], [-28, 8], -1)
				}),
				upright({ a: [-10, 6] }, {
					hip: [0, 87],
					leg: frontLeg([0, 87], [30, 8]),
					leg2: frontLeg([0, 87], [-28, 8], -1)
				}),
				upright({ a: [-70, -84] }, {
					hip: [20, 91],
					leg: frontLeg([20, 91], [30, 8]),
					leg2: frontLeg([20, 91], [10, 8], -1)
				})
			],
			[
				{ pose: 1, move: 0.45 },
				{ pose: 2, move: 0.45, hold: 0.1 },
				{ pose: 1, move: 0.45 },
				{ pose: 0, move: 0.45, hold: 0.1 }
			]
		)
	}),
	move('patineur', {
		pattern: 'cardio',
		primary: ['abducteurs', 'quadriceps'],
		secondary: ['adducteurs', 'fessiers'],
		impact: 'eleve',
		intensity: 'elevee',
		strains: ['equilibre', 'cheville'],
		level: 2,
		easierId: 'pas-lateral',
		illustration: face(
			[
				{
					hip: [26, 74],
					torso: 82,
					arm: { a: [-30, -70] },
					arm2: { a: [-120, -40] },
					leg: { to: [36, 8], end: -80, scale: [0.82, 0.86] },
					leg2: { to: [-2, 24], end: -110, scale: [0.72, 0.72] }
				},
				{
					hip: [0, 98],
					torso: 90,
					arm: { a: [-60, -100] },
					arm2: { a: [-120, -80] },
					leg: { to: [24, 18], end: -76, scale: [0.965, 0.965] },
					leg2: { to: [-24, 18], end: -104, scale: [0.965, 0.965] }
				},
				{
					hip: [-26, 74],
					torso: 98,
					arm: { a: [-60, -140] },
					arm2: { a: [-150, -110] },
					leg: { to: [2, 24], end: -70, scale: [0.72, 0.72] },
					leg2: { to: [-36, 8], end: -100, scale: [0.82, 0.86] }
				}
			],
			[
				{ pose: 1, move: 0.32 },
				{ pose: 2, move: 0.32, hold: 0.25 },
				{ pose: 1, move: 0.32 },
				{ pose: 0, move: 0.32, hold: 0.25 }
			]
		)
	}),
	move('corde-imaginaire', {
		pattern: 'cardio',
		primary: ['mollets'],
		secondary: ['avant-bras', 'quadriceps'],
		impact: 'eleve',
		intensity: 'elevee',
		strains: ['cheville'],
		easierId: 'pas-lateral',
		harderId: 'jumping-jack',
		illustration: profil(
			[
				{ hip: [-1, 90], torso: 88, arm: { a: [-108, -20] }, leg: foot() },
				{ hip: [0, 99], torso: 88, arm: { a: [-104, -40] }, leg: { to: [2, 19], end: -34 } }
			],
			reps(0.2, 0.2, 0.02, 0.05)
		)
	}),
	move('boxe', {
		pattern: 'cardio',
		primary: ['deltoides', 'triceps'],
		secondary: ['obliques', 'mollets'],
		strains: ['bras-horizontaux', 'coude'],
		maternity: ['post-partum'],
		easierId: 'marche-sur-place',
		harderId: 'jumping-jack',
		illustration: profil(
			[
				{ hip: [0, 87], torso: 84, arm: { to: [64, 136] }, arm2: { to: [26, 142] }, leg: foot(-24), leg2: foot(22) },
				{ hip: [0, 87], torso: 86, arm: { to: [24, 140] }, arm2: { to: [24, 140] }, leg: foot(-24), leg2: foot(22) },
				{ hip: [0, 87], torso: 84, arm: { to: [26, 142] }, arm2: { to: [64, 136] }, leg: foot(-24), leg2: foot(22) },
				{ hip: [0, 87], torso: 86, arm: { to: [24, 140] }, arm2: { to: [24, 140] }, leg: foot(-24), leg2: foot(22) }
			],
			[
				{ pose: 1, move: 0.22 },
				{ pose: 2, move: 0.2, hold: 0.05 },
				{ pose: 3, move: 0.22, hold: 0.3 },
				{ pose: 0, move: 0.2, hold: 0.05 }
			]
		)
	}),
	move('step', {
		props: ['marche'],
		pattern: 'cardio',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['mollets'],
		strains: ['equilibre'],
		maternity: ['post-partum'],
		easierId: 'marche-sur-place',
		harderId: 'course',
		illustration: profil(
			[
				{ hip: [-2, 91], torso: 84, arm: { a: [-100, -30] }, leg: foot(), leg2: foot(-2) },
				{ hip: [10, 88], torso: 80, arm: { a: [-118, -40] }, arm2: { a: [-70, 10] }, leg: { to: [40, 28], end: 0 }, leg2: { to: [-2, 9], end: -4 } },
				{ hip: [38, 111], torso: 86, arm: { a: [-100, -30] }, leg: { to: [40, 28], end: 0 }, leg2: { to: [38, 28], end: 0 } }
			],
			[
				{ pose: 1, move: 0.4 },
				{ pose: 2, move: 0.45, hold: 0.1 },
				{ pose: 1, move: 0.45 },
				{ pose: 0, move: 0.4, hold: 0.1 }
			],
			{ gear: [{ type: 'bloc', from: 28, to: 92, y: 20 }] }
		)
	}),
	move('squat-saute', {
		pattern: 'cardio',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['mollets', 'ischios'],
		impact: 'eleve',
		intensity: 'elevee',
		strains: ['genou-profond', 'hanche-profonde', 'cheville'],
		level: 3,
		easierId: 'squat',
		illustration: profil(
			[
				{ hip: [-28, 48], torso: 52, head: 16, arm: { a: [-140, -120] }, leg: foot() },
				{ hip: [2, 110], torso: 88, arm: { a: [-60, 40] }, leg: { to: [3, 27], end: -50 } }
			],
			reps(0.36, 0.5, 0.06, 0.2)
		)
	}),
	move('grimpeur', {
		posture: 'sol',
		pattern: 'cardio',
		primary: ['abdominaux', 'quadriceps'],
		secondary: ['deltoides', 'obliques'],
		impact: 'moyen',
		intensity: 'elevee',
		strains: ['appui-mains', 'statique', 'sur-le-ventre'],
		level: 2,
		easierId: 'planche',
		harderId: 'burpee',
		illustration: profil(
			[
				{ hip: [-7, 46], torso: 15, arm: { to: [34, 3], end: 0 }, leg: { a: [-162.5, -162.5], end: -68 }, leg2: { a: [-20, -165], end: -56 } },
				{ hip: [-8, 53], torso: 5, arm: { to: [34, 3], end: 0 }, leg: { a: [-100, -230], end: -140 }, leg2: { a: [-100, -230], end: -140 } },
				{ hip: [-7, 46], torso: 15, arm: { to: [34, 3], end: 0 }, leg: { a: [-20, -165], end: -56 }, leg2: { a: [-162.5, -162.5], end: -68 } },
				{ hip: [-8, 53], torso: 5, arm: { to: [34, 3], end: 0 }, leg: { a: [-100, -230], end: -140 }, leg2: { a: [-100, -230], end: -140 } }
			],
			loop(4, 0.28)
		)
	}),
	move('burpee', {
		posture: 'sol',
		pattern: 'cardio',
		primary: ['quadriceps', 'pectoraux'],
		secondary: ['fessiers', 'abdominaux', 'mollets'],
		impact: 'eleve',
		intensity: 'elevee',
		strains: ['appui-mains', 'genou-profond', 'hanche-profonde', 'bras-leves', 'cheville', 'sur-le-ventre'],
		level: 3,
		easierId: 'squat-saute',
		illustration: profil(
			[
				stand({ to: [24, 96], end: -50 }),
				{ hip: [-26, 54], torso: -2, head: 16, arm: { to: [34, 3], end: 0 }, leg: { to: [-8, 17], end: -32 } },
				{ hip: [-5.7, 43.6], torso: 18.2, arm: { to: [34, 3], end: 0 }, leg: { to: [-85, 21.6], end: -68 } },
				{ hip: [0, 108], torso: 90, arm: { to: [22, 202], end: 84 }, leg: { to: [1, 26], end: -50 } }
			],
			[
				{ pose: 1, move: 0.6 },
				{ pose: 2, move: 0.4, hold: 0.2 },
				{ pose: 1, move: 0.4 },
				{ pose: 0, move: 0.4 },
				{ pose: 3, move: 0.3, hold: 0.05 },
				{ pose: 0, move: 0.35, hold: 0.15 }
			]
		)
	}),
	move('velo', {
		posture: 'assis-jambes',
		equipment: ['velo'],
		pattern: 'cardio',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['mollets', 'ischios'],
		strains: [],
		maternity: ['grossesse', 'post-partum'],
		easierId: 'marche-rapide',
		harderId: 'velo-danseuse',
		illustration: profil(pedaling([-14, 101], 56, [50, 108], 6), loop(8, 0.1), {
			flow: true,
			gear: [{ type: 'velo', crank: CRANK, bar: [50, 108] }]
		})
	}),
	move('velo-danseuse', {
		equipment: ['velo'],
		pattern: 'cardio',
		primary: ['quadriceps', 'mollets'],
		secondary: ['fessiers', 'abdominaux'],
		intensity: 'elevee',
		strains: ['cheville'],
		level: 2,
		easierId: 'velo',
		illustration: profil(pedaling([4, 109], 62, [52, 108], 6), loop(8, 0.12), {
			flow: true,
			gear: [{ type: 'velo', crank: CRANK, bar: [52, 108] }]
		})
	}),
	move('rameur', {
		posture: 'assis-jambes',
		equipment: ['rameur'],
		places: ['maison', 'salle'],
		pattern: 'cardio',
		primary: ['quadriceps', 'dorsaux'],
		secondary: ['fessiers', 'biceps', 'lombaires'],
		strains: ['genou-profond', 'hanche-profonde', 'coude'],
		maternity: ['post-partum'],
		easierId: 'velo',
		illustration: profil(
			[
				{ hip: [18, 47], torso: 62, arm: { to: [100, 71] }, leg: { to: [58, 22], end: 50 } },
				{ hip: [-20, 47], torso: 78, arm: { to: [50, 74] }, leg: { to: [58, 22], end: 50 } },
				{ hip: [-23, 47], torso: 108, arm: { to: [-12, 74] }, leg: { to: [58, 22], end: 50 } }
			],
			[
				{ pose: 1, move: 0.7 },
				{ pose: 2, move: 0.5, hold: 0.2 },
				{ pose: 1, move: 0.6 },
				{ pose: 0, move: 1, hold: 0.1 }
			],
			{ gear: [{ type: 'rameur' }] }
		)
	})
];
