import { step, work, type FlowArea, type FlowPlan, type FlowStep } from './flow-plan.ts';

/**
 * Séances de musculation par partie du corps. Chaque étape cite des exercices par ordre de préférence :
 * barre et machines, puis haltères et kettlebell, élastiques, objets de la maison, et enfin sans rien.
 * Le moteur garde le premier que la personne peut faire, avec son matériel, son niveau et sa santé.
 */
const list = (ids: string) => ids.trim().split(/\s+/);

/* Pectoraux */
const PRESS = list(`developpe-couche developpe-machine developpe-couche-halteres developpe-sol-halteres developpe-elastique
	developpe-sol-sac developpe-sol-bouteilles pompe pompe-genoux developpe-assis pompe-mur pression-paumes`);
const INCLINE = list('developpe-incline-halteres developpe-crush pompe-declinee pompe-inclinee pompe-mur-un-bras pompe-genoux-lente pompe-mur developpe-un-bras-assis pression-paumes');
const OPEN = list('pullover-haltere developpe-sol-halteres-alterne developpe-elastique-alterne pompe-large pompe-inclinee-pause pompe-mur-lente developpe-assis-alterne presse-livre pression-paumes');
const PUSHUP = list('pompe pompe-genoux pompe-inclinee pompe-mur developpe-assis pression-paumes');

/* Dos */
const PULLDOWN = list(`traction tirage-vertical-machine traction-elastique traction-negative tirage-vertical-elastique tirage-haut-assis
	nageur bras-en-y-assis`);
const ROW = list(`rowing-barre tirage-horizontal-machine rowing-penche-halteres rowing-australien rowing-penche-elastique rowing-kettlebell
	rowing-sac rowing-penche-bouteilles tirage-assis rowing-un-bras-assis tirage-serviette tirage-serviette-assis rameur-assis`);
const ROW_ONE = list('rowing-haltere rowing-kettlebell tirage-elastique-assis rowing-bidon tirage-un-bras-assis rowing-un-bras-assis tirage-serviette tirage-serviette-assis rameur-assis');
const LATS = list('tirage-bras-tendus-poulie pullover-haltere tirage-vertical-elastique tirage-serviette tirage-haut-assis nageur mains-crochetees-assis');
const LOW_BACK = list('extension-dos-sol superman bird-dog buste-avant-assis');

/* Épaules et haut du dos */
const OVERHEAD = list(`developpe-militaire developpe-epaules-machine developpe-epaules-halteres developpe-kettlebell developpe-epaules-elastique
	developpe-sac developpe-epaules-bouteilles developpe-epaules-assis epaule-un-bras-assis developpe-epaules-assis-bouteilles poussee-haute-assise`);
const SIDE = list('elevations-laterales elevations-laterales-bouteilles elevations-assises elevations-assises-bouteilles ecarte-assis ecarte-bras-assis');
const FRONT = list('elevations-frontales developpe-epaules-elastique-alterne elevations-frontales-bouteilles developpe-arnold boxe boxe-assise');
const REAR = list('tirage-visage-poulie oiseau-halteres tirage-visage-elastique ecarte-elastique oiseau-bouteilles ecarte-assis nageur bras-en-y-assis ecarte-bras-assis');
const CUFF = list('rotation-externe-elastique rotation-epaule-assise rotation-externe-assise');
const SHRUG = list('haussement-epaules-halteres haussement-epaules-kettlebell haussement-cabas serrage-omoplates');

/* Bras */
const CURL = list('curl-barre curl-poulie curl-halteres curl-elastique curl-sac curl-bouteilles curl-assis curl-assis-bouteilles flexion-contre-main');
const HAMMER = list('curl-marteau curl-marteau-kettlebell rowing-australien-supination curl-elastique-alterne curl-bouteilles-alterne curl-assis-alterne curl-assis-bouteilles-alterne uppercuts-assis');
const CURL_ONE = list('curl-concentre curl-poulie-un-bras curl-elastique-un-bras curl-bouteilles-un-bras flexion-contre-main');
const CURL_SLOW = list('traction-supination curl-halteres-pause curl-barre-pause curl-poulie-pause curl-elastique-pause curl-sac-pause curl-bouteilles-pause curl-bouteilles curl-assis-pause curl-assis-bouteilles-pause uppercuts-assis');
const TRICEPS = list(`developpe-serre triceps-poulie extension-triceps-haltere extension-triceps-elastique extension-triceps-sac extension-triceps-bouteille
	dips-chaise triceps-assis triceps-assis-bouteille poussee-accoudoirs pompe-mur-lente poussee-haute-assise`);
const TRICEPS_TWO = list('barre-front-halteres kickback-halteres extension-triceps-elastique-un-bras triceps-poulie-un-bras kickback-bouteilles pompe-serree triceps-assis-bouteille ski-assis');
const DIPS = list('pompe-serree dips-chaise dips-chaise-demi pompe-genoux pompe-inclinee pompe-mur poussee-haute-assise-alterne');
const WRIST = list('curl-poignets-halteres curl-poignets-bouteilles essorage-serviette');
const REVERSE = list('curl-inverse-halteres curl-marteau curl-bouteilles-alterne essorage-serviette');
const GRIP = list('marche-fermier marche-fermier-kettlebell suspension-active marche-cabas porter-bidon essorage-serviette corde-assise');

/* Tronc */
const PLANK = list('planche planche-genoux dead-bug recul-assis');
const CRUNCH = list('enroulement-poulie crunch-haltere crunch-jambes-levees crunch crunch-assis');
const LEGS_UP = list('releve-genoux-suspendu crunch-inverse abaisse-jambes abaisse-jambes-demi cercles-jambe-sol marche-assise mains-contre-cuisses');
const TWIST = list('rotation-elastique rotation-russe-bouteille rotation-russe velo-au-sol rotation-debout rotation-assise');
const SIDE_PLANK = list('planche-laterale planche-laterale-genoux toucher-talons flexion-cote-assise');
const CARRY = list('porter-valise marche-rack-kettlebell porter-bidon marche-cabas marche-gainee marche-assise bucheron-assis');

/* Jambes */
const SQUAT = list('squat-barre squat-box presse-cuisses squat-goblet squat-kettlebell squat-elastique squat-sac squat-bidon squat assis-debout assis-debout-appui');
const LUNGE = list('squat-bulgare-halteres fente-arriere-halteres fente-kettlebell fente-arriere-bouteilles fente-arriere fente-statique fente-appui hanche-appui');
const QUADS = list('extension-jambes-machine squat-avant montee-marche-halteres squat-pulse squat-mollets chaise-mur mini-squat-appui extension-genou-bureau');
const WALL = list('chaise-mur squat-tenue mini-squat-appui-pause mini-squat-appui marche-assise');
const HINGE = list('souleve-de-terre souleve-roumain souleve-roumain-halteres souleve-kettlebell charniere-elastique souleve-roumain-sac souleve-bidon charniere-hanche');
const HAMS = list('flexion-jambes-machine souleve-une-jambe-haltere flexion-jambe-elastique souleve-une-jambe pont-marche talons-fesses-marches extension-hanche-ventre');
const HAMS_FLOOR = list('ischios-nordique glisse-ischios pont-une-jambe pont-marche extension-hanche-ventre pont-fessier');
const BRIDGE = list('hip-thrust pont-fessier-haltere pont-fessier-kettlebell pont-banc pont-fessier bassin-coussin');
const KICK = list('kickback-elastique extension-hanche-sol extension-hanche-ventre hanche-appui');
const ABDUCT = list('abduction-elastique pas-lateral-elastique abduction-allongee coquille pas-cotes');
const CLAM = list('coquille abduction-allongee-pause pas-lateral-elastique pas-cotes transfert-poids');
const ADDUCT = list('adduction-elastique adduction-allongee pont-coussin serrage-coussin');
const SUMO = list('squat-sumo-haltere squat-sumo-kettlebell squat-sumo deesse serrage-coussin');
const CALF = list('mollets-barre mollets-presse mollets-halteres mollets-kettlebell mollets-cabas mollets-debout mollets-appui mollets-assis');
const CALF_TWO = list('mollets-une-jambe mollets-debout-pause mollets-debout mollets-appui-lente mollets-appui talons-pointes-assis');

/* Mise en route et étirements : assis pour qui ne se lève pas. */
const ARMS = list('cercles-bras cercles-epaules');
const SPINE = list('extension-dos-debout inclinaison-laterale chat-vache-assis');
const WALK = list('marche-sur-place marche-appui talons-pointes-assis cercles-epaules');
const HIPS = list('balancement-jambe charniere-hanche chevilles-assises');
const CHEST_STRETCH = list('ouverture-poitrine pectoraux-mur poitrine-assise');
const BACK_STRETCH = list('dos-appui posture-enfant etreinte-dos');
const SHOULDER_STRETCH = list('epaule-croisee etreinte-dos');
const BICEPS_STRETCH = list('demi-tour-bras-assis poitrine-assise');
const TRICEPS_STRETCH = list('etirement-triceps triceps-etire-assis');
const WRIST_STRETCH = list('etirement-poignets cercles-poignets');
const BELLY_STRETCH = list('sphinx cobra extension-dos-debout bras-au-ciel-assis');
const SIDE_STRETCH = list('inclinaison-laterale inclinaison-cote-assise');
const QUAD_STRETCH = list('etirement-quadriceps etirement-hanche quadriceps-ventre chevilles-assises');
const HAM_STRETCH = list('etirement-ischios-sol ischios-allonge ischios-assis');
const GLUTE_STRETCH = list('fessier-allonge genou-poitrine fessier-assis');
const INNER_STRETCH = list('papillon etirement-adducteurs ischios-assis');
const CALF_STRETCH = list('etirement-mollets etirement-soleaire chevilles-assises');
const REST = ['savasana', 'papillon', 'respiration-ventre'];
const UPRIGHT = ['montagne', 'respiration-ventre'];

const s = (rank: FlowStep['rank'], ids: readonly string[]) => step(rank, ...ids);
const w = (rank: FlowStep['rank'], ids: readonly string[]) => work(rank, ...ids);
const plan = (area: FlowArea, close: readonly string[], ...steps: FlowStep[]): FlowPlan => ({ positions: [], kind: 'muscu', area, steps, close });
/** Séance tenue par un seul matériel : proposée seulement à qui l'a. */
const kit = (...steps: FlowStep[]): FlowPlan => plan('corps', UPRIGHT, ...steps);

export const MUSCU_FLOWS = [
	'pectoraux', 'dos-large', 'trapezes', 'epaules-rondes', 'pousser', 'tirer', 'pectoraux-dos', 'dos-epaules', 'haut-complet', 'haut-assis',
	'biceps', 'triceps', 'bras', 'avant-bras', 'pectoraux-triceps', 'dos-biceps', 'epaules-bras',
	'ventre', 'taille', 'lombaires', 'tronc-complet',
	'quadriceps', 'ischios', 'fessiers-muscu', 'mollets', 'cuisses-interieur', 'quadriceps-mollets', 'fessiers-ventre', 'jambes-completes',
	'corps-muscu', 'jambes-epaules', 'poids-du-corps', 'objets-maison', 'bouteilles', 'sac-a-dos', 'halteres', 'kettlebell', 'elastiques', 'barre', 'barre-traction', 'machines'
] as const;

export const muscu: Record<(typeof MUSCU_FLOWS)[number], FlowPlan> = {
	/* Haut du corps */
	pectoraux: plan('haut', REST, s(1, ARMS), s(2, SPINE), w(1, PRESS), w(1, INCLINE), w(1, OPEN), w(1, PUSHUP), w(2, list('developpe-machine-lente developpe-couche-halteres-lente developpe-sol-halteres-lente developpe-elastique-un-bras developpe-sol-sac-lente pompe-genoux-pause pompe-mur-lente')), s(1, CHEST_STRETCH), s(3, SHOULDER_STRETCH)),
	'dos-large': plan('haut', REST, s(1, ARMS), s(2, SPINE), w(1, PULLDOWN), w(1, ROW), w(1, ROW_ONE), w(1, LATS), w(2, REAR), w(3, LOW_BACK), s(1, BACK_STRETCH), s(3, SHOULDER_STRETCH)),
	trapezes: plan('haut', UPRIGHT, s(1, ARMS), s(2, SPINE), w(1, SHRUG), w(1, REAR), w(1, ROW), w(1, list('nageur bras-en-y-assis')), w(2, list('marche-fermier marche-cabas serrage-omoplates')), w(2, CUFF), s(1, list('inclinaison-cou')), s(2, SHOULDER_STRETCH)),
	'epaules-rondes': plan('haut', UPRIGHT, s(1, ARMS), s(2, SPINE), w(1, OVERHEAD), w(1, SIDE), w(1, REAR), w(1, FRONT), w(2, CUFF), w(3, list('elevations-laterales-pause elevations-laterales-bouteilles-lente pompe-pike-demi pantin-bras-assis')), s(1, SHOULDER_STRETCH), s(2, CHEST_STRETCH)),
	pousser: plan('haut', UPRIGHT, s(1, ARMS), s(2, CHEST_STRETCH), w(1, PRESS), w(1, OVERHEAD), w(1, INCLINE), w(1, TRICEPS), w(2, SIDE), w(3, TRICEPS_TWO), s(1, TRICEPS_STRETCH), s(3, SHOULDER_STRETCH)),
	tirer: plan('haut', UPRIGHT, s(1, ARMS), s(2, SPINE), w(1, PULLDOWN), w(1, ROW), w(1, CURL), w(1, REAR), w(2, LATS), w(3, HAMMER), s(1, BACK_STRETCH), s(3, WRIST_STRETCH)),
	'pectoraux-dos': plan('haut', REST, s(1, ARMS), s(3, SPINE), w(1, PRESS), w(1, ROW), w(1, INCLINE), w(1, PULLDOWN), w(2, OPEN), w(2, REAR), s(1, CHEST_STRETCH), s(2, BACK_STRETCH)),
	'dos-epaules': plan('haut', UPRIGHT, s(1, ARMS), s(3, SPINE), w(1, PULLDOWN), w(1, OVERHEAD), w(1, ROW), w(1, SIDE), w(2, REAR), w(2, SHRUG), s(1, BACK_STRETCH), s(2, SHOULDER_STRETCH)),
	'haut-complet': plan('haut', REST, s(1, ARMS), s(3, SPINE), w(1, PRESS), w(1, ROW), w(1, OVERHEAD), w(1, CURL), w(2, PULLDOWN), w(2, TRICEPS), w(3, SIDE), s(1, CHEST_STRETCH), s(3, BACK_STRETCH)),
	'haut-assis': plan('haut', ['respiration-ventre'], s(1, list('cercles-epaules')), s(2, list('bras-au-ciel-assis')),
		w(1, list('developpe-epaules-machine developpe-epaules-assis developpe-epaules-assis-bouteilles poussee-haute-assise')),
		w(1, list('tirage-horizontal-machine tirage-assis rowing-un-bras-assis tirage-serviette-assis rameur-assis')),
		w(1, list('curl-assis curl-assis-bouteilles flexion-contre-main')),
		w(1, list('developpe-machine developpe-assis pression-paumes')),
		w(2, list('elevations-assises ecarte-assis elevations-assises-bouteilles ecarte-bras-assis')),
		w(2, list('triceps-assis triceps-assis-bouteille ski-assis')),
		w(3, list('tirage-vertical-machine tirage-haut-assis serrage-omoplates')),
		s(1, list('etreinte-dos')), s(2, list('poitrine-assise'))),

	/* Bras */
	biceps: plan('bras', UPRIGHT, s(1, ARMS), s(2, list('cercles-poignets')), w(1, CURL), w(1, HAMMER), w(1, CURL_ONE), w(1, CURL_SLOW), w(2, list('curl-halteres-une-et-demie curl-poulie-lente curl-elastique-une-et-demie curl-sac-lente curl-bouteilles-une-et-demie curl-bouteilles porter-sac curl-assis-lente curl-assis-bouteilles-lente moulinets-assis')), s(1, BICEPS_STRETCH), s(3, WRIST_STRETCH)),
	triceps: plan('bras', UPRIGHT, s(1, ARMS), s(2, SHOULDER_STRETCH), w(1, TRICEPS), w(1, TRICEPS_TWO), w(1, DIPS), w(1, list('extension-triceps-haltere-lente triceps-poulie-lente extension-triceps-bouteille extension-triceps-sac pompe-mur-un-bras pompe-mur boxe-assise')), w(2, list('developpe-crush planche-dynamique marche-crabe pompe-mur-lente pompe-mur')), s(1, TRICEPS_STRETCH), s(3, WRIST_STRETCH)),
	bras: plan('bras', UPRIGHT, s(1, ARMS), s(3, list('cercles-poignets')), w(1, CURL), w(1, TRICEPS), w(1, HAMMER), w(1, TRICEPS_TWO), w(2, CURL_ONE), w(2, DIPS), w(3, WRIST), s(1, TRICEPS_STRETCH), s(2, BICEPS_STRETCH)),
	'avant-bras': plan('bras', UPRIGHT, s(1, list('cercles-poignets')), s(2, ARMS), w(1, WRIST), w(1, REVERSE), w(1, GRIP), w(1, HAMMER), w(1, list('curl-inverse-halteres-lente curl-elastique curl-sac curl-bouteilles corde-assise')), w(2, list('porter-valise porter-bidon marche-cabas corde-assise')), s(1, WRIST_STRETCH), s(3, BICEPS_STRETCH)),
	'pectoraux-triceps': plan('bras', REST, s(1, ARMS), s(3, SPINE), w(1, PRESS), w(1, TRICEPS), w(1, INCLINE), w(1, TRICEPS_TWO), w(2, OPEN), w(2, DIPS), s(1, CHEST_STRETCH), s(2, TRICEPS_STRETCH)),
	'dos-biceps': plan('bras', UPRIGHT, s(1, ARMS), s(3, SPINE), w(1, ROW), w(1, CURL), w(1, PULLDOWN), w(1, HAMMER), w(2, ROW_ONE), w(2, CURL_ONE), s(1, BACK_STRETCH), s(2, BICEPS_STRETCH)),
	'epaules-bras': plan('bras', UPRIGHT, s(1, ARMS), s(3, SPINE), w(1, OVERHEAD), w(1, CURL), w(1, SIDE), w(1, TRICEPS), w(2, REAR), w(2, HAMMER), w(3, TRICEPS_TWO), s(1, SHOULDER_STRETCH), s(2, TRICEPS_STRETCH)),

	/* Tronc */
	ventre: plan('tronc', REST, s(1, list('chat-vache bascule-bassin chat-vache-assis')), s(3, list('bascule-bassin cercles-epaules')), w(1, CRUNCH), w(1, PLANK), w(1, LEGS_UP), w(1, TWIST), w(2, list('gainage-ours rentre-genoux crunch-bras-tendus crunch-mains-dos crunch-assis buste-sans-dossier')), w(3, SIDE_PLANK), s(1, BELLY_STRETCH), s(3, SIDE_STRETCH)),
	taille: plan('tronc', REST, s(1, list('inclinaison-laterale inclinaison-cote-assise')), s(3, list('rotation-thoracique torsion-assise')), w(1, TWIST), w(1, SIDE_PLANK), w(1, list('diagonale-elastique coude-genou rotation-debout bucheron-assis')), w(1, list('crunch-croise toucher-talons rotation-assise')), w(2, CARRY), s(1, list('torsion-allongee rotation-thoracique torsion-assise')), s(2, SIDE_STRETCH)),
	lombaires: plan('tronc', REST, s(1, list('chat-vache chat-vache-assis')), s(2, list('bascule-bassin cercles-epaules')), w(1, list('bird-dog buste-avant-assis')), w(1, LOW_BACK), w(1, list('pont-fessier bassin-coussin buste-sans-dossier')), w(1, HINGE), w(2, list('nageur extension-hanche-ventre serrage-omoplates')), w(2, PLANK), s(1, list('posture-enfant genou-poitrine inclinaison-assise')), s(3, HAM_STRETCH)),
	'tronc-complet': plan('tronc', REST, s(1, list('chat-vache chat-vache-assis')), s(3, list('rotation-thoracique torsion-assise')), w(1, PLANK), w(1, CRUNCH), w(1, LOW_BACK), w(1, SIDE_PLANK), w(2, TWIST), w(2, LEGS_UP), w(3, list('dead-bug recul-assis')), s(1, BELLY_STRETCH), s(3, SIDE_STRETCH)),

	/* Jambes */
	quadriceps: plan('jambes', REST, s(1, WALK), s(2, HIPS), w(1, SQUAT), w(1, LUNGE), w(1, QUADS), w(1, WALL), w(2, list('montee-marche-halteres montee-marche squat-lente squat-demi mini-squat-appui-lente')), s(1, QUAD_STRETCH), s(3, CALF_STRETCH)),
	ischios: plan('jambes', REST, s(1, WALK), s(2, HIPS), w(1, HINGE), w(1, HAMS), w(1, HAMS_FLOOR), w(1, BRIDGE), w(2, list('swing-kettlebell charniere-hanche-mains-tete charniere-balai extension-hanche-ventre')), s(1, HAM_STRETCH), s(3, GLUTE_STRETCH)),
	'fessiers-muscu': plan('jambes', REST, s(1, WALK), s(2, HIPS), w(1, BRIDGE), w(1, LUNGE), w(1, HINGE), w(1, KICK), w(2, ABDUCT), w(2, CLAM), w(3, HAMS_FLOOR), s(1, GLUTE_STRETCH), s(3, list('papillon etirement-hanche'))),
	mollets: plan('jambes', UPRIGHT, s(1, WALK), s(2, list('mobilite-cheville chevilles-assises')), w(1, CALF), w(1, CALF_TWO), w(1, list('squat-mollets-leste squat-mollets pointes-talons talons-pointes-assis')), w(1, list('mollets-debout-lente mollets-appui pointes-talons')), w(2, list('mollets-debout-bras-hauts marche-pointes marche-talons pointes-talons')), s(1, CALF_STRETCH), s(2, list('etirement-soleaire chevilles-assises'))),
	'cuisses-interieur': plan('jambes', REST, s(1, WALK), s(2, list('balancement-lateral-jambe chevilles-assises')), w(1, SUMO), w(1, ADDUCT), w(1, ABDUCT), w(1, list('fente-laterale-halteres fente-laterale fente-laterale-demi pas-lateral pas-cotes')), w(2, CLAM), w(2, list('pont-coussin serrage-coussin')), s(1, INNER_STRETCH), s(3, GLUTE_STRETCH)),
	'quadriceps-mollets': plan('jambes', REST, s(1, WALK), s(2, list('mobilite-cheville chevilles-assises')), w(1, SQUAT), w(1, CALF), w(1, QUADS), w(1, CALF_TWO), w(2, LUNGE), w(3, WALL), s(1, CALF_STRETCH), s(2, QUAD_STRETCH)),
	'fessiers-ventre': plan('jambes', REST, s(1, list('chat-vache bascule-bassin chat-vache-assis')), s(3, HIPS), w(1, BRIDGE), w(1, CRUNCH), w(1, KICK), w(1, PLANK), w(2, CLAM), w(2, LEGS_UP), w(3, HINGE), s(1, GLUTE_STRETCH), s(3, BELLY_STRETCH)),
	'jambes-completes': plan('jambes', REST, s(1, WALK), s(2, HIPS), w(1, SQUAT), w(1, HINGE), w(1, LUNGE), w(1, CALF), w(2, BRIDGE), w(2, QUADS), w(3, ADDUCT), s(1, QUAD_STRETCH), s(2, HAM_STRETCH)),

	/* Corps entier, selon le matériel */
	'corps-muscu': plan('corps', REST, s(1, WALK), s(2, ARMS), w(1, SQUAT), w(1, PRESS), w(1, ROW), w(1, HINGE), w(2, OVERHEAD), w(2, PLANK), w(3, CALF), s(1, CHEST_STRETCH), s(2, HAM_STRETCH)),
	'jambes-epaules': plan('corps', REST, s(1, WALK), s(2, ARMS), w(1, SQUAT), w(1, OVERHEAD), w(1, HINGE), w(1, SIDE), w(2, LUNGE), w(2, REAR), w(3, CALF), s(1, QUAD_STRETCH), s(2, SHOULDER_STRETCH)),
	'poids-du-corps': plan('corps', REST, s(1, list('marche-sur-place')), s(2, list('cercles-bras')),
		work(1, 'squat-une-jambe-chaise', 'squat-bulgare', 'squat-pause', 'squat'), work(1, 'pompe-declinee', 'pompe', 'pompe-genoux'), work(1, 'tirage-serviette'),
		work(1, 'fente-avant', 'fente-arriere'), work(2, 'pompe-pike', 'marche-ours', 'pompe-inclinee'), work(2, 'pont-une-jambe', 'pont-fessier'), work(3, 'planche-epaules', 'planche', 'planche-genoux'),
		s(1, list('posture-enfant')), s(3, HAM_STRETCH)),
	'objets-maison': plan('corps', REST, s(1, list('passage-balai cercles-bras')), s(2, list('inclinaison-balai')),
		work(1, 'squat-sac', 'squat-bidon', 'squat'), work(1, 'rowing-bidon', 'tirage-serviette'), work(1, 'developpe-epaules-bouteilles', 'elevations-laterales-bouteilles'), work(1, 'souleve-bidon', 'charniere-hanche'),
		work(2, 'dips-chaise', 'dips-chaise-demi', 'presse-livre'), work(2, 'marche-cabas', 'marche-gainee'), work(3, 'curl-bouteilles'), work(3, 'genoux-glisses', 'planche-genoux'),
		s(1, list('posture-enfant')), s(3, HAM_STRETCH)),
	bouteilles: kit(s(1, list('cercles-bras')), s(3, list('extension-dos-debout')),
		work(1, 'curl-bouteilles'), work(1, 'squat-presse-bouteilles', 'elevations-frontales-bouteilles'), work(1, 'rowing-penche-bouteilles'), work(1, 'elevations-laterales-bouteilles'), work(1, 'fente-arriere-bouteilles', 'fente-arriere'),
		work(2, 'extension-triceps-bouteille'), work(2, 'oiseau-bouteilles'), work(3, 'kickback-bouteilles'),
		s(1, SHOULDER_STRETCH), s(2, TRICEPS_STRETCH)),
	'sac-a-dos': kit(s(1, list('marche-sur-place')), s(2, list('cercles-bras')),
		work(1, 'squat-sac'), work(1, 'rowing-sac'), work(1, 'developpe-sac'), work(1, 'souleve-roumain-sac'), work(2, 'curl-sac'), work(2, 'extension-triceps-sac'), work(3, 'porter-sac'),
		s(1, list('dos-appui')), s(2, list('etirement-quadriceps'))),
	halteres: kit(s(1, list('marche-sur-place')), s(2, list('cercles-bras')),
		work(1, 'squat-goblet'), work(1, 'developpe-epaules-halteres', 'elevations-laterales'), work(1, 'rowing-penche-halteres', 'rowing-haltere'), work(1, 'souleve-roumain-halteres'),
		work(2, 'curl-halteres'), work(2, 'fente-arriere-halteres', 'mollets-halteres'), work(3, 'extension-triceps-haltere'), work(3, 'marche-fermier'),
		s(1, list('ouverture-poitrine')), s(2, list('etirement-quadriceps'))),
	kettlebell: kit(s(1, list('marche-sur-place')), s(2, list('charniere-hanche')),
		work(1, 'swing-kettlebell', 'souleve-kettlebell'), work(1, 'squat-kettlebell'), work(1, 'rowing-kettlebell', 'extension-triceps-kettlebell'), work(1, 'developpe-kettlebell', 'curl-marteau-kettlebell'),
		work(2, 'fente-kettlebell', 'squat-sumo-kettlebell'), work(2, 'marche-rack-kettlebell', 'marche-fermier-kettlebell'), work(3, 'haussement-epaules-kettlebell'),
		s(1, list('dos-appui')), s(2, list('etirement-quadriceps'))),
	elastiques: kit(s(1, list('marche-sur-place cercles-epaules')), s(2, list('cercles-bras')),
		work(1, 'squat-elastique'), work(1, 'developpe-elastique', 'developpe-assis'), work(1, 'rowing-penche-elastique', 'tirage-assis'), work(1, 'charniere-elastique', 'tirage-haut-assis'),
		work(2, 'developpe-epaules-elastique', 'ecarte-assis'), work(2, 'curl-elastique', 'rotation-epaule-assise'), work(3, 'pas-lateral-elastique'), work(3, 'extension-triceps-elastique'),
		s(1, list('ouverture-poitrine poitrine-assise')), s(2, list('etirement-quadriceps etreinte-dos'))),
	barre: kit(s(1, list('marche-sur-place')), s(2, list('charniere-hanche')),
		work(1, 'squat-barre', 'squat-box', 'squat'), work(1, 'developpe-couche', 'pompe-inclinee'), work(1, 'rowing-barre', 'tirage-serviette'), work(1, 'souleve-de-terre', 'souleve-roumain', 'fente-arriere'),
		work(2, 'developpe-militaire', 'curl-barre', 'chaise-mur'), work(2, 'hip-thrust', 'pont-fessier'), work(3, 'mollets-barre', 'mollets-debout'),
		s(1, list('ouverture-poitrine')), s(2, list('etirement-quadriceps'))),
	'barre-traction': kit(s(1, list('cercles-bras')), s(2, list('extension-dos-debout')),
		work(1, 'traction', 'traction-negative', 'tirage-serviette'), work(1, 'pompe-inclinee'), work(1, 'rowing-australien', 'rotation-debout'), work(1, 'releve-genoux-suspendu', 'marche-gainee'),
		work(2, 'suspension-active', 'squat'), work(2, 'traction-supination', 'rowing-australien-supination', 'fente-arriere'), work(3, 'squat', 'squat-sumo'),
		s(1, list('dos-appui')), s(2, SHOULDER_STRETCH)),
	machines: kit(s(1, list('marche-sur-place cercles-epaules')), s(2, list('cercles-bras')),
		work(1, 'presse-cuisses'), work(1, 'developpe-machine'), work(1, 'tirage-vertical-machine'), work(1, 'flexion-jambes-machine'),
		work(2, 'developpe-epaules-machine'), work(2, 'tirage-horizontal-machine'), work(2, 'extension-jambes-machine'), work(3, 'triceps-poulie'), work(3, 'curl-poulie'),
		s(1, list('ouverture-poitrine poitrine-assise')), s(2, list('etirement-quadriceps etreinte-dos')))
};
/** Matériel sans lequel la séance n'a plus de sens. */
export const FLOW_GEAR = { halteres: 'halteres', kettlebell: 'kettlebell', elastiques: 'elastiques', barre: 'barre-banc', 'barre-traction': 'barre-traction', machines: 'machines' } as const;
