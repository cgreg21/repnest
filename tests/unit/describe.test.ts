import { describe as group, expect, test } from 'vitest';
import { catalog, findExercise } from '../../src/lib/data/catalog.ts';
import { enDescribe } from '../../src/lib/i18n/en-describe.ts';
import { esDescribe } from '../../src/lib/i18n/es-describe.ts';
import { frDescribe } from '../../src/lib/i18n/fr-describe.ts';
import { describe, factsOf } from '../../src/lib/silhouette/describe.ts';
import { endPose } from '../../src/lib/silhouette/skeleton.ts';

const length = (value: number) => `${Math.round(value)} cm`;
const ends = (id: string) => {
	const { illustration, posture } = findExercise(id)!;
	const start = factsOf(illustration.poses[0]!, illustration.view, posture);
	return [start.base, factsOf(illustration.poses[endPose(illustration)]!, illustration.view, posture, start.base).base];
};

group('description des dessins', () => {
	test.each([['fr', frDescribe], ['en', enDescribe], ['es', esDescribe]])('%s : chaque exercice a une description complète et sans trou', (_, t) => {
		for (const exercise of catalog) {
			const parts = describe(exercise, t, length);
			expect(parts.length, exercise.id).toBeGreaterThan(0);
			for (const { title, text } of parts) {
				expect(title).toBeTruthy();
				expect(text, exercise.id).toMatch(/^\p{Lu}.*\.$/u);
				expect(text, exercise.id).not.toMatch(/undefined|NaN|\. \.|\.\./);
			}
		}
	});
	test.each([
		['squat', 'debout', 'debout'], ['pompe', 'planche', 'planche'], ['planche', 'quatre-pattes', 'planche'], ['bird-dog', 'quatre-pattes', 'quatre-pattes'],
		['crunch', 'dos', 'dos'], ['dead-bug', 'dos', 'dos'], ['developpe-couche', 'dos', 'dos'], ['superman', 'ventre', 'ventre'],
		['traction', 'suspendu', 'suspendu'], ['fente-avant', 'debout', 'un-genou'], ['burpee', 'debout', 'planche'], ['curl-assis', 'assis', 'assis'],
		['marche-crabe', 'crabe', 'crabe'], ['planche-laterale', 'cote', 'cote'], ['bateau', 'assis-sol', 'assis-sol']
	])('%s : de « %s » à « %s »', (id, start, end) => expect(ends(id)).toEqual([start, end]));
	test('la position s’accorde avec la posture de l’exercice', () => {
		for (const { id, posture, equipment } of catalog) {
			const [start] = ends(id);
			if (posture.startsWith('assis')) expect(start, id).toBe('assis');
			else expect(start, id).not.toBe('assis');
			// Couché sans être au sol : seulement sur un banc.
			if (posture !== 'sol' && equipment.length === 0) expect(['dos', 'ventre', 'cote'], id).not.toContain(start);
		}
	});
});
