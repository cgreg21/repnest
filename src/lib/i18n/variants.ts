import { variants, type Twist } from '../data/variantes.ts';
import type { ExerciseText } from '../data/types.ts';

/** Ce qui change dans les consignes. La première étape dit toujours la différence avec l'exercice de base. */
export interface TwistText {
	/** Ajouté au nom de l'exercice. */
	name: string;
	step: string;
	mistake: string;
	/** Remplace la respiration de l'exercice, si le rythme n'est plus le même. */
	breathing?: string;
}
export interface VariantMessages {
	twists: Record<Exclude<Twist, 'kettlebell'>, TwistText>;
	kettlebell: {
		names: Record<string, string>;
		mistake: string;
		/** Mots à remplacer dans les consignes écrites pour des haltères, dans l'ordre. */
		words: [from: string, to: string][];
	};
}

/** Ajoute aux textes des exercices de base ceux de leurs variantes. */
export function withVariants(exercises: Record<string, ExerciseText>, { twists, kettlebell }: VariantMessages): Record<string, ExerciseText> {
	const all = { ...exercises };
	const swap = (text: string) => kettlebell.words.reduce((now, [from, to]) => now.replaceAll(from, to), text);
	for (const { id, base, twist } of variants) {
		const text = exercises[base]!;
		if (twist === 'kettlebell') {
			all[id] = {
				...text, name: kettlebell.names[id]!, steps: text.steps.map(swap), breathing: swap(text.breathing), mistakes: [...text.mistakes.map(swap), kettlebell.mistake]
			};
			continue;
		}
		const { name, step, mistake, breathing = text.breathing } = twists[twist];
		all[id] = { ...text, name: `${text.name}, ${name}`, steps: [step, ...text.steps], breathing, mistakes: [...text.mistakes, mistake] };
	}
	return all;
}
