import type { LimbPose, Pose } from '../silhouette/types.ts';
import { face, foot, frontLeg, loop, maker, profil, reps, stand } from './build.ts';
import type { Exercise } from './types.ts';

/** Remise en forme : gestes doux, avec un appui ou une aide pour marcher. */
const both = ['grossesse', 'post-partum'] as const;
const held = maker({
	category: 'renforcement',
	places: ['maison', 'salle', 'exterieur', 'travail'],
	posture: 'appui',
	props: ['appui'],
	intensity: 'legere',
	maternity: [...both],
	discreet: true
});
const move = maker({
	category: 'cardio',
	places: ['maison', 'salle', 'exterieur'],
	posture: 'debout',
	measure: 'duree'
});
const walking = maker({
	category: 'cardio',
	places: ['maison', 'salle', 'exterieur', 'travail'],
	posture: 'appui',
	measure: 'duree',
	intensity: 'legere',
	pattern: 'cardio'
});

/** Plan de travail devant soi, une main ou deux posées dessus. */
const front = { type: 'plan', from: 24, to: 90, y: 94 } as const;
const onTop: LimbPose = { to: [30, 98], end: 0 };

/** Pas courts : l'aide avance avec la jambe opposée. */
const steps = (near: [LimbPose, LimbPose], far: [LimbPose, LimbPose], torso: number, seconds: number, gear: Exercise['illustration']['gear']) => {
	const at = (arm: LimbPose, arm2: LimbPose, leg: LimbPose, leg2: LimbPose, y: number): Pose => ({ hip: [0, y], torso, arm, arm2, leg, leg2 });
	const ahead: LimbPose = { to: [18, 9], end: 10 };
	const behind: LimbPose = { to: [-22, 15], end: -26 };
	const under: LimbPose = { to: [-2, 8], end: 0 };
	const swing: LimbPose = { to: [-4, 17], end: -14 };
	return profil(
		[
			at(near[1], far[0], ahead, behind, 90),
			at(near[0], far[1], under, swing, 91.5),
			at(near[0], far[1], behind, ahead, 90),
			at(near[1], far[0], swing, under, 91.5)
		],
		loop(4, seconds),
		{ flow: true, gear }
	);
};

export const forme: Exercise[] = [
	/* Avec un appui solide */
	held('assis-debout-appui', {
		props: ['chaise', 'appui'],
		pattern: 'squat',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'triceps'],
		harderId: 'assis-debout',
		illustration: profil(
			[
				{ hip: [0, 52], torso: 84, arm: { to: [60, 92], end: 0 }, leg: foot(36) },
				{ hip: [12, 60], torso: 54, head: 16, arm: { to: [60, 92], end: 0 }, leg: foot(36) },
				{ hip: [34, 92], torso: 86, arm: { to: [60, 92], end: 0 }, leg: foot(36) }
			],
			[
				{ pose: 1, move: 0.9 },
				{ pose: 2, move: 1, hold: 0.8 },
				{ pose: 1, move: 1.3 },
				{ pose: 0, move: 0.9, hold: 0.6 }
			],
			{ gear: [{ type: 'chaise', x: 0, y: 43 }, { type: 'plan', from: 54, to: 112, y: 88 }] }
		)
	}),
	held('mini-squat-appui', {
		pattern: 'squat',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['mollets'],
		harderId: 'assis-debout',
		illustration: profil([stand(onTop), { hip: [-17, 74], torso: 74, head: 6, arm: onTop, leg: foot() }], reps(1.8, 1.4, 0.5), { gear: [front] })
	}),
	held('mollets-appui', {
		pattern: 'isolation',
		primary: ['mollets'],
		secondary: [],
		strains: ['cheville'],
		easierId: 'mollets-assis',
		harderId: 'mollets-debout',
		illustration: profil([stand(onTop), stand(onTop, { hip: [7, 101.5], leg: { to: [9.3, 17.9], end: -40 } })], reps(1, 1.8, 0.8), { gear: [front] })
	}),
	held('hanche-appui', {
		pattern: 'charniere',
		primary: ['fessiers'],
		secondary: ['ischios', 'lombaires'],
		unilateral: true,
		harderId: 'extension-hanche-bureau',
		illustration: profil(
			[
				stand(onTop, { leg: { a: [-58, -126], end: -28 }, leg2: foot() }),
				stand(onTop, { torso: 82, leg: { a: [-118, -128], end: -36 }, leg2: foot() })
			],
			reps(1.1, 1.5, 0.8),
			{ gear: [front] }
		)
	}),
	walking('marche-appui', {
		props: ['appui'],
		primary: ['quadriceps', 'mollets'],
		secondary: ['fessiers'],
		maternity: [...both],
		discreet: true,
		harderId: 'marche-sur-place',
		illustration: profil(
			[
				stand(onTop, { leg: { a: [-68, -112], end: -14 }, leg2: { a: [-46, -98], end: -10 } }),
				stand(onTop, { leg: { a: [-46, -98], end: -10 }, leg2: { a: [-86, -94], end: 0 } })
			],
			reps(0.55, 0.55, 0.08, 0.08),
			{ gear: [front] }
		)
	}),

	/* Marcher avec son aide */
	walking('marche-canne', {
		aids: ['canne'],
		primary: ['quadriceps', 'mollets'],
		secondary: ['fessiers', 'abducteurs'],
		easierId: 'marche-appui',
		illustration: steps([{ to: [28, 86] }, { to: [6, 86] }], [{ to: [24, 88] }, { to: [-12, 86] }], 88, 0.5, [{ type: 'canne', tip: 4 }])
	}),
	walking('marche-deambulateur', {
		aids: ['deambulateur'],
		primary: ['quadriceps', 'mollets'],
		secondary: ['fessiers', 'triceps'],
		easierId: 'marche-appui',
		illustration: steps([{ to: [30, 86] }, { to: [30, 86] }], [{ to: [32, 87] }, { to: [32, 87] }], 85, 0.55, [{ type: 'deambulateur' }])
	}),
	walking('marche-bequilles', {
		aids: ['bequilles'],
		primary: ['quadriceps', 'triceps'],
		secondary: ['mollets', 'deltoides', 'dorsaux'],
		strains: ['appui-mains'],
		intensity: 'moderee',
		easierId: 'marche-appui',
		illustration: steps([{ to: [26, 84] }, { to: [4, 84] }], [{ to: [26, 84] }, { to: [4, 84] }], 86, 0.5, [{ type: 'bequilles', tip: 6 }])
	}),

	/* Debout, sans matériel */
	move('coude-genou', {
		pattern: 'cardio',
		primary: ['obliques', 'quadriceps'],
		secondary: ['abdominaux', 'mollets'],
		strains: ['equilibre'],
		easierId: 'marche-sur-place',
		harderId: 'montees-genoux',
		illustration: face(
			[
				{ hip: [0, 92], torso: 90, arm: { a: [10, 128] }, arm2: { a: [170, 52] }, leg: frontLeg([0, 92], [11, 8]), leg2: frontLeg([0, 92], [-11, 8], -1) },
				{ hip: [0, 92], torso: 92, curve: 10, arm: { a: [-58, 100] }, arm2: { a: [176, 60] }, leg: frontLeg([0, 92], [11, 8]), leg2: { to: [-6, 52], end: -96, scale: [0.24, 0.98] } },
				{ hip: [0, 92], torso: 90, arm: { a: [10, 128] }, arm2: { a: [170, 52] }, leg: frontLeg([0, 92], [11, 8]), leg2: frontLeg([0, 92], [-11, 8], -1) },
				{ hip: [0, 92], torso: 88, curve: -10, arm: { a: [4, 120] }, arm2: { a: [238, 80] }, leg: { to: [6, 52], end: -84, scale: [0.24, 0.98] }, leg2: frontLeg([0, 92], [-11, 8], -1) }
			],
			[
				{ pose: 1, move: 0.5, hold: 0.1 },
				{ pose: 2, move: 0.45 },
				{ pose: 3, move: 0.5, hold: 0.1 },
				{ pose: 0, move: 0.45 }
			]
		)
	}),
	move('squat-bras-leves', {
		pattern: 'cardio',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['deltoides', 'dorsaux', 'mollets'],
		strains: ['bras-leves', 'hanche-profonde'],
		maternity: ['post-partum'],
		easierId: 'marche-sur-place',
		harderId: 'squat-saute',
		illustration: profil(
			[
				{ hip: [-24, 60], torso: 62, head: 10, arm: { a: [-40, -30] }, leg: foot() },
				stand({ a: [84, 88] }, { torso: 90 })
			],
			reps(0.8, 0.9, 0.15, 0.1)
		)
	})
];
