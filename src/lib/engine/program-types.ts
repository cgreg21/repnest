import type { Pattern } from '../data/types.ts';
import type { Day, Place } from './types.ts';

export const WEEKS = 26;
export const PHASES = ['adaptation', 'construction', 'intensification', 'consolidation'] as const;
export type Phase = (typeof PHASES)[number];
export const FOCUSES = ['corps', 'haut', 'bas', 'cardio', 'mobilite'] as const;
export type Focus = (typeof FOCUSES)[number];
export const RATINGS = ['facile', 'bien', 'dur'] as const;
/** Ressenti de la séance. */
export type Rating = (typeof RATINGS)[number];

/** Un exercice dans une séance, avec le détail de ses séries. */
export interface Item {
	exerciseId: string;
	sets: number;
	unit: 'reps' | 'secondes';
	/** Fourchette par série, et par côté si l'exercice se fait un côté après l'autre. */
	amount: [min: number, max: number];
	/** Secondes de repos après chaque série. */
	rest: number;
	/** Répétitions à garder en réserve. */
	reserve?: number;
	/** Secondes de descente, de pause et de montée. */
	tempo?: [down: number, pause: number, up: number];
	/** Repère de souffle, pour ce qui ne se compte pas en répétitions. */
	effort?: 'leger' | 'modere' | 'soutenu';
	/** Série facile de préparation, avant la vraie. */
	ramp?: true;
	/** Bilan : le plus possible, sans aller à l'échec. */
	most?: true;
}

export interface Session {
	programId: string;
	/** « w3s2 » : deuxième séance de la semaine 3. */
	id: string;
	/** De 1 à 26. */
	week: number;
	date: Day;
	focus: Focus;
	place: Place;
	light: boolean;
	tests: Item[];
	warmup: Item[];
	/** Travail d'équilibre, à partir de 65 ans. */
	balance?: Item[];
	main: Item[];
	cooldown: Item[];
	/** Durée estimée, en minutes. */
	minutes: number;
	/** Trop peu d'exercices possibles pour remplir la durée choisie. */
	short?: true;
	done?: { date: Day; rating: Rating; /** Durée réelle, si la séance a été guidée. */ minutes?: number };
}

export type Notice =
	| { code: 'sans-mouvement'; pattern: Pattern; why: 'materiel' | 'sante' }
	| { code: 'courte' }
	/** Moins de 3 séances : l'équilibre se complète avec les mini-séances. */
	| { code: 'equilibre' }
	| { code: 'bilan-partiel' }
	| { code: 'pause' };

export interface ProgramWeek {
	/** Premier jour de la semaine. */
	start: Day;
	/** Semaine de reprise après une longue absence : allégée elle aussi. */
	comeback?: true;
}
export interface Program {
	id: string;
	profileId: string;
	seed: number;
	createdAt: number;
	/** Empreinte des réponses du profil qui ont servi à le construire. */
	basis: string;
	weeks: ProgramWeek[];
	/** Exercices remplacés par la personne. */
	swaps: Record<string, string>;
	notices: Notice[];
}

/** Ce qui a été fait, exercice par exercice. Survit aux changements de programme. */
export interface Log {
	id?: number;
	profileId: string;
	programId: string;
	sessionId: string;
	exerciseId: string;
	date: Day;
	unit: Item['unit'];
	sets: { amount: number; load?: number }[];
	rating: Rating;
	/** Bilan : sert à mesurer les progrès, pas à doser la séance suivante. */
	test?: true;
	/** La personne a signalé une douleur pendant cet exercice. */
	pain?: true;
	/** Séance faite sans l'application : séries notées comme prévues, donc jamais un record. */
	assumed?: true;
}

export const phaseOf = (week: number): Phase =>
	week <= 4 ? 'adaptation' : week <= 12 ? 'construction' : week <= 20 ? 'intensification' : 'consolidation';
export const isLight = (week: number) => week % 4 === 0;
export const TEST_WEEKS: readonly number[] = [1, 13, 26];
