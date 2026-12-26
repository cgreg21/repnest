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
export const PROPS = ['tapis', 'chaise', 'mur', 'marche', 'bureau', 'serviette', 'sac', 'support', 'appui', 'coussin'] as const;
export type Prop = (typeof PROPS)[number];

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
	/** Posture de yoga, pour la retrouver dans la liste. */
	yoga?: true;
	illustration: Illustration;
}

export interface ExerciseText {
	name: string;
	/** De 3 à 5 étapes. */
	steps: string[];
	breathing: string;
	mistakes: string[];
	tips?: Partial<Record<Trait, string>>;
}
