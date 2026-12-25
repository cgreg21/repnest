import { describe, expect, it } from 'vitest';
import { catalog } from '../../src/lib/data/catalog.ts';
import { PLATES } from '../../src/lib/silhouette/anatomy.ts';
import { contraction } from '../../src/lib/silhouette/flex.ts';
import { buildSkeleton, cycleDuration, poseAt } from '../../src/lib/silhouette/skeleton.ts';

describe('déformation des muscles', () => {
	const muscles = [...new Set(Object.values(PLATES).flat().map((plate) => plate.muscle))].filter(
		(muscle) => muscle !== null
	);

	it.each([...catalog])('$id : aucun muscle ne change de forme par à-coup', ({ illustration }) => {
		const total = cycleDuration(illustration);
		const count = Math.max(300, Math.ceil(total * 120));
		const frames = Array.from({ length: count }, (_, i) =>
			buildSkeleton(poseAt(illustration, (total * i) / count), illustration.view, 'neutre')
		);
		const jumps = muscles.flatMap((muscle) => {
			const values = frames.map((frame) => contraction(frame, muscle, 1));
			const worst = Math.max(...values.slice(1).map((value, i) => Math.abs(value - values[i]!)));
			return worst < 0.2 ? [] : [`${muscle} ${worst.toFixed(2)}`];
		});
		expect(jumps).toEqual([]);
	});

	it('reste continue quand le bras passe derrière la tête', () => {
		const lats = (angle: number) =>
			contraction(
				buildSkeleton(
					{ hip: [0, 92], torso: 90, arm: { a: [angle, angle] }, leg: { to: [0, 8] } },
					'profil',
					'neutre'
				),
				'dorsaux',
				1
			);
		expect(Math.abs(lats(88) - lats(92))).toBeLessThan(0.1);
	});

	const sample = (id: string) => catalog.find((item) => item.id === id)!;
	const state = (id: string, pose: number, muscle: Parameters<typeof contraction>[1]) => {
		const { illustration } = sample(id);
		return contraction(buildSkeleton(illustration.poses[pose]!, illustration.view, 'neutre'), muscle, 1);
	};

	it.each([
		['traction', 'biceps', 0, 1],
		['traction', 'dorsaux', 0, 1],
		['squat', 'quadriceps', 1, 0],
		['squat', 'fessiers', 1, 0],
		['souleve-roumain', 'ischios', 1, 0],
		['developpe-couche', 'pectoraux', 1, 0],
		['pompe', 'triceps', 1, 0],
		['elevations-laterales', 'deltoides', 0, 1],
		['chat-vache', 'abdominaux', 1, 0],
		['chat-vache', 'lombaires', 0, 1],
		['extension-genou-bureau', 'quadriceps', 0, 1]
	] as const)('%s : %s étiré en pose %i, contracté en pose %i', (id, muscle, long, short) => {
		expect(state(id, short, muscle)).toBeGreaterThan(state(id, long, muscle) + 0.4);
	});
});
