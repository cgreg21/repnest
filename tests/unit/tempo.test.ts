import { describe, expect, it } from 'vitest';
import { catalog, findExercise } from '../../src/lib/data/catalog.ts';
import { atTempo, paceOf, stepAt, type Pace } from '../../src/lib/engine/tempo.ts';
import { enProgram } from '../../src/lib/i18n/en-program.ts';
import { esProgram } from '../../src/lib/i18n/es-program.ts';
import { frProgram } from '../../src/lib/i18n/fr-program.ts';
import { cycleDuration, endPose, poseAt } from '../../src/lib/silhouette/skeleton.ts';

const find = (id: string) => findExercise(id)!;
const pace = (id: string, tempo?: [number, number, number]) => paceOf(find(id), tempo ? { tempo } : {}, findExercise);
const read = (one: Pace) => (one.kind === 'tempo' ? one.steps.map(({ phase, time }) => `${phase} ${time}`).join(', ') : one.kind);
const total = (one: Pace) => (one.kind === 'tempo' ? one.steps.reduce((sum, { time }) => sum + time, 0) : 0);

describe('tempo d’une répétition', () => {
	it.each([
		// On descend d'abord, puis on pousse.
		['squat', 'retiens 3, pause 1, pousse 1'],
		['pompe', 'retiens 3, pause 1, pousse 1'],
		['souleve-roumain-halteres', 'retiens 3, pause 1, effort 1'],
		// On pousse, on tire ou on monte d'abord, puis on freine.
		['developpe-epaules-halteres', 'pousse 1, pause 1, retiens 3'],
		['rowing-haltere', 'tire 1, pause 1, retiens 3'],
		['curl-halteres', 'effort 1, pause 1, retiens 3'],
		['assis-debout', 'pousse 1, pause 1, retiens 3']
	])('%s : dans l’ordre du mouvement', (id, expected) => expect(read(pace(id, [3, 1, 1]))).toBe(expected));

	it('sans pause, il n’y a que deux temps', () => expect(read(pace('squat', [3, 0, 1]))).toBe('retiens 3, pousse 1'));
	it('sans tempo prévu, un tempo courant est donné', () => expect(read(pace('squat'))).toBe('retiens 2, pause 1, pousse 1'));
	it.each([
		['planche', 'tenu'],
		['chaise-mur', 'tenu'],
		['marche-fermier', 'regulier'],
		['rotation-russe', 'regulier'],
		['jumping-jack', 'regulier'],
		['swing-kettlebell', 'vif']
	])('%s : une consigne simple, pas de secondes', (id, kind) => expect(read(pace(id, [2, 1, 1]))).toBe(kind));

	it('chaque exercice a un rythme, et un texte dans les trois langues', () => {
		for (const exercise of catalog) {
			const one = paceOf(exercise, {}, findExercise);
			for (const { pace: text } of [frProgram, enProgram, esProgram]) {
				if (one.kind === 'tempo') for (const { phase, time } of one.steps) expect(text.phases[phase] && time > 0, exercise.id).toBeTruthy();
				else expect(text[one.kind], exercise.id).toBeTruthy();
			}
		}
	});
	it('une variante garde le sens de son exercice, avec son propre tempo', () => {
		for (const exercise of catalog.filter((item) => item.variantOf && item.tempo)) {
			const own = paceOf(exercise, {}, findExercise);
			const base = pace(exercise.variantOf!);
			if (own.kind !== 'tempo') throw new Error(exercise.id);
			expect(own.steps.find(({ phase }) => phase === 'retiens')!.time, exercise.id).toBe(exercise.tempo![0]);
			if (base.kind === 'tempo') expect(own.steps[0]!.phase, exercise.id).toBe(base.steps[0]!.phase);
		}
	});
});

describe('silhouette au tempo', () => {
	const paced = catalog.flatMap((exercise) => {
		const one = paceOf(exercise, { tempo: exercise.tempo ?? [3, 1, 1] }, findExercise);
		const drawing = atTempo(exercise.illustration, one);
		return drawing ? [{ id: exercise.id, one, drawing }] : [];
	});
	it('la plupart des mouvements suivent leur tempo', () => expect(paced.length).toBeGreaterThan(400));
	it('le dessin dure un nombre entier de répétitions et repart de la même pose', () => {
		for (const { id, one, drawing } of paced) {
			const reps = cycleDuration(drawing) / total(one);
			expect(Math.abs(reps - Math.round(reps)), id).toBeLessThan(1e-6);
			expect(drawing.cycle.at(-1)!.pose, id).toBe(0);
		}
	});
	it('pendant la pause, la silhouette est au bout du mouvement', () => {
		for (const id of ['squat', 'assis-debout', 'curl-halteres']) {
			const one = pace(id, [3, 1, 1]);
			const drawing = atTempo(find(id).illustration, one)!;
			const before = one.kind === 'tempo' ? one.steps[0]!.time : 0;
			expect(poseAt(drawing, before + 0.5), id).toBe(drawing.poses[endPose(drawing)]);
		}
	});
	it('le temps annoncé est celui du dessin, répétition après répétition', () => {
		const one = pace('squat', [3, 1, 1]);
		if (one.kind !== 'tempo') throw new Error('squat');
		expect([0, 2.9, 3.1, 4.5, 5, 8.5, 9.9].map((time) => stepAt(one.steps, time))).toEqual([0, 0, 1, 2, 0, 1, 2]);
	});
});
