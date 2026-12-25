import { describe, expect, it } from 'vitest';
import { drawHip } from '../../src/lib/silhouette/hip.ts';
import { drawFigure } from '../../src/lib/silhouette/render.ts';
import { BUILD, buildSkeleton, LENGTH } from '../../src/lib/silhouette/skeleton.ts';
import type { Sex, View } from '../../src/lib/silhouette/types.ts';

/**
 * Moyennes ANSUR II, IMC de 20 à 25 (1 002 hommes, 868 femmes), ramenées à une taille de 174 cm.
 * Sources et méthode : docs/anatomie.md.
 */
const MEASURED = {
	homme: { buttockDepth: 21.6, chestDepth: 22.5, shoulders: 47.5, hips: 32.2 },
	femme: { buttockDepth: 23.3, chestDepth: 24.7, shoulders: 46.3, hips: 36.3 }
};
const ANKLE = 7.8;

const stand = (view: View, sex: Sex) =>
	buildSkeleton(
		{
			hip: [0, 92.7],
			torso: 90,
			arm: { a: [-88, -88] },
			leg: view === 'profil' ? { a: [-90, -90], end: 0 } : { a: [-89, -90], end: -80 }
		},
		view,
		sex
	);

/** Points d'un tracé, courbes de Bézier comprises, y vers le haut. */
function outline(d: string): [number, number][] {
	const values = d.match(/-?\d+(\.\d+)?/g)!.map(Number);
	const at = (i: number): [number, number] => [values[2 * i]!, -values[2 * i + 1]!];
	const points: [number, number][] = [];
	for (let i = 0; i + 3 < values.length / 2; i += 3) {
		const [a, b, c, e] = [at(i), at(i + 1), at(i + 2), at(i + 3)];
		for (let k = 0; k <= 1; k += 0.05) {
			const mix = (j: 0 | 1) =>
				(1 - k) ** 3 * a[j] + 3 * k * (1 - k) ** 2 * b[j] + 3 * k * k * (1 - k) * c[j] + k ** 3 * e[j];
			points.push([mix(0), mix(1)]);
		}
	}
	return points;
}
const near = (value: number, target: number, tolerance: number) =>
	expect(Math.abs(value / target - 1), `${value.toFixed(1)} pour ${target}`).toBeLessThan(tolerance);

describe('proportions mesurées', () => {
	it('place les articulations à la bonne hauteur', () => {
		near(ANKLE + LENGTH.shin, 48.7, 0.04); // épicondyle du genou
		near(ANKLE + LENGTH.shin + LENGTH.thigh, 89.6, 0.04); // grand trochanter
		near(LENGTH.forearm, 26.5, 0.04); // radius
	});

	it.each(['homme', 'femme'] as const)('%s : largeur des épaules et des hanches', (sex) => {
		const width = (points: [number, number][], low: number, high: number) => {
			const xs = points.filter(([, y]) => y > low && y < high).map(([x]) => x);
			return Math.max(...xs) - Math.min(...xs);
		};
		const points = drawFigure(stand('face', sex), sex)
			.filter((layer) => layer.role === 'plate')
			.flatMap((layer) => outline(layer.d));
		near(width(points, 126, 140), MEASURED[sex].shoulders, 0.08);
		near(2 * (BUILD[sex].hip + 9), MEASURED[sex].hips, 0.06);
	});

	it.each(['homme', 'femme'] as const)('%s : épaisseur au niveau des fesses et du buste', (sex) => {
		const layers = drawFigure(stand('profil', sex), sex);
		const trunk = outline(layers.find((l) => l.role === 'body')!.d);
		const all = [...trunk, ...layers.filter((l) => l.role === 'plate').flatMap((l) => (l.d.includes('A') ? [] : outline(l.d)))];
		const depth = (points: [number, number][], low: number, high: number) => {
			const xs = points.filter(([, y]) => y > low && y < high).map(([x]) => x);
			return Math.max(...xs) - Math.min(...xs);
		};
		near(depth(all.filter(([x]) => x < 10), 86, 92), MEASURED[sex].buttockDepth, 0.1);
		near(depth(trunk, 124, 132), MEASURED[sex].chestDepth, 0.1);
	});
});

describe('hanche de profil', () => {
	const s = stand('profil', 'homme');
	const [tensor, medius, maximus] = drawHip(s, 11.9).map(({ d }) =>
		outline(d).map(([x, y]): [number, number] => [x, y - 92.7])
	);
	const top = (points: [number, number][]) => Math.max(...points.map(([, y]) => y));
	const bottom = (points: [number, number][]) => Math.min(...points.map(([, y]) => y));

	it('le grand fessier va de la crête iliaque à la tubérosité glutéale', () => {
		expect(top(maximus!)).toBeGreaterThan(11);
		expect(top(maximus!)).toBeLessThan(14.5);
		// Dernière insertion mesurée : 13,7 cm sous le centre de la hanche.
		expect(bottom(maximus!)).toBeGreaterThan(-15);
		expect(bottom(maximus!)).toBeLessThan(-12.7);
	});

	it('la fesse est la plus saillante au niveau de la hanche', () => {
		const [x, y] = maximus!.reduce((a, b) => (b[0] < a[0] ? b : a));
		expect(x).toBeLessThan(-11);
		expect(x).toBeGreaterThan(-13);
		expect(y).toBeLessThan(1);
		expect(y).toBeGreaterThan(-3.5);
	});

	it('le moyen fessier s’arrête au grand trochanter', () => {
		expect(bottom(medius!)).toBeGreaterThan(-3);
		expect(top(medius!)).toBeLessThan(15.4);
		expect(bottom(tensor!)).toBeGreaterThan(-13);
	});

	it('la fesse ne traverse pas le siège', () => {
		const seated = buildSkeleton(
			{ hip: [0, 52], torso: 90, arm: { a: [-88, -88] }, leg: { a: [-3, -90], end: 0 } },
			'profil',
			'femme'
		);
		const fold = outline(drawHip(seated, 13, 43)[2]!.d);
		expect(bottom(fold)).toBeGreaterThan(42.4);
	});
});
