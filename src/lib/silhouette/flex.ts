import type { Part } from './anatomy.ts';
import { widthAt, type Widths } from './outline.ts';
import { angleOf, LENGTH, type Limb, type Skeleton } from './skeleton.ts';
import type { Muscle, Point } from './types.ts';

/**
 * Déformation des muscles pendant le mouvement.
 *
 * Contraction : 1 = muscle raccourci (il gonfle et se ramasse), -1 = muscle étiré (il s'affine).
 * Elle décrit la longueur du muscle, pas l'effort : en bas d'un squat, les quadriceps
 * travaillent beaucoup mais sont étirés.
 */
export type Side = 1 | 2;

const clamp = (value: number, low = -1, high = 1) => Math.min(high, Math.max(low, value));
/** Angle signé de `from` vers `to`, entre -180 et 180. */
const turn = (from: number, to: number) => ((((to - from) % 360) + 540) % 360) - 180;
const upperDir = (limb: Limb) => angleOf(limb.root, limb.mid);
const lowerDir = (limb: Limb) => angleOf(limb.mid, limb.end);
/** 0 = membre tendu. */
const bend = (limb: Limb) => Math.abs(turn(upperDir(limb), lowerDir(limb)));

/** De face, une cuisse raccourcie vient vers le spectateur : le genou est plié sans que ça se voie. */
function hidden(leg: Limb): number {
	const seen = Math.hypot(leg.mid[0] - leg.root[0], leg.mid[1] - leg.root[1]) / LENGTH.thigh;
	return (2 * Math.acos(Math.min(1, seen)) * 180) / Math.PI;
}

/** Écart du bras par rapport au bras pendant le long du corps : 90 = horizontal, 180 = levé. */
function raise(s: Skeleton, side: Side): number {
	const angle = turn(s.upperDir + 180, upperDir(side === 1 ? s.arm : s.arm2));
	if (s.view !== 'profil') return Math.abs(angle);
	// Un bras passé derrière la tête reste « levé » : sans cela, l'angle sauterait de 180 à -180.
	return angle < -90 ? angle + 360 : angle;
}
/** Vaut `down` bras le long du corps, `front` bras devant, et reste continu sur un tour complet. */
const wheel = (lift: number, down: number, front: number) =>
	clamp(down * Math.cos((lift * Math.PI) / 180) + front * Math.sin((lift * Math.PI) / 180));
/** De face, les deux mains portées d'un côté montrent la rotation du buste. */
const twist = (s: Skeleton) =>
	clamp(((s.arm.end[0] + s.arm2.end[0]) / 2 - s.shoulder[0]) / 32);

export function contraction(s: Skeleton, muscle: Muscle, side: Side): number {
	const profile = s.view === 'profil';
	const arm = side === 1 ? s.arm : s.arm2;
	const leg = side === 1 ? s.leg : s.leg2;
	const elbow = bend(arm);
	const knee = bend(leg) + (profile ? 0 : hidden(leg));
	const lift = raise(s, side);
	const hip = profile ? turn(s.lowerDir + 180, upperDir(leg)) : 0;
	const curl = -turn(s.lowerDir, s.upperDir);
	/** Écart de la cuisse par rapport à l'axe du corps, de face. */
	const spread = Math.abs(turn(s.lowerDir + 180, upperDir(leg)));
	switch (muscle) {
		case 'biceps':
			return clamp(elbow / 60 - 0.6);
		case 'triceps':
			return clamp(0.8 - elbow / 55);
		case 'avant-bras':
			return clamp(elbow / 90 - 0.2);
		case 'deltoides':
			return clamp(Math.abs(lift) / 55 - 0.6);
		case 'pectoraux':
			return profile ? clamp(1 - Math.abs(lift - 90) / 60) : clamp(0.4 - lift / 90);
		case 'dorsaux':
			return profile ? wheel(lift, 0.9, -0.6) : clamp(1.1 - lift / 65);
		case 'trapezes':
			return profile ? wheel(lift, 0.8, -0.5) : clamp(s.view === 'dos' ? 1 - lift / 80 : lift / 70 - 0.4);
		case 'obliques':
			if (!profile) return clamp((side === 1 ? 1 : -1) * (curl / 30 + twist(s)));
			return clamp(curl / 90 + hip / 90 - 0.2);
		case 'abdominaux':
			return clamp(curl / 45 + (profile ? hip / 160 : 0));
		case 'lombaires':
			return clamp(-curl / 30 + (profile ? 0.5 - hip / 90 : 0));
		case 'fessiers':
			return clamp(0.8 - hip / 65);
		case 'quadriceps':
			return clamp(0.8 - knee / 55);
		case 'ischios':
			return clamp(0.4 + knee / 70 - hip / 70);
		case 'adducteurs':
			return clamp(0.7 - spread / 20);
		case 'abducteurs':
			return clamp(spread / 15 - 0.5);
		case 'mollets':
			// De profil : pointe de pied tendue. De face : talon décollé du sol.
			return profile
				? clamp((90 - turn(lowerDir(leg), leg.dir)) / 35)
				: clamp((leg.end[1] - 8) / 4 - 0.3);
	}
}

interface Swell {
	/** Côté gonflé : 1 = gauche du sens de parcours, -1 = droite, 0 = les deux. */
	side: 1 | -1 | 0;
	at: number;
	spread: number;
	amount: number;
}

export interface Shape {
	widths: Widths;
	/** Déplace un point [t, s] d'un muscle ; s > 0 = avant, ou extérieur de face. */
	warp: (point: Point) => Point;
}

type Gain = (muscle: Muscle) => number;

function swollen(base: Widths, swells: Swell[]): Widths {
	return (t) => {
		const { left, right } = widthAt(base, t);
		const factor = (side: 1 | -1) =>
			clamp(
				swells.reduce(
					(sum, item) =>
						item.side === -side
							? sum
							: sum + item.amount * Math.exp(-(((t - item.at) / item.spread) ** 2)),
					1
				),
				0.72,
				1.5
			);
		return { left: left * factor(1), right: right * factor(-1) };
	};
}

/** Un muscle étiré s'affine moins qu'un muscle contracté ne gonfle. */
export const amount = (c: number, size: number) => c * size * (c < 0 ? 0.6 : 1);

export function limbShape(
	s: Skeleton,
	part: Exclude<Part, 'torso' | 'pelvis' | 'neck'>,
	base: Widths,
	side: Side,
	outer: 1 | -1,
	gain: Gain
): Shape {
	const c = (muscle: Muscle, size: number) =>
		amount(contraction(s, muscle, side), size) * gain(muscle);
	const profile = s.view === 'profil';
	// [avant ou extérieur, arrière ou intérieur], position du ventre du muscle, extras.
	let front: number;
	let back: number;
	let at: number;
	const extra: Swell[] = [];
	switch (part) {
		case 'upperArm':
			[front, back] = profile
				? [c('biceps', 0.36), c('triceps', 0.28)]
				: s.view === 'face'
					? [c('triceps', 0.24), c('biceps', 0.36)]
					: [c('triceps', 0.26), c('triceps', 0.26)];
			at = 0.62;
			extra.push({ side: 0, at: 0.08, spread: 0.24, amount: c('deltoides', 0.2) });
			break;
		case 'forearm':
			front = back = c('avant-bras', 0.2);
			at = 0.26;
			break;
		case 'thigh':
			[front, back] = profile
				? [c('quadriceps', 0.22), c('ischios', 0.22)]
				: s.view === 'face'
					? [c('quadriceps', 0.16), c('adducteurs', 0.14)]
					: [c('ischios', 0.16), c('ischios', 0.16)];
			at = 0.48;
			break;
		case 'shin':
			[front, back] = profile
				? [-c('mollets', 0.08), c('mollets', 0.26)]
				: [c('mollets', 0.2), c('mollets', 0.2)];
			at = 0.27;
	}
	const inner = -outer as 1 | -1;
	const widths = swollen(base, [
		{ side: outer, at, spread: 0.26, amount: front },
		{ side: inner, at, spread: 0.26, amount: back },
		...extra
	]);
	return {
		widths,
		warp: ([t, u]) => {
			const belly = Math.sin(Math.PI * clamp(t, 0, 1));
			const mine = back + ((front - back) * (clamp(u) + 1)) / 2;
			return [
				// Le ventre du muscle remonte vers son attache quand il se contracte.
				t - 0.3 * belly * mine,
				// Le muscle qui gonfle repousse son voisin.
				u - 0.8 * (front - back) * belly * Math.max(0, 1 - u * u)
			];
		}
	};
}

export function torsoShape(s: Skeleton, base: Widths, gain: Gain): Shape {
	const profile = s.view === 'profil';
	const c = (muscle: Muscle, size: number, side: Side = 1) =>
		amount(contraction(s, muscle, side), size) * gain(muscle);
	if (profile) {
		// Le ventre est à droite du sens bassin → cou.
		const widths = swollen(base, [
			{ side: -1, at: 0.78, spread: 0.14, amount: c('pectoraux', 0.2) },
			{ side: -1, at: 0.33, spread: 0.18, amount: c('abdominaux', 0.12) },
			{ side: 1, at: 0.64, spread: 0.17, amount: c('dorsaux', 0.18) },
			{ side: 1, at: 0.94, spread: 0.1, amount: c('trapezes', 0.16) },
			{ side: 1, at: 0.24, spread: 0.13, amount: c('lombaires', 0.16) }
		]);
		return { widths, warp: (point) => point };
	}
	const isBack = s.view === 'dos';
	// Côté droit de l'image : bras 1. Côté gauche : bras 2.
	const sides = ([1, 2] as const).map((side) => ({
		side: (side === 1 ? -1 : 1) as 1 | -1,
		lift: clamp((raise(s, side) - 60) / 90, 0, 1),
		wide: isBack ? c('dorsaux', 0.16, side) : c('pectoraux', 0.08, side),
		waist: c('obliques', 0.1, side)
	}));
	const widths = swollen(
		base,
		sides.flatMap(({ side, wide, waist }) => [
			{ side, at: isBack ? 0.62 : 0.78, spread: 0.18, amount: wide },
			{ side, at: 0.32, spread: 0.16, amount: waist }
		])
	);
	return {
		widths,
		// Le bras levé tire le bord externe du pectoral ou du dorsal vers le haut.
		warp: ([t, u]) => {
			const { lift } = sides[u >= 0 ? 0 : 1]!;
			const reach = clamp((Math.abs(u) - 0.35) / 0.6, 0, 1);
			const height = Math.exp(-(((t - 0.8) / 0.17) ** 2));
			return [t + 0.06 * lift * reach * height, u];
		}
	};
}
