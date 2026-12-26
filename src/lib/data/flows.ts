/** Une posture, ou plusieurs par ordre de préférence : la première qui convient à la personne est gardée. */
export interface FlowStep {
	ids: readonly string[];
	/** 1 : essentielle. 2 et 3 : ajoutées s'il reste du temps, dans cet ordre. */
	rank: 1 | 2 | 3;
	/** Exercice d'effort : travail puis repos, en plusieurs séries. Sinon, geste lent ou position tenue. */
	effort?: true;
}
export const FLOW_KINDS = ['yoga', 'souplesse', 'renfo', 'cardio'] as const;
export type FlowKind = (typeof FLOW_KINDS)[number];
/** Séance guidée, dans l'ordre où elle se fait. */
export interface FlowPlan {
	/** Comment on se tient, dans l'ordre. On ne revient jamais à une position quittée. */
	positions: readonly ('debout' | 'sol' | 'assis')[];
	kind: FlowKind;
	/** Proposée seulement à qui a un partenaire. */
	duo?: true;
	steps: readonly FlowStep[];
	/** Détente finale, tenue plus longtemps. */
	close: readonly string[];
}

export const FLOWS = [
	'reveil', 'yoga-debout', 'yoga-complet', 'dos', 'hanches', 'souplesse', 'soir', 'yoga-chaise', 'epaules',
	'abdos', 'jambes-fessiers', 'haut-du-corps', 'corps-entier', 'renfo-assis', 'a-deux', 'cardio-doux', 'cardio-assis',
	'yoga-matin', 'yoga-equilibre', 'jambes-souples', 'poitrine-ouverte', 'dos-assis', 'fessiers', 'gainage-debout',
	'posture', 'stabilite', 'buste-assis', 'cardio-boxe', 'cardio-tonique', 'rythme-assis', 'etirements-duo'
] as const;
export type FlowId = (typeof FLOWS)[number];

const step = (rank: FlowStep['rank'], ...ids: string[]): FlowStep => ({ ids, rank });
const work = (rank: FlowStep['rank'], ...ids: string[]): FlowStep => ({ ids, rank, effort: true });
/** Vrai pour une séance de renforcement ou de cardio, avec des séries et du repos. */
export const isEffortFlow = (id: FlowId) => ['renfo', 'cardio'].includes(flows[id].kind);

/**
 * Ordre habituel d'un cours : mise en route, debout, au sol, puis détente. Voir docs/seance.md.
 * Une posture plus facile, dans la même position, remplace celle qui ne convient pas.
 */
export const flows: Record<FlowId, FlowPlan> = {
	reveil: {
		positions: ['debout'],
		kind: 'souplesse',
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
		kind: 'yoga',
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
		kind: 'yoga',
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
		kind: 'souplesse',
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
		kind: 'souplesse',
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
		kind: 'souplesse',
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
		kind: 'yoga',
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
		kind: 'yoga',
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
		kind: 'souplesse',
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
	},

	/* Renforcement et cardio : mise en route, efforts, puis retour au calme */
	abdos: {
		positions: ['sol'],
		kind: 'renfo',
		steps: [
			step(1, 'chat-vache', 'bascule-bassin'),
			step(2, 'bascule-bassin'),
			work(1, 'dead-bug'),
			work(1, 'planche', 'planche-genoux', 'dead-bug'),
			work(2, 'crunch-croise', 'crunch-mains-dos', 'pont-fessier'),
			work(1, 'planche-laterale', 'planche-laterale-genoux', 'coquille'),
			work(2, 'abaisse-jambes', 'toucher-talons', 'bascule-bassin'),
			work(2, 'velo-au-sol', 'crunch', 'pont-une-jambe'),
			work(3, 'bird-dog', 'extension-hanche-ventre'),
			step(1, 'sphinx', 'cobra'),
			step(3, 'posture-enfant')
		],
		close: ['savasana', 'papillon']
	},
	'jambes-fessiers': {
		positions: ['debout', 'sol'],
		kind: 'renfo',
		steps: [
			step(1, 'marche-sur-place', 'marche-appui'),
			step(3, 'balancement-jambe'),
			work(1, 'squat', 'assis-debout', 'assis-debout-appui'),
			work(1, 'fente-arriere', 'fente-appui', 'hanche-appui'),
			work(3, 'fente-laterale', 'squat-sumo', 'mini-squat-appui'),
			work(2, 'mollets-debout', 'mollets-appui'),
			work(1, 'pont-une-jambe', 'pont-fessier', 'bassin-coussin'),
			work(2, 'abduction-allongee', 'coquille'),
			work(3, 'extension-hanche-ventre', 'coquille'),
			step(2, 'etirement-ischios-sol'),
			step(3, 'papillon')
		],
		close: ['savasana', 'papillon']
	},
	'haut-du-corps': {
		positions: ['debout', 'sol'],
		kind: 'renfo',
		steps: [
			step(1, 'cercles-bras', 'inclinaison-laterale'),
			step(3, 'ouverture-poitrine'),
			work(1, 'pompe-mur', 'pompe-mur-un-bras'),
			work(1, 'tirage-serviette', 'boxe'),
			work(2, 'boxe', 'rotation-debout'),
			work(1, 'pompe', 'pompe-genoux', 'dead-bug'),
			work(1, 'nageur', 'superman', 'bird-dog', 'pont-fessier'),
			work(3, 'dips-chaise', 'planche-genoux', 'dead-bug'),
			work(2, 'superman', 'bird-dog', 'coquille'),
			step(2, 'posture-enfant'),
			step(3, 'rotation-thoracique', 'papillon')
		],
		close: ['savasana', 'papillon']
	},
	'corps-entier': {
		positions: ['debout', 'sol'],
		kind: 'renfo',
		steps: [
			step(1, 'marche-sur-place', 'marche-appui'),
			step(3, 'cercles-bras', 'inclinaison-laterale'),
			work(1, 'squat', 'assis-debout', 'assis-debout-appui'),
			work(1, 'tirage-serviette', 'boxe'),
			work(2, 'fente-arriere', 'fente-appui', 'hanche-appui'),
			work(3, 'squat-bras-leves', 'pas-lateral'),
			work(1, 'pompe', 'pompe-genoux', 'nageur'),
			work(1, 'pont-fessier', 'coquille'),
			work(2, 'planche', 'planche-genoux', 'dead-bug'),
			work(3, 'bird-dog', 'superman', 'abduction-allongee'),
			step(2, 'posture-enfant', 'genou-poitrine'),
			step(3, 'etirement-ischios-sol')
		],
		close: ['savasana', 'papillon']
	},
	'renfo-assis': {
		positions: ['assis'],
		kind: 'renfo',
		steps: [
			step(1, 'cercles-epaules'),
			work(1, 'poussee-haute-assise', 'rotation-externe-assise'),
			work(1, 'rameur-assis', 'serrage-omoplates'),
			work(1, 'recul-assis'),
			work(2, 'extension-genou-bureau', 'ecarte-bras-assis'),
			work(2, 'mollets-assis', 'mains-contre-cuisses'),
			work(2, 'rotation-assise', 'flexion-cote-assise'),
			work(3, 'pression-paumes', 'bras-en-y-assis'),
			work(3, 'serrage-omoplates', 'buste-avant-assis'),
			step(2, 'poitrine-assise'),
			step(3, 'chat-vache-assis')
		],
		close: ['respiration-ventre']
	},
	/* Les deux personnes font toujours le même geste au même moment : personne n'attend son tour. */
	'a-deux': {
		positions: ['debout', 'sol'],
		kind: 'renfo',
		duo: true,
		steps: [
			step(1, 'marche-sur-place', 'marche-appui'),
			step(2, 'epaules-duo', 'inclinaison-laterale'),
			work(1, 'squat-duo'),
			work(1, 'poussee-duo'),
			work(1, 'fente-duo'),
			work(3, 'equilibre-duo'),
			work(2, 'dos-a-dos'),
			work(1, 'tirage-duo'),
			work(1, 'planche-duo'),
			work(2, 'releve-duo'),
			work(2, 'bateau-duo'),
			work(3, 'pompe-duo'),
			step(1, 'etirement-ischios-sol'),
			step(2, 'posture-enfant', 'genou-poitrine')
		],
		close: ['savasana', 'papillon']
	},
	'cardio-doux': {
		positions: ['debout'],
		kind: 'cardio',
		steps: [
			step(1, 'marche-sur-place', 'marche-appui'),
			step(2, 'cercles-bras', 'inclinaison-laterale'),
			work(1, 'pas-lateral'),
			work(1, 'boxe', 'talons-avant'),
			work(1, 'jack-sans-saut', 'marche-gainee'),
			work(2, 'coude-genou', 'rotation-debout'),
			work(2, 'talons-avant'),
			work(2, 'squat-bras-leves', 'assis-debout'),
			work(3, 'coups-de-pied', 'pas-croises'),
			step(1, 'etirement-mollets'),
			step(3, 'ouverture-poitrine')
		],
		close: ['montagne', 'dos-appui']
	},
	'cardio-assis': {
		positions: ['assis'],
		kind: 'cardio',
		steps: [
			step(1, 'cercles-epaules'),
			work(1, 'moulinets-assis'),
			work(1, 'boxe-assise'),
			work(2, 'talons-pointes-assis', 'rotation-assise'),
			work(1, 'crawl-assis'),
			work(2, 'uppercuts-assis'),
			work(2, 'pantin-assis', 'pantin-bras-assis'),
			work(3, 'marche-assise', 'bucheron-assis'),
			step(2, 'poitrine-assise'),
			step(3, 'etreinte-dos', 'inclinaison-cote-assise')
		],
		close: ['respiration-ventre']
	},

	/* Suite : une ou plusieurs séances de plus dans chaque famille */
	'yoga-matin': {
		positions: ['debout'],
		kind: 'yoga',
		steps: [
			step(1, 'montagne'),
			step(1, 'deroule-colonne', 'inclinaison-laterale'),
			step(1, 'demi-pince-debout', 'dos-appui'),
			step(2, 'inclinaison-laterale'),
			step(1, 'chaise-yoga'),
			step(1, 'guerrier-un'),
			step(2, 'deesse', 'etirement-adducteurs'),
			step(2, 'fente-haute', 'etirement-mollets'),
			step(3, 'guerrier-inverse', 'guerrier-deux'),
			step(3, 'etirement-quadriceps')
		],
		close: ['ouverture-poitrine']
	},
	'yoga-equilibre': {
		positions: ['debout'],
		kind: 'yoga',
		steps: [
			step(1, 'montagne'),
			step(2, 'balancement-lateral-jambe'),
			step(1, 'chaise-yoga'),
			step(1, 'guerrier-un'),
			step(1, 'arbre', 'balancement-jambe'),
			step(2, 'fente-haute', 'etirement-mollets'),
			step(2, 'demi-lune', 'triangle'),
			step(2, 'guerrier-trois', 'guerrier-deux'),
			step(3, 'danseur', 'etirement-quadriceps'),
			step(2, 'ouverture-poitrine')
		],
		close: ['demi-pince-debout', 'dos-appui']
	},
	'jambes-souples': {
		positions: ['debout', 'sol'],
		kind: 'souplesse',
		steps: [
			step(1, 'balancement-jambe'),
			step(2, 'balancement-lateral-jambe'),
			step(1, 'etirement-mollets'),
			step(1, 'etirement-soleaire'),
			step(1, 'etirement-quadriceps'),
			step(2, 'etirement-adducteurs'),
			step(1, 'etirement-hanche'),
			step(3, 'lezard', 'demi-grand-ecart'),
			step(1, 'etirement-ischios-sol', 'ischios-allonge'),
			step(2, 'fessier-allonge'),
			step(3, 'papillon')
		],
		close: ['savasana', 'genou-poitrine']
	},
	'poitrine-ouverte': {
		positions: ['debout'],
		kind: 'souplesse',
		steps: [
			step(1, 'cercles-bras'),
			step(1, 'anges-mur'),
			step(1, 'pectoraux-mur'),
			step(1, 'ouverture-poitrine'),
			step(2, 'etirement-triceps'),
			step(2, 'dos-appui'),
			step(2, 'inclinaison-laterale'),
			step(2, 'passage-serviette'),
			step(2, 'extension-dos-debout'),
			step(3, 'deroule-colonne')
		],
		close: ['montagne']
	},
	'dos-assis': {
		positions: ['assis'],
		kind: 'souplesse',
		steps: [
			step(1, 'cercles-epaules'),
			step(1, 'chat-vache-assis'),
			step(1, 'inclinaison-cote-assise'),
			step(1, 'torsion-assise'),
			step(1, 'etreinte-dos'),
			step(2, 'bras-au-ciel-assis'),
			step(2, 'inclinaison-cou'),
			step(2, 'inclinaison-assise'),
			step(2, 'poitrine-assise'),
			step(3, 'epaule-croisee'),
			step(3, 'demi-tour-bras-assis')
		],
		close: ['respiration-ventre']
	},
	fessiers: {
		positions: ['sol'],
		kind: 'renfo',
		steps: [
			step(1, 'bascule-bassin'),
			step(2, 'genou-poitrine'),
			work(1, 'pont-fessier', 'bassin-coussin'),
			work(1, 'coquille'),
			work(1, 'abduction-allongee'),
			work(1, 'pont-coussin', 'bassin-coussin'),
			work(1, 'extension-hanche-ventre'),
			work(2, 'pont-une-jambe', 'pont-marche'),
			work(2, 'adduction-allongee'),
			work(3, 'bird-dog'),
			step(2, 'fessier-allonge'),
			step(3, 'papillon')
		],
		close: ['savasana', 'papillon']
	},
	'gainage-debout': {
		positions: ['debout'],
		kind: 'renfo',
		steps: [
			step(1, 'marche-sur-place', 'marche-appui'),
			step(2, 'inclinaison-laterale'),
			work(1, 'marche-gainee'),
			work(1, 'rotation-debout'),
			work(1, 'genou-leve-appui', 'hanche-appui'),
			work(1, 'charniere-hanche'),
			work(1, 'coude-genou', 'squat-mollets'),
			work(2, 'squat-boxe', 'boxe'),
			work(2, 'pompe-mur'),
			work(3, 'fente-croisee', 'fente-appui'),
			step(2, 'extension-dos-debout'),
			step(3, 'deroule-colonne')
		],
		close: ['dos-appui', 'montagne']
	},
	posture: {
		positions: ['debout', 'sol'],
		kind: 'renfo',
		steps: [
			step(1, 'cercles-bras'),
			step(2, 'anges-mur'),
			work(1, 'tirage-serviette'),
			work(1, 'charniere-hanche'),
			work(2, 'pompe-mur'),
			work(1, 'extension-dos-sol'),
			work(1, 'bird-dog'),
			work(1, 'dead-bug'),
			work(2, 'nageur', 'extension-hanche-ventre'),
			work(2, 'pont-fessier'),
			work(3, 'planche', 'planche-genoux'),
			step(1, 'posture-enfant'),
			step(3, 'rotation-thoracique')
		],
		close: ['savasana', 'papillon']
	},
	stabilite: {
		positions: ['debout'],
		kind: 'renfo',
		steps: [
			step(1, 'marche-sur-place', 'marche-appui'),
			step(2, 'mobilite-cheville'),
			work(1, 'transfert-poids'),
			work(1, 'pointes-talons'),
			work(1, 'pas-avant-arriere'),
			work(1, 'genou-leve-appui', 'pieds-decales'),
			work(1, 'marche-ligne', 'pas-cotes'),
			work(2, 'mini-squat-appui'),
			work(2, 'mollets-appui'),
			work(3, 'marche-talons', 'hanche-appui'),
			work(3, 'marche-pointes', 'marche-arriere'),
			step(1, 'etirement-mollets')
		],
		close: ['montagne', 'dos-appui']
	},
	'buste-assis': {
		positions: ['assis'],
		kind: 'renfo',
		steps: [
			step(1, 'cercles-epaules'),
			work(1, 'tirage-serviette-assis', 'serrage-omoplates'),
			work(1, 'rotation-assise', 'flexion-cote-assise'),
			work(1, 'crunch-assis', 'buste-avant-assis'),
			work(1, 'buste-sans-dossier', 'ecarte-bras-assis'),
			work(1, 'rameur-assis'),
			work(2, 'serrage-omoplates'),
			work(2, 'essorage-serviette'),
			work(2, 'marche-assise', 'mains-contre-cuisses'),
			work(3, 'pression-paumes', 'rotation-externe-assise'),
			step(2, 'inclinaison-cote-assise'),
			step(3, 'torsion-assise')
		],
		close: ['respiration-ventre']
	},
	'cardio-boxe': {
		positions: ['debout'],
		kind: 'cardio',
		steps: [
			step(1, 'marche-sur-place', 'marche-appui'),
			step(2, 'cercles-bras'),
			work(1, 'boxe'),
			work(1, 'pas-lateral'),
			work(1, 'squat-boxe', 'talons-avant'),
			work(1, 'coups-de-pied'),
			work(1, 'rotation-debout'),
			work(2, 'coude-genou'),
			work(2, 'genoux-marches'),
			work(3, 'jack-sans-saut'),
			step(1, 'etirement-triceps'),
			step(3, 'etirement-mollets')
		],
		close: ['ouverture-poitrine', 'dos-appui']
	},
	'cardio-tonique': {
		positions: ['debout'],
		kind: 'cardio',
		steps: [
			step(1, 'marche-sur-place', 'marche-appui'),
			step(2, 'balancement-jambe'),
			work(1, 'genoux-marches'),
			work(1, 'talons-fesses-marches'),
			work(1, 'squat-bras-leves', 'squat-mollets'),
			work(1, 'pas-croises', 'pas-lateral'),
			work(1, 'jack-sans-saut'),
			work(2, 'squat-mollets'),
			work(2, 'talons-avant'),
			work(3, 'boxe'),
			step(1, 'etirement-quadriceps'),
			step(3, 'etirement-soleaire')
		],
		close: ['dos-appui', 'montagne']
	},
	'rythme-assis': {
		positions: ['assis'],
		kind: 'cardio',
		steps: [
			step(1, 'cercles-epaules'),
			work(1, 'corde-assise'),
			work(1, 'ski-assis'),
			work(1, 'boxe-assise'),
			work(1, 'pantin-bras-assis'),
			work(1, 'crawl-assis'),
			work(2, 'uppercuts-assis'),
			work(2, 'rotation-assise', 'bucheron-assis'),
			work(3, 'moulinets-assis'),
			step(2, 'etreinte-dos'),
			step(3, 'bras-au-ciel-assis')
		],
		close: ['respiration-ventre']
	},
	'etirements-duo': {
		positions: ['debout', 'sol'],
		kind: 'souplesse',
		duo: true,
		steps: [
			step(1, 'cercles-bras'),
			step(1, 'epaules-duo'),
			step(1, 'quadriceps-duo'),
			step(2, 'inclinaison-laterale'),
			step(2, 'etirement-mollets'),
			step(2, 'etirement-adducteurs'),
			step(1, 'ischios-duo'),
			step(2, 'papillon'),
			step(2, 'posture-enfant'),
			step(3, 'fessier-allonge'),
			step(3, 'rotation-thoracique')
		],
		close: ['savasana', 'papillon']
	}
};
