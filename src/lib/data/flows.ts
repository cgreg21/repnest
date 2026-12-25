/** Une posture, ou plusieurs par ordre de préférence : la première qui convient à la personne est gardée. */
export interface FlowStep {
	ids: readonly string[];
	/** 1 : essentielle. 2 et 3 : ajoutées s'il reste du temps, dans cet ordre. */
	rank: 1 | 2 | 3;
}
/** Enchaînement de yoga ou de souplesse, dans l'ordre où il se fait. */
export interface FlowPlan {
	/** Comment on se tient, dans l'ordre. On ne revient jamais à une position quittée. */
	positions: readonly ('debout' | 'sol' | 'assis')[];
	yoga: boolean;
	steps: readonly FlowStep[];
	/** Détente finale, tenue plus longtemps. */
	close: readonly string[];
}

export const FLOWS = [
	'reveil', 'yoga-debout', 'yoga-complet', 'dos', 'hanches', 'souplesse', 'soir', 'yoga-chaise', 'epaules'
] as const;
export type FlowId = (typeof FLOWS)[number];

const step = (rank: FlowStep['rank'], ...ids: string[]): FlowStep => ({ ids, rank });

/**
 * Ordre habituel d'un cours : mise en route, debout, au sol, puis détente. Voir docs/seance.md.
 * Une posture plus facile, dans la même position, remplace celle qui ne convient pas.
 */
export const flows: Record<FlowId, FlowPlan> = {
	reveil: {
		positions: ['debout'],
		yoga: false,
		steps: [
			step(1, 'cercles-bras'),
			step(1, 'inclinaison-laterale'),
			step(1, 'extension-dos-debout'),
			step(2, 'balancement-jambe'),
			step(1, 'ouverture-poitrine'),
			step(2, 'etirement-adducteurs'),
			step(2, 'etirement-triceps'),
			step(2, 'dos-appui'),
			step(1, 'etirement-mollets'),
			step(2, 'pectoraux-mur')
		],
		close: ['montagne']
	},
	'yoga-debout': {
		positions: ['debout'],
		yoga: true,
		steps: [
			step(1, 'montagne'),
			step(2, 'inclinaison-laterale'),
			step(1, 'chaise-yoga'),
			step(1, 'guerrier-un'),
			step(1, 'guerrier-deux'),
			step(2, 'triangle', 'etirement-adducteurs'),
			step(2, 'arbre', 'balancement-jambe'),
			step(3, 'guerrier-trois', 'etirement-quadriceps'),
			step(2, 'ouverture-poitrine'),
			step(3, 'etirement-mollets')
		],
		close: ['pince-debout', 'dos-appui']
	},
	'yoga-complet': {
		positions: ['debout', 'sol'],
		yoga: true,
		steps: [
			step(1, 'montagne'),
			step(2, 'chaise-yoga', 'inclinaison-laterale'),
			step(1, 'guerrier-un', 'etirement-mollets'),
			step(2, 'guerrier-deux', 'etirement-adducteurs'),
			step(3, 'triangle', 'ouverture-poitrine'),
			step(3, 'arbre', 'balancement-jambe'),
			step(1, 'salutation-soleil', 'chat-vache'),
			step(2, 'chien-tete-en-bas', 'rotation-thoracique'),
			step(3, 'croissant-lune'),
			step(1, 'cobra', 'sphinx'),
			step(1, 'posture-enfant', 'papillon'),
			step(3, 'bateau', 'bascule-bassin'),
			step(3, 'demi-pont'),
			step(2, 'papillon', 'etirement-ischios-sol'),
			step(3, 'ischios-allonge', 'etirement-hanche')
		],
		close: ['savasana', 'papillon']
	},
	dos: {
		positions: ['sol'],
		yoga: false,
		steps: [
			step(1, 'chat-vache'),
			step(1, 'rotation-thoracique'),
			step(2, 'etirement-hanche'),
			step(1, 'posture-enfant'),
			step(2, 'sphinx', 'cobra'),
			step(1, 'bascule-bassin'),
			step(2, 'genou-poitrine'),
			step(2, 'ischios-allonge', 'etirement-ischios-sol')
		],
		close: ['savasana', 'papillon']
	},
	hanches: {
		positions: ['debout', 'sol'],
		yoga: false,
		steps: [
			step(1, 'balancement-jambe'),
			step(1, 'etirement-adducteurs'),
			step(2, 'etirement-quadriceps'),
			step(2, 'etirement-mollets'),
			step(3, 'squat-profond-tenu', 'mobilite-cheville'),
			step(1, 'etirement-hanche'),
			step(1, 'papillon'),
			step(3, 'pigeon', 'fessier-allonge'),
			step(2, 'etirement-ischios-sol'),
			step(3, 'genou-poitrine'),
			step(3, 'ischios-allonge')
		],
		close: ['savasana', 'bascule-bassin']
	},
	souplesse: {
		positions: ['debout', 'sol'],
		yoga: false,
		steps: [
			step(1, 'inclinaison-laterale'),
			step(3, 'cercles-bras'),
			step(1, 'ouverture-poitrine'),
			step(2, 'etirement-triceps'),
			step(2, 'etirement-quadriceps'),
			step(2, 'etirement-mollets'),
			step(3, 'etirement-adducteurs'),
			step(1, 'etirement-hanche'),
			step(3, 'demi-grand-ecart'),
			step(1, 'chat-vache'),
			step(3, 'posture-enfant'),
			step(1, 'etirement-ischios-sol', 'ischios-allonge'),
			step(3, 'papillon'),
			step(3, 'genou-poitrine')
		],
		close: ['savasana', 'papillon', 'bascule-bassin']
	},
	soir: {
		positions: ['sol'],
		yoga: true,
		steps: [
			step(1, 'chat-vache'),
			step(1, 'posture-enfant'),
			step(2, 'sphinx'),
			step(1, 'papillon'),
			step(2, 'etirement-ischios-sol'),
			step(2, 'ischios-allonge'),
			step(1, 'genou-poitrine'),
			step(3, 'torsion-allongee'),
			step(2, 'bascule-bassin'),
			step(3, 'jambes-au-mur')
		],
		close: ['savasana', 'papillon']
	},
	'yoga-chaise': {
		positions: ['assis'],
		yoga: true,
		steps: [
			step(1, 'cercles-epaules'),
			step(1, 'bras-au-ciel-assis'),
			step(1, 'inclinaison-cote-assise'),
			step(1, 'chat-vache-assis'),
			step(1, 'torsion-assise'),
			step(2, 'poitrine-assise'),
			step(2, 'etreinte-dos'),
			step(2, 'ischios-assis', 'epaule-croisee'),
			step(2, 'fessier-assis', 'demi-tour-bras-assis'),
			step(3, 'inclinaison-cou'),
			step(3, 'etirement-poignets'),
			step(3, 'inclinaison-assise')
		],
		close: ['respiration-ventre']
	},
	epaules: {
		positions: ['assis'],
		yoga: false,
		steps: [
			step(1, 'inclinaison-cou'),
			step(1, 'cercles-epaules'),
			step(1, 'epaule-croisee'),
			step(1, 'etreinte-dos'),
			step(1, 'poitrine-assise'),
			step(2, 'bras-au-ciel-assis'),
			step(2, 'inclinaison-cote-assise'),
			step(2, 'demi-tour-bras-assis'),
			step(2, 'cercles-poignets'),
			step(2, 'etirement-poignets')
		],
		close: ['respiration-ventre']
	}
};
