import { describe, expect, it } from 'vitest';
import { catalog } from '../../src/lib/data/catalog.ts';
import type { Category } from '../../src/lib/data/types.ts';
import { drawFigure } from '../../src/lib/silhouette/render.ts';
import { buildSkeleton, cycleDuration, poseAt } from '../../src/lib/silhouette/skeleton.ts';

/** Dessine 60 images de chaque mouvement. Un fichier par groupe, pour les vérifier en parallèle. */
export function drawingSuite(...categories: Category[]) {
	const list = catalog.filter((item) => categories.includes(item.category));
	describe.each(list)('$id', ({ illustration, primary, secondary }) => {
		const total = cycleDuration(illustration);
		const times = Array.from({ length: 60 }, (_, i) => (total * i) / 60);
		const at = (time: number) => buildSkeleton(poseAt(illustration, time), illustration.view, 'neutre');

		it('dessine le même nombre de formes à chaque image, sans valeur invalide', () => {
			const highlight = { primary, secondary };
			const counts = new Set<number>();
			for (const time of times) {
				const layers = drawFigure(at(time), 'femme', illustration.gear, highlight);
				counts.add(layers.length);
				expect(layers.map((l) => l.d).join('')).not.toMatch(/NaN|undefined|Infinity/);
			}
			expect(counts.size).toBe(1);
		});
	});
}
