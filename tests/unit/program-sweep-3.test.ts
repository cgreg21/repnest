import { expect, test } from 'vitest';
import { sweep } from './program.ts';

test('profils aléatoires, lot 3 : rien d’interdit, de trop long ni de trop rapproché', { timeout: 60_000 }, () => {
	const { failures, programs, empty } = sweep(30000, 900);
	expect(failures).toEqual([]);
	expect(empty).toBe(0);
	// Les profils bloqués ne comptent pas : il en reste plus de 1 000 avec les trois lots.
	expect(programs).toBeGreaterThan(340);
});
