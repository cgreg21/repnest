import type { Illustration, LimbPose, LimbTarget, Point, Pose, Sex, View } from './types.ts';

/** Longueurs communes à toutes les silhouettes : une pose reste valable quel que soit le corps. */
export const LENGTH = {
	lowerTorso: 22,
	upperTorso: 30,
	shoulder: 24,
	neck: 17,
	upperArm: 30,
	forearm: 26,
	grip: 7,
	thigh: 43,
	shin: 42,
	foot: 19
} as const;

export const BUILD: Record<Sex, { shoulder: number; hip: number }> = {
	femme: { shoulder: 16.8, hip: 9 },
	homme: { shoulder: 18, hip: 8 },
	neutre: { shoulder: 16.5, hip: 8.5 }
};

export interface Limb {
	root: Point;
	mid: Point;
	end: Point;
	/** Direction de la main ou du pied. */
	dir: number;
	/** Centre de la prise ; égal à `end` pour une jambe. */
	grip: Point;
	/** Main ouverte (appui) ou fermée (prise). */
	open: boolean;
}

export interface Skeleton {
	view: View;
	hip: Point;
	waist: Point;
	shoulder: Point;
	neck: Point;
	head: Point;
	lowerDir: number;
	upperDir: number;
	headDir: number;
	arm: Limb;
	arm2: Limb;
	leg: Limb;
	leg2: Limb;
	/** Distance manquante pour atteindre une cible, 0 si tout est atteignable. */
	miss: number;
}

const RAD = Math.PI / 180;
export const polar = (angle: number, length: number): Point => [
	Math.cos(angle * RAD) * length,
	Math.sin(angle * RAD) * length
];
export const add = (a: Point, b: Point): Point => [a[0] + b[0], a[1] + b[1]];
export const angleOf = (a: Point, b: Point) => Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD;
const distance = (a: Point, b: Point) => Math.hypot(b[0] - a[0], b[1] - a[1]);

const isTarget = (limb: LimbPose): limb is LimbTarget => 'to' in limb;

export function mirrorLimb(limb: LimbPose, bend: 1 | -1): LimbPose {
	const end = limb.end === undefined ? undefined : 180 - limb.end;
	if (!isTarget(limb)) return { a: [180 - limb.a[0], 180 - limb.a[1]], end };
	return { ...limb, to: [-limb.to[0], limb.to[1]], bend: -(limb.bend ?? bend) as 1 | -1, end };
}

function solve(
	root: Point,
	limb: LimbPose,
	kind: 'arm' | 'leg',
	bend: 1 | -1
): { limb: Limb; miss: number } {
	const open = kind === 'arm' && limb.end !== undefined;
	const grip = kind === 'arm' && !open ? LENGTH.grip : 0;
	const upper = kind === 'arm' ? LENGTH.upperArm : LENGTH.thigh;
	const lower = kind === 'arm' ? LENGTH.forearm : LENGTH.shin;
	let mid: Point;
	let lowerDir: number;
	let lowerScale = 1;
	let miss = 0;
	if (isTarget(limb)) {
		const a = upper * (limb.scale?.[0] ?? 1);
		lowerScale = limb.scale?.[1] ?? 1;
		const b = lower * lowerScale + grip;
		const wanted = distance(root, limb.to);
		const d = Math.min(Math.max(wanted, Math.abs(a - b) + 0.01), a + b - 0.01);
		miss = Math.abs(wanted - d);
		const along = (a * a - b * b + d * d) / (2 * d);
		const side = Math.sqrt(Math.max(0, a * a - along * along)) * (limb.bend ?? bend);
		const dir = angleOf(root, limb.to);
		mid = add(add(root, polar(dir, along)), polar(dir + 90, side));
		lowerDir = angleOf(mid, limb.to);
	} else {
		mid = add(root, polar(limb.a[0], upper));
		lowerDir = limb.a[1];
	}
	const end = add(mid, polar(lowerDir, lower * lowerScale));
	const dir = limb.end ?? (kind === 'arm' ? lowerDir : 0);
	return {
		limb: { root, mid, end, dir, grip: grip ? add(end, polar(lowerDir, grip)) : end, open },
		miss
	};
}

export function buildSkeleton(pose: Pose, view: View, sex: Sex): Skeleton {
	const flat = view !== 'profil';
	const lowerDir = pose.torso;
	const upperDir = pose.torso + (pose.curve ?? 0);
	const headDir = upperDir + (pose.head ?? 0);
	const waist = add(pose.hip, polar(lowerDir, LENGTH.lowerTorso));
	const shoulder = add(waist, polar(upperDir, LENGTH.shoulder));
	const neck = add(waist, polar(upperDir, LENGTH.upperTorso));
	const head = add(
		add(neck, polar(headDir, LENGTH.neck)),
		polar(headDir - 90, flat ? 0 : 2.5)
	);
	const { shoulder: sw, hip: hw } = flat ? BUILD[sex] : { shoulder: 0, hip: 0 };
	const at = (origin: Point, dir: number, offset: number) => add(origin, polar(dir - 90, offset));

	const arm2 = pose.arm2 ?? (flat ? mirrorLimb(pose.arm, -1) : pose.arm);
	const leg2 = pose.leg2 ?? (flat ? mirrorLimb(pose.leg, 1) : pose.leg);
	// De face, l'épaule monte et se rapproche du cou quand le bras se lève.
	const shoulderAt = (side: 1 | -1, limb: LimbPose): Point => {
		const root = at(shoulder, upperDir, side * sw);
		if (!flat) return root;
		const dir = isTarget(limb) ? angleOf(root, limb.to) : limb.a[0];
		const lift = Math.max(0, Math.cos((dir - upperDir) * RAD));
		return add(at(shoulder, upperDir, side * (sw - 3.5 * lift)), polar(upperDir, 4 * lift));
	};
	const arm = solve(shoulderAt(1, pose.arm), pose.arm, 'arm', -1);
	const otherArm = solve(shoulderAt(-1, arm2), arm2, 'arm', flat ? 1 : -1);
	const leg = solve(at(pose.hip, lowerDir, hw), pose.leg, 'leg', 1);
	const otherLeg = solve(at(pose.hip, lowerDir, -hw), leg2, 'leg', flat ? -1 : 1);

	return {
		view,
		hip: pose.hip,
		waist,
		shoulder,
		neck,
		head,
		lowerDir,
		upperDir,
		headDir,
		arm: arm.limb,
		arm2: otherArm.limb,
		leg: leg.limb,
		leg2: otherLeg.limb,
		miss: Math.max(arm.miss, otherArm.miss, leg.miss, otherLeg.miss)
	};
}

const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const mixPoint = (a: Point, b: Point, k: number): Point => [mix(a[0], b[0], k), mix(a[1], b[1], k)];

function mixLimb(a: LimbPose, b: LimbPose, k: number): LimbPose {
	const end =
		a.end === undefined || b.end === undefined
			? (k < 0.5 ? a : b).end
			: mix(a.end, b.end, k);
	if (isTarget(a) && isTarget(b)) {
		return {
			to: mixPoint(a.to, b.to, k),
			bend: (k < 0.5 ? a : b).bend,
			scale: mixPoint(a.scale ?? [1, 1], b.scale ?? [1, 1], k),
			end
		};
	}
	if (!isTarget(a) && !isTarget(b)) return { a: mixPoint(a.a, b.a, k), end };
	throw new Error('Un membre doit être décrit de la même façon dans toutes les poses');
}

export function mixPose(a: Pose, b: Pose, k: number): Pose {
	return {
		hip: mixPoint(a.hip, b.hip, k),
		torso: mix(a.torso, b.torso, k),
		curve: mix(a.curve ?? 0, b.curve ?? 0, k),
		head: mix(a.head ?? 0, b.head ?? 0, k),
		arm: mixLimb(a.arm, b.arm, k),
		leg: mixLimb(a.leg, b.leg, k),
		arm2: a.arm2 || b.arm2 ? mixLimb(a.arm2 ?? a.arm, b.arm2 ?? b.arm, k) : undefined,
		leg2: a.leg2 || b.leg2 ? mixLimb(a.leg2 ?? a.leg, b.leg2 ?? b.leg, k) : undefined
	};
}

/** Pose la plus éloignée du départ : c'est elle qui montre l'arrivée du mouvement. */
export function endPose({ poses, view }: Illustration): number {
	const joints = poses.map((pose) => {
		const s = buildSkeleton(pose, view, 'neutre');
		return [s.hip, s.head, ...[s.arm, s.arm2, s.leg, s.leg2].flatMap((l) => [l.mid, l.end, add(l.end, polar(l.dir, 12))])];
	});
	const gaps = joints.map((points) =>
		points.reduce((total, point, i) => total + distance(point, joints[0]![i]!), 0)
	);
	return gaps.indexOf(Math.max(...gaps));
}

export const cycleDuration = ({ cycle }: Illustration) =>
	cycle.reduce((total, beat) => total + beat.move + (beat.hold ?? 0), 0);

/** La seconde personne, vue comme une illustration à part, dans son propre repère. */
export const partnerOf = ({ view, poses, cycle, flow, partner }: Illustration): Illustration | undefined =>
	partner && { view, cycle, flow, gear: partner.gear, poses: poses.map((_, i) => partner.poses[i] ?? partner.poses[0]!) };

/** Pose à l'instant `time` (secondes) du mouvement, qui tourne en boucle. */
export function poseAt(illustration: Illustration, time: number): Pose {
	const { poses, cycle } = illustration;
	let rest = time % cycleDuration(illustration);
	let from = poses[cycle.at(-1)!.pose]!;
	for (const beat of cycle) {
		const to = poses[beat.pose]!;
		if (rest < beat.move) {
			const k = rest / beat.move;
			return mixPose(from, to, illustration.flow ? k : 0.5 - Math.cos(k * Math.PI) / 2);
		}
		rest -= beat.move;
		if (rest <= (beat.hold ?? 0)) return to;
		rest -= beat.hold ?? 0;
		from = to;
	}
	return from;
}
