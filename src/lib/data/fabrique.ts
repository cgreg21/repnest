import type { Beat, Gear, Illustration, LimbPose, Pose } from '../silhouette/types.ts';
import { chair, face, foot, frontLeg, profil, reps, seated, stand, upright } from './build.ts';
import type { Crafted, Exercise } from './types.ts';

/**
 * Exercices avec un accessoire fabriqué à la maison. Chacun part d'un exercice du catalogue et en garde
 * les règles de santé. Ils ne sont jamais choisis d'office : rien ne dit que l'objet existe déjà.
 */
type Changes = Partial<Exercise> & Pick<Exercise, 'easierId'>;

/** Poids dans les mains ou aux chevilles : jamais avant 16 ans, ni pendant la grossesse. */
const heavy = (strains: Exercise['strains'] = []): Partial<Exercise> => ({
	minAge: 16,
	strains: strains.includes('charge') ? strains : ['charge', ...strains],
	maternity: ['post-partum']
});
const redraw = (illustration: Illustration, gear: Gear[], poses = illustration.poses): Illustration => ({ ...illustration, poses, gear });
const kept = ({ illustration }: Exercise, ...types: Gear['type'][]) => (illustration.gear ?? []).filter(({ type }) => types.includes(type));

const beside = { type: 'plan', from: -62, to: 62, y: 88 } as const;
const hand: LimbPose = { to: [21, 92], end: -10 };
const hips: LimbPose = { a: [-60, -140] };
const hug: LimbPose = { a: [-74, 14] };
/** Échelle posée au sol : ruban tous les 45 cm. */
const ladder = { type: 'echelle', from: -70, to: 70 } as const;

export function buildCrafted(find: (id: string) => Exercise): Exercise[] {
	/** `from` : l'exercice adapté. Ses contraintes restent, `changes` ne peut qu'en ajouter ou changer le dessin. */
	const made = (from: string, id: string, object: Crafted, changes: (base: Exercise) => Changes): Exercise => {
		const { harderId: _harder, easierId: _easier, yoga: _yoga, discreet: _discreet, hands: _hands, oneLeg: _oneLeg, ...base } = find(from);
		const own = changes(find(from));
		return {
			...base,
			category: base.category === 'musculation' ? 'renforcement' : base.category,
			equipment: [],
			discreet: false,
			...own,
			props: [...(own.props ?? base.props.filter((prop) => prop !== 'sac' && prop !== 'bouteilles')), object],
			id
		};
	};
	/** Le sac ou l'haltère devient un boudin de sable, tenu de la même façon. */
	const roll = (from: string, id: string, easierId: string, at?: 'mains', poses?: Pose[]) =>
		made(from, id, 'boudin', (base) => ({
			...heavy(base.strains),
			places: ['maison', 'salle', 'exterieur'],
			easierId,
			illustration: redraw(base.illustration, [...kept(base, 'tapis'), at ? { type: 'boudin', at } : { type: 'boudin' }], poses)
		}));
	const cuffs = (from: string, id: string, easierId: string, legs?: 'proche' | 'loin', more: Partial<Exercise> = {}) =>
		made(from, id, 'chevilleres', (base) => ({
			...heavy(base.strains),
			intensity: 'legere',
			easierId,
			illustration: redraw(base.illustration, [...(base.illustration.gear ?? []).filter(({ type }) => type !== 'elastique'), legs ? { type: 'chevilleres', legs } : { type: 'chevilleres' }]),
			...more
		}));
	/** Le même équilibre, sur une serviette pliée : le sol devient mou. */
	const soft = (from: string, id: string, x: readonly [number, number]) =>
		made(from, id, 'carre', (base) => ({
			strains: [...new Set([...base.strains, 'equilibre' as const])],
			level: 3,
			easierId: from,
			illustration: redraw(base.illustration, [...(base.illustration.gear ?? []), { type: 'carre', from: x[0], to: x[1] }])
		}));

	const lunge = find('fente-arriere-bouteilles').illustration.poses.map((pose) => ({ ...pose, arm: hug }));
	const dorsal = (hip: number, torso: number, knee: number): Pose => ({ hip: [-14, hip], torso, arm: { a: [-88, -84] }, leg: foot(knee) });
	const wrist = (end: number): Pose => stand({ a: [-28, 2], end });
	const inOut = (
		[
			[0, 9, -9],
			[0, 9, -34],
			[0, 34, -34],
			[0, 34, -9]
		] as const
	).map(([x, right, left]) => upright(hips, { hip: [x, 90], leg: frontLeg([x, 90], [right, 8]), leg2: frontLeg([x, 90], [left, 8], -1) }));
	/** Un pied puis l'autre par-dessus l'obstacle, posé en x = 0. */
	const over = (
		[
			[-24, 91, [-15, 8], [-33, 8]],
			[-16, 91, [2, 32], [-30, 8]],
			[0, 86, [26, 8], [-26, 8]],
			[16, 91, [30, 8], [-2, 32]],
			[24, 91, [33, 8], [15, 8]]
		] as const
	).map(([x, y, right, left]) => upright(hips, { hip: [x, y], leg: frontLeg([x, y], right), leg2: frontLeg([x, y], left, -1) }));
	const thereAndBack: Beat[] = [1, 2, 3, 4, 3, 2, 1, 0].map((pose) => ({ pose, move: 0.42, hold: pose === 0 || pose === 4 ? 0.3 : 0 }));

	return [
		/* Boudin de sable */
		roll('squat-sac', 'squat-boudin', 'squat'),
		roll('souleve-roumain-sac', 'souleve-roumain-boudin', 'charniere-hanche', 'mains'),
		roll('rowing-sac', 'rowing-boudin', 'tirage-serviette', 'mains'),
		roll('porter-sac', 'porter-boudin', 'marche-gainee'),
		roll('developpe-sol-sac', 'developpe-sol-boudin', 'pompe-genoux', 'mains'),
		roll('pont-fessier-haltere', 'pont-boudin', 'pont-fessier', 'mains'),
		roll('fente-arriere-bouteilles', 'fente-arriere-boudin', 'fente-arriere', undefined, lunge),

		/* Chevillères lestées */
		cuffs('extension-genou-bureau', 'extension-genou-lestee', 'extension-genou-bureau', 'proche', {
			illustration: redraw(find('extension-genou-bureau').illustration, [chair, { type: 'chevilleres', legs: 'proche' }])
		}),
		cuffs('abduction-allongee', 'abduction-lestee', 'abduction-allongee', 'loin'),
		cuffs('adduction-allongee', 'adduction-lestee', 'adduction-allongee', 'proche'),
		cuffs('extension-hanche-sol', 'extension-hanche-lestee', 'extension-hanche-sol', 'proche'),
		cuffs('hanche-appui', 'hanche-appui-lestee', 'hanche-appui', 'proche'),
		cuffs('flexion-jambe-elastique', 'flexion-jambe-lestee', 'pont-fessier', 'proche'),
		cuffs('marche-assise', 'marche-assise-lestee', 'marche-assise'),

		/* Balle de chaussettes */
		made('curl-poignets-halteres', 'serrage-balle', 'balle', () => ({
			places: ['maison', 'salle', 'exterieur', 'travail'],
			minAge: 13,
			strains: [],
			maternity: ['grossesse', 'post-partum'],
			unilateral: true,
			easierId: 'cercles-poignets',
			illustration: profil(
				[
					seated({ a: [-78, -6], end: -8 }, { arm2: { to: [18, 62] } }),
					seated({ a: [-74, 6], end: 22 }, { arm2: { to: [18, 62] } })
				],
				reps(0.8, 0.8, 1.2, 0.6),
				{ gear: [chair, { type: 'balle', at: 'main' }] }
			)
		})),
		made('chevilles-assises', 'massage-pied-balle', 'balle', () => ({
			measure: 'duree',
			easierId: undefined,
			illustration: profil(
				[
					seated({ to: [18, 62] }, { leg: { to: [34, 15], end: 6 }, leg2: foot(40) }),
					seated({ to: [18, 62] }, { leg: { to: [50, 15], end: -4 }, leg2: foot(40) })
				],
				reps(1.2, 1.2, 0.2, 0.2),
				{ gear: [chair, { type: 'balle', at: 'pied' }] }
			)
		})),
		made('anges-mur', 'massage-dos-balle', 'balle', () => ({
			measure: 'duree',
			props: ['mur'],
			primary: ['trapezes'],
			secondary: ['dorsaux'],
			strains: [],
			easierId: undefined,
			illustration: profil([dorsal(88, 92, 8), dorsal(77, 92, 8)], reps(1.8, 1.8, 0.4, 0.4), {
				gear: [{ type: 'mur', x: -34, side: -1 }, { type: 'balle', at: 'dos' }]
			})
		})),
		made('pieds-ligne-appui', 'balle-des-yeux', 'balle', () => ({
			measure: 'repetitions',
			unilateral: false,
			easierId: 'pieds-decales',
			illustration: profil(
				[
					stand({ a: [-56, -22] }, { arm2: hand, leg: foot(14), leg2: foot(-13), head: 14 }),
					stand({ a: [20, 48] }, { arm2: hand, leg: foot(14), leg2: foot(-13), head: -16 })
				],
				reps(1.6, 1.6, 0.4, 0.4),
				{ gear: [beside, { type: 'balle', at: 'main' }] }
			)
		})),

		/* Échelle au sol */
		made('marche-sur-place', 'echelle-un-pied', 'echelle', (base) => ({
			places: ['maison', 'salle', 'exterieur'],
			intensity: 'moderee',
			strains: ['cheville'],
			maternity: ['post-partum'],
			easierId: 'marche-sur-place',
			illustration: redraw(base.illustration, [ladder])
		})),
		made('montees-genoux', 'echelle-genoux', 'echelle', (base) => ({
			easierId: 'marche-sur-place',
			illustration: redraw(base.illustration, [ladder])
		})),
		made('pas-lateral', 'echelle-cote', 'echelle', (base) => ({
			intensity: 'moderee',
			strains: ['cheville'],
			maternity: ['post-partum'],
			easierId: 'pas-lateral',
			illustration: redraw(base.illustration, [ladder])
		})),
		made('pas-croises', 'echelle-croisee', 'echelle', (base) => ({
			easierId: 'pas-lateral',
			illustration: redraw(base.illustration, [ladder])
		})),
		made('jack-sans-saut', 'echelle-dedans-dehors', 'echelle', () => ({
			primary: ['abducteurs', 'mollets'],
			secondary: ['adducteurs', 'quadriceps'],
			strains: ['cheville'],
			maternity: ['post-partum'],
			easierId: 'pas-lateral',
			illustration: face(inOut, [1, 2, 3, 0].map((pose) => ({ pose, move: 0.32, hold: 0.06 })), { gear: [{ type: 'echelle', from: -21, to: 21 }] })
		})),

		/* Petits obstacles */
		made('pas-obstacle', 'obstacles-genoux', 'obstacles', (base) => ({
			easierId: 'pas-obstacle',
			level: 2,
			strains: [...base.strains],
			illustration: redraw(base.illustration, [...kept(base, 'plan'), { type: 'obstacles', at: [25], y: 14 }])
		})),
		made('pas-lateral', 'obstacles-cote', 'obstacles', () => ({
			intensity: 'moderee',
			strains: ['equilibre', 'cheville'],
			maternity: ['post-partum'],
			level: 2,
			easierId: 'pas-lateral',
			illustration: face(over, thereAndBack, { gear: [{ type: 'obstacles', at: [0], y: 14 }] })
		})),
		made('squat-saute', 'obstacles-saut', 'obstacles', () => ({
			easierId: 'squat-saute',
			illustration: profil(
				[
					{ hip: [-46, 68], torso: 60, head: 14, arm: { a: [-130, -110] }, leg: foot(-28) },
					{ hip: [0, 108], torso: 80, arm: { a: [-40, 10] }, leg: { to: [12, 36], end: -8 } },
					{ hip: [22, 68], torso: 60, head: 14, arm: { a: [-80, -40] }, leg: foot(40) }
				],
				[
					{ pose: 1, move: 0.3 },
					{ pose: 2, move: 0.3, hold: 0.9 },
					{ pose: 0, move: 0.9, hold: 0.4 }
				],
				{ gear: [{ type: 'obstacles', at: [4], y: 14 }] }
			)
		})),

		/* Carré d'équilibre */
		soft('pieds-ligne-appui', 'pieds-ligne-carre', [-26, 38]),
		soft('une-jambe-appui', 'une-jambe-carre', [-16, 24]),
		soft('genou-leve-appui', 'genou-leve-carre', [-16, 24]),
		soft('mini-squat-appui', 'mini-squat-carre', [-18, 26]),

		/* Sangle */
		made('ischios-allonge', 'ischios-sangle', 'sangle', () => ({
			easierId: 'ischios-allonge',
			illustration: profil(
				[
					{ hip: [0, 10], torso: 180, arm: { a: [40, 66], end: 66 }, leg: { a: [74, 64], end: 150 }, leg2: foot(48) },
					{ hip: [0, 10], torso: 180, arm: { a: [40, 74], end: 74 }, leg: { a: [96, 93], end: 182 }, leg2: foot(48) }
				],
				reps(2, 2, 4, 0.8),
				{ gear: [{ type: 'tapis', from: -78, to: 74 }, { type: 'sangle' }] }
			)
		})),
		made('quadriceps-ventre', 'quadriceps-sangle', 'sangle', (base) => ({
			easierId: 'etirement-quadriceps',
			illustration: redraw(
				base.illustration,
				[...kept(base, 'tapis'), { type: 'sangle' }],
				[
					{ hip: [0, 10], torso: 0, arm: { a: [150, 168] }, arm2: { to: [72, 5], end: 0, bend: 1, scale: [0.6, 0.6] }, leg: { a: [180, 104], end: 190 }, leg2: { a: [180, 180], end: 180 } },
					{ hip: [0, 10], torso: 0, arm: { a: [150, 156] }, arm2: { to: [72, 5], end: 0, bend: 1, scale: [0.6, 0.6] }, leg: { a: [180, 62], end: 148 }, leg2: { a: [180, 180], end: 180 } }
				]
			)
		})),
		made('etirement-ischios-sol', 'mollets-sangle', 'sangle', (base) => ({
			primary: ['mollets'],
			secondary: ['ischios'],
			strains: ['hanche-profonde'],
			easierId: 'etirement-mollets',
			illustration: redraw(
				base.illustration,
				[...kept(base, 'tapis'), { type: 'sangle' }],
				[
					{ hip: [0, 10], torso: 94, arm: { a: [-50, -8] }, leg: { a: [1, 0], end: 66 } },
					{ hip: [0, 10], torso: 90, arm: { a: [-62, -2] }, leg: { a: [1, 0], end: 108 } }
				]
			)
		})),

		/* Brique de livres */
		made('triangle', 'triangle-brique', 'brique', (base) => ({
			easierId: 'inclinaison-laterale',
			illustration: redraw(
				base.illustration,
				[{ type: 'brique', x: 46, y: 24 }],
				[base.illustration.poses[0]!, { hip: [-4, 80], torso: 36, curve: -10, head: 4, arm: { a: [-84, -86] }, arm2: { a: [98, 94] }, leg: { to: [42, 8], end: -40 }, leg2: { to: [-42, 8], end: -110 } }]
			)
		})),
		made('demi-pince-debout', 'pince-brique', 'brique', () => ({
			easierId: 'demi-pince-debout',
			illustration: profil(
				[stand({ to: [12, 90] }), { hip: [-15, 89], torso: -20, curve: -12, head: -14, arm: { to: [32, 28] }, leg: foot() }],
				reps(2, 2, 4, 0.8),
				{ gear: [{ type: 'brique', x: 32, y: 24 }] }
			)
		})),
		made('demi-pont', 'pont-brique', 'brique', (base) => ({
			primary: ['quadriceps'],
			secondary: ['pectoraux', 'abdominaux'],
			strains: ['sur-le-dos'],
			easierId: 'bascule-bassin',
			illustration: redraw(
				base.illustration,
				[...kept(base, 'tapis'), { type: 'brique', x: -6, y: 12, flat: true }],
				[{ hip: [-6, 32], torso: 209, head: -27, arm: { to: [-24, 40] }, leg: foot(42) }, { hip: [-4, 24], torso: 199, head: -18, arm: { to: [-22, 35] }, leg: foot(42) }]
			)
		})),

		/* Enrouleur de poignets */
		made('curl-poignets-bouteilles', 'enroule-poignets', 'enrouleur', () => ({
			...heavy(['charge', 'bras-horizontaux', 'coude', 'debout-immobile']),
			posture: 'debout',
			props: [],
			secondary: ['deltoides'],
			tempo: null,
			easierId: 'essorage-serviette',
			illustration: profil([wrist(-34), wrist(30)], reps(0.7, 0.7, 0.2, 0.2), { gear: [{ type: 'enrouleur' }] })
		}))
	];
}
