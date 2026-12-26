import type { Illustration, LimbPose, Partner, Pose } from '../silhouette/types.ts';
import { chair, foot, held, loop, maker, profil, reps, seated, stand } from './build.ts';
import type { Exercise } from './types.ts';

/**
 * Exercices à deux, au poids du corps : aucun n'a besoin d'autre matériel que la seconde personne.
 * Ils ne sont proposés qu'à qui a un partenaire, et jamais placés d'office dans le programme :
 * rien ne dit que l'autre sera là ce jour-là. `partenaire` s'ajoute aux contraintes quand l'autre
 * pousse, tire ou retient.
 */
const pair = maker({ category: 'renforcement', posture: 'debout', equipment: ['partenaire'], places: ['maison', 'salle', 'exterieur'], strains: ['partenaire'] });

/** L'autre fait le même geste, en face : `at` est le double de l'abscisse où les deux se touchent. */
const facing = (poses: Pose[], at: number, more: Partial<Partner> = {}): Partner => ({ way: 'face', poses, at, mirror: true, ...more });
/** L'autre fait le geste inverse au même moment : il avance quand la première personne recule. */
const swapped = ([start, end]: [Pose, Pose], at: number): Partner => facing([end, start], at);
const two = (poses: Pose[], cycle: Illustration['cycle'], partner: Partner, more: Partial<Illustration> = {}) => profil(poses, cycle, { partner, ...more });

const palms: LimbPose = { to: [34, 3], end: 0 };
const plank: Pose = { hip: [-5.7, 43.6], torso: 18.2, head: 16, arm: palms, arm2: palms, leg: { to: [-85.5, 21.6], end: -68 } };
/** Main levée contre celle d'en face, au milieu des deux. */
const clap: LimbPose = { to: [80, 50], end: 82 };
const claps = [plank, { ...plank, arm: clap }, { ...plank, arm2: clap }];

const clapCycle: Illustration['cycle'] = [{ pose: 1, move: 0.6, hold: 0.3 }, { pose: 0, move: 0.6, hold: 0.3 }, { pose: 2, move: 0.6, hold: 0.3 }, { pose: 0, move: 0.6, hold: 0.3 }];
const pushUp: Pose[] = [...claps, { hip: [-2.4, 20.9], torso: 4, head: 12, arm: { ...palms, scale: [0.7, 1] }, arm2: { ...palms, scale: [0.7, 1] }, leg: { to: [-86.5, 21.8], end: -72 } }];
const pushUpCycle: Illustration['cycle'] = [{ pose: 3, move: 1.2, hold: 0.2 }, { pose: 0, move: 0.9, hold: 0.1 }, { pose: 1, move: 0.5, hold: 0.3 }, { pose: 0, move: 0.5 }, { pose: 3, move: 1.2, hold: 0.2 }, { pose: 0, move: 0.9, hold: 0.1 }, { pose: 2, move: 0.5, hold: 0.3 }, { pose: 0, move: 0.5, hold: 0.2 }];
const squat: Pose[] = [stand({ to: [48, 104] }), { hip: [-30, 46], torso: 62, head: 14, arm: { to: [48, 84] }, leg: foot() }];
const wall: Pose[] = [
	{ hip: [0, 80], torso: 90, arm: { a: [-84, -72] }, leg: foot(42) },
	{ hip: [0, 50], torso: 90, arm: { a: [-68, -6] }, leg: foot(42) }
];
const lunge: Pose[] = [
	stand({ to: [31, 102] }, { leg2: foot() }),
	{ hip: [-34, 49], torso: 84, arm: { to: [31, 94] }, leg: foot(), leg2: { to: [-78, 22], end: -60 } }
];
/** Mains autour des chevilles de l'autre, derrière la tête. */
const ankles: LimbPose = { to: [-103, 17], scale: [0.92, 0.92] };
const lying = (arm: LimbPose, more: Partial<Pose> = {}): Pose => ({ hip: [0, 10], torso: 180, arm, leg: foot(40), ...more });
const sitUp: Pose[] = [
	lying({ a: [24, 20] }),
	lying({ a: [10, 6] }, { torso: 154, curve: -42, head: -10 }),
	lying({ a: [12, 8] }, { torso: 104, curve: -20, head: -4 })
];
/** Assis au sol, pieds contre pieds : l'un tire pendant que l'autre laisse venir. */
const soles: LimbPose = { to: [44, 9], end: 90 };
const pull: [Pose, Pose] = [
	{ hip: [0, 10], torso: 70, head: 6, arm: { to: [72, 47] }, leg: soles },
	{ hip: [0, 10], torso: 106, head: -4, arm: { to: [32, 47] }, leg: soles }
];
const split = { leg: foot(14), leg2: { to: [-24, 16], end: -26 } } as const;
const push: [Pose, Pose] = [
	{ hip: [-5, 87], torso: 82, arm: { to: [32, 124], end: 84 }, ...split },
	{ hip: [-3, 87], torso: 79, arm: { to: [57, 126], end: 84 }, ...split }
];
const high: LimbPose = { to: [50, 118], end: 84 };
const up: LimbPose = { a: [2, -96], end: -10 };
const down: LimbPose = { a: [-84, -96], end: 0 };
const between: LimbPose = { a: [-66, -112], end: -30 };
const knees: Pose[] = [
	{ hip: [0, 92], torso: 88, arm: high, leg: down, leg2: up },
	{ hip: [0, 97], torso: 88, arm: high, leg: between, leg2: between },
	{ hip: [0, 92], torso: 88, arm: high, leg: up, leg2: down },
	{ hip: [0, 97], torso: 88, arm: high, leg: between, leg2: between }
];
const reach: LimbPose = { to: [54, 104], end: 84 };
const back: LimbPose = { to: [25, 104], end: 84 };
const tucked: LimbPose = { to: [36, 8], end: 0 };
const slaps: Pose[] = [
	seated(reach, { arm2: back, torso: 87, leg: tucked }),
	seated(back, { arm2: back, leg: tucked }),
	seated(back, { arm2: reach, torso: 87, leg: tucked }),
	seated(back, { arm2: back, leg: tucked })
];
const hinge: Pose[] = [
	{ hip: [-9, 91], torso: 52, head: 6, arm: { to: [70, 100] }, leg: foot() },
	{ hip: [-24, 88], torso: 8, head: 2, arm: { to: [70, 98] }, leg: foot() }
];
const oneLeg: Pose[] = [stand({ to: [44, 106] }, { leg2: foot(-4) }), stand({ to: [44, 106] }, { hip: [-3, 92], leg2: { to: [-34, 34], end: -62 } })];
const boat: Pose[] = [
	{ hip: [0, 10], torso: 98, arm: { to: [50, 47] }, leg: { to: [42, 14], end: 88 } },
	{ hip: [0, 11], torso: 104, head: -4, arm: { to: [46, 46] }, leg: { to: [40, 66], end: 106 } }
];
/** À genoux, assis sur les talons, buste penché pour tenir les chevilles de l'autre. */
const kneeling: Pose = { hip: [-20, 34], torso: 40, head: 16, arm: { to: [40, 15], end: -20 }, leg: { a: [-40.6, -180], end: -180 } };
const upright = (arm: LimbPose): Pose => ({ hip: [0, 49.5], torso: 88, arm, leg: { a: [-90, -179], end: -180 } });

const barrowLegs: LimbPose = { a: [175, 175], end: 268 };
const barrow = (arm: LimbPose, arm2: LimbPose): Pose => ({ hip: [-9, 62], torso: -5, head: 22, arm, arm2, leg: barrowLegs });
const fore: LimbPose = { to: [50, 3], end: 0 };
const rear: LimbPose = { to: [24, 3], end: 0 };
const mid: LimbPose = { to: [37, 3], end: 0 };
const step: LimbPose = { to: [38, 12], end: -8 };
const pushing = (leg: LimbPose, leg2: LimbPose): Pose => ({ hip: [-1, 89], torso: 82, arm: { to: [30, 76] }, leg, leg2 });

export const duo: Exercise[] = [
	/* Debout, face à face ou dos à dos */
	pair('squat-duo', {
		pattern: 'squat',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios', 'dorsaux'],
		strains: ['partenaire', 'genou-profond', 'hanche-profonde', 'cheville'],
		easierId: 'assis-debout',
		harderId: 'dos-a-dos',
		illustration: two(squat, reps(2, 1.4, 0.6, 0.6), facing(squat, 98))
	}),
	pair('dos-a-dos', {
		pattern: 'squat',
		primary: ['quadriceps'],
		secondary: ['fessiers', 'mollets'],
		strains: ['partenaire', 'statique', 'genou-profond'],
		level: 2,
		measure: 'duree',
		easierId: 'squat-duo',
		illustration: two(wall, held(), { way: 'dos', poses: wall, at: -23, mirror: true })
	}),
	pair('fente-duo', {
		pattern: 'fente',
		primary: ['quadriceps', 'fessiers'],
		secondary: ['ischios'],
		strains: ['partenaire', 'genou-profond', 'hanche-profonde', 'equilibre'],
		unilateral: true,
		easierId: 'fente-appui',
		harderId: 'fente-avant',
		illustration: two(lunge, reps(1.6, 1.2, 0.4, 0.5), facing(lunge, 62))
	}),
	pair('poussee-duo', {
		pattern: 'pousser',
		primary: ['pectoraux', 'triceps'],
		secondary: ['deltoides', 'abdominaux'],
		strains: ['partenaire', 'bras-horizontaux', 'coude'],
		easierId: 'pompe-mur',
		harderId: 'pompe-duo',
		illustration: two(push, reps(1.8, 1.8, 0.3, 0.3), swapped(push, 96))
	}),
	pair('equilibre-duo', {
		category: 'equilibre',
		pattern: 'equilibre',
		primary: ['abducteurs', 'mollets'],
		secondary: ['fessiers', 'quadriceps'],
		intensity: 'legere',
		strains: ['partenaire', 'equilibre', 'sans-appui'],
		level: 2,
		measure: 'duree',
		unilateral: true,
		easierId: 'une-jambe-appui',
		illustration: two(oneLeg, held(), facing(oneLeg, 90))
	}),
	/* Au sol */
	pair('tirage-duo', {
		posture: 'sol',
		pattern: 'tirer',
		primary: ['dorsaux', 'trapezes'],
		secondary: ['biceps', 'avant-bras', 'lombaires'],
		strains: ['partenaire', 'buste-penche'],
		easierId: 'nageur',
		harderId: 'tirage-serviette',
		illustration: two(pull, reps(1.8, 1.8, 0.4, 0.4), swapped(pull, 104))
	}),
	pair('pompe-duo', {
		posture: 'sol',
		pattern: 'pousser',
		primary: ['pectoraux', 'triceps'],
		secondary: ['deltoides', 'abdominaux', 'obliques'],
		strains: ['appui-mains', 'coude', 'bras-horizontaux', 'statique', 'sur-le-ventre'],
		level: 2,
		easierId: 'pompe-genoux',
		harderId: 'pompe-declinee',
		illustration: two(pushUp, pushUpCycle, facing(pushUp, 168))
	}),
	pair('planche-duo', {
		posture: 'sol',
		pattern: 'gainage',
		primary: ['abdominaux', 'obliques'],
		secondary: ['deltoides', 'triceps'],
		strains: ['appui-mains', 'statique', 'sur-le-ventre'],
		level: 2,
		easierId: 'planche',
		harderId: 'planche-epaules',
		illustration: two(claps, clapCycle, facing(claps, 168))
	}),
	pair('releve-duo', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['abdominaux'],
		secondary: ['quadriceps', 'obliques'],
		strains: ['enroulement', 'sur-le-dos', 'nuque', 'hanche-profonde'],
		level: 2,
		easierId: 'crunch',
		harderId: 'portefeuille',
		illustration: two(sitUp, [{ pose: 1, move: 0.8 }, { pose: 2, move: 0.8, hold: 0.4 }, { pose: 1, move: 1.1 }, { pose: 0, move: 0.9, hold: 0.4 }], facing(sitUp, 122), { gear: [{ type: 'tapis', from: -84, to: 206 }] })
	}),
	pair('bateau-duo', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['abdominaux'],
		secondary: ['quadriceps', 'ischios', 'dorsaux'],
		strains: ['partenaire', 'statique'],
		level: 2,
		measure: 'duree',
		easierId: 'bascule-bassin',
		harderId: 'bateau',
		yoga: true,
		illustration: two(boat, held(), facing(boat, 98), { gear: [{ type: 'tapis', from: -44, to: 142 }] })
	}),
	pair('jambes-duo', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'gainage',
		primary: ['abdominaux'],
		secondary: ['quadriceps', 'obliques'],
		strains: ['partenaire', 'sur-le-dos', 'bras-leves'],
		level: 3,
		easierId: 'abaisse-jambes',
		illustration: two(
			[lying(ankles, { leg: { a: [20, 18], end: 100 } }), lying(ankles, { leg: { a: [94, 92], end: 176 } })],
			reps(1.4, 2, 0.4, 0.3),
			{ way: 'aide', at: -108, poses: [stand({ a: [-52, -8] })] },
			{ gear: [{ type: 'tapis', from: -84, to: 92 }] }
		)
	}),
	pair('nordique-duo', {
		posture: 'sol',
		props: ['tapis'],
		pattern: 'charniere',
		minAge: 16,
		primary: ['ischios'],
		secondary: ['fessiers', 'lombaires', 'mollets'],
		intensity: 'elevee',
		strains: ['partenaire', 'appui-genoux', 'statique'],
		level: 3,
		easierId: 'pont-une-jambe',
		illustration: two(
			[
				{ hip: [0, 49.5], torso: 90, arm: { a: [-70, 40] }, leg: { a: [-90, -179], end: -180 } },
				{ hip: [22.8, 43.2], torso: 58, arm: { a: [-62, 24] }, leg: { a: [-122, -179], end: -180 } }
			],
			reps(3, 1.4, 0.2),
			{ way: 'aide', at: -78, poses: [kneeling] },
			{ gear: [{ type: 'tapis', from: -136, to: 96 }] }
		)
	}),
	pair('brouette', {
		posture: 'sol',
		pattern: 'gainage',
		minAge: 16,
		primary: ['abdominaux', 'deltoides'],
		secondary: ['triceps', 'pectoraux', 'obliques'],
		intensity: 'elevee',
		strains: ['partenaire', 'appui-mains', 'statique', 'sur-le-ventre'],
		level: 3,
		measure: 'duree',
		easierId: 'marche-ours',
		illustration: two(
			[barrow(fore, rear), barrow(mid, step), barrow(rear, fore), barrow(step, mid)],
			loop(4, 0.4),
			{ way: 'aide', at: -124, poses: [pushing(foot(12), foot(-12)), pushing(foot(0), foot(0)), pushing(foot(-12), foot(12)), pushing(foot(0), foot(0))] },
			{ flow: true }
		)
	}),
	/* Cardio */
	pair('genoux-duo', {
		category: 'cardio',
		pattern: 'cardio',
		primary: ['quadriceps', 'abdominaux'],
		secondary: ['mollets', 'fessiers'],
		impact: 'eleve',
		intensity: 'elevee',
		strains: ['cheville', 'bras-horizontaux'],
		level: 2,
		measure: 'duree',
		easierId: 'marche-sur-place',
		harderId: 'squat-saute',
		illustration: two(knees, loop(4, 0.19), facing(knees, 108))
	}),
	pair('mains-duo', {
		category: 'cardio',
		pattern: 'cardio',
		posture: 'assis',
		props: ['chaise'],
		places: ['maison', 'salle', 'exterieur', 'travail'],
		primary: ['deltoides', 'triceps'],
		secondary: ['pectoraux', 'obliques'],
		strains: ['bras-horizontaux', 'coude'],
		maternity: ['grossesse', 'post-partum'],
		measure: 'duree',
		easierId: 'moulinets-assis',
		illustration: two(slaps, [{ pose: 1, move: 0.26 }, { pose: 2, move: 0.24, hold: 0.08 }, { pose: 3, move: 0.26 }, { pose: 0, move: 0.24, hold: 0.08 }], facing(slaps, 116, { gear: [chair] }), { gear: [chair] })
	}),
	/* Étirements */
	pair('epaules-duo', {
		category: 'mobilite',
		pattern: 'mobilite',
		primary: ['dorsaux', 'ischios'],
		secondary: ['deltoides', 'lombaires'],
		intensity: 'legere',
		strains: ['partenaire', 'hanche-profonde', 'bras-leves'],
		measure: 'duree',
		easierId: 'dos-appui',
		illustration: two(hinge, held(5), facing(hinge, 140))
	}),
	pair('ischios-duo', {
		category: 'mobilite',
		posture: 'sol',
		props: ['tapis'],
		pattern: 'mobilite',
		primary: ['ischios'],
		secondary: ['mollets'],
		intensity: 'legere',
		strains: ['partenaire', 'sur-le-dos'],
		measure: 'duree',
		unilateral: true,
		easierId: 'ischios-assis',
		illustration: two(
			[lying({ a: [-2, -4], end: 0 }, { leg: { a: [62, 60], end: 150 }, leg2: foot(40) }), lying({ a: [-2, -4], end: 0 }, { leg: { a: [80, 78], end: 168 }, leg2: foot(40) })],
			held(5),
			{ way: 'aide', at: 75, mirror: true, poses: [upright({ to: [36, 80] }), upright({ to: [58, 90] })] },
			{ gear: [{ type: 'tapis', from: -84, to: 134 }] }
		)
	})
];
