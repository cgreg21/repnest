/** Une posture, ou plusieurs par ordre de préférence : la première qui convient à la personne est gardée. */
export interface FlowStep {
	ids: readonly string[];
	/** 1 : essentielle. 2 et 3 : ajoutées s'il reste du temps, dans cet ordre. */
	rank: 1 | 2 | 3;
	/** Exercice d'effort : travail puis repos, en plusieurs séries. Sinon, geste lent ou position tenue. */
	effort?: true;
}
export const FLOW_KINDS = ['muscu', 'renfo', 'cardio', 'yoga', 'souplesse'] as const;
export type FlowKind = (typeof FLOW_KINDS)[number];
/** Parties du corps des séances de musculation, dans l'ordre d'affichage. */
export const FLOW_AREAS = ['haut', 'bras', 'tronc', 'jambes', 'corps'] as const;
export type FlowArea = (typeof FLOW_AREAS)[number];
export type FlowPosition = 'debout' | 'sol' | 'assis';
/** Séance guidée, dans l'ordre où elle se fait. */
export interface FlowPlan {
	/**
	 * Comment on se tient, dans l'ordre. On ne revient jamais à une position quittée.
	 * Vide en musculation : elle dépend du matériel de la personne.
	 */
	positions: readonly FlowPosition[];
	kind: FlowKind;
	/** Musculation seulement : la partie du corps. */
	area?: FlowArea;
	/** Proposée seulement à qui a un partenaire. */
	duo?: true;
	steps: readonly FlowStep[];
	/** Détente finale, tenue plus longtemps. */
	close: readonly string[];
}

export const step = (rank: FlowStep['rank'], ...ids: string[]): FlowStep => ({ ids, rank });
export const work = (rank: FlowStep['rank'], ...ids: string[]): FlowStep => ({ ids, rank, effort: true });
