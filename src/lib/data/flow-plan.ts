import type { Prop } from './types.ts';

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
	/** Objet autour duquel la séance est construite. */
	object?: Prop;
	steps: readonly FlowStep[];
	/** Détente finale, tenue plus longtemps. */
	close: readonly string[];
}

export const step = (rank: FlowStep['rank'], ...ids: string[]): FlowStep => ({ ids, rank });
export const work = (rank: FlowStep['rank'], ...ids: string[]): FlowStep => ({ ids, rank, effort: true });
/**
 * Séance écrite sur une ligne par étape : rang, « ! » pour un effort, puis les exercices par ordre
 * de préférence.
 */
export function plan(kind: FlowKind, positions: readonly FlowPosition[], text: string, close: string): FlowPlan {
	const steps = text.trim().split('\n').map((line): FlowStep => {
		const [, rank, effort, ids] = /^([123])(!?) (.+)$/.exec(line.trim())!;
		return { ids: ids!.split(' '), rank: Number(rank) as FlowStep['rank'], ...(effort ? { effort: true as const } : {}) };
	});
	return { kind, positions, steps, close: close.split(' ') };
}
