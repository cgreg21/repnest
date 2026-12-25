import { AIDS, type Aid } from '../engine/types.ts';
import type { Point, Pose } from '../silhouette/types.ts';
import { chair, dos, face, foot, held, loop, maker, profil, reps, seated, seatedFront } from './build.ts';
import type { Exercise } from './types.ts';

/**
 * Exercices assis sans matériel et sans les jambes, pour varier les séances de qui reste assis.
 * Le renforcement est réservé à qui ne peut pas s'entraîner debout sans se tenir ni au sol : les
 * autres, canne comprise, ont mieux.
 */
const SEATED: readonly Aid[] = ['deambulateur', 'bequilles', 'fauteuil'];
const everywhere = ['maison', 'salle', 'exterieur', 'travail'] as const;
const both = ['grossesse', 'post-partum'] as const;
const common = {
	places: [...everywhere],
	posture: 'assis',
	props: ['chaise'],
	intensity: 'legere',
	maternity: [...both]
} as const;
const strong = maker({ ...common, places: [...everywhere], props: ['chaise'], maternity: [...both], category: 'renforcement', aids: SEATED, discreet: true });
const breath = maker({ ...common, places: [...everywhere], props: ['chaise'], maternity: [...both], category: 'cardio', pattern: 'cardio', measure: 'duree' });
const ease = maker({ ...common, places: [...everywhere], props: ['chaise'], maternity: [...both], category: 'mobilite', pattern: 'mobilite', discreet: true });

const gear = [chair];

/** La main appuie sur l'autre poignet pendant qu'il monte. */
const against = (hand: Point): Pose => seated({ to: hand }, { arm2: { to: [hand[0] - 1, hand[1] + 9] } });
/** Une main avance en haut pendant que l'autre tire en bas. */
const swim = (turn: number): Pose => {
	const at = (angle: number): Point => [41 + 20 * Math.cos((angle * Math.PI) / 180), 94 + 27 * Math.sin((angle * Math.PI) / 180)];
	return seated({ to: at(-turn) }, { torso: 82, arm2: { to: at(180 - turn) } });
};

export const fauteuil: Exercise[] = [
	/* Tirer et ouvrir : ce qui repose des roues */
	strong('ecarte-bras-assis', {
		pattern: 'tirer',
		primary: ['trapezes', 'deltoides'],
		secondary: ['dorsaux'],
		strains: ['bras-horizontaux'],
		easierId: 'serrage-omoplates',
		harderId: 'ecarte-assis',
		illustration: dos([seatedFront({ to: [15, 90], scale: [0.3, 0.3] }), seatedFront({ to: [77, 97] })], reps(1.4, 1.8, 1, 0.3), { gear })
	}),
	strong('bras-en-y-assis', {
		pattern: 'tirer',
		primary: ['trapezes', 'deltoides'],
		secondary: ['dorsaux'],
		strains: ['bras-leves'],
		easierId: 'ecarte-bras-assis',
		illustration: dos([seatedFront({ a: [-62, -72] }), seatedFront({ a: [54, 62] })], reps(1.6, 2, 0.8, 0.3), { gear })
	}),
	strong('mains-crochetees-assis', {
		pattern: 'tirer',
		primary: ['trapezes', 'dorsaux'],
		secondary: ['biceps', 'avant-bras'],
		strains: ['statique'],
		maternity: ['post-partum'],
		measure: 'duree',
		harderId: 'rameur-assis',
		illustration: dos(
			[seatedFront({ to: [8, 78], end: 100, bend: 1, scale: [0.85, 0.8] }), seatedFront({ to: [4, 88], end: 100, bend: 1, scale: [0.95, 0.95] })],
			held(4),
			{ gear }
		)
	}),
	strong('rotation-externe-assise', {
		pattern: 'isolation',
		primary: ['deltoides'],
		secondary: ['trapezes'],
		strains: [],
		harderId: 'rotation-epaule-assise',
		illustration: face([seatedFront({ to: [13, 66], scale: [1, 0.2] }), seatedFront({ to: [47, 71] })], reps(1.4, 1.8, 1, 0.3), { gear })
	}),
	strong('flexion-contre-main', {
		pattern: 'isolation',
		primary: ['biceps'],
		secondary: ['avant-bras', 'triceps'],
		intensity: 'moderee',
		discreet: false,
		strains: ['coude'],
		unilateral: true,
		harderId: 'curl-assis',
		illustration: profil([against([44, 70]), against([24, 108])], reps(2, 2, 0.3, 0.3), { gear })
	}),

	/* Buste */
	strong('mains-contre-cuisses', {
		pattern: 'gainage',
		primary: ['abdominaux'],
		secondary: ['triceps', 'obliques'],
		strains: ['statique'],
		maternity: [],
		measure: 'duree',
		harderId: 'recul-assis',
		illustration: profil([seated({ to: [27, 65] }), seated({ to: [28, 62] }, { torso: 82, curve: -16, head: -8 })], held(4), { gear })
	}),
	strong('buste-avant-assis', {
		pattern: 'charniere',
		primary: ['lombaires'],
		secondary: ['trapezes', 'fessiers'],
		strains: ['buste-penche'],
		illustration: profil(
			[seated({ to: [26, 63] }, { torso: 92, curve: 8 }), seated({ to: [46, 60] }, { torso: 46, curve: -2, head: 16 })],
			reps(2, 2, 0.4, 0.4),
			{ gear }
		)
	}),
	strong('flexion-cote-assise', {
		pattern: 'rotation',
		primary: ['obliques'],
		secondary: ['lombaires', 'abdominaux'],
		strains: [],
		health: { osteoporose: { status: 'adapter', note: 'Incline-toi peu et lentement, sans élan.' } },
		illustration: face(
			[
				seatedFront({ a: [-70, -86] }, { arm2: { a: [250, 266] } }),
				seatedFront({ a: [-84, -94] }, { torso: 74, curve: 26, head: 6, arm2: { a: [238, 256] } }),
				seatedFront({ a: [-58, -76] }, { torso: 106, curve: -26, head: -6, arm2: { a: [264, 274] } })
			],
			[
				{ pose: 1, move: 1.4, hold: 0.4 },
				{ pose: 0, move: 1.2, hold: 0.1 },
				{ pose: 2, move: 1.4, hold: 0.4 },
				{ pose: 0, move: 1.2, hold: 0.1 }
			],
			{ gear }
		)
	}),
	strong('bucheron-assis', {
		pattern: 'rotation',
		primary: ['obliques', 'deltoides'],
		secondary: ['abdominaux', 'dorsaux'],
		intensity: 'moderee',
		discreet: false,
		strains: ['bras-leves'],
		unilateral: true,
		easierId: 'rotation-assise',
		health: {
			lombaires: { status: 'adapter', note: 'Tourne peu et lentement, sans élan.' },
			hernie: { status: 'adapter', note: 'Tourne peu et lentement, sans élan.' },
			osteoporose: { status: 'adapter', note: 'Tourne peu et lentement, sans élan.' }
		},
		illustration: face(
			[
				seatedFront({ a: [-110, -171] }, { torso: 92, arm2: { a: [-45, -168] } }),
				seatedFront({ a: [-12, 112] }, { torso: 87, arm2: { a: [2, 32] } })
			],
			reps(1.3, 1.6, 0.4, 0.4),
			{ gear }
		)
	}),

	/* Souffle */
	breath('pantin-bras-assis', {
		primary: ['deltoides', 'dorsaux'],
		secondary: ['trapezes'],
		intensity: 'moderee',
		strains: ['bras-leves'],
		easierId: 'moulinets-assis',
		harderId: 'pantin-assis',
		illustration: face([seatedFront({ a: [-66, -76] }), seatedFront({ a: [58, 82] })], reps(0.5, 0.5, 0.1, 0.1), { gear })
	}),
	breath('crawl-assis', {
		primary: ['dorsaux', 'deltoides'],
		secondary: ['triceps', 'trapezes'],
		intensity: 'moderee',
		strains: [],
		easierId: 'moulinets-assis',
		illustration: profil([0, 60, 120, 180, 240, 300].map(swim), loop(6, 0.3), { flow: true, gear })
	}),
	breath('uppercuts-assis', {
		primary: ['biceps', 'deltoides'],
		secondary: ['obliques', 'pectoraux'],
		intensity: 'moderee',
		strains: ['coude'],
		easierId: 'moulinets-assis',
		harderId: 'boxe-assise',
		illustration: profil(
			[
				seated({ to: [35, 116] }, { torso: 88, arm2: { to: [24, 76] } }),
				seated({ to: [22, 100] }),
				seated({ to: [24, 76] }, { torso: 88, arm2: { to: [35, 116] } }),
				seated({ to: [22, 100] }, { arm2: { to: [22, 100] } })
			],
			[
				{ pose: 1, move: 0.22 },
				{ pose: 2, move: 0.2, hold: 0.05 },
				{ pose: 3, move: 0.22, hold: 0.25 },
				{ pose: 0, move: 0.2, hold: 0.05 }
			],
			{ gear }
		)
	}),

	/* Équilibre du buste */
	maker({ ...common, places: [...everywhere], props: ['chaise'], maternity: [...both], category: 'equilibre' })('buste-sans-dossier', {
		pattern: 'equilibre',
		primary: ['lombaires', 'abdominaux'],
		secondary: ['obliques', 'deltoides'],
		strains: ['bras-horizontaux', 'statique'],
		measure: 'duree',
		harderId: 'atteinte-assise',
		illustration: profil(
			[seated({ to: [36, 63] }, { hip: [12, 52], leg: foot(52) }), seated({ to: [68, 97] }, { hip: [12, 52], leg: foot(52) })],
			held(4),
			{ gear }
		)
	}),

	/* Assouplissements */
	ease('triceps-etire-assis', {
		aids: AIDS,
		primary: ['triceps'],
		secondary: ['dorsaux'],
		strains: ['bras-leves'],
		measure: 'duree',
		unilateral: true,
		easierId: 'epaule-croisee',
		illustration: dos(
			[seatedFront({ a: [84, 92] }, { arm2: { to: [-34, 62] } }), seatedFront({ a: [80, 236] }, { arm2: { to: [13, 129] } })],
			held(4),
			{ gear }
		)
	}),
	ease('bras-au-ciel-assis', {
		yoga: true,
		primary: ['dorsaux', 'trapezes'],
		secondary: ['deltoides', 'triceps'],
		strains: ['bras-leves'],
		measure: 'duree',
		harderId: 'inclinaison-cote-assise',
		illustration: dos([seatedFront({ a: [-66, -74] }), seatedFront({ a: [86, 124] })], held(4), { gear })
	}),
	ease('cercles-poignets', {
		primary: ['avant-bras'],
		secondary: [],
		strains: [],
		harderId: 'etirement-poignets',
		illustration: profil(
			[seated({ a: [-62, 4], end: 52 }), seated({ a: [-62, 4], end: 4 }), seated({ a: [-62, 4], end: -56 }), seated({ a: [-62, 4], end: 4 })],
			[
				{ pose: 1, move: 0.5 },
				{ pose: 2, move: 0.5, hold: 0.2 },
				{ pose: 3, move: 0.5 },
				{ pose: 0, move: 0.5, hold: 0.2 }
			],
			{ gear }
		)
	}),
	ease('demi-tour-bras-assis', {
		primary: ['pectoraux', 'biceps'],
		secondary: ['avant-bras', 'deltoides'],
		strains: [],
		easierId: 'poitrine-assise',
		illustration: face([seatedFront({ to: [28, 63], scale: [0.7, 0.5] }), seatedFront({ to: [62, 68], scale: [1, 1] })], reps(1.8, 1.8, 1, 0.3), { gear })
	})
];
