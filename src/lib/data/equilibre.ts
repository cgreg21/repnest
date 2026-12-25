import type { LimbPose, Point, Pose } from '../silhouette/types.ts';
import { dos, foot, frontLeg, held, loop, maker, profil, reps, stand } from './build.ts';
import type { Exercise } from './types.ts';

/**
 * Travail d'équilibre, d'après le programme Otago : d'abord une main sur un appui, puis sans.
 * L'appui reste dessiné et demandé dans les deux cas : il doit toujours être à portée de main.
 */
const steady = maker({
	category: 'equilibre',
	posture: 'appui',
	places: ['maison', 'salle', 'exterieur', 'travail'],
	props: ['appui'],
	intensity: 'legere',
	strains: ['equilibre'],
	measure: 'duree'
});
const free = ['equilibre', 'sans-appui'] as const;

const TOP = 88;
/** Plan de travail le long du corps, du côté opposé au spectateur. */
const beside = { type: 'plan', from: -62, to: 62, y: TOP } as const;
const hand: LimbPose = { to: [21, TOP + 4], end: -10 };
const loose: LimbPose = { a: [-94, -76] };
/** Bras un peu écartés, prêts à attraper l'appui. */
const ready: LimbPose = { a: [-64, -18] };
const readyFar: LimbPose = { to: [36, 110], end: 10 };

const lifted: LimbPose = { to: [17, 25], end: -22 };
const inLine = { leg: foot(14), leg2: foot(-13) };

/** De dos, face au plan de travail, une main de chaque côté. */
const facing = (hip: Point, left: number, right: number): Pose => ({
	hip,
	torso: 90,
	arm: { to: [32, TOP + 4], end: 78 },
	arm2: { to: [-32, TOP + 4], end: 102 },
	leg: frontLeg(hip, [right, 8]),
	leg2: frontLeg(hip, [left, 8], -1)
});

/** Quatre temps de marche lente, la main éloignée glisse sur l'appui. */
const strides = (front: LimbPose, under: LimbPose, behind: LimbPose, swing: LimbPose, seconds: number) => {
	const at = (leg: LimbPose, leg2: LimbPose, y: number): Pose => ({ hip: [-1, y], torso: 88, arm: loose, arm2: hand, leg, leg2 });
	return profil(
		[at(front, behind, 90.5), at(under, swing, 92), at(behind, front, 90.5), at(swing, under, 92)],
		loop(4, seconds),
		{ flow: true, gear: [beside] }
	);
};

export const equilibre: Exercise[] = [
	/* Se tenir debout */
	steady('pieds-decales', {
		pattern: 'equilibre',
		primary: ['mollets'],
		secondary: ['abducteurs', 'fessiers'],
		discreet: true,
		unilateral: true,
		harderId: 'pieds-ligne-appui',
		illustration: profil(
			[stand(loose, { arm2: hand }), stand(loose, { arm2: hand, leg: foot(9), leg2: foot(-8) })],
			held(4),
			{ gear: [beside] }
		)
	}),
	steady('pieds-ligne-appui', {
		pattern: 'equilibre',
		primary: ['mollets', 'abducteurs'],
		secondary: ['fessiers', 'adducteurs'],
		level: 2,
		unilateral: true,
		easierId: 'pieds-decales',
		harderId: 'pieds-ligne',
		illustration: profil(
			[stand(loose, { arm2: hand }), stand(loose, { arm2: hand, ...inLine })],
			held(4),
			{ gear: [beside] }
		)
	}),
	steady('pieds-ligne', {
		pattern: 'equilibre',
		primary: ['mollets', 'abducteurs'],
		secondary: ['fessiers', 'adducteurs', 'abdominaux'],
		strains: free,
		level: 3,
		unilateral: true,
		easierId: 'pieds-ligne-appui',
		illustration: profil(
			[stand(loose, { arm2: hand, ...inLine }), stand(ready, { arm2: readyFar, ...inLine })],
			held(4),
			{ gear: [beside] }
		)
	}),
	steady('une-jambe-appui', {
		pattern: 'equilibre',
		primary: ['abducteurs', 'mollets'],
		secondary: ['fessiers', 'quadriceps'],
		level: 2,
		unilateral: true,
		easierId: 'pieds-decales',
		harderId: 'une-jambe',
		illustration: profil(
			[stand(loose, { arm2: hand }), stand(loose, { arm2: hand, leg: lifted, leg2: foot() })],
			held(4),
			{ gear: [beside] }
		)
	}),
	steady('une-jambe', {
		pattern: 'equilibre',
		primary: ['abducteurs', 'mollets'],
		secondary: ['fessiers', 'quadriceps', 'abdominaux'],
		strains: free,
		level: 3,
		unilateral: true,
		easierId: 'une-jambe-appui',
		illustration: profil(
			[stand(loose, { arm2: hand, leg: lifted, leg2: foot() }), stand(ready, { arm2: readyFar, leg: lifted, leg2: foot() })],
			held(4),
			{ gear: [beside] }
		)
	}),

	/* Bouger sans perdre l'équilibre */
	steady('transfert-poids', {
		pattern: 'equilibre',
		primary: ['abducteurs'],
		secondary: ['fessiers', 'mollets'],
		discreet: true,
		measure: 'repetitions',
		harderId: 'une-jambe-appui',
		illustration: dos(
			[facing([-11, 90], -20, 20), facing([11, 90], -20, 20)],
			reps(1.6, 1.6, 0.8, 0.8),
			{ gear: [{ type: 'plan', from: -74, to: 74, y: TOP }] }
		)
	}),
	steady('pointes-talons', {
		pattern: 'equilibre',
		primary: ['mollets'],
		secondary: ['quadriceps'],
		strains: ['equilibre', 'cheville'],
		discreet: true,
		measure: 'repetitions',
		harderId: 'une-jambe-appui',
		illustration: profil(
			[
				stand({ to: [30, 96], end: 0 }),
				stand({ to: [30, 96], end: 0 }, { hip: [7, 101.5], leg: { to: [9.3, 17.9], end: -40 } }),
				stand({ to: [30, 96], end: 0 }, { hip: [-7, 91.5], torso: 85, leg: { to: [0, 9.5], end: 20 } })
			],
			[
				{ pose: 1, move: 1.2, hold: 0.8 },
				{ pose: 0, move: 1.2, hold: 0.2 },
				{ pose: 2, move: 1.2, hold: 0.8 },
				{ pose: 0, move: 1.2, hold: 0.2 }
			],
			{ gear: [{ type: 'plan', from: 23, to: 87, y: 92 }] }
		)
	}),
	steady('pas-cotes', {
		pattern: 'equilibre',
		primary: ['abducteurs'],
		secondary: ['fessiers', 'adducteurs'],
		harderId: 'marche-ligne',
		illustration: dos(
			[facing([0, 92.6], -9, 9), facing([4, 90], -20, 32)],
			reps(1.1, 1.1, 0.4, 0.4),
			{ gear: [{ type: 'plan', from: -74, to: 74, y: TOP }] }
		)
	}),
	steady('marche-ligne', {
		pattern: 'equilibre',
		primary: ['mollets', 'abducteurs'],
		secondary: ['fessiers', 'adducteurs'],
		level: 2,
		easierId: 'pas-cotes',
		illustration: strides(foot(14), foot(), foot(-13), { to: [1, 19], end: -6 }, 0.8)
	}),
	steady('marche-arriere', {
		pattern: 'equilibre',
		primary: ['fessiers', 'mollets'],
		secondary: ['ischios', 'quadriceps'],
		level: 2,
		easierId: 'pas-cotes',
		illustration: strides({ to: [-22, 13.6], end: -20 }, foot(), foot(20), { to: [2, 18], end: -8 }, 0.75)
	})
];
