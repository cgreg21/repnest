import { expect, test } from 'vitest';
import { findExercise } from '../../src/lib/data/catalog.ts';
import { withAid } from '../../src/lib/silhouette/aid.ts';
import { SCENES } from '../../src/lib/silhouette/scenes.ts';

test.each(Object.entries(SCENES))('image « %s » : une version debout et une version en fauteuil', (_, [standing, seated]) => {
	expect(findExercise(standing)?.posture).not.toMatch(/^assis/);
	const exercise = findExercise(seated)!;
	expect(exercise.posture).toMatch(/^assis/);
	expect(withAid(exercise.illustration, { conditions: ['fauteuil'], details: {} }).gear?.map(({ type }) => type)).toContain('fauteuil');
});
