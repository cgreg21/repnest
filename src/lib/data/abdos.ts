import type { LimbPose, Pose } from '../silhouette/types.ts';
import { chair, foot, loop, maker, profil, reps, seated } from './build.ts';
import type { Exercise } from './types.ts';

/** Crunchs et abdominaux, du plus doux au plus difficile. */
const abs = maker({
	category: 'renforcement',
	posture: 'sol',
	places: ['maison', 'salle', 'exterieur'],
	props: ['tapis'],
	pattern: 'gainage',
	strains: ['enroulement', 'sur-le-dos', 'nuque']
});

const floorArm: LimbPose = { a: [-2, -4], end: 0 };
const tabletop: LimbPose = { a: [90, 0], end: 70 };
const planted: LimbPose = { a: [50, -55], end: 0 };
/** Mains près des tempes, buste posé puis décollé. */
const temples: LimbPose = { to: [-62, 30], scale: [0.7, 0.6] };
const templesUp: LimbPose = { to: [-55, 58], scale: [0.7, 0.6] };
const mat = { type: 'tapis', from: -84, to: 74 } as const;
const flat = (arm: LimbPose, leg: LimbPose, more: Partial<Pose> = {}): Pose => ({ hip: [0, 10], torso: 180, arm, leg, ...more });
/** Épaules décollées, bas du dos au sol. */
const curled = (arm: LimbPose, leg: LimbPose, more: Partial<Pose> = {}): Pose =>
	flat(arm, leg, { torso: 176, curve: -38, head: -12, ...more });

export const abdos: Exercise[] = [
	abs('crunch-mains-dos', {
		primary: ['abdominaux'],
		secondary: ['obliques'],
		intensity: 'legere',
		unilateral: true,
		easierId: 'bascule-bassin',
		harderId: 'crunch',
		illustration: profil(
			[
				flat({ to: [-14, 6], end: 0, bend: 1, scale: [0.65, 0.65] }, foot(42), { leg2: { to: [84, 8], end: 78 } }),
				flat({ to: [-14, 6], end: 0, bend: 1, scale: [0.65, 0.65] }, foot(42), { torso: 179, curve: -20, head: -4, leg2: { to: [84, 8], end: 78 } })
			],
			reps(1.2, 1.4, 2),
			{ gear: [{ ...mat, to: 98 }] }
		)
	}),
	abs('crunch-jambes-levees', {
		primary: ['abdominaux'],
		secondary: ['obliques', 'quadriceps'],
		level: 2,
		easierId: 'crunch',
		harderId: 'double-crunch',
		illustration: profil([flat(temples, tabletop), curled(templesUp, tabletop)], reps(1.2, 1.6, 0.5), { gear: [mat] })
	}),
	abs('crunch-croise', {
		primary: ['obliques', 'abdominaux'],
		secondary: ['quadriceps'],
		pattern: 'rotation',
		strains: ['enroulement', 'torsion', 'sur-le-dos', 'nuque'],
		level: 2,
		unilateral: true,
		easierId: 'crunch',
		harderId: 'velo-au-sol',
		illustration: profil(
			[
				flat(temples, planted, { leg2: planted }),
				curled(templesUp, { a: [112, 8], end: 80 }, { curve: -44, leg2: planted })
			],
			reps(1.2, 1.6, 0.5),
			{ gear: [mat] }
		)
	}),
	abs('toucher-talons', {
		primary: ['obliques'],
		secondary: ['abdominaux'],
		easierId: 'crunch-mains-dos',
		harderId: 'crunch-croise',
		illustration: profil(
			[
				curled({ to: [17, 14] }, foot(34), { arm2: { to: [-8, 17], scale: [0.62, 0.62] } }),
				curled({ to: [-8, 17], scale: [0.62, 0.62] }, foot(34), { arm2: { to: [17, 14] } })
			],
			reps(0.7, 0.7, 0.25, 0.25),
			{ gear: [mat] }
		)
	}),
	abs('crunch-inverse', {
		primary: ['abdominaux'],
		secondary: ['obliques', 'quadriceps'],
		strains: ['enroulement', 'sur-le-dos'],
		level: 2,
		easierId: 'dead-bug',
		harderId: 'double-crunch',
		illustration: profil(
			[flat(floorArm, tabletop), flat(floorArm, { a: [130, 40], end: 110 }, { hip: [-3, 22], torso: 208, curve: -24 })],
			reps(1.2, 1.8, 0.4),
			{ gear: [mat] }
		)
	}),
	abs('crunch-toucher-pieds', {
		primary: ['abdominaux'],
		secondary: ['obliques', 'quadriceps'],
		level: 2,
		easierId: 'crunch-jambes-levees',
		harderId: 'portefeuille',
		illustration: profil(
			[flat({ a: [92, 90] }, { a: [88, 86], end: 170 }), curled({ a: [64, 62] }, { a: [88, 86], end: 170 }, { curve: -44 })],
			reps(1, 1.4, 0.4),
			{ gear: [mat] }
		)
	}),
	abs('crunch-bras-tendus', {
		primary: ['abdominaux'],
		secondary: ['obliques'],
		level: 2,
		easierId: 'crunch',
		harderId: 'gainage-creux',
		illustration: profil([flat({ a: [172, 176] }, foot(42)), curled({ a: [128, 126] }, foot(42))], reps(1.4, 1.8, 0.5), {
			gear: [{ ...mat, from: -112 }]
		})
	}),
	abs('double-crunch', {
		primary: ['abdominaux'],
		secondary: ['obliques', 'quadriceps'],
		level: 3,
		easierId: 'crunch-inverse',
		harderId: 'portefeuille',
		illustration: profil(
			[
				flat(temples, { a: [48, -28], end: 50 }),
				flat({ to: [-56, 50], scale: [0.7, 0.6] }, { a: [122, 26], end: 100 }, { hip: [-2, 16], torso: 196, curve: -54, head: -10 })
			],
			reps(1.1, 1.6, 0.4),
			{ gear: [mat] }
		)
	}),
	abs('releve-buste', {
		primary: ['abdominaux'],
		secondary: ['quadriceps', 'obliques'],
		strains: ['enroulement', 'sur-le-dos', 'nuque', 'hanche-profonde'],
		level: 2,
		easierId: 'crunch',
		harderId: 'portefeuille',
		illustration: profil(
			[
				flat({ a: [24, 20] }, foot(42)),
				flat({ a: [10, 6] }, foot(42), { torso: 154, curve: -42, head: -10 }),
				flat({ a: [-8, -2] }, foot(42), { torso: 104, curve: -20, head: -4 })
			],
			[
				{ pose: 1, move: 0.8 },
				{ pose: 2, move: 0.8, hold: 0.4 },
				{ pose: 1, move: 1.1 },
				{ pose: 0, move: 1, hold: 0.5 }
			],
			{ gear: [mat] }
		)
	}),
	abs('battements-jambes', {
		primary: ['abdominaux'],
		secondary: ['quadriceps', 'obliques'],
		strains: ['sur-le-dos', 'statique'],
		level: 2,
		measure: 'duree',
		easierId: 'dead-bug',
		harderId: 'gainage-creux',
		illustration: profil(
			[
				flat(floorArm, { a: [30, 28], end: 50 }, { leg2: { a: [9, 7], end: 40 } }),
				flat(floorArm, { a: [9, 7], end: 40 }, { leg2: { a: [30, 28], end: 50 } })
			],
			loop(2, 0.45),
			{ gear: [{ ...mat, to: 98 }] }
		)
	}),
	abs('rentre-genoux', {
		primary: ['abdominaux'],
		secondary: ['quadriceps', 'obliques'],
		strains: ['appui-mains', 'dos-arrondi'],
		level: 2,
		easierId: 'crunch-inverse',
		harderId: 'portefeuille',
		illustration: profil(
			[
				{ hip: [0, 11], torso: 134, curve: -6, head: -10, arm: { to: [-44, 3], end: 180 }, leg: { a: [16, 6], end: 70 } },
				{ hip: [0, 11], torso: 126, curve: -18, head: -8, arm: { to: [-44, 3], end: 180 }, leg: { a: [72, -20], end: 40 } }
			],
			reps(1, 1.3, 0.3, 0.3),
			{ gear: [{ ...mat, from: -66, to: 98 }] }
		)
	}),
	abs('crunch-haltere', {
		category: 'musculation',
		places: ['maison', 'salle'],
		equipment: ['halteres'],
		minAge: 16,
		primary: ['abdominaux'],
		secondary: ['obliques'],
		strains: ['charge', 'enroulement', 'sur-le-dos', 'nuque'],
		level: 3,
		easierId: 'crunch-bras-tendus',
		illustration: profil(
			[
				flat({ to: [-34, 28], scale: [0.7, 0.7] }, foot(42)),
				curled({ to: [-22, 38], scale: [0.7, 0.7] }, foot(42))
			],
			reps(1.4, 1.9, 0.5),
			{ gear: [mat, { type: 'halteres', axis: 'bout', single: true }] }
		)
	}),
	abs('crunch-assis', {
		posture: 'assis',
		places: ['maison', 'salle', 'exterieur', 'travail'],
		props: ['chaise'],
		primary: ['abdominaux'],
		secondary: ['obliques'],
		intensity: 'legere',
		strains: ['enroulement', 'nuque'],
		easierId: 'recul-assis',
		harderId: 'crunch',
		illustration: profil(
			[
				seated({ to: [0, 124], scale: [0.7, 0.75] }, { torso: 92 }),
				seated({ to: [26, 104], scale: [0.7, 0.75] }, { torso: 86, curve: -40, head: -12 })
			],
			reps(1.6, 1.6, 0.8),
			{ gear: [chair] }
		)
	})
];
