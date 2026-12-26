import { current, flowOf, isStopwatch, isTimed, upcoming, type Run, type RunItem } from '../engine/player.ts';
import type { VoiceMessages } from '../i18n/fr-voice.ts';

export interface Speech {
	lines: string[];
	/** Attend la fin de la phrase en cours. Sinon, elle est coupée : ce qui se passe maintenant est plus utile. */
	after?: true;
}
/** Textes d'un exercice, pour la personne et dans sa langue. */
export interface Spoken {
	t: VoiceMessages;
	name: (exerciseId: string) => string;
	steps: (exerciseId: string) => string[];
	/** Consignes de santé : elles se disent toujours, avant les étapes. */
	notes: (exerciseId: string) => string[];
	/** « De chaque côté », ou le seul côté à faire. Vide si l'exercice se fait des deux à la fois. */
	side: (exerciseId: string) => string;
	/** Nombre à dire pour une charge en kilos. */
	load: (kilos: number) => string;
	imperial: boolean;
	/** On tient la position au lieu de fournir un effort. */
	calm: (item: RunItem) => boolean;
}

function amountOf(entry: RunItem, { t, load, imperial, side }: Spoken): string {
	const { item, goal } = entry;
	if (item.most) return t.most;
	if (item.ramp) return t.ramp;
	const what = item.unit === 'reps' ? t.reps(goal) : t.duration(goal);
	return `${[what, ...(side(item.exerciseId) ? [side(item.exerciseId)] : []), ...(entry.load ? [t.load(load(entry.load), imperial)] : [])].join(' ')}.`;
}
const introduce = (entry: RunItem, words: Spoken) => [
	`${words.name(entry.item.exerciseId)}.`,
	...(entry.item.sets > 1 ? [`${words.t.sets(entry.item.sets)}.`] : []),
	amountOf(entry, words)
];
const explain = ({ item }: RunItem, words: Spoken) => [...words.notes(item.exerciseId), ...words.steps(item.exerciseId)];

/** Ce qu'il faut dire quand la séance passe de `before` à `run`. Sans `before` : la voix vient d'être activée. */
export function announce(before: Run | undefined, run: Run, words: Spoken): Speech | undefined {
	const { t } = words;
	const entry = current(run);
	const changed = before?.index !== run.index;
	if (before && !changed && before.phase === run.phase && before.set === run.set && before.side === run.side) return undefined;
	switch (run.phase) {
		case 'pret': {
			// Le repos a déjà donné le nom et la quantité.
			const known = before?.phase === 'repos';
			if (changed) return known ? { lines: explain(entry, words), after: true } : { lines: [...introduce(entry, words), ...explain(entry, words)] };
			return known ? { lines: [amountOf(entry, words)], after: true } : { lines: [t.set(run.set, entry.item.sets), amountOf(entry, words)] };
		}
		case 'decompte':
			return flowOf(run) && (!before || changed || before.phase === 'pret')
				? { lines: before && !changed ? [t.ready] : [...introduce(entry, words), ...explain(entry, words)] }
				: { lines: [t.ready] };
		case 'effort':
			// Dans une séance guidée, les étapes peuvent se finir une fois en position.
			return { lines: [words.calm(entry) ? t.breathe : t.go], ...(flowOf(run) ? { after: true as const } : {}) };
		case 'saisie':
			return { lines: [t.count] };
		case 'repos': {
			if (run.side < entry.sides) return { lines: [t.switchSide] };
			const next = upcoming(run)!;
			const rest = t.rest(t.duration(entry.item.rest));
			if (next.item === entry) return { lines: [rest, t.again(next.set, entry.item.sets)] };
			const [name, ...amount] = introduce(next.item, words);
			// L'exercice suivant démarre seul : tout doit être dit pendant le repos.
			return { lines: [rest, t.then(name!), ...amount, ...(flowOf(run) && isTimed(next.item) ? explain(next.item, words) : [])] };
		}
		case 'fin':
			return { lines: [t.end] };
	}
}

const WARNING = 10;
/** « Encore 10 secondes », dans les séries assez longues pour que ce soit utile. */
export const lastSeconds = (run: Run, before: number | undefined, time: number | undefined) =>
	run.phase === 'effort' && !isStopwatch(current(run)) && current(run).goal >= 30 && before !== undefined && before > WARNING && time === WARNING;
