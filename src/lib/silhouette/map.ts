import type { Joint, Side } from '../engine/types.ts';
import { isPaired } from '../engine/types.ts';
import { buildSkeleton } from './skeleton.ts';
import type { Frame } from './render.ts';
import type { Point, Pose, Sex } from './types.ts';

/** Corps debout, bras écartés : sert à la carte des muscles et à celle des articulations. */
export const MAP_POSE: Pose = {
	hip: [0, 92.4],
	torso: 90,
	arm: { a: [-66, -62] },
	leg: { to: [15, 8], end: -80 }
};
export const MAP_FRAME: Frame = { x: -92, y: -182, size: 184 };

/** Articulations placées sur la carte vue de dos, en % du cadre. */
export function jointSpots(sex: Sex): { joint: Joint; side?: Side; left: number; top: number }[] {
	const s = buildSkeleton(MAP_POSE, 'dos', sex);
	const spots: [Joint, Point][] = [
		['cervicales', [s.neck[0], s.neck[1] + 4]],
		['lombaires', [s.waist[0], s.waist[1] - 5]],
		['hernie', [s.hip[0], s.hip[1] + 7]],
		...[s.arm, s.arm2].flatMap((arm): [Joint, Point][] => [
			['epaule', arm.root],
			['coude', arm.mid],
			['poignet', arm.end]
		]),
		...[s.leg, s.leg2].flatMap((leg): [Joint, Point][] => [
			['hanche', [leg.root[0] * 1.35, leg.root[1]]],
			['genou', leg.mid],
			['cheville', leg.end]
		])
	];
	return spots.map(([joint, [x, y]]) => ({
		joint,
		// Vu de dos, la gauche du dessin est la gauche de la personne.
		...(isPaired(joint) ? { side: x < 0 ? ('gauche' as const) : ('droite' as const) } : {}),
		left: ((x - MAP_FRAME.x) / MAP_FRAME.size) * 100,
		top: ((-y - MAP_FRAME.y) / MAP_FRAME.size) * 100
	}));
}
