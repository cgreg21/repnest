import { PLATES, type Part } from './anatomy.ts';
import { amount, contraction, limbShape, torsoShape, type Shape, type Side } from './flex.ts';
import { drawHip } from './hip.ts';
import { drawGear, seatOf, type GearRole } from './gear.ts';
import {
	blob,
	circle,
	flesh,
	line,
	muscle as muscleShape,
	straight,
	widthAt,
	type Axis,
	type Width
} from './outline.ts';
import {
	add,
	angleOf,
	buildSkeleton,
	cycleDuration,
	LENGTH,
	polar,
	partnerOf,
	poseAt,
	type Limb,
	type Skeleton
} from './skeleton.ts';
import type { Illustration, Muscle, Point, Pose, Sex, View } from './types.ts';

export type Role = 
	| 'body'
	| 'far'
	| 'far-plate'
	| 'far-muscle'
	| 'gap'
	| 'head'
	| 'hair'
	| 'plate'
	| 'crease'
	| 'sole'
	| 'halo'
	| 'glow'
	| 'm1'
	| 'm2'
	| GearRole;
export interface Layer {
	d: string;
	role: Role;
	/** Membre que la personne n'utilise pas : dessiné en transparence. */
	faint?: boolean;
}

export interface Highlight {
	primary?: readonly Muscle[];
	secondary?: readonly Muscle[];
}

/** Du centre de la hanche au point le plus saillant de la fesse. */
const BUTTOCK: Record<Sex, number> = { homme: 11.9, neutre: 12.3, femme: 13 };

/* Membres de profil : gauche du sens de parcours = avant du corps. */
const THIGH: Width[] = [
	[0, 8.8, 9.6],
	[0.3, 9, 8.6],
	[0.65, 7.2, 6.8],
	[1, 5.6, 5.6]
];
const SHIN: Width[] = [
	[0, 5.6, 5.6],
	[0.28, 4.7, 7.4],
	[0.6, 3.9, 5],
	[0.9, 3.2, 3.4],
	[1, 3.4, 3.6]
];
/** À taille égale, la cuisse est plus forte chez la femme. */
const THIGH_SCALE: Record<Sex, number> = { homme: 1, neutre: 1.04, femme: 1.09 };
const thighOf = (sex: Sex, flat: boolean): Width[] =>
	(flat ? THIGH_FLAT : THIGH).map(([t, a, b]) => {
		const k = 1 + (THIGH_SCALE[sex] - 1) * (1 - t);
		return [t, a * k, b * k];
	});
const THIGH_FLAT: Width[] = [
	[0, 7.6, 7.2],
	[0.3, 9, 8.6],
	[0.7, 7.2, 7],
	[1, 5.4, 5.4]
];
const SHIN_FLAT: Width[] = [
	[0, 5.4, 5.4],
	[0.28, 6.6, 6.6],
	[0.65, 4.4, 4.4],
	[0.92, 3, 3],
	[1, 3.3, 3.3]
];
const ARM: Record<Sex, Width[]> = {
	homme: [
		[0, 6.6, 6.6],
		[0.35, 5.8, 5.8],
		[0.65, 5.4, 5],
		[1, 4, 4]
	],
	neutre: [
		[0, 6, 6],
		[0.35, 5.2, 5.2],
		[0.65, 4.8, 4.5],
		[1, 3.8, 3.8]
	],
	femme: [
		[0, 5.5, 5.5],
		[0.35, 4.8, 4.8],
		[0.65, 4.4, 4.1],
		[1, 3.5, 3.5]
	]
};
const FOREARM: Width[] = [
	[0, 3.8, 3.8],
	[0.28, 4.3, 4.2],
	[0.7, 3.3, 3.3],
	[1, 2.8, 2.8]
];

/* Tronc, du bassin vers le cou. De profil : droite = ventre, gauche = dos. */
const TORSO: Record<Sex, Width[]> = {
	homme: [
		[0, 10.5, 9],
		[0.18, 10, 9.2],
		[0.42, 7.6, 8.8],
		[0.72, 10.4, 11.4],
		[0.9, 9.2, 9.4],
		[1, 6.4, 6]
	],
	neutre: [
		[0, 10.8, 8.8],
		[0.18, 10, 8.8],
		[0.42, 7, 8.2],
		[0.72, 9.6, 10.6],
		[0.9, 8.6, 8.6],
		[1, 6, 5.6]
	],
	femme: [
		[0, 11.4, 8.8],
		[0.18, 10.4, 8.8],
		[0.42, 6.4, 7.6],
		[0.72, 9.8, 12.4],
		[0.9, 8.2, 8.2],
		[1, 5.4, 5]
	]
};
const TORSO_FLAT: Record<Sex, Width[]> = {
	homme: [
		[0, 14, 14],
		[0.12, 15, 15],
		[0.42, 13.2, 13.2],
		[0.72, 17.2, 17.2],
		[0.86, 19, 19],
		[0.94, 17.5, 17.5],
		[1, 11, 11]
	],
	neutre: [
		[0, 14, 14],
		[0.12, 14.9, 14.9],
		[0.42, 12, 12],
		[0.72, 15.4, 15.4],
		[0.86, 17.2, 17.2],
		[0.94, 16, 16],
		[1, 10, 10]
	],
	femme: [
		[0, 14.8, 14.8],
		[0.12, 15.6, 15.6],
		[0.42, 11, 11],
		[0.72, 14, 14],
		[0.86, 16.8, 16.8],
		[0.94, 15.8, 15.8],
		[1, 9, 9]
	]
};

const NECK_WIDTH: Record<Sex, Width[]> = {
	homme: [
		[0, 7.6, 7.6],
		[0.3, 5.9, 5.9],
		[1, 5.4, 5.4]
	],
	neutre: [
		[0, 7.2, 7.2],
		[0.3, 5.6, 5.6],
		[1, 5.1, 5.1]
	],
	femme: [
		[0, 7, 7],
		[0.3, 5.3, 5.3],
		[1, 4.8, 4.8]
	]
};

/** Tête de profil : avant, haut. */
const FACE: Point[] = [
	[0, 11.4],
	[5.6, 9.9],
	[8.5, 5.4],
	[8.9, 2],
	[8.6, 0.6],
	[10.8, -2.7],
	[8.9, -3.9],
	[9.3, -5.3],
	[8.6, -6.6],
	[8.7, -8.9],
	[6.9, -10.8],
	[2.8, -9.2],
	[-1, -7.2],
	[-5.4, -7.4],
	[-9.1, -2],
	[-9.6, 4],
	[-6.2, 9.7]
];
const HAIR: Point[] = [
	[7.6, 7.4],
	[5.8, 10.6],
	[0, 12.4],
	[-6.8, 10.6],
	[-10.4, 4],
	[-9.8, -2.4],
	[-6.4, -6.6],
	[-4.4, -5.4],
	[-3.6, -0.6],
	[-0.6, 2.4],
	[1.6, 5.6]
];
const EAR: Point[] = [
	[0.4, 1.4],
	[-1.6, 2],
	[-2.8, 0.2],
	[-2, -2.2],
	[-0.4, -3],
	[0.2, -1]
];
const symmetric = (half: Point[]): Point[] => [
	...half,
	...half.map(([x, y]): Point => [-x, y]).reverse()
];
const HEAD_FLAT = symmetric([
	[2, 11.5],
	[6.4, 9],
	[8.6, 3.4],
	[8, -3.4],
	[6, -7.8],
	[2.6, -11]
]);
const HAIR_FLAT = symmetric([
	[2, 12.4],
	[7.2, 9.8],
	[9.3, 3.4],
	[8.5, 0.4],
	[7.4, 4.2],
	[3, 7]
]);
const NAPE_FLAT = symmetric([
	[2, 12.4],
	[7.2, 9.8],
	[9.3, 3.4],
	[8.5, -3.2],
	[5, -6.6],
	[1.6, -7]
]);

function torsoAxis(s: Skeleton): Axis {
	const total = LENGTH.lowerTorso + LENGTH.upperTorso;
	const fold = LENGTH.lowerTorso / total;
	const bend = s.upperDir - s.lowerDir;
	// Courbe de Bézier qui suit bassin → taille → cou, pour un dos arrondi sans cassure.
	return (t) => {
		const reach = 0.3;
		if (Math.abs(t - fold) >= reach) {
			return t < fold
				? { point: add(s.hip, polar(s.lowerDir, t * total)), dir: s.lowerDir }
				: { point: add(s.waist, polar(s.upperDir, (t - fold) * total)), dir: s.upperDir };
		}
		const k = (t - fold + reach) / (2 * reach);
		const a = add(s.waist, polar(s.lowerDir, -reach * total));
		const c = add(s.waist, polar(s.upperDir, reach * total));
		const blend = (i: 0 | 1) =>
			(1 - k) ** 2 * a[i] + 2 * k * (1 - k) * s.waist[i] + k ** 2 * c[i];
		return { point: [blend(0), blend(1)], dir: s.lowerDir + bend * k };
	};
}

export function drawFigure(
	skeleton: Skeleton,
	sex: Sex,
	gear: Illustration['gear'] = [],
	highlight: Highlight = {},
	unused: readonly ('arm' | 'arm2' | 'leg' | 'leg2')[] = []
): Layer[] {
	const s = skeleton;
	const flat = s.view !== 'profil';
	const layers: Layer[] = [];
	let faint = false;
	const push = (role: Role, ...paths: string[]) => {
		for (const d of paths) layers.push(faint ? { d, role, faint } : { d, role });
	};
	const torso = torsoAxis(s);
	const neck = straight(s.neck, s.head);
	// Les muscles ciblés se déforment davantage, pour guider le regard.
	const gain = (muscle: Muscle) =>
		highlight.primary?.includes(muscle) ? 1.4 : highlight.secondary?.includes(muscle) ? 1.15 : 0.8;
	const trunk = torsoShape(s, (flat ? TORSO_FLAT : TORSO)[sex], gain);
	const still: Shape = { widths: NECK_WIDTH[sex], warp: (point) => point };
	const limbShapes = (limb: Limb, outer: 1 | -1) => {
		const side: Side = limb === s.arm || limb === s.leg ? 1 : 2;
		return {
			upperArm: limbShape(s, 'upperArm', ARM[sex], side, outer, gain),
			forearm: limbShape(s, 'forearm', FOREARM, side, outer, gain),
			thigh: limbShape(s, 'thigh', thighOf(sex, flat), side, outer, gain),
			shin: limbShape(s, 'shin', flat ? SHIN_FLAT : SHIN, side, outer, gain)
		};
	};
	/** 1 = muscle principal, 2 = secondaire, 0 = au repos. */
	const levelOf = (muscle: Muscle | null): 0 | 1 | 2 => {
		if (muscle && highlight.primary?.includes(muscle)) return 1;
		return muscle && highlight.secondary?.includes(muscle) ? 2 : 0;
	};
	/** Peint les muscles d'une partie du corps, halo des muscles principaux en dessous. */
	const paint = (parts: Part[], limb: Limb | null, outer: 1 | -1, near = true) => {
		const bodies = limb && limbShapes(limb, outer);
		const shapes = PLATES[s.view]
			.filter((item) => parts.includes(item.part))
			.map((item) => {
				let axis = item.part === 'neck' ? neck : torso;
				let body = item.part === 'neck' ? still : trunk;
				// Le ventre est à droite du sens bassin → cou.
				let flip: 1 | -1 = -1;
				if (limb && bodies) {
					flip = outer;
					const upper = item.part === 'upperArm' || item.part === 'thigh';
					axis = upper ? straight(limb.root, limb.mid) : straight(limb.mid, limb.end);
					body = bodies[item.part as keyof typeof bodies];
				}
				return {
					d: muscleShape(axis, body.widths, item.shape.map(body.warp), flip),
					level: levelOf(item.muscle)
				};
			});
		pushMuscles(shapes, near);
	};
	const pushMuscles = (shapes: { d: string; level: 0 | 1 | 2 }[], near: boolean) => {
		if (!near) {
			for (const { d, level } of shapes) push(level ? 'far-muscle' : 'far-plate', d);
			return;
		}
		for (const role of ['halo', 'glow'] as const) {
			for (const { d, level } of shapes) if (level === 1) push(role, d);
		}
		for (const { d, level } of shapes) push(level === 1 ? 'm1' : level === 2 ? 'm2' : 'plate', d);
	};

	/** Repère local d'une extrémité : le long de sa direction, puis à sa gauche. */
	const local = (limb: Limb) => (along: number, side: number) =>
		add(limb.end, add(polar(limb.dir, along), polar(limb.dir + 90, side)));

	const foot = (limb: Limb, near: boolean) => {
		const at = local(limb);
		const role = near ? 'plate' : 'far-plate';
		if (flat) {
			push(
				role,
				blob([at(-1.5, 3.2), at(2, 3.9), at(6, 5), at(7.4, 3.6), at(7.4, -3.6), at(6, -5), at(2, -3.9), at(-1.5, -3.2)])
			);
			push('sole', blob([at(6, 5), at(7.9, 3.8), at(7.9, -3.8), at(6, -5), at(6.8, 0)], 0.5));
			return;
		}
		push(
			role,
			blob([at(-3.8, 2.4), at(-5.6, -2), at(-5.8, -6), at(6, -6.2), at(20, -6.2), at(19.6, -3.8), at(14, -1.8), at(8, 1), at(3.9, 3.6)], 0.85)
		);
		push(near ? 'sole' : 'far-plate', blob([at(-6.2, -5.4), at(-5.6, -7.8), at(5, -7.7), at(18.2, -7.8), at(21, -6.2), at(20.2, -5.2), at(6, -5.8)], 0.6));
		if (near) push('crease', line(at(5.6, 1.6), at(7.6, -0.8)), line(at(8.4, 0.2), at(10.2, -2)));
	};
	const hand = (limb: Limb, near: boolean) => {
		const at = local(limb);
		const role = near ? 'plate' : 'far-plate';
		if (limb.open) {
			push(role, blob([at(-0.6, 2.6), at(4, 3), at(9, 1), at(14.4, -0.8), at(14.6, -2.2), at(7, -2.8), at(-0.4, -2.8)], 0.8));
			push(role, blob([at(1.6, 1.2), at(4.4, 2.6), at(8.6, 0), at(8, -1.4), at(4, -0.8)], 0.9));
			return;
		}
		push(role, blob([at(-0.4, 2.8), at(2.4, 3.8), at(6.6, 4.2), at(9.8, 3), at(10.4, 0), at(9.6, -3), at(6.4, -4), at(2.4, -3.5), at(-0.4, -2.8)], 0.85));
		if (near) {
			push('crease', ...[-1.7, 0.3, 2.2].map((side) => line(at(7, side), at(10, side * 0.9))));
			push(role, blob([at(1.8, 0.4), at(4, 2.6), at(7, 2.4), at(7.4, 0.8), at(4.8, 0)], 0.9));
		}
	};

	const leg = (limb: Limb, near: boolean, outer: 1 | -1) => {
		faint = unused.includes(limb === s.leg ? 'leg' : 'leg2');
		const role = near ? 'body' : 'far';
		const thigh = straight(limb.root, limb.mid);
		const shin = straight(limb.mid, limb.end);
		const body = limbShapes(limb, outer);
		if (near && !flat) {
			push('gap', flesh(thigh, body.thigh.widths, 0.4), flesh(shin, body.shin.widths));
		}
		push(role, flesh(thigh, body.thigh.widths), flesh(shin, body.shin.widths));
		paint(['thigh', 'shin'], limb, outer, near);
		foot(limb, near);
		faint = false;
	};
	const arm = (limb: Limb, near: boolean, outer: 1 | -1) => {
		faint = unused.includes(limb === s.arm ? 'arm' : 'arm2');
		const role = near ? 'body' : 'far';
		const upper = straight(limb.root, limb.mid);
		const fore = straight(limb.mid, limb.end);
		const body = limbShapes(limb, outer);
		if (near) push('gap', flesh(upper, body.upperArm.widths, 0.25), flesh(fore, body.forearm.widths));
		push(role, flesh(upper, body.upperArm.widths), flesh(fore, body.forearm.widths));
		paint(['upperArm', 'forearm'], limb, outer, near);
		hand(limb, near);
		faint = false;
	};
	const head = () => {
		const at = ([forward, up]: Point) =>
			add(s.head, add(polar(s.headDir - 90, forward), polar(s.headDir, up)));
		push('body', flesh(neck, NECK_WIDTH[sex]));
		paint(['neck'], null, 1);
		if (sex === 'femme') push('hair', circle(at(flat ? [0, 14] : [-9.4, 9.4]), 4.4));
		push('head', blob((flat ? HEAD_FLAT : FACE).map(at)));
		if (sex !== 'neutre' || s.view === 'dos') {
			push('hair', blob((s.view === 'profil' ? HAIR : s.view === 'dos' ? NAPE_FLAT : HAIR_FLAT).map(at)));
		}
		if (!flat) push('head', blob(EAR.map(at)));
	};

	const shapes = gear.flatMap((item) => drawGear(item, s));
	for (const shape of shapes) if (shape.depth === 'back') push(shape.role, shape.d);
	if (!flat) {
		arm(s.arm2, false, 1);
		leg(s.leg2, false, 1);
	} else {
		leg(s.leg2, true, -1);
		leg(s.leg, true, 1);
	}
	push('body', flesh(torso, trunk.widths, 0, 14, flat ? [5, 1.5] : [8, 2.5]));
	head();
	paint(['torso'], null, 1);
	if (flat) {
		paint(['pelvis'], null, 1);
	} else {
		leg(s.leg, true, 1);
		const swell = amount(contraction(s, 'fessiers', 1), 0.1) * gain('fessiers');
		const hip = drawHip(s, BUTTOCK[sex] * (1 + swell), seatOf(gear, s));
		pushMuscles(
			hip.map(({ muscle, d }) => ({ d, level: levelOf(muscle) })),
			true
		);
	}
	if (flat) arm(s.arm2, true, -1);
	for (const shape of shapes) if (shape.depth === 'under-arm') push(shape.role, shape.d);
	arm(s.arm, true, 1);
	for (const shape of shapes) if (shape.depth === 'front') push(shape.role, shape.d);
	return layers;
}

/** Position verticale du point le plus bas du corps : négative si le corps traverse le sol. */
export function lowestPoint(s: Skeleton): number {
	const points = [s.leg, s.leg2].flatMap((limb) =>
		s.view === 'profil'
			? [
					limb.mid[1] - 5.6,
					...[
						[-5, -7.6],
						[18.2, -7.8]
					].map(
						([f, u]) => limb.end[1] + polar(limb.dir, f!)[1] + polar(limb.dir + 90, u!)[1]
					)
				]
			: [limb.end[1] + polar(limb.dir, 7.9)[1]]
	);
	const hands = [s.arm, s.arm2].map((limb) => Math.min(limb.mid[1], limb.end[1]) - 2.8);
	return Math.min(...points, ...hands, s.hip[1] - widthAt(THIGH, 0).right);
}

export interface Frame {
	x: number;
	y: number;
	size: number;
}

/** Abscisses et hauteurs occupées pendant tout le mouvement, matériel compris. */
function boundsOf(illustration: Illustration): { xs: number[]; ys: number[] } {
	const xs: number[] = [];
	const ys: number[] = [0];
	const total = cycleDuration(illustration);
	const poses: Pose[] = Array.from({ length: 12 }, (_, i) =>
		poseAt(illustration, (total * i) / 12)
	);
	for (const pose of [...poses, ...illustration.poses]) {
		const s = buildSkeleton(pose, illustration.view, 'homme');
		const ends = [s.leg, s.leg2].map((l) => add(l.end, polar(l.dir, illustration.view === 'profil' ? 15 : 3)));
		for (const p of [s.head, s.hip, s.neck, ...[s.arm, s.arm2, s.leg, s.leg2].flatMap((l) => [l.mid, l.end, l.grip]), ...ends]) {
			xs.push(p[0]);
			ys.push(p[1]);
		}
		ys.push(s.head[1] + 6);
		// La boule prolonge le bras : levée, elle dépasse la main.
		if (illustration.gear?.some(({ type }) => type === 'kettlebell')) {
			const [x, y] = add(s.arm.grip, polar(s.arm.dir, 12));
			xs.push(x);
			ys.push(y);
		}
		// Un sac tenu par les côtés aussi.
		if (illustration.gear?.some((item) => item.type === 'sac' && item.at === 'mains')) {
			const [x, y] = add(s.arm.grip, polar(angleOf(s.arm.mid, s.arm.grip), 24));
			xs.push(x);
			ys.push(y);
		}
	}
	for (const item of illustration.gear ?? []) {
		if ('from' in item && item.type !== 'elastique') xs.push(item.from, item.to);
		if (item.type === 'rameur') xs.push(-60, 112);
		if (item.type === 'mur') xs.push(item.x + item.side * 4);
		if (item.type === 'elastique' && typeof item.from !== 'string') {
			xs.push(item.from[0]);
			ys.push(item.from[1]);
		}
		if (item.type === 'poulie') {
			xs.push(item.mast - 8, item.mast + 8, item.pulley[0]);
			ys.push(item.pulley[1] + 4);
		}
		if (item.type === 'levier') {
			xs.push(item.pivot[0]);
			ys.push(item.pivot[1]);
		}
		if (item.type === 'presse') xs.push(122);
		if (item.type === 'velo') xs.push(item.crank[0] - 40, item.crank[0] + 48);
		if (item.type === 'elliptique') xs.push(-82, 76);
		if (item.type === 'batons') xs.push(-62);
		if (item.type === 'pente') xs.push(-56, 56);
		if (item.type === 'chien') xs.push(128);
		if (item.type === 'chaise') xs.push(item.x - 14, item.x + 16);
		if (item.type === 'fauteuil') xs.push(item.x - 36, item.x + (illustration.view === 'profil' ? 52 : 36));
		if (item.type === 'deambulateur') xs.push(50);
	}
	return { xs, ys };
}

/** Cadre carré qui contient tout le mouvement, des deux personnes s'il y en a deux, avec le sol en bas. */
export function frameOf(illustration: Illustration): Frame {
	const { xs, ys } = boundsOf(illustration);
	const { partner } = illustration;
	if (partner) {
		const other = boundsOf(partnerOf(illustration)!);
		xs.push(...other.xs.map((x) => partner.at + (partner.mirror ? -x : x)));
		ys.push(...other.ys);
	}
	const pad = 14;
	const [x0, x1] = [Math.min(...xs) - pad, Math.max(...xs) + pad];
	const top = Math.max(...ys) + pad;
	const below = 12;
	const size = Math.max(x1 - x0, top + below, 150);
	return { x: (x0 + x1) / 2 - size / 2, y: -(size - below - Math.max(0, (size - below - top) / 2)), size };
}
