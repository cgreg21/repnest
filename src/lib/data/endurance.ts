import type { LimbPose, Point, Pose } from '../silhouette/types.ts';
import { face, frontLeg, loop, maker, profil, upright, walk } from './build.ts';
import { run } from './cardio.ts';
import type { Exercise } from './types.ts';

/** Vélo elliptique, sorties en extérieur, et sorties avec un chien. */
const outside = maker({ category: 'cardio', posture: 'debout', places: ['exterieur'], measure: 'duree' });
const glide = maker({
	category: 'cardio',
	posture: 'debout',
	places: ['maison', 'salle'],
	equipment: ['elliptique'],
	measure: 'duree',
	// Moins de chocs que la marche, mais l'avant des cuisses et les genoux travaillent davantage.
	health: { genou: { status: 'adapter', note: 'Résistance faible et petits mouvements. Arrête-toi si ton genou fait mal.' } }
});

/** Pédales de l'elliptique : ellipse couchée. Les poignées vont à l'opposé des pieds. */
const PEDALS = { center: [4, 25] as Point, wide: 23, high: 9 };
function gliding(torso: number, hip: number): Pose[] {
	return Array.from({ length: 8 }, (_, i) => {
		const turn = (offset: number) => ((90 - i * 45 - offset) * Math.PI) / 180;
		const leg = (offset: number): LimbPose => ({
			to: [PEDALS.center[0] - 5 + Math.cos(turn(offset)) * PEDALS.wide, PEDALS.center[1] + 9 + Math.sin(turn(offset)) * PEDALS.high],
			end: -6 + 8 * Math.cos(turn(offset))
		});
		const arm = (offset: number): LimbPose => ({ to: [43 - 13 * Math.cos(turn(offset)), 130] });
		return { hip: [0, hip], torso, arm: arm(0), arm2: arm(180), leg: leg(0), leg2: leg(180) };
	});
}
const crosser = { type: 'elliptique', ...PEDALS } as const;

/** Même marche ou course sur un sol en montée : seuls les pieds suivent la pente. */
const SLOPE = 0.17;
/** Hauteur de la pente sous le bassin : le pied arrière reste au-dessus du bas de l'image. */
const RISE = 4;
const uphill = (pose: Pose, lean: number): Pose => {
	const raise = (limb: LimbPose): LimbPose =>
		'to' in limb ? { ...limb, to: [limb.to[0] * 0.9, limb.to[1] + limb.to[0] * 0.9 * SLOPE + RISE], end: (limb.end ?? 0) + 10 } : limb;
	return { ...pose, hip: [pose.hip[0], pose.hip[1] - 2 + RISE], torso: pose.torso - lean, leg: raise(pose.leg), ...(pose.leg2 ? { leg2: raise(pose.leg2) } : {}) };
};

const swing: [LimbPose, LimbPose] = [{ a: [-60, 22] }, { a: [-132, -52] }];
/** Le bras éloigné tient la laisse et ne se balance pas. */
const leash = (poses: Pose[], arm2: LimbPose): Pose[] => poses.map((pose) => ({ ...pose, arm2 }));
const holding: LimbPose = { a: [-74, 4] };
const stride = walk(swing, 0.27);
const brisk = walk([{ a: [-48, 40] }, { a: [-140, -46] }], 0.21);
const poles = walk([{ a: [-46, -6] }, { a: [-122, -92] }], 0.34);
const hill = walk(swing, 0.34);

const knee: LimbPose = { a: [-42, -128], end: -34 };
const under: LimbPose = { a: [-80, -100], end: 0 };

export const endurance: Exercise[] = [
	/* Vélo elliptique */
	glide('elliptique', {
		pattern: 'cardio',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'mollets', 'dorsaux', 'triceps'],
		strains: [],
		easierId: 'marche-sur-place',
		harderId: 'elliptique-intervalles',
		illustration: profil(gliding(86, 108), loop(8, 0.14), { flow: true, gear: [crosser] })
	}),
	glide('elliptique-arriere', {
		pattern: 'cardio',
		primary: ['quadriceps', 'mollets'],
		secondary: ['fessiers', 'ischios'],
		strains: ['equilibre'],
		level: 2,
		easierId: 'elliptique',
		illustration: profil(gliding(90, 106).reverse(), loop(8, 0.16), { flow: true, gear: [crosser] })
	}),
	glide('elliptique-intervalles', {
		pattern: 'cardio',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'mollets', 'dorsaux', 'triceps'],
		intensity: 'elevee',
		strains: [],
		level: 2,
		easierId: 'elliptique',
		illustration: profil(gliding(80, 108), loop(8, 0.09), { flow: true, gear: [crosser] })
	}),

	/* Dehors */
	outside('marche-nordique', {
		pattern: 'cardio',
		equipment: ['batons'],
		primary: ['fessiers', 'triceps'],
		secondary: ['mollets', 'dorsaux', 'quadriceps'],
		strains: [],
		easierId: 'marche-rapide',
		harderId: 'marche-cote',
		illustration: { ...poles, gear: [{ type: 'batons' }] }
	}),
	outside('marche-cote', {
		pattern: 'cardio',
		primary: ['fessiers', 'mollets'],
		secondary: ['quadriceps', 'ischios'],
		strains: ['cheville'],
		easierId: 'marche-rapide',
		harderId: 'course-cote',
		illustration: { ...hill, poses: hill.poses.map((pose) => uphill(pose, 8)), gear: [{ type: 'pente', slope: SLOPE, y: RISE }] }
	}),
	outside('course-fractionnee', {
		pattern: 'cardio',
		primary: ['quadriceps', 'mollets'],
		secondary: ['ischios', 'fessiers'],
		impact: 'eleve',
		intensity: 'elevee',
		strains: ['cheville'],
		level: 2,
		easierId: 'course',
		harderId: 'course-cote',
		illustration: profil(run({ a: [-24, -122], end: -30 }, under, 8), loop(4, 0.14), { flow: true })
	}),
	outside('course-cote', {
		pattern: 'cardio',
		primary: ['fessiers', 'mollets'],
		secondary: ['quadriceps', 'ischios'],
		impact: 'eleve',
		intensity: 'elevee',
		strains: ['cheville'],
		level: 3,
		easierId: 'marche-cote',
		illustration: profil(
			run({ a: [-22, -112], end: -20 }, under, 5).map((pose) => ({ ...pose, torso: 76 })),
			loop(4, 0.17),
			{ flow: true, gear: [{ type: 'pente', slope: SLOPE, y: 0 }] }
		)
	}),
	outside('foulees-bondissantes', {
		pattern: 'cardio',
		primary: ['mollets', 'fessiers'],
		secondary: ['quadriceps', 'ischios'],
		impact: 'eleve',
		intensity: 'elevee',
		strains: ['cheville', 'equilibre'],
		level: 3,
		easierId: 'course-fractionnee',
		illustration: profil(run({ a: [-10, -104], end: -24 }, under, 17), loop(4, 0.26), { flow: true })
	}),
	outside('pas-chasses', {
		pattern: 'cardio',
		primary: ['abducteurs', 'quadriceps'],
		secondary: ['adducteurs', 'mollets', 'fessiers'],
		impact: 'moyen',
		strains: ['equilibre', 'cheville'],
		easierId: 'pas-lateral',
		harderId: 'patineur',
		illustration: face(
			[
				upright({ a: [-58, -128] }, { hip: [-14, 80], leg: frontLeg([-14, 80], [2, 8]), leg2: frontLeg([-14, 80], [-30, 8], -1) }),
				upright({ a: [-40, -120] }, { hip: [2, 84], leg: frontLeg([2, 84], [34, 12]), leg2: frontLeg([2, 84], [-24, 12], -1) }),
				upright({ a: [-58, -128] }, { hip: [18, 80], leg: frontLeg([18, 80], [34, 8]), leg2: frontLeg([18, 80], [2, 8], -1) })
			],
			[
				{ pose: 1, move: 0.24 },
				{ pose: 2, move: 0.24, hold: 0.05 },
				{ pose: 1, move: 0.24 },
				{ pose: 0, move: 0.24, hold: 0.05 }
			]
		)
	}),

	/* Avec un chien */
	outside('marche-chien', {
		pattern: 'cardio',
		equipment: ['chien'],
		primary: ['mollets', 'fessiers'],
		secondary: ['quadriceps', 'ischios'],
		intensity: 'legere',
		strains: ['chien'],
		maternity: ['post-partum'],
		easierId: 'marche-rapide',
		harderId: 'marche-chien-rythmee',
		illustration: { ...stride, poses: leash(stride.poses, holding), gear: [{ type: 'chien', to: 'main' }] }
	}),
	outside('marche-chien-rythmee', {
		pattern: 'cardio',
		equipment: ['chien'],
		primary: ['mollets', 'fessiers'],
		secondary: ['quadriceps', 'ischios'],
		strains: ['chien'],
		easierId: 'marche-chien',
		harderId: 'course-chien',
		illustration: { ...brisk, poses: leash(brisk.poses, holding), gear: [{ type: 'chien', to: 'main' }] }
	}),
	outside('course-chien', {
		pattern: 'cardio',
		equipment: ['chien'],
		primary: ['quadriceps', 'mollets'],
		secondary: ['ischios', 'fessiers', 'abdominaux'],
		impact: 'eleve',
		intensity: 'elevee',
		strains: ['chien', 'chien-attache', 'cheville'],
		level: 2,
		easierId: 'marche-chien-rythmee',
		illustration: profil(run(knee, under), loop(4, 0.19), { flow: true, gear: [{ type: 'chien', to: 'taille' }] })
	})
];
