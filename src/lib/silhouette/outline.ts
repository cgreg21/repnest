import { add, angleOf, polar } from './skeleton.ts';
import type { Point } from './types.ts';

/** Demi-largeurs d'un segment à la position t : côté gauche et côté droit du sens de parcours. */
export type Width = readonly [t: number, left: number, right: number];

const n = (value: number) => Math.round(value * 100) / 100;
/** Le SVG compte les y vers le bas. */
export const xy = (p: Point) => `${n(p[0])} ${n(-p[1])}`;

function curveThrough(points: Point[], closed = false, smooth = 1): string {
	const k = smooth / 6;
	const get = (i: number): Point =>
		closed
			? points[(i + points.length) % points.length]!
			: points[Math.min(Math.max(i, 0), points.length - 1)]!;
	let d = '';
	for (let i = 0; i < points.length - (closed ? 0 : 1); i++) {
		const [p0, p1, p2, p3] = [get(i - 1), get(i), get(i + 1), get(i + 2)];
		const c1: Point = [p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k];
		const c2: Point = [p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k];
		d += `C${xy(c1)} ${xy(c2)} ${xy(p2)}`;
	}
	return d;
}

/** Forme fermée. `smooth` : 1 = tout en courbes, 0 = polygone. */
export const blob = (points: Point[], smooth = 1) =>
	`M${xy(points[0]!)}${curveThrough(points, true, smooth)}Z`;

export const circle = (c: Point, r: number) => {
	const [left, right]: Point[] = [
		[c[0] - r, c[1]],
		[c[0] + r, c[1]]
	] as Point[];
	return `M${xy(left!)}A${n(r)} ${n(r)} 0 1 1 ${xy(right!)}A${n(r)} ${n(r)} 0 1 1 ${xy(left!)}Z`;
};

export const polygon = (points: Point[]) => `M${points.map(xy).join('L')}Z`;
export const line = (...points: Point[]) => `M${points.map(xy).join('L')}`;

/** Rectangle centré sur l'axe a → b. */
export function bar(a: Point, b: Point, thickness: number): string {
	const dir = angleOf(a, b) + 90;
	const h = thickness / 2;
	return polygon([
		add(a, polar(dir, h)),
		add(b, polar(dir, h)),
		add(b, polar(dir, -h)),
		add(a, polar(dir, -h))
	]);
}

/** Largeurs d'un segment : tableau de repères, ou fonction pour un corps déformé. */
export type Widths = readonly Width[] | ((t: number) => { left: number; right: number });

export function widthAt(widths: Widths, t: number): { left: number; right: number } {
	if (typeof widths === 'function') return widths(t);
	const first = widths[0]!;
	const last = widths.at(-1)!;
	if (t <= first[0]) return { left: first[1], right: first[2] };
	if (t >= last[0]) return { left: last[1], right: last[2] };
	const i = widths.findIndex((w) => w[0] >= t);
	const a = widths[i - 1]!;
	const b = widths[i]!;
	// Interpolation d'Hermite : la pente reste continue, donc le contour n'a pas de bosses.
	const before = widths[i - 2] ?? a;
	const after = widths[i + 1] ?? b;
	const span = b[0] - a[0];
	const k = (t - a[0]) / span;
	const value = (side: 1 | 2) => {
		const m0 = ((b[side] - before[side]) / (b[0] - before[0])) * span;
		const m1 = ((after[side] - a[side]) / (after[0] - a[0])) * span;
		const k2 = k * k;
		const k3 = k2 * k;
		return (
			(2 * k3 - 3 * k2 + 1) * a[side] +
			(k3 - 2 * k2 + k) * m0 +
			(3 * k2 - 2 * k3) * b[side] +
			(k3 - k2) * m1
		);
	};
	return { left: value(1), right: value(2) };
}

/** Axe paramétré, droit (membre) ou courbe (tronc). */
export type Axis = (t: number) => { point: Point; dir: number };

export const straight = (a: Point, b: Point): Axis => {
	const dir = angleOf(a, b);
	return (t) => ({ point: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], dir });
};

/** Point à la largeur relative `side` : 1 = bord gauche, -1 = bord droit. */
export function onBody(axis: Axis, widths: Widths, t: number, side: number): Point {
	const { point, dir } = axis(t);
	const { left, right } = widthAt(widths, t);
	return add(point, polar(dir + 90, side >= 0 ? side * left : side * right));
}

/**
 * Contour plein. Les bouts sont des demi-cercles, sauf si `caps` donne leur bombé en cm
 * (départ, arrivée).
 */
export function flesh(
	axis: Axis,
	widths: Widths,
	from = 0,
	steps = 8,
	caps?: Point
): string {
	const ts = Array.from({ length: steps + 1 }, (_, i) => from + ((1 - from) * i) / steps);
	const left = ts.map((t) => onBody(axis, widths, t, 1));
	const right = ts.map((t) => onBody(axis, widths, t, -1)).reverse();
	const cap = (t: number, to: Point, outward: 1 | -1) => {
		const w = widthAt(widths, t);
		if (!caps) {
			const r = n((w.left + w.right) / 2);
			return `A${r} ${r} 0 0 1 ${xy(to)}`;
		}
		const { point, dir } = axis(t);
		const bulge = caps[outward === 1 ? 1 : 0] * 1.33;
		const control = (side: number) =>
			add(add(point, polar(dir, outward * bulge)), polar(dir + 90, side));
		// Un bout très bombé part dans le prolongement des bords, sans angle.
		const spread = bulge > 6 ? 1 : 0.6;
		const [a, b] = [w.left * spread, -w.right * spread];
		return `C${xy(control(outward === 1 ? a : b))} ${xy(control(outward === 1 ? b : a))} ${xy(to)}`;
	};
	return (
		`M${xy(left[0]!)}${curveThrough(left)}${cap(1, right[0]!, 1)}` +
		`${curveThrough(right)}${cap(from, left[0]!, -1)}Z`
	);
}

/** Muscle : contour exprimé en positions relatives [t, s], projeté sur le corps. */
export const muscle = (axis: Axis, widths: Widths, shape: Point[], flip: 1 | -1) =>
	blob(
		shape.map(([t, s]) => onBody(axis, widths, t, s * flip)),
		0.72
	);
