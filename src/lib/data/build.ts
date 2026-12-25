import type { Beat, Illustration, LimbPose, Point, Pose } from '../silhouette/types.ts';
import type { Exercise } from './types.ts';

type Defaults = Pick<Exercise, 'category' | 'places' | 'posture'> & Partial<Exercise>;
/** Ce qu'il reste à dire : le mouvement aussi, si la famille n'en a pas un commun. */
type Given<D> = Partial<Exercise> &
	Pick<Exercise, 'primary' | 'secondary' | 'illustration'> &
	(D extends { pattern: Exercise['pattern'] } ? unknown : Pick<Exercise, 'pattern'>);

/** Complète un exercice avec les valeurs les plus courantes de sa catégorie. */
export const maker =
	<const D extends Defaults>(defaults: D) =>
	(id: string, given: Given<D>): Exercise =>
		({
			equipment: [],
			props: [],
			minAge: 13,
			impact: 'faible',
			intensity: 'moderee',
			strains: [],
			level: 1,
			discreet: false,
			measure: 'repetitions',
			unilateral: false,
			...defaults,
			...given,
			id
		}) as Exercise;

/** Pied à plat à l'abscisse `x`. */
export const foot = (x = 0): LimbPose => ({ to: [x, 8], end: 0 });
export const hang: LimbPose = { a: [-86, -82] };
/**
 * Jambe vue de face, pied en `to`. Quand le bassin descend, la cuisse vient vers le spectateur :
 * les segments raccourcissent au lieu de s'écarter. `open` laisse le genou sortir sur le côté.
 */
export function frontLeg(hip: Point, to: Point, side: 1 | -1 = 1, open = 1.012): LimbPose {
	const reach = Math.hypot(hip[0] + side * 8.5 - to[0], hip[1] - to[1]);
	const k = Math.min(1, (reach * open) / 85);
	return { to, end: side === 1 ? -80 : -100, scale: [k, k] };
}
/** Debout, de profil. */
export const stand = (arm: LimbPose = hang, more: Partial<Pose> = {}): Pose => ({
	hip: [-1, 92],
	torso: 88,
	arm,
	leg: foot(),
	...more
});
/** Debout, de face ou de dos. */
export const upright = (arm: LimbPose, more: Partial<Pose> = {}): Pose => ({
	hip: [0, 92.6],
	torso: 90,
	arm,
	leg: { to: [12, 8], end: -80 },
	...more
});

const sitting: LimbPose = { a: [-3, -90], end: 0 };
/** Assis de profil, sur une chaise en x = 0 à 43 cm de haut. */
export const seated = (arm: LimbPose, more: Partial<Pose> = {}): Pose => ({
	hip: [0, 52],
	torso: 90,
	arm,
	leg: sitting,
	...more
});
/** Assis de face ou de dos : la cuisse vient vers le spectateur, on n'en voit que le bout. */
export const seatedFront = (arm: LimbPose, more: Partial<Pose> = {}): Pose => ({
	hip: [0, 52],
	torso: 90,
	arm,
	leg: { to: [14, 8], end: -80, scale: [0.16, 1] },
	...more
});
export const chair = { type: 'chaise', x: 0, y: 43 } as const;

/** Aller de la pose 0 à la pose 1, puis retour. */
export const reps = (go: number, back: number, holdEnd = 0.4, holdStart = 0.5): Beat[] => [
	{ pose: 1, move: go, hold: holdEnd },
	{ pose: 0, move: back, hold: holdStart }
];
/** Installation, puis position tenue. */
export const held = (seconds = 4): Beat[] => reps(1.6, 1.6, seconds, 0.8);
/** Poses enchaînées en boucle, sans pause. */
export const loop = (count: number, seconds: number): Beat[] =>
	Array.from({ length: count }, (_, i) => ({ pose: (i + 1) % count, move: seconds }));

export const profil = (poses: Pose[], cycle: Beat[], more: Partial<Illustration> = {}): Illustration => ({
	view: 'profil',
	poses,
	cycle,
	...more
});
export const face = (poses: Pose[], cycle: Beat[], more: Partial<Illustration> = {}): Illustration => ({
	view: 'face',
	poses,
	cycle,
	...more
});
export const dos = (poses: Pose[], cycle: Beat[], more: Partial<Illustration> = {}): Illustration => ({
	view: 'dos',
	poses,
	cycle,
	...more
});

/** Marche de profil : appui, passage, puis l'autre côté. */
export function walk(arms: [LimbPose, LimbPose], seconds = 0.34): Illustration {
	const front: LimbPose = { to: [26, 9], end: 14 };
	const behind: LimbPose = { to: [-30, 17], end: -36 };
	const under: LimbPose = { to: [-2, 8], end: 0 };
	const swing: LimbPose = { to: [-8, 21], end: -20 };
	const [forward, backward] = arms;
	const still: LimbPose =
		'a' in forward && 'a' in backward
			? { a: [(forward.a[0] + backward.a[0]) / 2, (forward.a[1] + backward.a[1]) / 2], end: forward.end }
			: forward;
	const at = (hip: Point, arm: LimbPose, arm2: LimbPose, leg: LimbPose, leg2: LimbPose): Pose => ({
		hip,
		torso: 86,
		arm,
		arm2,
		leg,
		leg2
	});
	return profil(
		[
			at([0, 88], backward, forward, front, behind),
			at([0, 91.5], still, still, under, swing),
			at([0, 88], forward, backward, behind, front),
			at([0, 91.5], still, still, swing, under)
		],
		loop(4, seconds),
		{ flow: true }
	);
}
