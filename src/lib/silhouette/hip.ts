import { blob } from './outline.ts';
import { add, angleOf, polar, type Skeleton } from './skeleton.ts';
import type { Muscle, Point } from './types.ts';

/**
 * Hanche de profil. Les fessiers relient le bassin au fémur : leur contour dépend des deux
 * segments, donc il ne peut pas être décrit sur un seul comme les autres muscles.
 *
 * Les cotes, en cm depuis le centre de la hanche, viennent d'attaches et de mesures publiées :
 * voir docs/anatomie.md.
 *
 * @param depth distance du centre de la hanche au point le plus saillant de la fesse
 * @param seat hauteur du siège ou du sol : la fesse s'y écrase au lieu de le traverser
 */
export function drawHip(
	s: Skeleton,
	depth: number,
	seat = 0
): { muscle: Muscle; d: string }[] {
	const up = s.lowerDir;
	const down = angleOf(s.leg.root, s.leg.mid);
	const pelvisBack = up + 90;
	const thighBack = down - 90;
	/** Flexion de la hanche : angle entre l'arrière du bassin et l'arrière de la cuisse. */
	const flexion = ((((thighBack - pelvisBack) % 360) + 540) % 360) - 180;
	/** Point fixé au bassin : hauteur, puis distance vers l'arrière. */
	const pelvis = (height: number, back: number): Point =>
		add(s.hip, add(polar(up, height), polar(pelvisBack, back)));
	/** Point fixé au fémur : distance vers le genou, puis vers l'arrière. */
	const thigh = (along: number, back: number): Point =>
		add(s.hip, add(polar(down, along), polar(thighBack, back)));

	// Galbe : un arc du sacrum au pli fessier, qui s'ouvre avec la flexion de la hanche.
	const from = pelvisBack - 24;
	const to = pelvisBack + flexion + 30;
	const bulge = [0, 0.25, 0.5, 0.75, 1].map((k) =>
		add(s.hip, polar(from + (to - from) * k, depth * (0.93 + 0.07 * Math.sin(Math.PI * k))))
	);
	const maximus = [
		// Crête iliaque postérieure, puis sacrum.
		pelvis(12, 3.6),
		pelvis(10.4, 7.6),
		...bulge,
		// Bord inférieur, oblique vers la tubérosité glutéale du fémur (6 à 14 cm).
		thigh(10.6, 5),
		thigh(13.7, 0.8),
		thigh(10, -0.4),
		thigh(5.5, 0.9),
		// Bord antérieur, juste derrière le grand trochanter.
		add(pelvis(1, 0.7), polar(thighBack, 0.7)),
		pelvis(6.5, 2.2)
	].map(([x, y]): Point => [x, Math.max(y, seat + 0.4)]);
	const medius = [
		// Éventail sous la crête iliaque...
		pelvis(11.6, 3.4),
		pelvis(13.4, 0.6),
		pelvis(12.6, -2.8),
		pelvis(9.4, -4.6),
		// ... qui converge sur le grand trochanter, 1 cm sous le centre de la hanche.
		pelvis(4, -2.2),
		thigh(1.4, -0.4),
		thigh(1.4, 1.6),
		pelvis(5.6, 1.8)
	];
	// Tenseur du fascia lata : de l'épine iliaque à l'avant de la cuisse.
	// Un fuseau autour de sa ligne d'action : il raccourcit avec la flexion sans se replier.
	const [origin, end] = [pelvis(8.6, -5.4), thigh(10.6, -3.6)];
	const action = angleOf(origin, end);
	const length = Math.hypot(end[0] - origin[0], end[1] - origin[1]);
	const spindle = (t: number, side: number): Point =>
		add(origin, add(polar(action, length * t), polar(action + 90, side)));
	const tensor = [
		spindle(0, 0.9),
		spindle(0.45, 1.5),
		spindle(1, 0.3),
		spindle(1, -0.3),
		spindle(0.45, -1.5),
		spindle(0, -0.9)
	];
	return [
		{ muscle: 'abducteurs', d: blob(tensor, 0.9) },
		{ muscle: 'abducteurs', d: blob(medius, 0.85) },
		{ muscle: 'fessiers', d: blob(maximus) }
	];
}
