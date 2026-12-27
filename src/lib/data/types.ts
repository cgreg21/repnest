import type { ExerciseSafety, Level, Place } from '../engine/types.ts';
import type { Illustration, Muscle } from '../silhouette/types.ts';

export const CATEGORIES = ['musculation', 'renforcement', 'cardio', 'mobilite', 'equilibre'] as const;
export type Category = (typeof CATEGORIES)[number];

/** Grands mouvements que chaque programme doit équilibrer, puis les autres. */
export const PATTERNS = [
	'pousser',
	'tirer',
	'squat',
	'charniere',
	'fente',
	'gainage',
	'rotation',
	'porter',
	'isolation',
	'cardio',
	'mobilite',
	'equilibre'
] as const;
export type Pattern = (typeof PATTERNS)[number];
export const MAIN_PATTERNS = PATTERNS.slice(0, 8);

/** Objets courants, à portée de main. Ils ne comptent pas comme du matériel de sport. */
export const PROPS = ['tapis', 'chaise', 'mur', 'marche', 'bureau', 'serviette', 'sac', 'support', 'appui', 'coussin', 'bouteilles', 'bidon', 'cabas', 'balai', 'livre', 'boudin', 'chevilleres', 'balle', 'echelle', 'obstacles', 'carre', 'sangle', 'brique', 'enrouleur'] as const;
export type Prop = (typeof PROPS)[number];
/** Accessoires qu'il faut d'abord fabriquer : leurs exercices ne sont pas choisis d'office avant. */
export const CRAFTED = ['boudin', 'chevilleres', 'balle', 'echelle', 'obstacles', 'carre', 'sangle', 'brique', 'enrouleur'] as const satisfies readonly Prop[];
export type Crafted = (typeof CRAFTED)[number];

export const TRAITS = [
	'longiligne',
	'robuste',
	'jambes-longues',
	'jambes-courtes',
	'bras-longs',
	'bras-courts'
] as const;
export type Trait = (typeof TRAITS)[number];

/** Données d'un exercice. Ses textes sont dans i18n, sous le même identifiant. */
export interface Exercise extends ExerciseSafety {
	id: string;
	category: Category;
	pattern: Pattern;
	primary: Muscle[];
	secondary: Muscle[];
	/** Objets courants nécessaires, ou tapis conseillé. */
	props: Prop[];
	places: Place[];
	level: Level;
	/** Faisable au bureau, en tenue de ville. */
	discreet: boolean;
	easierId?: string;
	harderId?: string;
	measure: 'repetitions' | 'duree' | 'distance';
	/** Se fait un côté après l'autre. */
	unilateral: boolean;
	/** Variante d'entraînement d'un autre exercice. Le programme et les mini-séances ne prennent que les exercices de base. */
	variantOf?: string;
	/** Rythme propre à l'exercice, en secondes : descente, pause, montée. `null` : aucun. */
	tempo?: [number, number, number] | null;
	/** Dosage propre à l'exercice, en secondes par série. */
	dose?: { sets: number; work: number; rest: number };
	/** Posture de yoga, pour la retrouver dans la liste. */
	yoga?: true;
	illustration: Illustration;
}

export interface ExerciseText {
	name: string;
	/** De 3 à 5 étapes, une de plus pour une variante. */
	steps: string[];
	breathing: string;
	mistakes: string[];
	tips?: Partial<Record<Trait, string>>;
}
