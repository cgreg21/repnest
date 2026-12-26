import type { Exercise, Prop } from './types.ts';

/** Accessoires à fabriquer chez soi, du plus au moins utile. */
export const ACCESSORY_IDS = ['bouteilles', 'bidon', 'sac', 'lest', 'cabas', 'baton', 'glisseurs', 'coussin', 'serviette', 'corde', 'ligne', 'tapis', 'boudin', 'chevilleres', 'balle', 'echelle', 'obstacles', 'carre', 'sangle', 'brique', 'enrouleur'] as const;
export type AccessoryId = (typeof ACCESSORY_IDS)[number];

interface Accessory {
	/** Temps de fabrication. */
	minutes: number;
	/** Il sert de poids : jamais avant 16 ans, comme les exercices avec charge. */
	loaded?: true;
	/** Objet du catalogue qu'il remplace… */
	props?: readonly Prop[];
	/** … ou exercices précis. */
	exercises?: readonly string[];
}
export const ACCESSORIES: Record<AccessoryId, Accessory> = {
	bouteilles: { minutes: 5, loaded: true, props: ['bouteilles'] },
	bidon: { minutes: 5, loaded: true, props: ['bidon'] },
	sac: { minutes: 10, loaded: true, props: ['sac'] },
	lest: { minutes: 20, loaded: true, props: ['sac', 'cabas'] },
	cabas: { minutes: 5, loaded: true, props: ['cabas'] },
	baton: { minutes: 10, props: ['balai'] },
	glisseurs: { minutes: 10, exercises: ['fente-glissee', 'genoux-glisses', 'glisse-ischios', 'glisse-table'] },
	coussin: { minutes: 5, props: ['coussin'] },
	serviette: { minutes: 2, exercises: ['tirage-serviette', 'tirage-serviette-assis', 'passage-serviette', 'essorage-serviette'] },
	corde: { minutes: 15, exercises: ['corde-imaginaire', 'corde-assise'] },
	ligne: { minutes: 5, exercises: ['marche-ligne', 'marche-arriere', 'pieds-ligne-appui', 'pieds-ligne', 'pas-cotes', 'marche-pointes', 'marche-talons', 'etoile-equilibre', 'pas-avant-arriere'] },
	tapis: { minutes: 5, props: ['tapis'] },
	boudin: { minutes: 20, loaded: true, props: ['boudin'] },
	chevilleres: { minutes: 15, loaded: true, props: ['chevilleres'] },
	balle: { minutes: 5, props: ['balle'] },
	echelle: { minutes: 15, props: ['echelle'] },
	obstacles: { minutes: 10, props: ['obstacles'], exercises: ['pas-obstacle'] },
	carre: { minutes: 5, props: ['carre'] },
	sangle: { minutes: 5, props: ['sangle'], exercises: ['ischios-allonge', 'quadriceps-ventre'] },
	brique: { minutes: 10, props: ['brique'], exercises: ['triangle', 'demi-pince-debout', 'pince-debout'] },
	enrouleur: { minutes: 15, loaded: true, props: ['enrouleur'] }
};
export const findAccessory = (id: string | undefined) => ACCESSORY_IDS.find((item) => item === id);

/** L'exercice se fait avec cet accessoire. */
export const fitsAccessory = (id: AccessoryId, { id: exercise, props }: Pick<Exercise, 'id' | 'props'>) =>
	Boolean(ACCESSORIES[id].props?.some((prop) => props.includes(prop)) || ACCESSORIES[id].exercises?.includes(exercise));

/** Accessoires à proposer sur la fiche d'un exercice. Les sachets de lest vont dans un sac : ils ne remplacent rien seuls. */
export const accessoriesFor = (exercise: Pick<Exercise, 'id' | 'props'>) =>
	ACCESSORY_IDS.filter((id) => id !== 'lest' && fitsAccessory(id, exercise));

/** Kilos par litre. Le riz et le sable varient selon le grain et le tassement : une balance donne le vrai poids. */
export const FILLINGS = { eau: 1, riz: 0.8, sable: 1.5 } as const;
export type Filling = keyof typeof FILLINGS;
export const FILLING_IDS = ['eau', 'riz', 'sable'] as const satisfies readonly Filling[];
/** Contenances courantes, en litres. */
export const VOLUMES = [0.5, 1, 1.5, 2, 5] as const;
export const weightOf = (litres: number, filling: Filling) => Math.round(litres * FILLINGS[filling] * 10) / 10;

/** Ce qui porte tout le corps, se tend ou passe au-dessus de la tête ne se bricole pas. */
export const NEVER = ['traction', 'banc', 'elastique', 'ciment', 'barre'] as const;
export type Never = (typeof NEVER)[number];
