import type { Base, Bend, Height } from '../silhouette/describe.ts';
import type { View } from '../silhouette/types.ts';

interface Pair<T extends string> {
	both: Record<T, string>;
	one: Record<T, string>;
	split: (one: string, other: string) => string;
}
const views: Record<View, string> = { profil: 'la personne est vue de profil', face: 'la personne est vue de face', dos: 'la personne est vue de dos' };
const bases: Record<Base, string> = {
	debout: 'elle est debout',
	assis: 'elle est assise',
	'assis-sol': 'elle est assise au sol',
	genoux: 'elle est à genoux',
	'quatre-pattes': 'elle est en appui sur les bras et les genoux, face au sol',
	planche: 'elle est en appui sur les bras et les pieds, face au sol',
	'bassin-haut': 'elle a les mains au sol et le bassin en l’air, plus haut que la tête',
	dos: 'elle est allongée sur le dos',
	ventre: 'elle est allongée sur le ventre',
	cote: 'elle est sur le côté, au sol',
	crabe: 'elle est à moitié redressée, face au plafond, en appui sur les mains et les pieds',
	'un-genou': 'elle a un genou près du sol et l’autre jambe devant',
	suspendu: 'elle est suspendue par les mains'
};
const knees: Pair<Bend> = {
	both: { tendu: 'les genoux sont tendus', souple: 'les genoux sont un peu pliés', droit: 'les genoux sont pliés à angle droit', ferme: 'les genoux sont très pliés' },
	one: { tendu: 'tendu', souple: 'un peu plié', droit: 'plié à angle droit', ferme: 'très plié' },
	split: (one, other) => `un genou est ${one}, l’autre est ${other}`
};
const elbows: Pair<Bend> = {
	both: { tendu: 'les coudes sont tendus', souple: 'les coudes sont un peu pliés', droit: 'les coudes sont pliés à angle droit', ferme: 'les coudes sont très pliés' },
	one: knees.one,
	split: (one, other) => `un coude est ${one}, l’autre est ${other}`
};
const places: Record<Height, string> = {
	dessus: 'au-dessus de la tête',
	tete: 'à hauteur de la tête',
	epaules: 'à hauteur des épaules',
	poitrine: 'à hauteur de la poitrine',
	hanches: 'à hauteur des hanches',
	cuisses: 'à hauteur des cuisses',
	genoux: 'à hauteur des genoux',
	tibias: 'sous les genoux',
	sol: 'au sol'
};
const both = Object.fromEntries(Object.entries(places).map(([key, value]) => [key, `les mains sont ${value}`])) as Record<Height, string>;

/** Description des dessins, pour qui ne les voit pas bien. */
export const frDescribe = {
	title: 'Décrire le dessin',
	start: 'Au départ',
	end: 'Ensuite',
	hold: 'Position à tenir',
	small: 'Le mouvement est petit : suis les étapes.',
	views,
	bases,
	parts: {
		hips: { up: (length: string) => `le bassin monte d’environ ${length}`, down: (length: string) => `le bassin descend d’environ ${length}` },
		back: { up: (length: string) => `le haut du dos monte d’environ ${length}`, down: (length: string) => `le haut du dos descend d’environ ${length}` },
		feet: { up: (length: string) => `les pieds montent d’environ ${length}`, down: (length: string) => `les pieds descendent d’environ ${length}` },
		foot: { up: (length: string) => `un pied monte d’environ ${length}`, down: (length: string) => `un pied descend d’environ ${length}` }
	},
	/* Exercices à deux. */
	partner: {
		face: 'une seconde personne, en face, fait le même geste en même temps',
		dos: 'une seconde personne, dos contre dos, fait le même geste en même temps',
		inverse: 'une seconde personne, en face, fait le geste inverse au même moment',
		aide: 'une seconde personne aide, sans faire l’exercice'
	},
	flat: 'le buste est à l’horizontale',
	trunk: {
		droit: (_angle: number): string => 'le buste est droit',
		avant: (angle: number): string => `le buste est penché en avant d’environ ${angle} degrés`,
		arriere: (angle: number): string => `le buste est penché en arrière d’environ ${angle} degrés`,
		cote: (angle: number): string => `le buste est penché sur le côté d’environ ${angle} degrés`
	},
	feet: { joints: 'les pieds sont proches l’un de l’autre', ecartes: 'les pieds sont très écartés' },
	knees,
	elbows,
	hands: { both, one: places, split: (one: string, other: string) => `une main est ${one}, l’autre est ${other}` },
	centimeters: (count: number) => `${count} centimètres`,
	inches: (count: number) => `${count} pouces`
};
export type DescribeMessages = typeof frDescribe;
