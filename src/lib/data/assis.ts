import type { LimbPose, Point, Pose } from '../silhouette/types.ts';
import { AIDS } from '../engine/types.ts';
import { chair, dos, face, foot, held, loop, maker, profil, reps, seated, seatedFront } from './build.ts';
import type { Exercise } from './types.ts';

/**
 * Exercices assis, sur une chaise ou dans un fauteuil roulant (le dessin suit l'aide de la personne).
 * Ceux qui existent déjà debout sont réservés aux personnes qui ont une aide pour se déplacer.
 */
const everywhere = ['maison', 'salle', 'exterieur', 'travail'] as const;
const both = ['grossesse', 'post-partum'] as const;
const strong = maker({
	category: 'renforcement',
	places: [...everywhere],
	posture: 'assis',
	props: ['chaise'],
	intensity: 'legere',
	maternity: [...both]
});
const breath = maker({
	category: 'cardio',
	places: [...everywhere],
	posture: 'assis',
	props: ['chaise'],
	measure: 'duree',
	maternity: [...both]
});
const ease = maker({
	category: 'mobilite',
	places: [...everywhere],
	posture: 'assis',
	props: ['chaise'],
	intensity: 'legere',
	maternity: [...both],
	discreet: true
});
const loaded = maker({
	category: 'musculation',
	places: ['maison', 'salle'],
	posture: 'assis',
	aids: AIDS,
	props: ['chaise'],
	equipment: ['halteres'],
	minAge: 16,
	intensity: 'legere',
	strains: ['charge'],
	maternity: [...both]
});
const band = maker({
	category: 'musculation',
	places: ['maison', 'salle', 'exterieur'],
	posture: 'assis',
	aids: AIDS,
	props: ['chaise'],
	equipment: ['elastiques'],
	maternity: [...both]
});
const steady = maker({
	category: 'equilibre',
	places: [...everywhere],
	posture: 'assis',
	props: ['chaise'],
	intensity: 'legere',
	pattern: 'equilibre',
	strains: []
});

const rest: LimbPose = { to: [24, 62] };
const gear = [chair];
/** Cheville posée sur l'autre genou : le tibia vient vers le spectateur. */
const crossedLeg: LimbPose = { to: [41, 50], end: -20, scale: [1, 0.3] };
/** Mains sur les cuisses, de face. */
const onThighs: LimbPose = { a: [-68, -104] };

/** Mains qui tournent autour d'un axe devant la poitrine, en opposition. */
const crank = (turn: number): Pose => {
	const at = (angle: number): Point => [40 + 11 * Math.cos((angle * Math.PI) / 180), 88 - 11 * Math.sin((angle * Math.PI) / 180)];
	return seated({ to: at(turn) }, { arm2: { to: at(turn + 180) } });
};
/** La main pousse le cercle de la roue de l'arrière vers l'avant, puis revient par-dessus. */
const push = (hand: Point, torso: number): Pose => seated({ to: hand }, { torso });
const wheeling = (seconds: number) =>
	profil(
		[push([-17, 55], 86), push([4, 57], 82), push([18, 43], 78), push([6, 66], 82)],
		loop(4, seconds),
		{ flow: true, gear: [{ type: 'fauteuil', x: 0, y: 43 }] }
	);

export const assis: Exercise[] = [
	/* Renforcement, sans matériel */
	strong('poussee-haute-assise', {
		pattern: 'pousser',
		primary: ['deltoides', 'triceps'],
		secondary: ['trapezes'],
		strains: ['bras-leves'],
		discreet: true,
		illustration: face([seatedFront({ a: [-42, 84] }), seatedFront({ a: [70, 98] })], reps(1.4, 1.8, 0.4, 0.4), { gear })
	}),
	strong('rameur-assis', {
		pattern: 'tirer',
		primary: ['dorsaux', 'trapezes'],
		secondary: ['biceps', 'deltoides'],
		strains: ['bras-horizontaux'],
		discreet: true,
		easierId: 'serrage-omoplates',
		illustration: profil([seated({ a: [-8, 0] }, { torso: 86 }), seated({ a: [-128, 2] }, { torso: 94, curve: 5 })], reps(1.2, 1.6, 0.8), { gear })
	}),
	strong('recul-assis', {
		pattern: 'gainage',
		primary: ['abdominaux'],
		secondary: ['obliques', 'lombaires'],
		discreet: true,
		illustration: profil(
			[seated({ to: [26, 86], scale: [0.95, 0.9] }, { hip: [12, 52], leg: foot(52) }), seated({ to: [6, 86], scale: [0.95, 0.9] }, { hip: [12, 52], torso: 111, head: -10, leg: foot(52) })],
			reps(2, 1.6, 1.2),
			{ gear }
		)
	}),
	strong('rotation-assise', {
		pattern: 'rotation',
		primary: ['obliques'],
		secondary: ['deltoides'],
		discreet: true,
		health: {
			lombaires: { status: 'adapter', note: 'Tourne peu et lentement, sans élan.' },
			hernie: { status: 'adapter', note: 'Tourne peu et lentement, sans élan.' },
			osteoporose: { status: 'adapter', note: 'Tourne peu et lentement, sans élan.' }
		},
		illustration: face(
			[
				seatedFront({ to: [-24, 84], scale: [0.85, 0.85] }, { arm2: { to: [-54, 86] } }),
				seatedFront({ to: [54, 86] }, { arm2: { to: [24, 84], scale: [0.85, 0.85] } })
			],
			reps(1.4, 1.4, 0.3, 0.3),
			{ gear }
		)
	}),
	strong('poussee-accoudoirs', {
		aids: ['fauteuil'],
		pattern: 'pousser',
		primary: ['triceps', 'dorsaux'],
		secondary: ['pectoraux', 'deltoides'],
		intensity: 'moderee',
		strains: ['appui-mains', 'coude', 'epaule-etiree'],
		maternity: [],
		level: 2,
		easierId: 'poussee-haute-assise',
		illustration: profil(
			[seated({ to: [6, 65], end: 0 }, { leg: foot(43) }), seated({ to: [6, 65], end: 0 }, { hip: [3, 68], torso: 87, leg: foot(43) })],
			reps(1.4, 1.8, 0.6),
			{ gear: [{ type: 'fauteuil', x: 0, y: 43 }] }
		)
	}),

	/* Avec haltères */
	loaded('developpe-epaules-assis', {
		pattern: 'pousser',
		primary: ['deltoides', 'triceps'],
		secondary: ['trapezes'],
		intensity: 'moderee',
		strains: ['charge', 'bras-leves', 'coude'],
		easierId: 'poussee-haute-assise',
		illustration: face([seatedFront({ a: [-42, 84] }), seatedFront({ a: [70, 98] })], reps(1.2, 2, 0.4, 0.4), {
			gear: [chair, { type: 'halteres', axis: 'long' }]
		})
	}),
	loaded('elevations-assises', {
		pattern: 'isolation',
		primary: ['deltoides'],
		secondary: ['trapezes'],
		strains: ['charge', 'bras-horizontaux'],
		harderId: 'developpe-epaules-assis',
		illustration: face([seatedFront({ a: [-62, -72] }), seatedFront({ a: [2, -4] })], reps(1.2, 2, 0.5, 0.4), {
			gear: [chair, { type: 'halteres', axis: 'bout' }]
		})
	}),
	loaded('curl-assis', {
		pattern: 'isolation',
		primary: ['biceps'],
		secondary: ['avant-bras'],
		strains: ['charge', 'coude'],
		illustration: profil([seated({ a: [-84, -58] }), seated({ a: [-78, 60] })], reps(1.2, 2), {
			gear: [chair, { type: 'halteres', axis: 'bout' }]
		})
	}),
	loaded('triceps-assis', {
		pattern: 'isolation',
		primary: ['triceps'],
		secondary: ['deltoides'],
		strains: ['charge', 'coude', 'bras-leves'],
		illustration: profil([seated({ a: [86, 92] }), seated({ a: [82, 210] })], reps(1.8, 1.2), {
			gear: [chair, { type: 'halteres', axis: 'long', single: true }]
		})
	}),

	/* Avec élastique */
	band('tirage-assis', {
		pattern: 'tirer',
		primary: ['dorsaux', 'trapezes'],
		secondary: ['biceps'],
		strains: ['coude'],
		easierId: 'rameur-assis',
		illustration: profil([seated({ to: [56, 88] }, { torso: 86 }), seated({ to: [14, 78] }, { torso: 94, curve: 4 })], reps(1.2, 1.8, 0.6), {
			gear: [chair, { type: 'elastique', from: [104, 90] }]
		})
	}),
	band('developpe-assis', {
		pattern: 'pousser',
		primary: ['pectoraux', 'triceps'],
		secondary: ['deltoides'],
		strains: ['coude', 'bras-horizontaux'],
		easierId: 'pression-paumes',
		illustration: profil([seated({ to: [21, 84] }), seated({ to: [60, 90] })], reps(1.2, 1.8), {
			gear: [chair, { type: 'elastique', from: [-62, 84] }]
		})
	}),
	band('tirage-haut-assis', {
		pattern: 'tirer',
		primary: ['dorsaux'],
		secondary: ['biceps', 'trapezes'],
		strains: ['coude', 'bras-leves'],
		easierId: 'tirage-assis',
		illustration: dos([seatedFront({ to: [34, 158] }), seatedFront({ to: [36, 106] })], reps(1.2, 1.8, 0.6), {
			gear: [chair, { type: 'elastique', from: [0, 182] }]
		})
	}),
	band('ecarte-assis', {
		pattern: 'tirer',
		primary: ['deltoides', 'trapezes'],
		secondary: ['dorsaux'],
		intensity: 'legere',
		strains: ['bras-horizontaux'],
		harderId: 'tirage-assis',
		illustration: dos([seatedFront({ to: [15, 90], scale: [0.3, 0.3] }), seatedFront({ to: [77, 97] })], reps(1.2, 1.8, 0.6), {
			gear: [chair, { type: 'elastique', from: 'mains' }]
		})
	}),
	band('rotation-epaule-assise', {
		pattern: 'isolation',
		primary: ['deltoides'],
		secondary: ['trapezes'],
		intensity: 'legere',
		strains: [],
		harderId: 'ecarte-assis',
		illustration: face([seatedFront({ to: [13, 66], scale: [1, 0.2] }), seatedFront({ to: [47, 71] })], reps(1.1, 1.8, 0.6), {
			gear: [chair, { type: 'elastique', from: 'mains' }]
		})
	}),

	/* Souffle */
	breath('moulinets-assis', {
		pattern: 'cardio',
		primary: ['deltoides', 'biceps'],
		secondary: ['trapezes', 'avant-bras'],
		intensity: 'legere',
		strains: [],
		discreet: true,
		harderId: 'boxe-assise',
		illustration: profil([0, 60, 120, 180, 240, 300].map(crank), loop(6, 0.2), { flow: true, gear })
	}),
	breath('boxe-assise', {
		pattern: 'cardio',
		primary: ['deltoides', 'triceps'],
		secondary: ['obliques', 'pectoraux'],
		strains: ['bras-horizontaux', 'coude'],
		easierId: 'moulinets-assis',
		harderId: 'boxe',
		illustration: profil(
			[
				seated({ to: [63, 98] }, { torso: 86, arm2: { to: [22, 106] } }),
				seated({ to: [22, 105] }),
				seated({ to: [22, 106] }, { torso: 86, arm2: { to: [63, 98] } }),
				seated({ to: [22, 105] })
			],
			[
				{ pose: 1, move: 0.22 },
				{ pose: 2, move: 0.2, hold: 0.05 },
				{ pose: 3, move: 0.22, hold: 0.3 },
				{ pose: 0, move: 0.2, hold: 0.05 }
			],
			{ gear }
		)
	}),
	breath('talons-pointes-assis', {
		posture: 'assis-jambes',
		pattern: 'cardio',
		primary: ['mollets', 'quadriceps'],
		secondary: ['ischios'],
		intensity: 'legere',
		strains: [],
		discreet: true,
		harderId: 'pantin-assis',
		illustration: profil(
			[
				seated(rest, { leg: { to: [66, 9], end: 32 }, leg2: foot(41) }),
				seated(rest, { leg: foot(41), leg2: { to: [66, 9], end: 32 } })
			],
			reps(0.45, 0.45, 0.12, 0.12),
			{ gear }
		)
	}),
	breath('pantin-assis', {
		posture: 'assis-jambes',
		pattern: 'cardio',
		primary: ['deltoides', 'quadriceps'],
		secondary: ['abducteurs', 'adducteurs'],
		strains: ['bras-leves'],
		easierId: 'talons-pointes-assis',
		harderId: 'pas-lateral',
		illustration: face(
			[seatedFront({ a: [-66, -76] }), seatedFront({ a: [58, 82] }, { leg: { to: [40, 8], end: -66, scale: [0.55, 1] } })],
			reps(0.5, 0.5, 0.1, 0.1),
			{ gear }
		)
	}),
	breath('propulsion-fauteuil', {
		aids: ['fauteuil'],
		props: [],
		places: ['maison', 'salle', 'exterieur'],
		pattern: 'cardio',
		primary: ['deltoides', 'pectoraux'],
		secondary: ['triceps', 'biceps'],
		strains: [],
		easierId: 'moulinets-assis',
		harderId: 'propulsion-intervalles',
		illustration: wheeling(0.32)
	}),
	breath('propulsion-intervalles', {
		aids: ['fauteuil'],
		props: [],
		places: ['salle', 'exterieur'],
		pattern: 'cardio',
		primary: ['deltoides', 'pectoraux'],
		secondary: ['triceps', 'biceps'],
		intensity: 'elevee',
		strains: ['coude'],
		maternity: [],
		level: 2,
		easierId: 'propulsion-fauteuil',
		illustration: wheeling(0.2)
	}),

	/* Équilibre du buste */
	steady('atteinte-assise', {
		pattern: 'equilibre',
		primary: ['lombaires', 'abdominaux'],
		secondary: ['obliques', 'deltoides'],
		unilateral: true,
		measure: 'duree',
		harderId: 'inclinaison-equilibre-assise',
		illustration: profil(
			[seated({ a: [-8, 0] }, { arm2: rest }), seated({ a: [4, 4] }, { torso: 64, curve: -4, head: 14, arm2: { to: [32, 60] } })],
			held(3),
			{ gear }
		)
	}),
	steady('inclinaison-equilibre-assise', {
		pattern: 'equilibre',
		primary: ['obliques', 'abdominaux'],
		secondary: ['lombaires', 'abducteurs'],
		level: 2,
		easierId: 'atteinte-assise',
		illustration: face(
			[seatedFront({ a: [-32, -28] }, { arm2: { a: [212, 208] } }), seatedFront({ a: [-24, -16] }, { torso: 77, curve: 12, arm2: { a: [186, 182] } }), seatedFront({ a: [-6, -2] }, { torso: 103, curve: -12, arm2: { a: [204, 196] } })],
			[
				{ pose: 1, move: 1.2, hold: 0.8 },
				{ pose: 0, move: 1, hold: 0.2 },
				{ pose: 2, move: 1.2, hold: 0.8 },
				{ pose: 0, move: 1, hold: 0.2 }
			],
			{ gear }
		)
	}),

	/* Assouplissements */
	ease('torsion-assise', {
		yoga: true,
		pattern: 'mobilite',
		primary: ['obliques', 'lombaires'],
		secondary: ['trapezes'],
		strains: [],
		measure: 'duree',
		unilateral: true,
		health: {
			hernie: { status: 'adapter', note: 'Tourne peu et lentement, sans jamais forcer.' },
			osteoporose: { status: 'adapter', note: 'Tourne peu et lentement, sans jamais forcer.' }
		},
		illustration: face(
			[
				seatedFront(onThighs, { arm2: { a: [248, 284] } }),
				seatedFront({ a: [-46, -112] }, { torso: 89, curve: -4, head: -5, arm2: { a: [292, 346] } })
			],
			held(4),
			{ gear }
		)
	}),
	ease('inclinaison-cote-assise', {
		yoga: true,
		pattern: 'mobilite',
		primary: ['obliques', 'dorsaux'],
		secondary: ['abdominaux'],
		strains: ['bras-leves'],
		unilateral: true,
		health: { osteoporose: { status: 'adapter', note: 'Incline-toi peu et lentement, sans élan.' } },
		harderId: 'inclinaison-laterale',
		illustration: face(
			[
				seatedFront({ a: [-66, -74] }, { arm2: { a: [246, 254] } }),
				seatedFront({ a: [-60, -78] }, { torso: 86, curve: -24, head: -6, arm2: { a: [92, 44] } })
			],
			reps(1.8, 1.8, 1.4),
			{ gear }
		)
	}),
	ease('epaule-croisee', {
		pattern: 'mobilite',
		primary: ['deltoides'],
		secondary: ['trapezes', 'triceps'],
		strains: ['bras-horizontaux'],
		measure: 'duree',
		unilateral: true,
		illustration: face(
			[
				seatedFront(onThighs, { arm2: { a: [-112, -76] } }),
				seatedFront({ a: [-184, -180] }, { arm2: { a: [-78, 62] } })
			],
			held(4),
			{ gear }
		)
	}),
	ease('poitrine-assise', {
		pattern: 'mobilite',
		primary: ['pectoraux', 'deltoides'],
		secondary: ['biceps'],
		strains: [],
		measure: 'duree',
		easierId: 'serrage-omoplates',
		harderId: 'ouverture-poitrine',
		illustration: profil(
			[seated({ a: [-92, -70] }, { hip: [8, 52], leg: foot(48) }), seated({ a: [-142, -128] }, { hip: [8, 52], torso: 89, curve: 14, head: 4, leg: foot(48) })],
			held(4),
			{ gear }
		)
	}),
	ease('cercles-epaules', {
		pattern: 'mobilite',
		primary: ['trapezes', 'deltoides'],
		secondary: ['pectoraux'],
		strains: [],
		harderId: 'cercles-bras',
		illustration: profil(
			[
				seated({ a: [-84, 62] }),
				seated({ a: [-10, 138] }),
				seated({ a: [58, 206] }),
				seated({ a: [-10, 138] })
			],
			[
				{ pose: 1, move: 0.8 },
				{ pose: 2, move: 0.8, hold: 0.2 },
				{ pose: 3, move: 0.8 },
				{ pose: 0, move: 0.8, hold: 0.2 }
			],
			{ gear }
		)
	}),
	ease('etreinte-dos', {
		pattern: 'mobilite',
		primary: ['trapezes', 'dorsaux'],
		secondary: ['deltoides'],
		strains: ['dos-arrondi', 'bras-horizontaux'],
		measure: 'duree',
		easierId: 'chat-vache-assis',
		illustration: profil(
			[seated({ a: [-50, 0] }), seated({ a: [-14, 6] }, { torso: 102, curve: -48, head: -26 })],
			held(4),
			{ gear }
		)
	}),
	ease('fessier-assis', {
		posture: 'assis-jambes',
		pattern: 'mobilite',
		primary: ['fessiers', 'abducteurs'],
		secondary: ['lombaires'],
		strains: ['hanche-profonde'],
		measure: 'duree',
		unilateral: true,
		discreet: false,
		illustration: profil(
			[
				seated({ to: [30, 66] }, { leg: crossedLeg, leg2: foot(41) }),
				seated({ to: [40, 66] }, { torso: 60, curve: -4, head: 12, leg: crossedLeg, leg2: foot(41) })
			],
			held(4),
			{ gear }
		)
	}),
	ease('ischios-assis', {
		posture: 'assis-jambes',
		pattern: 'mobilite',
		primary: ['ischios'],
		secondary: ['mollets', 'lombaires'],
		strains: [],
		measure: 'duree',
		unilateral: true,
		harderId: 'etirement-ischios-debout',
		illustration: profil(
			[
				seated({ to: [30, 64] }, { hip: [8, 52], leg: { a: [-27, -30], end: 58 }, leg2: foot(48) }),
				seated({ to: [44, 62] }, { hip: [8, 52], torso: 64, head: 10, leg: { a: [-27, -30], end: 70 }, leg2: foot(48) })
			],
			held(4),
			{ gear }
		)
	}),
	ease('respiration-ventre', {
		yoga: true,
		pattern: 'mobilite',
		primary: ['abdominaux'],
		secondary: ['lombaires'],
		strains: [],
		measure: 'duree',
		illustration: profil(
			[seated({ to: [15, 74] }, { torso: 92, curve: -8, head: -2 }), seated({ to: [19, 76] }, { torso: 89, curve: 4, head: 2 })],
			reps(4, 6, 0.3, 0.3),
			{ gear }
		)
	})
];
