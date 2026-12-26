import type { Exercise } from '../data/types.ts';
import { endPose } from '../silhouette/skeleton.ts';
import type { Illustration } from '../silhouette/types.ts';
import { isSwift } from './dose.ts';
import type { Item } from './program-types.ts';

/** Ce qu'on fait pendant une partie de la répétition. « retiens » : on freine le poids ou le corps. */
export type RepPart = 'retiens' | 'pause' | 'pousse' | 'tire' | 'effort';
export interface Step {
	phase: RepPart;
	/** Secondes. */
	time: number;
}
/** Rythme d'un exercice : une répétition découpée en secondes, ou une consigne simple. */
export type Pace = { kind: 'tempo'; steps: Step[] } | { kind: 'tenu' | 'lent' | 'vif' | 'regulier' };

/** Sans tempo prévu, comme dans les séances comptées en temps. */
const USUAL: NonNullable<Item['tempo']> = [2, 1, 1];
/** Une pose gardée au moins ce temps dans le dessin est une position tenue. */
const HELD = 1.5;

/** Une répétition par paire : on y va, on revient à la pose de départ. */
const isPaired = ({ cycle }: Illustration) => cycle.length % 2 === 0 && cycle.every(({ pose }, i) => (i % 2 === 0 ? pose !== 0 : pose === 0));
/** Aller et retour par la même pose de passage, comme se lever d'une chaise. */
const isThrough = (illustration: Illustration) =>
	illustration.cycle.map(({ pose }) => pose).join() === '1,2,1,0' && endPose(illustration) === 2;

/**
 * Le dessin freine toujours plus lentement qu'il ne pousse : l'aller le plus long est donc une
 * descente retenue, comme un squat. Même vitesse des deux côtés : aucun temps à distinguer.
 */
function firstHalf(illustration: Illustration): 'retiens' | 'effort' | undefined {
	if (!isPaired(illustration) && !isThrough(illustration)) return undefined;
	const { cycle } = illustration;
	const half = isPaired(illustration) ? 1 : 2;
	const time = (from: number) => cycle.slice(from, from + half).reduce((sum, { move }) => sum + move, 0);
	const [go, back] = [time(0), time(half)];
	return Math.abs(go - back) < 1e-9 ? undefined : go > back ? 'retiens' : 'effort';
}

const effortOf = ({ pattern }: Pick<Exercise, 'pattern'>): RepPart =>
	pattern === 'tirer' ? 'tire' : pattern === 'pousser' || pattern === 'squat' || pattern === 'fente' ? 'pousse' : 'effort';

/** `find` retrouve l'exercice d'origine d'une variante, dont le dessin dit le sens du mouvement. */
export function paceOf(exercise: Exercise, item: Pick<Item, 'tempo'>, find: (id: string) => Exercise | undefined): Pace {
	const { category, measure, illustration, variantOf } = exercise;
	if (category === 'cardio') return { kind: 'regulier' };
	if (measure !== 'repetitions') {
		return { kind: !illustration.flow && illustration.cycle.some(({ hold = 0 }) => hold >= HELD) ? 'tenu' : 'regulier' };
	}
	if (category === 'mobilite' || category === 'equilibre') return { kind: 'lent' };
	if (exercise.tempo === null || isSwift(exercise)) return { kind: 'vif' };
	const first = firstHalf(((variantOf && find(variantOf)) || exercise).illustration) ?? (exercise.tempo ? 'effort' : undefined);
	if (!first) return { kind: 'regulier' };
	const [down, pause, up] = item.tempo ?? exercise.tempo ?? USUAL;
	const slow: Step = { phase: 'retiens', time: down };
	const hard: Step = { phase: effortOf(exercise), time: up };
	const steps = [first === 'retiens' ? slow : hard, { phase: 'pause' as const, time: pause }, first === 'retiens' ? hard : slow];
	return { kind: 'tempo', steps: steps.filter(({ time }) => time > 0) };
}

/** Le dessin au tempo demandé, ou rien si ses poses ne suivent pas les temps de la répétition. */
export function atTempo(illustration: Illustration, pace: Pace): Illustration | undefined {
	if (pace.kind !== 'tempo') return undefined;
	const hold = pace.steps.find(({ phase }) => phase === 'pause')?.time ?? 0;
	const [go, back] = pace.steps.filter(({ phase }) => phase !== 'pause') as [Step, Step];
	const { cycle } = illustration;
	if (isPaired(illustration)) {
		return { ...illustration, cycle: cycle.map(({ pose }, i) => (i % 2 === 0 ? { pose, move: go.time, hold } : { pose, move: back.time })) };
	}
	if (!isThrough(illustration)) return undefined;
	const [a, b, c, d] = cycle.map(({ move }) => move) as [number, number, number, number];
	return {
		...illustration,
		cycle: [
			{ pose: 1, move: (go.time * a) / (a + b) },
			{ pose: 2, move: (go.time * b) / (a + b), hold },
			{ pose: 1, move: (back.time * c) / (c + d) },
			{ pose: 0, move: (back.time * d) / (c + d) }
		]
	};
}

/** Temps de la répétition où en est le dessin après `time` secondes. */
export function stepAt(steps: readonly Step[], time: number): number {
	let rest = time % steps.reduce((sum, step) => sum + step.time, 0);
	const i = steps.findIndex((step) => (rest -= step.time) < 0);
	return i < 0 ? steps.length - 1 : i;
}
