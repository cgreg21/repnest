import type { Crafted } from '../data/types.ts';
import type { Note } from './health-rules.ts';

/** Vocabulaire commun au profil, aux exercices et aux règles. Aucune dépendance à l'interface. */
export const SEXES = ['femme', 'homme', 'neutre'] as const;
export const BUILDS = ['longiligne', 'intermediaire', 'robuste'] as const;
export const PROPORTIONS = ['courtes', 'moyennes', 'longues'] as const;
export const LEVELS = [1, 2, 3] as const;
export const GOALS = ['force', 'muscle', 'endurance', 'forme', 'mobilite'] as const;
export const PLACES = ['maison', 'salle', 'travail', 'exterieur'] as const;
export const EQUIPMENT = [
	'tapis',
	'elastiques',
	'halteres',
	'kettlebell',
	'barre-banc',
	'barre-traction',
	'machines',
	'velo',
	'rameur',
	'elliptique',
	'batons',
	/** Pour les sorties à deux : proposé seulement à qui en a un. */
	'chien',
	/** Une autre personne, pour les exercices à deux. */
	'partenaire'
] as const;
/** Matériel qui ajoute une charge extérieure. Les élastiques n'en font pas partie. */
export const LOADED: readonly Equipment[] = ['halteres', 'kettlebell', 'barre-banc', 'machines'];

export const JOINTS = [
	'lombaires',
	'hernie',
	'cervicales',
	'epaule',
	'coude',
	'poignet',
	'hanche',
	'genou',
	'cheville'
] as const;
/** Articulations qui existent des deux côtés : la douleur peut n'en toucher qu'un. */
export const PAIRED = ['epaule', 'coude', 'poignet', 'hanche', 'genou', 'cheville'] as const satisfies readonly Joint[];
export const SIDES = ['gauche', 'droite'] as const;
export const GENERAL = [
	'hypertension',
	'asthme',
	'diabete',
	'surpoids',
	'arthrose',
	'osteoporose'
] as const;
export const MATERNITY = ['grossesse', 'post-partum'] as const;
/** Aide pour se déplacer, une seule à la fois. Rangée avec la santé : elle décide des exercices sûrs. */
export const AIDS = ['canne', 'deambulateur', 'bequilles', 'fauteuil'] as const;
/** Bras ou jambe en moins, ou côté faible. Plusieurs réponses possibles, en plus d'une aide. */
export const LIMBS = ['un-bras', 'amputation-jambe', 'hemiplegie'] as const;
/** Toutes les situations pour lesquelles il existe des versions adaptées, surtout assises. */
export const ADAPTED = [...AIDS, ...LIMBS] as const;
export const CONDITIONS = [...JOINTS, ...GENERAL, ...MATERNITY, ...ADAPTED] as const;

/**
 * Position du corps, qui dit à qui l'exercice convient :
 * - `assis` : les jambes ne servent pas ;
 * - `assis-jambes` : assis, mais les jambes travaillent ;
 * - `appui` : debout, en se tenant à quelque chose de solide ;
 * - `debout` : debout sans se tenir ;
 * - `sol` : il faut descendre au sol ou s'allonger, puis se relever.
 */
export const POSTURES = ['assis', 'assis-jambes', 'appui', 'debout', 'sol'] as const;

/** Questions préalables : un seul « oui » bloque, jusqu'à l'accord d'un médecin. */
export const SCREENING = ['coeur', 'poitrine', 'malaise', 'souffle', 'operation', 'avis'] as const;

/** Précisions demandées selon les conditions cochées. */
export const DETAILS = [
	'dos-alerte',
	'hypertension-stable',
	'asthme-controle',
	'diabete-hypo',
	'diabete-complication',
	'arthrose-poussee',
	'osteoporose-fracture',
	'grossesse-semaine',
	'accouchement-date',
	'cesarienne',
	'perinee',
	'chute',
	/** Béquilles : poids permis sur les deux jambes. */
	'appui-jambes',
	/** Fauteuil : jambes qui bougent, puis debout avec un appui, puis lésion haute de la moelle. */
	'jambes-actives',
	'debout-appui',
	'moelle',
	/** Amputation : marche avec une prothèse. Hémiplégie : la main faible tient et pousse. */
	'prothese-jambe',
	'main-active'
] as const;

/** Contraintes d'un exercice sur le corps. Les règles de santé portent sur elles. */
export const STRAINS = [
	/** Poids tenu, porté ou poussé, machine comprise. */
	'charge',
	/** Charge qui tasse la colonne : barre sur les épaules, développé debout. */
	'charge-axiale',
	/** Buste penché en avant sous la charge ou le poids du corps. */
	'buste-penche',
	/** Dos arrondi, sans charge. */
	'dos-arrondi',
	/** Enroulement répété, forcé ou chargé : relevés de buste, crunchs. */
	'enroulement',
	/** Torsion rapide ou chargée. */
	'torsion',
	'nuque',
	'bras-horizontaux',
	'bras-leves',
	/** Coude loin derrière le buste : dips, développé très bas. */
	'epaule-etiree',
	'suspension',
	'coude',
	'appui-mains',
	'hanche-profonde',
	'genou-profond',
	'appui-genoux',
	'cheville',
	'equilibre',
	/** Équilibre sans se tenir. S'ajoute à « equilibre ». */
	'sans-appui',
	/** Un chien en laisse peut tirer d'un coup et faire tomber. */
	'chien',
	/** Longe attachée à la taille : on ne peut pas la lâcher. */
	'chien-attache',
	/** Une autre personne pousse, tire ou retient : l'effort peut varier d'un coup. */
	'partenaire',
	/** Position tenue plus de quelques secondes sous tension. */
	'statique',
	'tete-basse',
	'sur-le-dos',
	'sur-le-ventre',
	'debout-immobile'
] as const;

export const IMPACTS = ['faible', 'moyen', 'eleve'] as const;
export const INTENSITIES = ['legere', 'moderee', 'elevee'] as const;

export type Sex = (typeof SEXES)[number];
export type Build = (typeof BUILDS)[number];
export type Proportion = (typeof PROPORTIONS)[number];
export type Level = (typeof LEVELS)[number];
export type Goal = (typeof GOALS)[number];
export type Place = (typeof PLACES)[number];
export type Equipment = (typeof EQUIPMENT)[number];
export type Aid = (typeof AIDS)[number];
export const isAid = (item: Condition): item is Aid => (AIDS as readonly Condition[]).includes(item);
export type Limb = (typeof LIMBS)[number];
/** Vrai si une version assise, ou avec appui, est utile à cette personne et non trop facile. */
export const needsSeat = (item: Condition) => isAid(item) || item === 'amputation-jambe' || item === 'hemiplegie';
export type Posture = (typeof POSTURES)[number];
export type Joint = (typeof JOINTS)[number];
export type PairedJoint = (typeof PAIRED)[number];
export type Side = (typeof SIDES)[number];
export const isPaired = (item: string): item is PairedJoint => (PAIRED as readonly string[]).includes(item);
export type Condition = (typeof CONDITIONS)[number];
export type ScreeningQuestion = (typeof SCREENING)[number];
export type Detail = (typeof DETAILS)[number];
export type Strain = (typeof STRAINS)[number];
export type Impact = (typeof IMPACTS)[number];
export type Intensity = (typeof INTENSITIES)[number];

/** Jour au format AAAA-MM-JJ. Le moteur ne lit jamais l'horloge. */
export type Day = string;

export interface Health {
	screening: Partial<Record<ScreeningQuestion, boolean>>;
	/** Jour des dernières réponses. */
	answeredOn?: Day;
	conditions: Condition[];
	/** Côté douloureux des articulations cochées. Absent : les deux. */
	sides?: Partial<Record<PairedJoint, Side>>;
	details: {
		'dos-alerte'?: boolean;
		'hypertension-stable'?: boolean;
		'asthme-controle'?: boolean;
		'diabete-hypo'?: boolean;
		'diabete-complication'?: boolean;
		'arthrose-poussee'?: boolean;
		'osteoporose-fracture'?: boolean;
		/** Premier jour de la grossesse en semaines d'aménorrhée, pour que le compte avance seul. */
		'grossesse-semaine'?: Day;
		'accouchement-date'?: Day;
		cesarienne?: boolean;
		perinee?: boolean;
		chute?: boolean;
		'appui-jambes'?: boolean;
		'jambes-actives'?: boolean;
		'debout-appui'?: boolean;
		moelle?: boolean;
		'prothese-jambe'?: boolean;
		'main-active'?: boolean;
	};
	/** Jour où la personne a confirmé un accord médical pour ses réponses actuelles. */
	clearedOn?: Day;
}

export interface Profile {
	id: string;
	name: string;
	createdAt: number;
	/** Mois de naissance, AAAA-MM : assez précis pour l'âge, moins personnel qu'une date. */
	birth: string;
	sex: Sex;
	height?: number;
	weight?: number;
	build: Build;
	legs: Proportion;
	arms: Proportion;
	level: Level;
	goal: Goal;
	places: Place[];
	equipment: Equipment[];
	/** Accessoires fabriqués : leurs exercices peuvent être choisis d'office. */
	made?: Crafted[];
	sessions: number;
	minutes: number;
	/** Jours préférés, 1 = lundi. */
	days: number[];
	health: Health;
}

/** Ce que le moteur doit savoir d'un exercice pour décider s'il est sûr. */
export interface ExerciseSafety {
	equipment: readonly Equipment[];
	minAge: number;
	impact: Impact;
	intensity: Intensity;
	strains: readonly Strain[];
	posture: Posture;
	/** Mains nécessaires ; 1 : se fait aussi avec un seul bras. Absent : les deux, par prudence. */
	hands?: 0 | 1 | 2;
	/** Au sol ou assis, se fait avec une seule jambe. Absent : il faut les deux, par prudence. */
	oneLeg?: boolean;
	/** Réservé à ces situations : la même chose existe debout, ou n'a de sens qu'avec elles. */
	aids?: readonly (Aid | Limb)[];
	/** Convient à ces périodes. Absent : jamais proposé pendant la grossesse ou le post-partum. */
	maternity?: readonly (typeof MATERNITY)[number][];
	/** Règle propre à l'exercice. Elle peut durcir une règle générale, jamais l'assouplir. */
	health?: Partial<Record<Condition, { status: 'interdit' | 'adapter'; note: Note }>>;
}
