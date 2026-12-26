import { describe, expect, test } from 'vitest';
import { findExercise } from '../../src/lib/data/catalog.ts';
import { act, startRun, tick, type Run, type RunSource } from '../../src/lib/engine/player.ts';
import type { Item } from '../../src/lib/engine/program-types.ts';
import { frVoice } from '../../src/lib/i18n/fr-voice.ts';
import { announce, lastSeconds, type Spoken } from '../../src/lib/player/announce.ts';
import { TODAY } from './people.ts';

const words: Spoken = {
	t: frVoice, name: (id) => id, steps: () => ['Étape.'], notes: (id) => (id === 'squat' ? ['Prudence.'] : []),
	side: (id) => (findExercise(id)!.unilateral ? frVoice.perSide : ''), load: String, imperial: false, calm: () => false
};
const reps = (exerciseId: string, extra: Partial<Item> = {}): Item => ({ exerciseId, sets: 2, unit: 'reps', amount: [8, 12], rest: 60, reserve: 2, ...extra });
const make = (main: Item[], source: RunSource = { kind: 'perso', customId: 'c', name: 'n' }) =>
	startRun('p', source, { warmup: [], tests: [], main, cooldown: [] }, { find: findExercise, logs: [], longest: 60 }, TODAY, 0);
const say = (before: Run | undefined, run: Run) => announce(before, run, words)?.lines.join(' ');

describe('voix pendant la séance', () => {
	test('exercice, repos, série suivante, exercice suivant, fin', () => {
		const a = make([reps('squat'), reps('pompe', { sets: 1 })]);
		expect(say(undefined, a)).toBe('squat. 2 séries. 8 répétitions. Prudence. Étape.');
		expect(say(a, a)).toBeUndefined();
		const b = act(a, { type: 'fait' }, 0);
		expect(say(a, b)).toBe('Repos, 1 minute. Ensuite, série 2 sur 2.');
		const c = act(b, { type: 'fin-repos' }, 1);
		const d = act(c, { type: 'fait' }, 2);
		expect(say(c, d)).toBe('Repos, 1 minute. Ensuite : pompe. 8 répétitions.');
		const e = act(d, { type: 'fin-repos' }, 3);
		// Le nom vient d'être dit pendant le repos : seulement les étapes, à la suite.
		expect(announce(d, e, words)).toEqual({ lines: ['Étape.'], after: true });
		expect(say(e, act(e, { type: 'fait' }, 4))).toBe('Séance terminée. Bravo !');
	});
	test('la charge et le côté se disent en toutes lettres', () => {
		const run = make([reps('fente-arriere-halteres')]);
		const loaded = act(run, { type: 'charge', load: 12 }, 0);
		expect(say(undefined, loaded)).toContain('avec 12 kilos');
		expect(announce(undefined, loaded, { ...words, imperial: true })!.lines.join(' ')).toContain('avec 12 livres');
	});
	test('changer la charge ou corriger un nombre ne fait pas parler', () => {
		const run = make([reps('squat-goblet')]);
		expect(say(run, act(run, { type: 'charge', load: 10 }, 0))).toBeUndefined();
	});
	test('« encore 10 secondes » une seule fois, et pas pour une série courte', () => {
		const start = (seconds: number) => tick(act(make([reps('planche', { unit: 'secondes', amount: [seconds, seconds] })]), { type: 'demarrer' }, 0), 5_000);
		const long = start(45);
		expect(long.phase).toBe('effort');
		expect([[12, 11], [11, 10], [10, 10], [10, 9]].map(([before, now]) => lastSeconds(long, before, now))).toEqual([false, true, false, false]);
		expect(lastSeconds(start(20), 11, 10)).toBe(false);
	});
});
