import { ADAPTED } from '../engine/types.ts';
import type { LimbPose } from '../silhouette/types.ts';
import { chair, face, foot, held, maker, profil, reps, seated, seatedFront } from './build.ts';
import type { Exercise } from './types.ts';

/**
 * Pour un bras ou une jambe en moins, ou un côté faible : un seul bras à la fois, au siège ou au mur,
 * et la hanche étirée et renforcée allongé. `hands` et `oneLeg` sont donnés ici, pas dans membres.ts.
 */
const both = ['grossesse', 'post-partum'] as const;
const loaded = maker({
	category: 'musculation',
	places: ['maison', 'salle'],
	posture: 'assis',
	aids: ADAPTED,
	props: ['chaise'],
	equipment: ['halteres'],
	minAge: 16,
	hands: 1,
	unilateral: true,
	maternity: [...both]
});
const band = maker({
	category: 'musculation',
	places: ['maison', 'salle', 'exterieur'],
	posture: 'assis',
	aids: ADAPTED,
	props: ['chaise'],
	equipment: ['elastiques'],
	hands: 1,
	unilateral: true,
	maternity: [...both]
});
const floor = maker({
	posture: 'sol',
	places: ['maison', 'salle', 'exterieur'],
	category: 'renforcement',
	props: ['tapis'],
	intensity: 'legere',
	hands: 0,
	oneLeg: true
});
const ease = maker({
	category: 'mobilite',
	pattern: 'mobilite',
	places: ['maison', 'salle', 'exterieur', 'travail'],
	posture: 'assis',
	props: ['chaise'],
	intensity: 'legere',
	hands: 1,
	maternity: [...both],
	discreet: true
});

const gear = [chair];
/** Bras qui ne travaille pas : la main posée sur la cuisse. */
const rest: LimbPose = { to: [24, 62] };
const restFront: LimbPose = { a: [-112, -76] };
/** Allongé sur le ventre, avant-bras croisés sous le front. */
const pillow: LimbPose = { to: [66, 5], end: 0, bend: 1, scale: [0.6, 0.6] };
const flat: LimbPose = { a: [180, 180], end: 180 };
const mat = { type: 'tapis', from: -96, to: 90 } as const;

export const adaptes: Exercise[] = [
	/* Un bras à la fois, à l'élastique */
	band('tirage-un-bras-assis', {
		pattern: 'tirer',
		primary: ['dorsaux', 'trapezes'],
		secondary: ['biceps'],
		strains: ['coude'],
		easierId: 'serrage-omoplates',
		harderId: 'rowing-un-bras-assis',
		illustration: profil(
			[seated({ to: [56, 88] }, { torso: 86, arm2: rest }), seated({ to: [14, 78] }, { torso: 94, curve: 4, arm2: rest })],
			reps(1.2, 1.8, 0.6),
			{ gear: [chair, { type: 'elastique', from: [104, 90], single: true }] }
		)
	}),
	band('developpe-un-bras-assis', {
		pattern: 'pousser',
		primary: ['pectoraux', 'triceps'],
		secondary: ['deltoides'],
		strains: ['coude', 'bras-horizontaux'],
		easierId: 'poussee-haute-assise',
		illustration: profil([seated({ to: [21, 84] }, { arm2: rest }), seated({ to: [60, 90] }, { arm2: rest })], reps(1.2, 1.8), {
			gear: [chair, { type: 'elastique', from: [-62, 84], single: true }]
		})
	}),
	band('rotation-un-bras-assis', {
		pattern: 'isolation',
		primary: ['deltoides'],
		secondary: ['trapezes'],
		intensity: 'legere',
		strains: [],
		easierId: 'rotation-externe-assise',
		illustration: face(
			[seatedFront({ to: [8, 68], scale: [1, 0.3] }, { arm2: restFront }), seatedFront({ to: [47, 71] }, { arm2: restFront })],
			reps(1.2, 1.8, 0.6),
			{ gear: [chair, { type: 'elastique', from: [-66, 70], single: true }] }
		)
	}),

	/* Un bras à la fois, avec un haltère */
	loaded('epaule-un-bras-assis', {
		pattern: 'pousser',
		primary: ['deltoides', 'triceps'],
		secondary: ['trapezes', 'obliques'],
		strains: ['charge', 'bras-leves', 'coude'],
		easierId: 'poussee-haute-assise',
		illustration: face([seatedFront({ a: [-42, 84] }, { arm2: restFront }), seatedFront({ a: [70, 98] }, { arm2: restFront })], reps(1.2, 2, 0.4, 0.4), {
			gear: [chair, { type: 'halteres', axis: 'long', single: true }]
		})
	}),
	loaded('rowing-un-bras-assis', {
		pattern: 'tirer',
		primary: ['dorsaux', 'trapezes'],
		secondary: ['biceps', 'deltoides'],
		strains: ['charge', 'coude', 'buste-penche'],
		easierId: 'tirage-un-bras-assis',
		illustration: profil(
			[
				seated({ a: [-90, -90] }, { hip: [6, 52], torso: 58, head: 12, arm2: { to: [34, 62] }, leg: foot(48) }),
				seated({ a: [-158, -76] }, { hip: [6, 52], torso: 60, head: 12, arm2: { to: [34, 62] }, leg: foot(48) })
			],
			reps(1.1, 1.8, 0.5),
			{ gear: [chair, { type: 'halteres', axis: 'bout', single: true }] }
		)
	}),

	/* Sans matériel */
	maker({ category: 'renforcement', posture: 'appui', places: ['maison', 'salle', 'exterieur', 'travail'], props: ['mur'] })('pompe-mur-un-bras', {
		pattern: 'pousser',
		primary: ['pectoraux', 'triceps'],
		secondary: ['deltoides', 'obliques', 'abdominaux'],
		strains: ['coude'],
		level: 2,
		hands: 1,
		unilateral: true,
		maternity: ['post-partum'],
		easierId: 'pompe-mur',
		illustration: profil(
			[
				{ hip: [-3.3, 91.2], torso: 80, arm: { to: [58, 128], end: 88 }, arm2: { a: [-100, -84] }, leg: foot(-18) },
				{ hip: [9, 88], torso: 71.5, arm: { to: [58, 128], end: 88 }, arm2: { a: [-106, -90] }, leg: foot(-18) }
			],
			reps(1.8, 1.4),
			{ gear: [{ type: 'mur', x: 62, side: 1 }] }
		)
	}),
	floor('extension-hanche-ventre', {
		pattern: 'charniere',
		primary: ['fessiers', 'ischios'],
		secondary: ['lombaires'],
		strains: ['sur-le-ventre'],
		maternity: ['post-partum'],
		unilateral: true,
		easierId: 'repos-ventre',
		harderId: 'superman',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 1, head: 4, arm: pillow, leg: flat, leg2: flat },
				{ hip: [0, 10.5], torso: 1, head: 4, arm: pillow, leg: { a: [162, 160], end: 162 }, leg2: flat }
			],
			reps(1.4, 1.8, 0.9),
			{ gear: [mat] }
		)
	}),
	floor('bassin-coussin', {
		pattern: 'charniere',
		primary: ['fessiers'],
		secondary: ['ischios', 'lombaires', 'abdominaux'],
		strains: ['sur-le-dos'],
		props: ['tapis', 'coussin'],
		maternity: [...both],
		easierId: 'bascule-bassin',
		harderId: 'pont-fessier',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 180, arm: { a: [-4, -2], end: 0 }, leg: { a: [30, -28], end: 58 } },
				{ hip: [-1.5, 24], torso: 197, head: -14, arm: { a: [-16, 0], end: 0 }, leg: { a: [9, -21], end: 62 } }
			],
			reps(1.4, 1.8, 1),
			{ gear: [mat, { type: 'coussin', at: [33, 9.5], size: [13, 9.5] }] }
		)
	}),
	maker({ category: 'renforcement', posture: 'assis-jambes', places: ['maison', 'salle', 'exterieur', 'travail'], props: ['chaise', 'coussin'], intensity: 'legere' })('serrage-coussin', {
		pattern: 'isolation',
		primary: ['adducteurs'],
		secondary: ['quadriceps', 'abdominaux'],
		hands: 0,
		oneLeg: true,
		discreet: true,
		maternity: [...both],
		aids: ADAPTED,
		harderId: 'squat-sumo',
		illustration: face(
			[seatedFront({ a: [-68, -104] }, { leg: { to: [27, 8], end: -80, scale: [0.42, 1] } }), seatedFront({ a: [-68, -104] }, { leg: { to: [17, 8], end: -82, scale: [0.42, 1] } })],
			reps(1, 1.4, 1.6, 0.5),
			{ gear: [chair, { type: 'coussin', at: 'genoux', size: [0, 12] }] }
		)
	}),

	/* Assouplir */
	floor('repos-ventre', {
		category: 'mobilite',
		pattern: 'mobilite',
		primary: ['quadriceps'],
		secondary: ['abdominaux'],
		strains: ['sur-le-ventre'],
		maternity: ['post-partum'],
		measure: 'duree',
		illustration: profil(
			[
				{ hip: [0, 11], torso: 12, curve: 22, arm: { to: [70, 5], end: 0, bend: 1, scale: [0.95, 0.95] }, leg: flat },
				{ hip: [0, 10], torso: 1, head: 2, arm: { ...pillow }, leg: flat }
			],
			held(5),
			{ gear: [mat] }
		)
	}),
	ease('glisse-table', {
		primary: ['dorsaux', 'deltoides'],
		secondary: ['triceps', 'lombaires'],
		strains: [],
		props: ['chaise', 'bureau', 'serviette'],
		places: ['maison', 'travail'],
		harderId: 'bras-au-ciel-assis',
		illustration: profil(
			[seated({ to: [38, 77], end: 0 }), seated({ to: [76, 77], end: 0 }, { torso: 62, head: 10 })],
			reps(2, 2, 1.2, 0.4),
			{ gear: [chair, { type: 'plan', from: 24, to: 112, y: 73 }] }
		)
	}),
	ease('bras-joints-leves', {
		aids: ['hemiplegie'],
		primary: ['deltoides', 'pectoraux'],
		secondary: ['trapezes', 'biceps'],
		strains: ['bras-horizontaux'],
		easierId: 'glisse-table',
		illustration: profil([seated({ to: [27, 64] }), seated({ to: [57, 96] })], reps(2, 2.4, 0.8, 0.5), { gear })
	})
];
