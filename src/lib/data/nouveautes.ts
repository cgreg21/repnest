import type { Gear, LimbPose, Point, Pose } from '../silhouette/types.ts';
import { chair, dos, face, foot, held, loop, maker, profil, reps, seated, seatedFront, stand, upright, walk } from './build.ts';
import type { Exercise } from './types.ts';

/** Renfort de chaque catégorie : musculation, renforcement, cardio, équilibre, yoga et souplesse. */
const both = ['grossesse', 'post-partum'] as const;
const free = maker({ category: 'musculation', posture: 'debout', places: ['maison', 'salle'], minAge: 16, strains: ['charge'] });
const light = maker({ category: 'musculation', posture: 'debout', places: ['maison', 'salle', 'exterieur'], equipment: ['elastiques'], intensity: 'legere' });
const gym = maker({ category: 'musculation', posture: 'debout', places: ['salle'], equipment: ['machines'], minAge: 16, strains: ['charge'] });
const body = maker({ category: 'renforcement', posture: 'debout', places: ['maison', 'salle', 'exterieur'] });
const move = maker({ category: 'cardio', posture: 'debout', places: ['maison', 'salle', 'exterieur'], measure: 'duree', pattern: 'cardio' });
const sitMove = maker({ category: 'cardio', posture: 'assis', places: ['maison', 'salle', 'exterieur', 'travail'], props: ['chaise'], measure: 'duree', pattern: 'cardio' });
const steady = maker({
	category: 'equilibre',
	pattern: 'equilibre',
	posture: 'appui',
	places: ['maison', 'salle', 'exterieur', 'travail'],
	props: ['appui'],
	intensity: 'legere',
	strains: ['equilibre']
});
const stretch = maker({
	category: 'mobilite',
	pattern: 'mobilite',
	posture: 'debout',
	places: ['maison', 'salle', 'exterieur'],
	intensity: 'legere',
	measure: 'duree'
});

const mat = (from: number, to: number): Gear => ({ type: 'tapis', from, to });
const bells = { type: 'halteres', axis: 'long' } as const;
const ends = { type: 'halteres', axis: 'bout' } as const;
const kettle = { type: 'kettlebell', single: true } as const;
/** Plan de travail le long du corps, du côté opposé au spectateur. */
const beside = { type: 'plan', from: -62, to: 62, y: 88 } as const;
const hand: LimbPose = { to: [21, 92], end: -10 };
const loose: LimbPose = { a: [-94, -76] };
const hips: LimbPose = { a: [-118, -38] };
const hipsFront: LimbPose = { a: [-60, -140] };
/** Mains autour de la barre posée derrière la nuque. */
const rack = (x: number, y: number): LimbPose => ({ to: [x, y], bend: 1, scale: [0.7, 0.6] });
const palms: LimbPose = { to: [34, 3], end: 0 };
const toes: LimbPose = { to: [-85.5, 21.6], end: -68 };
const elbows: LimbPose = { a: [-90, 0], end: 0 };
const bridge = { hip: [-8.3, 37] as Point, torso: 216, head: -34, arm: { a: [-2, -4], end: 0 } as LimbPose };
const lying: Pose = { hip: [0, 10], torso: 180, arm: { a: [-2, -4], end: 0 }, leg: foot(42) };
const gentleTwist: Exercise['health'] = {
	hernie: { status: 'adapter', note: 'tourne-sans-forcer' },
	osteoporose: { status: 'adapter', note: 'tourne-sans-forcer' }
};

/* Course et vélo : le geste ne change pas, seul le rythme change. */
const stride = (seconds: number) => {
	const [front, back]: LimbPose[] = [{ a: [-58, 38] }, { a: [-138, -48] }];
	const at = (y: number, near: boolean, leg: LimbPose, leg2: LimbPose): Pose =>
		near ? { hip: [0, y], torso: 82, arm: front!, arm2: back!, leg, leg2 } : { hip: [0, y], torso: 82, arm: back!, arm2: front!, leg: leg2, leg2: leg };
	const land: LimbPose = { a: [-80, -100], end: 0 };
	const lift: LimbPose = { a: [-34, -125], end: -32 };
	const push: LimbPose = { a: [-108, -140], end: -50 };
	const reach: LimbPose = { a: [-44, -98], end: -8 };
	return profil([at(92.2, true, land, lift), at(98, true, push, reach), at(92.2, false, land, lift), at(98, false, push, reach)], loop(4, seconds), { flow: true });
};
const pedal = (turn: number): LimbPose => {
	const angle = (turn * Math.PI) / 180;
	return { to: [10 + 16 * Math.sin(angle), 44 + 16 * Math.cos(angle)], end: -8 - 8 * Math.sin(angle) };
};
/** Bras qui poussent sur les bâtons, l'un après l'autre, en montant. */
const uphill = walk([{ a: [-46, -6] }, { a: [-122, -92] }], 0.36);

const rackWalk = walk([loose, loose], 0.4);
/** Les épaules restent au sol quand le bassin descend et que les pieds glissent. */
const slide: Pose = { hip: [-0.6, 20], torso: 192.6, head: -12, arm: { a: [-2, -4], end: 0 }, leg: { to: [77, 9], end: 40 } };
const sideLegs = (lift: number): Pick<Pose, 'leg' | 'leg2'> => ({
	leg: { to: [-76, 7], end: -166, scale: [0.965, 0.965] },
	leg2: { to: [-76, 18], end: -166, scale: [lift, lift] }
});
const splitLegs = { leg: foot(34), leg2: { to: [-44, 22], end: -60 } as LimbPose };

const punch = (arm: LimbPose, arm2: LimbPose): Pose => stand(arm, { arm2, torso: 86 });
const guard: LimbPose = { to: [25, 141] };
const low: Pose = { hip: [-26, 52], torso: 60, head: 12, arm: { to: [18, 98] }, arm2: { to: [18, 98] }, leg: foot() };

/** Petit cercle de la main autour d'un point. */
const circle = (turn: number): LimbPose => ({ to: [30 + 5 * Math.cos((turn * Math.PI) / 180), 72 - 5 * Math.sin((turn * Math.PI) / 180)] });
const heel = (up: boolean): LimbPose => (up ? { a: [4, -92], end: -12 } : { a: [-3, -90], end: 0 });

export const nouveautes: Exercise[] = [
	/* Musculation : haltères */
	free('haussement-epaules-halteres', {
		equipment: ['halteres'],
		pattern: 'isolation',
		primary: ['trapezes'],
		secondary: ['avant-bras'],
		intensity: 'legere',
		strains: ['charge', 'debout-immobile'],
		maternity: ['post-partum'],
		illustration: dos([upright({ to: [27, 76], scale: [1, 1] }), upright({ to: [27, 83], scale: [0.9, 0.9] })], reps(1, 1.6, 0.8), { gear: [bells] })
	}),
	free('curl-inverse-halteres', {
		equipment: ['halteres'],
		pattern: 'isolation',
		primary: ['avant-bras'],
		secondary: ['biceps'],
		intensity: 'legere',
		strains: ['charge', 'coude', 'debout-immobile'],
		maternity: [...both],
		easierId: 'curl-elastique',
		illustration: profil([stand({ a: [-90, -82] }), stand({ a: [-84, 48] })], reps(1.3, 2), { gear: [ends] })
	}),
	free('curl-poignets-halteres', {
		posture: 'assis',
		props: ['chaise'],
		equipment: ['halteres'],
		pattern: 'isolation',
		primary: ['avant-bras'],
		secondary: [],
		intensity: 'legere',
		maternity: ['post-partum'],
		illustration: profil(
			[seated({ a: [-88, -2], end: -48 }, { torso: 62, head: 8 }), seated({ a: [-88, -2], end: 34 }, { torso: 62, head: 8 })],
			reps(1, 1.4, 0.5),
			{ gear: [chair, ends] }
		)
	}),
	free('developpe-arnold', {
		equipment: ['halteres'],
		pattern: 'pousser',
		primary: ['deltoides', 'triceps'],
		secondary: ['trapezes', 'pectoraux'],
		strains: ['charge', 'charge-axiale', 'bras-leves', 'coude', 'debout-immobile'],
		level: 2,
		easierId: 'developpe-epaules-elastique',
		illustration: face(
			[upright({ a: [-96, 104] }), upright({ a: [-24, 88] }), upright({ a: [70, 98] })],
			[
				{ pose: 1, move: 0.8 },
				{ pose: 2, move: 0.8, hold: 0.4 },
				{ pose: 1, move: 1 },
				{ pose: 0, move: 1, hold: 0.4 }
			],
			{ gear: [bells] }
		)
	}),
	free('kickback-halteres', {
		equipment: ['halteres'],
		pattern: 'isolation',
		primary: ['triceps'],
		secondary: ['deltoides'],
		intensity: 'legere',
		strains: ['charge', 'buste-penche', 'coude'],
		level: 2,
		easierId: 'extension-triceps-elastique',
		illustration: profil(
			[
				{ hip: [-26, 84], torso: 26, head: 10, arm: { a: [-166, -84] }, leg: foot() },
				{ hip: [-26, 84], torso: 26, head: 10, arm: { a: [-166, -166] }, leg: foot() }
			],
			reps(1.1, 1.7, 0.6),
			{ gear: [bells] }
		)
	}),
	free('fente-laterale-halteres', {
		equipment: ['halteres'],
		pattern: 'fente',
		primary: ['adducteurs', 'quadriceps'],
		secondary: ['fessiers', 'abducteurs'],
		strains: ['charge', 'genou-profond', 'hanche-profonde'],
		level: 2,
		unilateral: true,
		easierId: 'fente-laterale',
		illustration: face(
			[
				{
					hip: [0, 81],
					torso: 90,
					arm: { a: [-82, -88] },
					leg: { to: [44, 8], end: -80, scale: [0.97, 0.97] },
					leg2: { to: [-44, 8], end: -100, scale: [0.97, 0.97] }
				},
				{ hip: [26, 58], torso: 84, arm: { a: [-82, -88] }, leg: { to: [44, 8], end: -72, scale: [0.66, 0.95] }, leg2: { to: [-44, 8], end: -104 } }
			],
			reps(1.6, 1.3),
			{ gear: [bells] }
		)
	}),
	free('rowing-planche-halteres', {
		posture: 'sol',
		equipment: ['halteres'],
		pattern: 'tirer',
		primary: ['dorsaux', 'abdominaux'],
		secondary: ['biceps', 'obliques', 'trapezes', 'deltoides'],
		strains: ['charge', 'appui-mains', 'coude', 'statique', 'sur-le-ventre'],
		level: 3,
		easierId: 'rowing-penche-halteres',
		illustration: profil(
			[0, 1, 2].map((side) => {
				const down: LimbPose = { to: [35, 7] };
				const up: LimbPose = { to: [22, 50] };
				return { hip: [-5.7, 46], torso: 28.6, head: 4, arm: side === 1 ? up : down, arm2: side === 2 ? up : down, leg: toes };
			}),
			[
				{ pose: 1, move: 0.9, hold: 0.4 },
				{ pose: 0, move: 1.1, hold: 0.4 },
				{ pose: 2, move: 0.9, hold: 0.4 },
				{ pose: 0, move: 1.1, hold: 0.4 }
			],
			{ gear: [bells] }
		)
	}),

	/* Musculation : barre */
	free('mollets-barre', {
		equipment: ['barre-banc'],
		pattern: 'isolation',
		primary: ['mollets'],
		secondary: ['trapezes'],
		strains: ['charge', 'charge-axiale', 'nuque', 'cheville'],
		level: 2,
		easierId: 'mollets-halteres',
		illustration: profil(
			[stand(rack(-7, 143)), { hip: [7, 101.5], torso: 88, arm: rack(1, 152.5), leg: { to: [9.3, 17.9], end: -40 } }],
			reps(1, 1.8, 0.8),
			{ gear: [{ type: 'barre', at: 'epaules' }] }
		)
	}),
	free('fente-arriere-barre', {
		equipment: ['barre-banc'],
		pattern: 'fente',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'lombaires'],
		strains: ['charge', 'charge-axiale', 'nuque', 'genou-profond', 'hanche-profonde', 'equilibre'],
		level: 3,
		unilateral: true,
		easierId: 'fente-arriere-halteres',
		illustration: profil(
			[
				stand(rack(-7, 143), { leg2: foot() }),
				{ hip: [-34, 49], torso: 84, arm: rack(-37, 99.7), leg: foot(), leg2: { to: [-78, 22], end: -60 } }
			],
			reps(1.7, 1.3),
			{ gear: [{ type: 'barre', at: 'epaules' }] }
		)
	}),

	/* Musculation : kettlebell */
	free('souleve-une-jambe-kettlebell', {
		equipment: ['kettlebell'],
		pattern: 'charniere',
		primary: ['ischios', 'fessiers'],
		secondary: ['lombaires', 'abducteurs'],
		strains: ['charge', 'equilibre', 'buste-penche', 'hanche-profonde'],
		level: 3,
		unilateral: true,
		easierId: 'souleve-une-jambe',
		illustration: profil(
			[
				stand({ a: [-86, -82] }, { arm2: loose, leg2: { a: [-70, -105], end: -6 } }),
				{ hip: [-5, 91.5], torso: 60, head: 6, arm: { a: [-90, -86] }, arm2: { a: [-112, -98] }, leg: foot(), leg2: { a: [-115, -150], end: -50 } },
				{ hip: [-10, 89], torso: 18, head: 10, arm: { a: [-91, -89] }, arm2: { a: [-130, -120] }, leg: foot(), leg2: { a: [-176, -178], end: -94 } }
			],
			[
				{ pose: 1, move: 1 },
				{ pose: 2, move: 1.4, hold: 0.4 },
				{ pose: 1, move: 1 },
				{ pose: 0, move: 0.7, hold: 0.5 }
			],
			{ gear: [kettle] }
		)
	}),
	free('swing-un-bras-kettlebell', {
		equipment: ['kettlebell'],
		pattern: 'charniere',
		primary: ['fessiers', 'ischios'],
		secondary: ['lombaires', 'deltoides', 'obliques', 'avant-bras'],
		intensity: 'elevee',
		strains: ['charge', 'buste-penche', 'bras-horizontaux', 'torsion'],
		level: 3,
		unilateral: true,
		easierId: 'swing-kettlebell',
		illustration: profil(
			[
				{ hip: [-26, 79], torso: 28, head: 16, arm: { a: [-122, -116] }, arm2: { a: [-168, -140] }, leg: foot() },
				stand({ a: [-8, -4] }, { arm2: { a: [-104, -70] } })
			],
			reps(0.6, 0.8, 0.15, 0.1),
			{ gear: [kettle] }
		)
	}),
	free('marche-rack-kettlebell', {
		equipment: ['kettlebell'],
		pattern: 'porter',
		primary: ['obliques', 'abdominaux'],
		secondary: ['deltoides', 'avant-bras', 'trapezes'],
		strains: ['charge', 'statique', 'coude'],
		level: 2,
		measure: 'duree',
		unilateral: true,
		easierId: 'marche-gainee',
		illustration: profil(
			rackWalk.poses.map((pose) => ({ ...pose, arm: { a: [-68, 78] } as LimbPose, arm2: loose })),
			rackWalk.cycle,
			{ flow: true, gear: [kettle] }
		)
	}),

	/* Musculation : barre fixe */
	free('releve-jambes-suspendu', {
		equipment: ['barre-traction'],
		places: ['maison', 'salle', 'exterieur'],
		pattern: 'gainage',
		primary: ['abdominaux'],
		secondary: ['quadriceps', 'obliques', 'avant-bras'],
		intensity: 'elevee',
		strains: ['suspension', 'bras-leves', 'enroulement'],
		level: 3,
		easierId: 'releve-genoux-suspendu',
		illustration: profil(
			[
				{ hip: [0, 112], torso: 90, arm: { to: [0, 220] }, leg: { a: [-86, -90], end: -30 } },
				{ hip: [2, 113], torso: 100, curve: -16, arm: { to: [0, 220] }, leg: { a: [4, 2], end: 60 } }
			],
			reps(1.5, 2.2, 0.4),
			{ gear: [{ type: 'barre-fixe', from: -5, to: 5, y: 220 }] }
		)
	}),
	free('rowing-australien-supination', {
		posture: 'sol',
		equipment: ['barre-traction'],
		places: ['maison', 'salle', 'exterieur'],
		minAge: 13,
		pattern: 'tirer',
		primary: ['biceps', 'dorsaux'],
		secondary: ['trapezes', 'avant-bras', 'abdominaux'],
		strains: ['coude', 'bras-horizontaux', 'statique'],
		level: 2,
		easierId: 'tirage-elastique-assis',
		harderId: 'traction-supination',
		illustration: profil(
			[
				{ hip: [-12.8, 24.5], torso: 168.5, arm: { to: [-28, 84] }, leg: { to: [70, 9], end: 76 } },
				{ hip: [-2.5, 52], torso: 149, arm: { to: [-28, 84] }, leg: { to: [70, 9], end: 60 } }
			],
			reps(1.3, 2.2, 0.6),
			{ gear: [{ type: 'barre-fixe', from: -33, to: -23, y: 84 }] }
		)
	}),

	/* Musculation : machines */
	gym('curl-poulie', {
		pattern: 'isolation',
		primary: ['biceps'],
		secondary: ['avant-bras'],
		intensity: 'legere',
		strains: ['charge', 'coude', 'debout-immobile'],
		maternity: ['post-partum'],
		easierId: 'curl-elastique',
		illustration: profil([stand({ a: [-86, -62] }), stand({ a: [-82, 50] })], reps(1.2, 2), { gear: [{ type: 'poulie', mast: 88, pulley: [62, 14] }] })
	}),
	gym('rowing-poulie-debout', {
		pattern: 'tirer',
		primary: ['dorsaux', 'trapezes'],
		secondary: ['biceps', 'lombaires'],
		strains: ['charge', 'coude', 'bras-horizontaux'],
		maternity: ['post-partum'],
		easierId: 'tirage-horizontal-machine',
		illustration: profil(
			[
				{ hip: [-14, 86], torso: 76, head: 4, arm: { to: [56, 112] }, leg: foot(8), leg2: foot(-20) },
				{ hip: [-16, 86], torso: 84, arm: { to: [8, 106] }, leg: foot(8), leg2: foot(-20) }
			],
			reps(1.2, 1.9, 0.5),
			{ gear: [{ type: 'poulie', mast: 112, pulley: [102, 112] }] }
		)
	}),
	gym('mollets-presse', {
		posture: 'assis-jambes',
		pattern: 'isolation',
		primary: ['mollets'],
		secondary: ['quadriceps'],
		intensity: 'legere',
		strains: ['charge', 'cheville'],
		maternity: ['post-partum'],
		easierId: 'mollets-assis',
		illustration: profil(
			[
				{ hip: [0, 38], torso: 130, arm: { to: [4, 28] }, leg: { to: [63, 78], end: 140 } },
				{ hip: [0, 38], torso: 130, arm: { to: [4, 28] }, leg: { to: [68, 84], end: 100 } }
			],
			reps(1, 1.6, 0.8),
			{ gear: [{ type: 'siege' }, { type: 'presse' }] }
		)
	}),

	/* Musculation : élastiques */
	light('abduction-elastique', {
		pattern: 'isolation',
		primary: ['abducteurs'],
		secondary: ['fessiers'],
		strains: ['equilibre'],
		maternity: ['post-partum'],
		unilateral: true,
		easierId: 'abduction-bureau',
		illustration: face(
			[
				upright(hipsFront, { leg: { a: [-86, -90], end: -86 }, leg2: { a: [-91, -91], end: -94 } }),
				upright(hipsFront, { leg: { a: [-60, -62], end: -58 }, leg2: { a: [-91, -91], end: -94 } })
			],
			reps(1.1, 1.6, 0.6),
			{ gear: [{ type: 'elastique', from: 'pieds', to: 'cheville' }] }
		)
	}),
	light('adduction-elastique', {
		pattern: 'isolation',
		primary: ['adducteurs'],
		secondary: ['quadriceps'],
		strains: ['equilibre'],
		maternity: ['post-partum'],
		unilateral: true,
		easierId: 'adduction-allongee',
		illustration: face(
			[
				upright(hipsFront, { leg: { a: [-62, -64], end: -60 }, leg2: { a: [-91, -91], end: -94 } }),
				upright(hipsFront, { leg: { a: [-94, -98], end: -92 }, leg2: { a: [-91, -91], end: -94 } })
			],
			reps(1.1, 1.6, 0.6),
			{ gear: [{ type: 'elastique', from: [96, 12], to: 'cheville' }] }
		)
	}),
	light('flexion-jambe-elastique', {
		posture: 'appui',
		props: ['chaise'],
		pattern: 'isolation',
		primary: ['ischios'],
		secondary: ['mollets'],
		strains: ['equilibre'],
		maternity: ['post-partum'],
		unilateral: true,
		easierId: 'pont-fessier',
		illustration: profil(
			[
				{ hip: [-1, 92], torso: 82, arm: { to: [46, 95] }, leg: { a: [-74, -96], end: 0 }, leg2: foot() },
				{ hip: [-1, 92], torso: 82, arm: { to: [46, 95] }, leg: { a: [-94, -178], end: -76 }, leg2: foot() }
			],
			reps(1.1, 1.8, 0.5),
			{ gear: [{ type: 'chaise', x: 62, y: 45 }, { type: 'elastique', from: 'pieds', to: 'cheville' }] }
		)
	}),
	light('rowing-penche-elastique', {
		pattern: 'tirer',
		primary: ['dorsaux', 'trapezes'],
		secondary: ['biceps', 'lombaires'],
		intensity: 'moderee',
		strains: ['buste-penche', 'coude'],
		maternity: ['post-partum'],
		easierId: 'tirage-elastique-assis',
		harderId: 'rowing-penche-halteres',
		illustration: profil(
			[
				{ hip: [-26, 84], torso: 30, head: 10, arm: { a: [-90, -86] }, leg: foot() },
				{ hip: [-26, 84], torso: 30, head: 10, arm: { a: [-160, -84] }, leg: foot() }
			],
			reps(1.2, 1.9),
			{ gear: [{ type: 'elastique', from: 'pieds' }] }
		)
	}),

	/* Renforcement : jambes */
	body('squat-pulse', {
		pattern: 'squat',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'lombaires'],
		strains: ['genou-profond', 'hanche-profonde', 'cheville'],
		level: 2,
		easierId: 'squat',
		illustration: profil(
			[
				stand({ a: [-86, -80] }),
				{ hip: [-30, 44], torso: 52, head: 18, arm: { a: [8, 6] }, leg: foot() },
				{ hip: [-25, 58], torso: 60, head: 14, arm: { a: [6, 4] }, leg: foot() }
			],
			[
				{ pose: 1, move: 1.5, hold: 0.1 },
				{ pose: 2, move: 0.45 },
				{ pose: 1, move: 0.45, hold: 0.1 },
				{ pose: 0, move: 1.1, hold: 0.5 }
			]
		)
	}),
	body('squat-mollets', {
		pattern: 'squat',
		primary: ['quadriceps', 'mollets'],
		secondary: ['fessiers', 'ischios'],
		strains: ['genou-profond', 'hanche-profonde', 'cheville'],
		maternity: ['post-partum'],
		easierId: 'assis-debout',
		harderId: 'squat-pulse',
		illustration: profil(
			[
				stand({ a: [-84, -70] }),
				{ hip: [-28, 50], torso: 56, head: 16, arm: { a: [8, 6] }, leg: foot() },
				{ hip: [7, 101.5], torso: 88, arm: { a: [-84, -70] }, leg: { to: [9.3, 17.9], end: -40 } }
			],
			[
				{ pose: 1, move: 1.5, hold: 0.3 },
				{ pose: 0, move: 1 },
				{ pose: 2, move: 0.7, hold: 0.5 },
				{ pose: 0, move: 0.8, hold: 0.3 }
			]
		)
	}),
	body('fente-statique', {
		pattern: 'fente',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'mollets'],
		strains: ['genou-profond', 'hanche-profonde', 'equilibre'],
		maternity: ['post-partum'],
		unilateral: true,
		easierId: 'fente-appui',
		harderId: 'fente-arriere',
		illustration: profil(
			[
				{ hip: [0, 78], torso: 86, arm: hips, ...splitLegs },
				{ hip: [0, 49], torso: 86, arm: hips, ...splitLegs }
			],
			reps(1.6, 1.2)
		)
	}),
	body('squat-une-jambe-chaise', {
		props: ['chaise'],
		pattern: 'squat',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'abducteurs'],
		strains: ['genou-profond', 'hanche-profonde', 'equilibre', 'sans-appui'],
		level: 3,
		unilateral: true,
		easierId: 'squat-bulgare',
		illustration: profil(
			[
				{ hip: [0, 52], torso: 84, arm: { a: [-10, 0] }, leg: foot(36), leg2: { a: [2, -12], end: 74 } },
				{ hip: [10, 57], torso: 52, head: 18, arm: { a: [2, 6] }, leg: foot(36), leg2: { a: [-4, -16], end: 70 } },
				{ hip: [35, 92], torso: 86, arm: { a: [-20, -8] }, leg: foot(36), leg2: { a: [-48, -58], end: 26 } }
			],
			[
				{ pose: 1, move: 0.7 },
				{ pose: 2, move: 1, hold: 0.4 },
				{ pose: 1, move: 1.4 },
				{ pose: 0, move: 0.8, hold: 0.4 }
			],
			{ gear: [chair] }
		)
	}),
	body('descente-marche', {
		props: ['marche'],
		pattern: 'fente',
		primary: ['quadriceps'],
		secondary: ['fessiers', 'abducteurs', 'mollets'],
		strains: ['equilibre', 'cheville'],
		level: 2,
		unilateral: true,
		easierId: 'montee-marche',
		illustration: profil(
			[
				{ hip: [-1, 111.6], torso: 88, arm: hips, leg: { to: [0, 28], end: 0 }, leg2: { to: [10, 32], end: 6 } },
				{ hip: [-10, 85], torso: 74, head: 8, arm: hips, leg: { to: [0, 28], end: 0 }, leg2: { to: [32, 12], end: 16 } }
			],
			reps(1.9, 1.1, 0.3),
			{ gear: [{ type: 'bloc', from: -58, to: 19, y: 20 }] }
		)
	}),
	body('chaise-une-jambe', {
		props: ['mur'],
		pattern: 'squat',
		primary: ['quadriceps'],
		secondary: ['fessiers', 'abdominaux'],
		strains: ['statique', 'genou-profond', 'hanche-profonde'],
		level: 3,
		measure: 'duree',
		unilateral: true,
		easierId: 'chaise-mur',
		illustration: profil(
			[
				{ hip: [-36, 80], torso: 90, arm: { a: [-88, -86] }, leg: foot(5), leg2: { a: [-51, -64], end: 0 } },
				{ hip: [-36, 53], torso: 90, arm: { a: [-88, -86] }, leg: foot(5), leg2: { a: [2, -88], end: 0 } },
				{ hip: [-36, 53], torso: 90, arm: { a: [-88, -86] }, leg: foot(5), leg2: { a: [2, -8], end: 74 } }
			],
			[
				{ pose: 1, move: 1.4, hold: 0.2 },
				{ pose: 2, move: 0.8, hold: 4 },
				{ pose: 1, move: 0.8 },
				{ pose: 0, move: 1.4, hold: 0.6 }
			],
			{ gear: [{ type: 'mur', x: -48, side: -1 }] }
		)
	}),

	/* Renforcement : au sol */
	body('pompe-large', {
		posture: 'sol',
		pattern: 'pousser',
		primary: ['pectoraux'],
		secondary: ['triceps', 'deltoides', 'abdominaux'],
		strains: ['appui-mains', 'coude', 'bras-horizontaux', 'epaule-etiree', 'statique', 'sur-le-ventre'],
		level: 2,
		easierId: 'pompe-genoux',
		illustration: profil(
			[
				{ hip: [-5.7, 42], torso: 15.5, head: 4, arm: { ...palms, scale: [0.9, 0.95] }, leg: toes },
				{ hip: [-2.4, 20.9], torso: 4, head: 6, arm: { ...palms, scale: [0.4, 0.8] }, leg: { to: [-86.5, 21.8], end: -72 } }
			],
			reps(1.7, 1.1)
		)
	}),
	body('planche-jambe-levee', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['abdominaux', 'fessiers'],
		secondary: ['obliques', 'deltoides', 'lombaires'],
		strains: ['statique', 'sur-le-ventre'],
		level: 2,
		measure: 'duree',
		easierId: 'planche',
		harderId: 'planche-dynamique',
		illustration: profil(
			[0, 1, 2].map((side) => {
				const down: LimbPose = { a: [-173.2, -173.2], end: -72 };
				const up: LimbPose = { a: [-190, -190], end: -100 };
				return { hip: [-15.7, 30], torso: 6.6, arm: elbows, leg: side === 1 ? up : down, leg2: side === 2 ? up : down };
			}),
			[
				{ pose: 1, move: 0.8, hold: 0.8 },
				{ pose: 0, move: 0.8, hold: 0.2 },
				{ pose: 2, move: 0.8, hold: 0.8 },
				{ pose: 0, move: 0.8, hold: 0.2 }
			],
			{ gear: [mat(-118, 70)] }
		)
	}),
	body('planche-laterale-dynamique', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['obliques'],
		secondary: ['abducteurs', 'deltoides', 'abdominaux'],
		strains: ['statique'],
		level: 3,
		unilateral: true,
		easierId: 'planche-laterale',
		illustration: face(
			[
				{ hip: [0, 24], torso: 34, arm: { to: [52, 3], end: 0, scale: [1, 0.2] }, arm2: { a: [-120, -60] }, ...sideLegs(0.86) },
				{ hip: [0, 39], torso: 17, arm: { to: [52, 3], end: 0, scale: [1, 0.2] }, arm2: { a: [-120, -60] }, ...sideLegs(0.94) }
			],
			reps(1, 1.4, 0.6, 0.2),
			{ gear: [mat(-92, 90)] }
		)
	}),
	body('extension-dos-sol', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'charniere',
		primary: ['lombaires'],
		secondary: ['trapezes', 'fessiers'],
		intensity: 'legere',
		strains: ['sur-le-ventre'],
		harderId: 'superman',
		illustration: profil(
			[
				{ hip: [0, 10], torso: 0, arm: { to: [64, 13], scale: [0.32, 0.32] }, leg: { a: [180, 180], end: 180 } },
				{ hip: [0, 10], torso: 6, curve: 16, head: 2, arm: { to: [61, 30], scale: [0.36, 0.36] }, leg: { a: [180, 180], end: 180 } }
			],
			reps(1.4, 1.8, 0.8),
			{ gear: [mat(-96, 92)] }
		)
	}),
	body('glisse-ischios', {
		posture: 'sol',
		props: ['tapis', 'serviette'],
		places: ['maison', 'salle'],
		pattern: 'charniere',
		primary: ['ischios', 'fessiers'],
		secondary: ['lombaires', 'mollets'],
		strains: ['sur-le-dos', 'statique'],
		level: 3,
		easierId: 'pont-une-jambe',
		illustration: profil([{ ...bridge, leg: foot(42) }, slide], reps(2, 1.6, 0.3), { gear: [mat(-78, 30)] })
	}),
	body('pont-banc', {
		posture: 'sol',
		props: ['support'],
		places: ['maison', 'salle'],
		pattern: 'charniere',
		primary: ['fessiers'],
		secondary: ['ischios', 'quadriceps'],
		strains: ['sur-le-dos'],
		level: 2,
		easierId: 'pont-fessier',
		illustration: profil(
			[
				{ hip: [0, 25], torso: 146.5, arm: { to: [16, 34], scale: [0.95, 0.95] }, leg: foot(46) },
				{ hip: [7.5, 51], torso: 180, head: -14, arm: { to: [18, 58], scale: [0.95, 0.95] }, leg: foot(46) }
			],
			reps(1.2, 1.8, 0.8, 0.3),
			{ gear: [{ type: 'banc', from: -70, to: -26, y: 41 }] }
		)
	}),
	body('pont-coussin', {
		posture: 'sol',
		props: ['tapis', 'coussin'],
		pattern: 'charniere',
		primary: ['adducteurs', 'fessiers'],
		secondary: ['ischios', 'lombaires'],
		intensity: 'legere',
		strains: ['sur-le-dos'],
		maternity: ['post-partum'],
		easierId: 'pont-fessier',
		illustration: profil([{ ...lying, leg2: foot(52) }, { ...bridge, leg: foot(42), leg2: foot(52) }], reps(1.3, 1.8, 1), {
			gear: [mat(-78, 74), { type: 'coussin', at: 'genoux', size: [11, 10] }]
		})
	}),
	body('cercles-jambe-sol', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['abdominaux'],
		secondary: ['quadriceps', 'adducteurs'],
		intensity: 'legere',
		strains: ['sur-le-dos'],
		unilateral: true,
		harderId: 'abaisse-jambes',
		illustration: profil(
			[
				{ ...lying, leg: { a: [96, 90], end: 124 }, leg2: foot(42) },
				{ ...lying, leg: { a: [78, 72], end: 108 }, leg2: foot(42) },
				{ ...lying, leg: { a: [62, 56], end: 92 }, leg2: foot(42) },
				{ ...lying, leg: { a: [80, 72], end: 110 }, leg2: foot(42) }
			],
			loop(4, 0.7),
			{ flow: true, gear: [mat(-84, 74)] }
		)
	}),

	/* Renforcement : assis */
	body('tirage-serviette-assis', {
		posture: 'assis',
		props: ['chaise', 'serviette'],
		places: ['maison', 'salle', 'travail'],
		pattern: 'tirer',
		primary: ['dorsaux', 'trapezes'],
		secondary: ['biceps', 'avant-bras'],
		strains: ['bras-leves', 'coude'],
		maternity: [...both],
		easierId: 'serrage-omoplates',
		illustration: dos([seatedFront({ to: [27, 157] }), seatedFront({ to: [38, 107] })], reps(1.8, 1.8, 1.2), {
			gear: [chair, { type: 'elastique', from: 'mains' }]
		})
	}),
	body('essorage-serviette', {
		posture: 'assis',
		props: ['chaise', 'serviette'],
		places: ['maison', 'salle', 'travail'],
		pattern: 'isolation',
		primary: ['avant-bras'],
		secondary: ['biceps'],
		intensity: 'legere',
		discreet: true,
		maternity: [...both],
		illustration: profil(
			[
				seated({ a: [-64, 0], end: 34 }, { arm2: { a: [-64, 0], end: -34 } }),
				seated({ a: [-64, 0], end: -34 }, { arm2: { a: [-64, 0], end: 34 } })
			],
			reps(0.9, 0.9, 0.7, 0.7),
			{ gear: [chair] }
		)
	}),

	/* Cardio debout */
	move('squat-boxe', {
		primary: ['quadriceps', 'deltoides'],
		secondary: ['fessiers', 'triceps', 'obliques'],
		strains: ['bras-horizontaux', 'coude', 'genou-profond', 'hanche-profonde'],
		level: 2,
		easierId: 'boxe',
		illustration: profil(
			[low, punch({ to: [62, 136] }, guard), low, punch(guard, { to: [62, 136] })],
			[
				{ pose: 1, move: 0.6, hold: 0.1 },
				{ pose: 2, move: 0.75, hold: 0.1 },
				{ pose: 3, move: 0.6, hold: 0.1 },
				{ pose: 0, move: 0.75, hold: 0.1 }
			]
		)
	}),
	move('talons-fesses-marches', {
		primary: ['ischios'],
		secondary: ['mollets', 'quadriceps'],
		intensity: 'legere',
		maternity: [...both],
		harderId: 'talons-fesses',
		illustration: profil(
			[
				{ hip: [0, 92], torso: 86, arm: { a: [-70, 10] }, arm2: { a: [-120, -50] }, leg: { a: [-84, -96], end: 0 }, leg2: { a: [-94, -184], end: -60 } },
				{ hip: [0, 92], torso: 86, arm: { a: [-120, -50] }, arm2: { a: [-70, 10] }, leg: { a: [-94, -184], end: -60 }, leg2: { a: [-84, -96], end: 0 } }
			],
			reps(0.5, 0.5, 0.1, 0.1)
		)
	}),
	move('genoux-marches', {
		primary: ['quadriceps', 'abdominaux'],
		secondary: ['fessiers', 'mollets'],
		strains: ['equilibre'],
		maternity: ['post-partum'],
		easierId: 'marche-sur-place',
		harderId: 'montees-genoux',
		illustration: profil(
			[
				{ hip: [0, 92], torso: 88, arm: { a: [-58, 38] }, arm2: { a: [-138, -48] }, leg: { a: [-84, -96], end: 0 }, leg2: { a: [2, -94], end: -8 } },
				{ hip: [0, 92], torso: 88, arm: { a: [-138, -48] }, arm2: { a: [-58, 38] }, leg: { a: [2, -94], end: -8 }, leg2: { a: [-84, -96], end: 0 } }
			],
			reps(0.45, 0.45, 0.1, 0.1)
		)
	}),
	move('grimpeur-croise', {
		posture: 'sol',
		primary: ['obliques', 'abdominaux'],
		secondary: ['quadriceps', 'deltoides'],
		strains: ['appui-mains', 'statique', 'sur-le-ventre', 'torsion'],
		level: 2,
		easierId: 'marche-gainee',
		harderId: 'grimpeur',
		illustration: profil(
			[0, 1, 2, 3, 4].map((step) => {
				const back: LimbPose = { a: [-162.5, -162.5], end: -68 };
				const passing: LimbPose = { a: [-100, -230], end: -140 };
				const under: LimbPose = { a: [-14, -158], end: -50 };
				const leg = step === 1 || step === 3 ? passing : step === 0 ? back : under;
				const hip: Point = step === 1 || step === 3 ? [-7.5, 51] : [-7, 46];
				return { hip, torso: step === 1 || step === 3 ? 8 : 15, head: 6, arm: palms, leg: step < 3 ? leg : back, leg2: step < 3 ? back : leg };
			}),
			[
				{ pose: 1, move: 0.3 },
				{ pose: 2, move: 0.3, hold: 0.2 },
				{ pose: 1, move: 0.3 },
				{ pose: 0, move: 0.3, hold: 0.1 },
				{ pose: 3, move: 0.3 },
				{ pose: 4, move: 0.3, hold: 0.2 },
				{ pose: 3, move: 0.3 },
				{ pose: 0, move: 0.3, hold: 0.1 }
			]
		)
	}),
	move('montee-escalier', {
		props: ['marche'],
		places: ['maison', 'exterieur', 'travail'],
		primary: ['quadriceps', 'fessiers'],
		secondary: ['mollets', 'ischios'],
		strains: ['equilibre'],
		maternity: ['post-partum'],
		easierId: 'step',
		harderId: 'marche-cote',
		illustration: profil(
			[
				{ hip: [-2, 91], torso: 84, arm: { a: [-100, -30] }, leg: foot(), leg2: foot(-2) },
				{ hip: [12, 90], torso: 80, arm: { a: [-118, -40] }, arm2: { a: [-70, 10] }, leg: { to: [40, 25], end: 0 }, leg2: { to: [-2, 9], end: -4 } },
				{ hip: [46, 107], torso: 80, arm: { a: [-70, 10] }, arm2: { a: [-118, -40] }, leg: { to: [40, 25], end: 0 }, leg2: { to: [76, 42], end: 0 } },
				{ hip: [73, 125], torso: 84, arm: { a: [-100, -30] }, leg: { to: [74, 42], end: 0 }, leg2: { to: [76, 42], end: 0 } }
			],
			[
				{ pose: 1, move: 0.5 },
				{ pose: 2, move: 0.6 },
				{ pose: 3, move: 0.6, hold: 0.2 },
				{ pose: 2, move: 0.6 },
				{ pose: 1, move: 0.6 },
				{ pose: 0, move: 0.5, hold: 0.2 }
			],
			{ gear: [{ type: 'bloc', from: 28, to: 122, y: 17 }, { type: 'bloc', from: 64, to: 122, y: 34 }] }
		)
	}),

	/* Cardio dehors et avec matériel */
	move('fartlek', {
		places: ['exterieur'],
		primary: ['quadriceps', 'mollets'],
		secondary: ['ischios', 'fessiers'],
		intensity: 'elevee',
		impact: 'eleve',
		strains: ['cheville'],
		level: 2,
		easierId: 'course',
		harderId: 'course-fractionnee',
		illustration: stride(0.17)
	}),
	move('marche-nordique-cote', {
		places: ['exterieur'],
		equipment: ['batons'],
		primary: ['fessiers', 'triceps'],
		secondary: ['mollets', 'dorsaux', 'quadriceps'],
		strains: ['cheville'],
		level: 2,
		easierId: 'marche-nordique',
		illustration: profil(
			uphill.poses.map((pose) => {
				const climb = (leg: LimbPose | undefined): LimbPose =>
					leg && 'to' in leg ? { to: [leg.to[0] * 0.9, leg.to[1] + leg.to[0] * 0.153 + 4], end: (leg.end ?? 0) + 10 } : leg!;
				return { ...pose, hip: [pose.hip[0], pose.hip[1] + 2] as Point, torso: 78, leg: climb(pose.leg), leg2: climb(pose.leg2) };
			}),
			uphill.cycle,
			{ flow: true, gear: [{ type: 'pente', slope: 0.17, y: 4 }, { type: 'batons' }] }
		)
	}),
	move('velo-intervalles', {
		posture: 'assis-jambes',
		equipment: ['velo'],
		primary: ['quadriceps', 'fessiers'],
		secondary: ['mollets', 'ischios'],
		intensity: 'elevee',
		level: 2,
		easierId: 'velo',
		illustration: profil(
			Array.from({ length: 8 }, (_, i) => ({ hip: [-14, 101] as Point, torso: 50, head: 10, arm: { to: [50, 108] } as LimbPose, leg: pedal(i * 45), leg2: pedal(i * 45 + 180) })),
			loop(8, 0.07),
			{ flow: true, gear: [{ type: 'velo', crank: [16, 34], bar: [50, 108] }] }
		)
	}),
	move('rameur-intervalles', {
		posture: 'assis-jambes',
		places: ['maison', 'salle'],
		equipment: ['rameur'],
		primary: ['quadriceps', 'dorsaux'],
		secondary: ['fessiers', 'biceps', 'lombaires'],
		intensity: 'elevee',
		strains: ['genou-profond', 'hanche-profonde', 'coude'],
		level: 2,
		easierId: 'rameur',
		illustration: profil(
			[
				{ hip: [18, 47], torso: 62, arm: { to: [100, 71] }, leg: { to: [58, 22], end: 50 } },
				{ hip: [-20, 47], torso: 78, arm: { to: [50, 74] }, leg: { to: [58, 22], end: 50 } },
				{ hip: [-23, 47], torso: 108, arm: { to: [-12, 74] }, leg: { to: [58, 22], end: 50 } }
			],
			[
				{ pose: 1, move: 0.45 },
				{ pose: 2, move: 0.35, hold: 0.1 },
				{ pose: 1, move: 0.4 },
				{ pose: 0, move: 0.6 }
			],
			{ gear: [{ type: 'rameur' }] }
		)
	}),

	/* Cardio assis */
	sitMove('corde-assise', {
		primary: ['deltoides', 'avant-bras'],
		secondary: ['trapezes', 'biceps'],
		maternity: [...both],
		easierId: 'moulinets-assis',
		illustration: profil(
			[0, 90, 180, 270].map((turn) => seated(circle(turn), { leg: heel(turn === 90 || turn === 180) })),
			loop(4, 0.15),
			{ flow: true, gear: [chair] }
		)
	}),
	sitMove('ski-assis', {
		primary: ['dorsaux', 'triceps'],
		secondary: ['abdominaux', 'deltoides'],
		strains: ['bras-leves'],
		maternity: [...both],
		easierId: 'crawl-assis',
		illustration: profil(
			[seated({ a: [46, 62] }), seated({ a: [-128, -112] }, { torso: 66, head: 12 })],
			reps(0.6, 0.8, 0.1, 0.1),
			{ gear: [chair] }
		)
	}),
	move('boxe-duo', {
		equipment: ['partenaire'],
		primary: ['deltoides', 'triceps'],
		secondary: ['obliques', 'mollets'],
		strains: ['partenaire', 'bras-horizontaux', 'coude'],
		easierId: 'boxe',
		illustration: profil(
			[
				{ hip: [0, 87], torso: 84, arm: { to: [64, 136] }, arm2: { to: [26, 142] }, leg: foot(-24), leg2: foot(22) },
				{ hip: [0, 87], torso: 86, arm: { to: [24, 140] }, arm2: { to: [24, 140] }, leg: foot(-24), leg2: foot(22) },
				{ hip: [0, 87], torso: 84, arm: { to: [26, 142] }, arm2: { to: [64, 136] }, leg: foot(-24), leg2: foot(22) }
			],
			[
				{ pose: 1, move: 0.24 },
				{ pose: 2, move: 0.24, hold: 0.08 },
				{ pose: 1, move: 0.24 },
				{ pose: 0, move: 0.24, hold: 0.08 }
			],
			{
				partner: {
					way: 'aide',
					at: 106,
					mirror: true,
					poses: [{ hip: [-3, 87], torso: 86, arm: { to: [35, 132], end: 84 }, leg: foot(20), leg2: foot(-24) }]
				}
			}
		)
	}),

	/* Équilibre */
	steady('marche-pointes', {
		primary: ['mollets'],
		secondary: ['abducteurs', 'quadriceps'],
		strains: ['equilibre', 'cheville'],
		level: 2,
		measure: 'duree',
		easierId: 'pointes-talons',
		illustration: profil(
			[
				[14, 18, -14, 18, 98.5],
				[0, 18, 2, 29, 101],
				[-14, 18, 14, 18, 98.5],
				[2, 29, 0, 18, 101]
			].map(([x, y, x2, y2, h]) => ({
				hip: [0, h!] as Point,
				torso: 88,
				arm: loose,
				arm2: { to: [18, 95], end: -10 } as LimbPose,
				leg: { to: [x!, y!], end: -40 } as LimbPose,
				leg2: { to: [x2!, y2!], end: -40 } as LimbPose
			})),
			loop(4, 0.7),
			{ flow: true, gear: [beside] }
		)
	}),
	steady('marche-talons', {
		primary: ['abducteurs', 'quadriceps'],
		secondary: ['fessiers'],
		level: 2,
		measure: 'duree',
		easierId: 'pointes-talons',
		illustration: profil(
			[
				[13, 9.5, -13, 9.5, 90],
				[0, 9.5, 2, 20, 91.5],
				[-13, 9.5, 13, 9.5, 90],
				[2, 20, 0, 9.5, 91.5]
			].map(([x, y, x2, y2, h]) => ({
				hip: [-3, h!] as Point,
				torso: 86,
				arm: loose,
				arm2: hand,
				leg: { to: [x!, y!], end: 20 } as LimbPose,
				leg2: { to: [x2!, y2!], end: 20 } as LimbPose
			})),
			loop(4, 0.7),
			{ flow: true, gear: [beside] }
		)
	}),
	steady('genou-leve-appui', {
		primary: ['abducteurs', 'quadriceps'],
		secondary: ['fessiers', 'mollets', 'abdominaux'],
		level: 2,
		measure: 'duree',
		unilateral: true,
		easierId: 'une-jambe-appui',
		harderId: 'une-jambe',
		illustration: profil(
			[stand(loose, { arm2: hand, leg: { a: [-84, -96], end: 0 }, leg2: foot() }), stand(loose, { arm2: hand, leg: { a: [0, -92], end: -4 }, leg2: foot() })],
			held(),
			{ gear: [beside] }
		)
	}),
	steady('pas-avant-arriere', {
		primary: ['abducteurs', 'quadriceps'],
		secondary: ['fessiers', 'mollets'],
		unilateral: true,
		easierId: 'transfert-poids',
		harderId: 'pas-obstacle',
		illustration: profil(
			[
				stand(loose, { arm2: hand, leg2: foot() }),
				{ hip: [14, 89], torso: 88, arm: loose, arm2: hand, leg: foot(32), leg2: { to: [1, 10], end: -8 } },
				{ hip: [-14, 89], torso: 86, arm: loose, arm2: hand, leg: { to: [-34, 13], end: -22 }, leg2: foot() }
			],
			[
				{ pose: 1, move: 1, hold: 0.6 },
				{ pose: 0, move: 1, hold: 0.2 },
				{ pose: 2, move: 1, hold: 0.6 },
				{ pose: 0, move: 1, hold: 0.2 }
			],
			{ gear: [beside] }
		)
	}),
	steady('ramasse-une-jambe', {
		primary: ['fessiers', 'abducteurs'],
		secondary: ['ischios', 'mollets', 'lombaires'],
		strains: ['equilibre', 'sans-appui', 'buste-penche', 'hanche-profonde'],
		level: 3,
		measure: 'repetitions',
		unilateral: true,
		easierId: 'une-jambe-appui',
		illustration: profil(
			[
				stand({ a: [-80, -66] }, { arm2: hand, leg2: { a: [-76, -126], end: -30 } }),
				{ hip: [-14, 82], torso: 24, head: 10, arm: { a: [-84, -80] }, arm2: { to: [40, 92], end: -10 }, leg: foot(), leg2: { a: [-150, -170], end: -84 } }
			],
			reps(1.8, 1.5, 0.4),
			{ gear: [beside] }
		)
	}),
	steady('genou-leve-assis', {
		posture: 'assis-jambes',
		props: ['chaise'],
		primary: ['abdominaux', 'lombaires'],
		secondary: ['quadriceps', 'obliques'],
		strains: [],
		maternity: [...both],
		easierId: 'atteinte-assise',
		illustration: profil(
			[0, 1, 2].map((side) => {
				const down: LimbPose = foot(52);
				const up: LimbPose = { to: [50, 24], end: 4 };
				return { hip: [12, 52], torso: 90, arm: { a: [-40, 30] }, leg: side === 1 ? up : down, leg2: side === 2 ? up : down };
			}),
			[
				{ pose: 1, move: 0.9, hold: 1 },
				{ pose: 0, move: 0.9, hold: 0.3 },
				{ pose: 2, move: 0.9, hold: 1 },
				{ pose: 0, move: 0.9, hold: 0.3 }
			],
			{ gear: [chair] }
		)
	}),

	/* Yoga */
	stretch('guerrier-inverse', {
		yoga: true,
		primary: ['quadriceps', 'obliques'],
		secondary: ['dorsaux', 'adducteurs', 'deltoides'],
		strains: ['bras-leves', 'statique', 'hanche-profonde'],
		level: 2,
		unilateral: true,
		health: gentleTwist,
		easierId: 'guerrier-deux',
		illustration: face(
			[
				{ hip: [0, 74], torso: 90, arm: { a: [-60, -66] }, arm2: { a: [240, 246] }, leg: { to: [46, 8], end: -40, scale: [0.9, 0.9] }, leg2: { to: [-60, 8], end: -110 } },
				{ hip: [4, 61], torso: 90, arm: { a: [0, 0] }, arm2: { a: [180, 180] }, leg: { to: [46, 8], end: -20 }, leg2: { to: [-60, 8], end: -110, scale: [0.91, 0.91] } },
				{
					hip: [4, 61],
					torso: 102,
					curve: 10,
					head: 4,
					arm: { a: [84, 100] },
					arm2: { a: [236, 240] },
					leg: { to: [46, 8], end: -20 },
					leg2: { to: [-60, 8], end: -110, scale: [0.91, 0.91] }
				}
			],
			[
				{ pose: 1, move: 1.4, hold: 0.4 },
				{ pose: 2, move: 1.4, hold: 4 },
				{ pose: 1, move: 1.4 },
				{ pose: 0, move: 1.4, hold: 0.6 }
			]
		)
	}),
	stretch('fente-haute', {
		yoga: true,
		primary: ['quadriceps', 'fessiers'],
		secondary: ['deltoides', 'dorsaux', 'mollets'],
		strains: ['bras-leves', 'statique', 'hanche-profonde', 'equilibre'],
		level: 2,
		unilateral: true,
		easierId: 'guerrier-un',
		illustration: profil(
			[
				{ hip: [-8, 74], torso: 88, arm: hips, leg: foot(34), leg2: { to: [-62, 19], end: -52 } },
				{ hip: [-2, 56], torso: 90, arm: { a: [86, 92] }, leg: foot(34), leg2: { to: [-62, 19], end: -56 } }
			],
			held()
		)
	}),
	stretch('deesse', {
		yoga: true,
		primary: ['adducteurs', 'quadriceps'],
		secondary: ['fessiers', 'deltoides'],
		strains: ['statique', 'hanche-profonde', 'bras-horizontaux'],
		maternity: ['post-partum'],
		easierId: 'montagne',
		illustration: face(
			[
				{ hip: [0, 85], torso: 90, arm: { a: [-60, -66] }, leg: { to: [36, 8], end: -64, scale: [0.99, 0.99] } },
				{ hip: [0, 62], torso: 90, arm: { a: [0, 88] }, leg: { to: [36, 8], end: -56, scale: [0.78, 0.96] } }
			],
			held()
		)
	}),
	stretch('demi-pince-debout', {
		yoga: true,
		primary: ['ischios', 'lombaires'],
		secondary: ['mollets', 'fessiers'],
		strains: ['buste-penche', 'hanche-profonde'],
		harderId: 'pince-debout',
		illustration: profil(
			[stand({ to: [12, 90] }), { hip: [-13, 89.5], torso: 6, head: 10, arm: { to: [12, 48] }, leg: foot() }],
			held()
		)
	}),
	stretch('danseur', {
		yoga: true,
		primary: ['quadriceps', 'fessiers'],
		secondary: ['lombaires', 'deltoides', 'mollets'],
		intensity: 'moderee',
		strains: ['equilibre', 'sans-appui', 'genou-profond', 'epaule-etiree', 'statique'],
		level: 3,
		unilateral: true,
		easierId: 'etirement-quadriceps',
		illustration: profil(
			[
				stand({ to: [-31, 85] }, { torso: 86, arm2: { a: [-20, 0] }, leg: { a: [-100, -232], end: -142 }, leg2: foot() }),
				{ hip: [-3, 92], torso: 76, head: 4, arm: { to: [-44, 112] }, arm2: { a: [22, 26] }, leg: { a: [-150, -265], end: -175 }, leg2: foot() }
			],
			held()
		)
	}),
	stretch('dauphin', {
		yoga: true,
		posture: 'sol',
		props: ['tapis'],
		primary: ['deltoides', 'ischios'],
		secondary: ['mollets', 'dorsaux', 'abdominaux'],
		strains: ['tete-basse', 'bras-leves', 'statique'],
		level: 2,
		easierId: 'chiot',
		harderId: 'chien-tete-en-bas',
		illustration: profil(
			[
				{ hip: [-9, 48], torso: -16, head: -4, arm: elbows, leg: { to: [-34, 20], end: -58 } },
				{ hip: [14, 78], torso: -69, head: -4, arm: { a: [-78, 0], end: 0 }, leg: { to: [-32, 12.5], end: -17 } }
			],
			held(),
			{ gear: [mat(-52, 82)] }
		)
	}),
	stretch('chiot', {
		yoga: true,
		posture: 'sol',
		props: ['tapis'],
		primary: ['dorsaux', 'deltoides'],
		secondary: ['pectoraux', 'lombaires'],
		strains: ['appui-genoux', 'bras-leves', 'tete-basse'],
		maternity: ['post-partum'],
		easierId: 'posture-enfant',
		illustration: profil(
			[
				{ hip: [0, 49], torso: 8, arm: { a: [-105, -62], end: 0 }, leg: { a: [-90, -180], end: -180 } },
				{ hip: [-1, 49], torso: -6, curve: -2, arm: { a: [-60, -24], end: 0 }, leg: { a: [-88, -180], end: -180 } },
				{ hip: [0, 49], torso: -32, curve: 4, head: 14, arm: { a: [-22, -20], end: 0 }, leg: { a: [-90, -180], end: -180 } }
			],
			[
				{ pose: 1, move: 0.9 },
				{ pose: 2, move: 1, hold: 4 },
				{ pose: 1, move: 1 },
				{ pose: 0, move: 0.9, hold: 0.8 }
			],
			{ gear: [mat(-62, 104)] }
		)
	}),
	stretch('baton', {
		yoga: true,
		posture: 'sol',
		props: ['tapis'],
		primary: ['lombaires', 'quadriceps'],
		secondary: ['abdominaux', 'ischios'],
		strains: ['statique'],
		maternity: [...both],
		illustration: profil(
			[
				{ hip: [0, 10], torso: 96, curve: -20, arm: { a: [-110, -74], end: 0 }, leg: { a: [1, 0], end: 76 } },
				{ hip: [0, 10], torso: 90, arm: { a: [-112, -72], end: 0 }, leg: { a: [1, 0], end: 96 } }
			],
			held(),
			{ gear: [mat(-36, 104)] }
		)
	}),
	stretch('lezard', {
		yoga: true,
		posture: 'sol',
		props: ['tapis'],
		primary: ['fessiers', 'quadriceps'],
		secondary: ['adducteurs', 'ischios'],
		strains: ['hanche-profonde', 'appui-mains', 'genou-profond'],
		level: 2,
		unilateral: true,
		easierId: 'fente-ouverture',
		illustration: profil(
			[
				{ hip: [-8, 44], torso: 19, head: 8, arm: { a: [-92, -88], end: 0 }, leg: foot(30), leg2: { to: [-68, 20], end: -54 } },
				{ hip: [-10, 38], torso: 26, head: 6, arm: { a: [-92, -88], end: 0 }, leg: foot(30), leg2: { to: [-84, 18], end: -50 } }
			],
			held(),
			{ gear: [mat(-104, 84)] }
		)
	}),

	/* Souplesse */
	stretch('deroule-colonne', {
		measure: 'repetitions',
		primary: ['lombaires', 'ischios'],
		secondary: ['dorsaux', 'abdominaux'],
		strains: ['dos-arrondi', 'tete-basse', 'hanche-profonde'],
		harderId: 'pince-debout',
		illustration: profil(
			[
				stand({ to: [6, 76] }),
				{ hip: [-6, 91.5], torso: 44, curve: -38, head: -14, arm: { to: [28, 60] }, leg: foot() },
				{ hip: [-12, 90], torso: -20, curve: -38, head: -14, arm: { to: [22, 16] }, leg: foot() }
			],
			[
				{ pose: 1, move: 1.6 },
				{ pose: 2, move: 1.6, hold: 1 },
				{ pose: 1, move: 1.8 },
				{ pose: 0, move: 1.6, hold: 0.6 }
			]
		)
	}),
	stretch('etirement-soleaire', {
		posture: 'appui',
		props: ['mur'],
		primary: ['mollets'],
		secondary: ['quadriceps'],
		maternity: [...both],
		unilateral: true,
		illustration: profil(
			[
				{ hip: [-19, 87], torso: 84, arm: { to: [36, 124], end: 88 }, leg: foot(6), leg2: foot(-32) },
				{ hip: [-13, 75], torso: 80, arm: { to: [36, 124], end: 88 }, leg: foot(6), leg2: foot(-32) }
			],
			reps(1.6, 1.6, 5, 0.8),
			{ gear: [{ type: 'mur', x: 40, side: 1 }] }
		)
	}),
	stretch('balancement-lateral-jambe', {
		posture: 'appui',
		props: ['appui'],
		measure: 'repetitions',
		primary: ['adducteurs', 'abducteurs'],
		secondary: ['fessiers'],
		strains: ['equilibre'],
		maternity: ['post-partum'],
		unilateral: true,
		illustration: dos(
			[
				upright({ to: [32, 92], end: 78 }, { leg: { a: [-100, -102], end: -98 }, leg2: { a: [-91, -91], end: -94 } }),
				upright({ to: [32, 92], end: 78 }, { leg: { a: [-62, -64], end: -60 }, leg2: { a: [-91, -91], end: -94 } })
			],
			reps(0.9, 0.9, 0.05, 0.05),
			{ gear: [{ type: 'plan', from: -74, to: 74, y: 88 }] }
		)
	}),
	stretch('anges-mur', {
		measure: 'repetitions',
		props: ['mur'],
		places: ['maison', 'salle', 'exterieur', 'travail'],
		primary: ['deltoides', 'trapezes'],
		secondary: ['dorsaux', 'pectoraux'],
		strains: ['bras-leves', 'coude'],
		maternity: [...both],
		illustration: face([upright({ a: [-22, 90] }), upright({ a: [58, 78] })], reps(2, 2, 0.5, 0.5))
	}),
	stretch('chevilles-assises', {
		posture: 'assis-jambes',
		props: ['chaise'],
		places: ['maison', 'salle', 'exterieur', 'travail'],
		measure: 'repetitions',
		discreet: true,
		primary: ['mollets'],
		secondary: ['quadriceps'],
		maternity: [...both],
		unilateral: true,
		illustration: profil(
			[
				seated({ to: [18, 62] }, { leg: { a: [6, -48], end: 48 }, leg2: { a: [-3, -90], end: 0 } }),
				seated({ to: [18, 62] }, { leg: { a: [6, -48], end: 4 }, leg2: { a: [-3, -90], end: 0 } }),
				seated({ to: [18, 62] }, { leg: { a: [6, -48], end: -36 }, leg2: { a: [-3, -90], end: 0 } })
			],
			[
				{ pose: 1, move: 0.5 },
				{ pose: 2, move: 0.5, hold: 0.3 },
				{ pose: 1, move: 0.5 },
				{ pose: 0, move: 0.5, hold: 0.3 }
			],
			{ gear: [chair] }
		)
	}),
	stretch('quadriceps-duo', {
		equipment: ['partenaire'],
		primary: ['quadriceps'],
		secondary: ['fessiers'],
		strains: ['partenaire', 'genou-profond', 'equilibre'],
		unilateral: true,
		easierId: 'etirement-quadriceps',
		illustration: ((poses: Pose[]) => profil(poses, reps(1.6, 1.6, 5, 0.8), { partner: { way: 'face', at: 52, mirror: true, poses } }))([
			stand({ to: [-6, 78] }, { arm2: { to: [48, 134] }, leg: { a: [-70, -105], end: -6 }, leg2: foot() }),
			stand({ to: [-31, 85] }, { torso: 86, arm2: { to: [48, 134] }, leg: { a: [-100, -232], end: -142 }, leg2: foot() })
		])
	})
];
