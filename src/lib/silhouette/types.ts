/**
 * Repère : centimètres, x vers la droite, y vers le haut, sol à y = 0.
 * Angles en degrés, sens trigonométrique : 0 = droite, 90 = haut, -90 = bas.
 * De profil, le personnage debout regarde vers la droite.
 */
export type Point = readonly [x: number, y: number];
export type Sex = 'femme' | 'homme' | 'neutre';
export type View = 'profil' | 'face' | 'dos';

export const MUSCLES = [
	'pectoraux',
	'dorsaux',
	'trapezes',
	'deltoides',
	'biceps',
	'triceps',
	'avant-bras',
	'abdominaux',
	'obliques',
	'lombaires',
	'fessiers',
	'quadriceps',
	'ischios',
	'adducteurs',
	'abducteurs',
	'mollets'
] as const;
export type Muscle = (typeof MUSCLES)[number];

/** Membre décrit par les angles de ses deux segments. */
export interface LimbAngles {
	a: Point;
	/** Direction de la main ou du pied. */
	end?: number;
}

/** Membre dont l'extrémité est fixée (appui au sol, prise) : l'articulation du milieu est calculée. */
export interface LimbTarget {
	to: Point;
	/** Côté du pli. Par défaut : genou vers l'avant, coude vers l'arrière. */
	bend?: 1 | -1;
	end?: number;
	/** Raccourci de perspective des deux segments, 1 = aucun. */
	scale?: Point;
}

export type LimbPose = LimbAngles | LimbTarget;

export interface Pose {
	hip: Point;
	/** Direction bassin → taille. */
	torso: number;
	/** Flexion du haut du dos par rapport au bas du dos. */
	curve?: number;
	/** Inclinaison de la tête par rapport au haut du dos. */
	head?: number;
	arm: LimbPose;
	leg: LimbPose;
	/** Second membre. Absent : identique de profil, symétrique de face et de dos. */
	arm2?: LimbPose;
	leg2?: LimbPose;
}

export type Gear =
	| { type: 'barre'; at?: 'mains' | 'epaules'; radius?: number; behind?: boolean }
	| { type: 'halteres'; axis: 'bout' | 'long'; single?: boolean }
	| { type: 'tapis'; from: number; to: number }
	| { type: 'banc'; from: number; to: number; y: number }
	| { type: 'chaise'; x: number; y: number }
	/** Fauteuil roulant, à la place de la chaise. */
	| { type: 'fauteuil'; x: number; y: number }
	/** Tenue par la main proche, la pointe au sol en `tip`, mesurée depuis la main. */
	| { type: 'canne'; tip: number }
	| { type: 'bequilles'; tip: number }
	| { type: 'deambulateur' }
	| { type: 'bureau'; from: number; to: number; y: number }
	/** Plan de travail : appui solide, à hauteur de hanche. */
	| { type: 'plan'; from: number; to: number; y: number }
	| { type: 'barre-fixe'; from: number; to: number; y: number }
	| { type: 'rameur' }
	/** Tendu d'un point fixe, des pieds ou de l'autre main vers les mains, les genoux ou la cheville. */
	| { type: 'elastique'; from: Point | 'pieds' | 'mains'; to?: 'mains' | 'genoux' | 'cheville'; single?: boolean }
	/** Coussin, demi-largeurs `size` ; entre les genoux, il se serre avec eux. */
	| { type: 'coussin'; at: Point | 'genoux'; size: Point }
	| { type: 'kettlebell'; single?: boolean }
	| { type: 'mur'; x: number; side: 1 | -1 }
	/** Marche, caisse ou banc plein. */
	| { type: 'bloc'; from: number; to: number; y: number }
	| { type: 'poulie'; mast: number; pulley: Point; single?: boolean }
	/** Assise et dossier de machine, calés sur le corps. */
	| { type: 'siege' }
	/** Bras de machine : du pivot aux mains, ou à la cheville avec un boudin devant (1) ou derrière (-1). */
	| { type: 'levier'; pivot: Point; to: 'mains' | 'cheville'; side?: 1 | -1 }
	| { type: 'presse' }
	| { type: 'velo'; crank: Point; bar: Point }
	/** Serré contre la poitrine, ou tenu à bout de bras : par la poignée ou par les côtés. */
	| { type: 'sac'; at?: 'poignee' | 'mains' }
	/** Une dans chaque main, ou une seule tenue à deux mains. */
	| { type: 'bouteilles'; single?: boolean }
	/** Bidon d'eau, tenu par la poignée. */
	| { type: 'bidon' }
	/** Un sac de courses dans chaque main. */
	| { type: 'cabas' }
	| { type: 'balai'; at?: 'mains' | 'epaules' }
	| { type: 'livre' }
	/** Boudin de sable vu par le bout : serré contre la poitrine, ou tenu dans les mains. */
	| { type: 'boudin'; at?: 'mains' }
	/** Aux deux chevilles, ou à une seule jambe. */
	| { type: 'chevilleres'; legs?: 'proche' | 'loin' }
	/** Dans la main, sous le pied, ou entre le haut du dos et un mur. */
	| { type: 'balle'; at: 'main' | 'pied' | 'dos' }
	/** Rubans collés au sol. */
	| { type: 'echelle'; from: number; to: number }
	| { type: 'obstacles'; at: number[]; y: number }
	/** Serviette pliée sous les pieds. */
	| { type: 'carre'; from: number; to: number }
	/** Du pied aux mains. */
	| { type: 'sangle' }
	/** Livres attachés, debout ou à plat. */
	| { type: 'brique'; x: number; y: number; flat?: true }
	/** Bâton tenu devant soi, une bouteille au bout de la corde. */
	| { type: 'enrouleur' }
	/** Pédales sur une ellipse couchée, poignées mobiles. */
	| { type: 'elliptique'; center: Point; wide: number; high: number }
	| { type: 'batons' }
	/** Sol qui monte vers la droite. */
	| { type: 'pente'; slope: number; y: number }
	/** Chien devant, longe tenue à la main ou attachée à la taille. */
	| { type: 'chien'; to: 'main' | 'taille' };

/** Étape du mouvement : rejoindre une pose en `move` secondes, puis la tenir `hold` secondes. */
export interface Beat {
	pose: number;
	move: number;
	hold?: number;
}

/** Seconde personne d'un exercice à deux. Elle suit le même cycle que la première. */
export interface Partner {
	/** Ce qu'elle fait : le même geste en face ou dos à dos, ou elle aide sans faire le geste. */
	way: 'face' | 'dos' | 'aide';
	/** Mêmes numéros de poses que la première personne. Une seule pose : elle ne bouge pas. */
	poses: Pose[];
	/** Abscisse de son origine dans le dessin. Avec `mirror`, elle regarde vers la gauche. */
	at: number;
	mirror?: boolean;
	gear?: Gear[];
}

export interface Illustration {
	view: View;
	poses: Pose[];
	cycle: Beat[];
	/** Mouvement continu, sans ralentir à chaque pose : marche, course, pédalage. */
	flow?: boolean;
	gear?: Gear[];
	partner?: Partner;
}
