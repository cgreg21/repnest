import type { FlowKind, FlowPlan, FlowPosition, FlowStep } from './flow-plan.ts';

/**
 * Séances sans matériel, écrites sur une ligne par étape : rang, « ! » pour un effort, puis les
 * exercices par ordre de préférence. Mêmes règles que dans flows.ts.
 */
function plan(kind: FlowKind, positions: readonly FlowPosition[], text: string, close: string): FlowPlan {
	const steps = text.trim().split('\n').map((line): FlowStep => {
		const [, rank, effort, ids] = /^([123])(!?) (.+)$/.exec(line.trim())!;
		return { ids: ids!.split(' '), rank: Number(rank) as FlowStep['rank'], ...(effort ? { effort: true as const } : {}) };
	});
	return { kind, positions, steps, close: close.split(' ') };
}
const duo = (made: FlowPlan): FlowPlan => ({ ...made, duo: true });
const STAND = ['debout'] as const;
const FLOOR = ['sol'] as const;
const BOTH = ['debout', 'sol'] as const;
const SEAT = ['assis'] as const;

export const PLUS_FLOWS = [
	'salutations', 'yoga-fluide', 'yoga-force', 'yoga-dos', 'yoga-hanches', 'yoga-torsions', 'yoga-ouverture', 'yoga-coureur', 'yin', 'yoga-sommeil', 'yoga-appui', 'yoga-pause',
	'nuque-bureau', 'poignets', 'pause-assise', 'epaules-souples', 'mollets-chevilles', 'apres-course', 'apres-velo', 'apres-musculation', 'apres-jardinage', 'mobilite', 'hanches-ouvertes', 'ischios-souples', 'grand-ecart', 'dos-tournant', 'balai',
	'pilates', 'crunchs', 'gainage', 'pompes', 'squats', 'fentes', 'fessiers-debout', 'barre-danse', 'au-mur', 'chaise', 'serviette', 'coussin', 'escalier', 'animaux', 'dos-sans-materiel', 'coureur', 'ski', 'force-douce', 'express',
	'hiit', 'hiit-doux', 'marche-maison', 'aerobic', 'corde', 'boxe-intense', 'cardio-abdos', 'cardio-fessiers', 'cardio-sol', 'cardio-escalier', 'cardio-reveil', 'boxe-chaise', 'natation-chaise',
	'football', 'basket', 'tennis', 'natation', 'randonnee', 'escalade', 'cycliste', 'combat', 'sans-les-mains', 'genoux-tranquilles', 'petit-espace', 'sans-bruit', 'hotel', 'plein-air', 'danse', 'tout-en-un', 'bouger-assis', 'abdos-chaise', 'dix-mille-pas', 'yoga-guerriers', 'yoga-pleine-lune', 'yoga-ventre', 'yoga-assis-sol', 'apres-ecran', 'apres-marche', 'contracter-relacher', 'souplesse-duree', 'bras-et-dos-souples',
	'cardio-duo', 'ventre-duo'
] as const;

export const plus: Record<(typeof PLUS_FLOWS)[number], FlowPlan> = {
	/* Yoga */
	salutations: plan('yoga', BOTH, `
		1 montagne
		1 demi-pince-debout
		2 chaise-yoga
		1 pince-debout
		2 fente-haute etirement-quadriceps
		1 salutation-soleil chat-vache
		1 cobra
		2 chien-tete-en-bas posture-enfant
		1 croissant-lune
		3 sphinx
		3 genou-poitrine
		3 papillon`, 'savasana papillon'),
	'yoga-fluide': plan('yoga', STAND, `
		1 montagne
		1 deroule-colonne
		1 chaise-yoga-dynamique
		1 guerrier-un-dynamique guerrier-un
		1 guerrier-deux-dynamique guerrier-deux
		2 deesse-dynamique
		2 fente-haute-dynamique inclinaison-laterale
		2 triangle-dynamique etirement-adducteurs-dynamique
		3 angle-cote-dynamique etirement-quadriceps
		3 ouverture-poitrine`, 'demi-pince-debout dos-appui'),
	'yoga-force': plan('yoga', BOTH, `
		1 montagne
		1 chaise-yoga
		1 guerrier-un
		1 deesse
		2 guerrier-trois guerrier-deux
		2 fente-haute balancement-jambe
		2 angle-cote etirement-adducteurs
		1 dauphin chat-vache
		2 bateau bascule-bassin
		3 sauterelle sphinx
		3 demi-pont
		1 posture-enfant`, 'savasana papillon'),
	'yoga-dos': plan('yoga', FLOOR, `
		1 chat-vache
		1 sphinx
		1 posture-enfant
		2 chiot
		1 cobra
		2 rotation-thoracique
		1 demi-pont
		2 genou-poitrine
		3 torsion-allongee
		3 sauterelle bascule-bassin`, 'savasana papillon'),
	'yoga-hanches': plan('yoga', FLOOR, `
		1 chat-vache
		1 croissant-lune
		2 lezard etirement-hanche
		1 papillon
		1 tete-genou
		2 pigeon fessier-allonge
		2 ecart-assis
		2 bebe-heureux
		3 inclinaison-tailleur
		3 torsion-allongee`, 'savasana genou-poitrine'),
	'yoga-torsions': plan('yoga', BOTH, `
		1 montagne
		1 inclinaison-laterale
		1 triangle guerrier-deux
		2 guerrier-inverse etirement-adducteurs
		1 rotation-thoracique
		1 chat-vache
		2 inclinaison-tailleur
		2 ecart-assis
		1 torsion-allongee
		3 genou-poitrine
		3 posture-enfant`, 'savasana papillon'),
	'yoga-ouverture': plan('yoga', BOTH, `
		1 cercles-bras
		1 ouverture-poitrine
		2 extension-dos-debout
		1 croissant-lune
		1 cobra
		2 chameau sphinx
		1 demi-pont
		2 arc quadriceps-ventre
		2 chiot
		1 posture-enfant
		3 torsion-allongee
		3 genou-poitrine`, 'savasana papillon'),
	'yoga-coureur': plan('yoga', BOTH, `
		1 montagne
		1 fente-haute etirement-mollets
		1 etirement-quadriceps
		2 pince-debout
		1 croissant-lune
		2 chien-tete-en-bas etirement-hanche
		1 demi-grand-ecart etirement-ischios-sol
		2 pigeon fessier-allonge
		2 papillon
		3 ischios-allonge
		3 quadriceps-ventre`, 'savasana genou-poitrine'),
	yin: plan('yoga', FLOOR, `
		1 papillon-longue
		1 sphinx-longue
		1 torsion-allongee-longue
		1 fessier-allonge-longue
		2 bebe-heureux-longue
		2 tete-genou-longue
		2 repos-ventre-longue
		2 inclinaison-tailleur-longue
		3 pigeon-longue genou-poitrine-longue
		3 posture-enfant`, 'savasana papillon'),
	'yoga-sommeil': plan('yoga', FLOOR, `
		1 posture-enfant
		1 chat-vache
		1 genou-poitrine-longue
		1 bebe-heureux
		2 ischios-allonge-longue
		2 torsion-allongee
		2 papillon
		2 repos-ventre
		3 fessier-allonge
		3 jambes-au-mur`, 'savasana papillon'),
	'yoga-appui': plan('yoga', STAND, `
		1 montagne
		1 dos-appui
		1 chaise-yoga
		1 balancement-jambe
		1 etirement-mollets
		2 guerrier-deux
		2 etirement-quadriceps
		2 inclinaison-laterale
		2 pectoraux-mur
		3 deesse
		3 etirement-soleaire`, 'ouverture-poitrine montagne'),
	'yoga-pause': plan('yoga', STAND, `
		1 montagne
		1 inclinaison-laterale
		1 extension-dos-debout
		1 demi-pince-debout
		1 ouverture-poitrine
		2 chaise-yoga
		2 guerrier-un
		2 etirement-triceps
		3 pince-debout
		3 deroule-colonne`, 'dos-appui montagne'),

	/* Souplesse */
	'nuque-bureau': plan('souplesse', SEAT, `
		1 cercles-epaules
		1 inclinaison-cou
		1 etreinte-dos
		1 poitrine-assise
		1 torsion-assise
		2 bras-joints-leves
		2 triceps-etire-assis
		2 bras-au-ciel-assis
		2 etirement-poignets
		3 epaule-croisee
		3 chat-vache-assis`, 'respiration-ventre'),
	poignets: plan('souplesse', SEAT, `
		1 cercles-poignets
		1 etirement-poignets
		1 etirement-poignets-contracter cercles-epaules
		1 demi-tour-bras-assis
		1 triceps-etire-assis
		2 epaule-croisee
		2 cercles-epaules
		2 poitrine-assise
		3 etreinte-dos
		3 inclinaison-cou`, 'respiration-ventre'),
	'pause-assise': plan('souplesse', SEAT, `
		1 cercles-epaules
		1 chat-vache-assis
		1 chevilles-assises
		1 ischios-assis
		1 fessier-assis
		2 torsion-assise-dynamique
		2 inclinaison-cote-assise
		2 poitrine-assise-dynamique
		3 inclinaison-assise-dynamique
		3 cercles-poignets`, 'respiration-ventre'),
	'epaules-souples': plan('souplesse', STAND, `
		1 cercles-bras
		1 passage-serviette
		1 anges-mur
		1 etirement-triceps-contracter
		1 pectoraux-mur-contracter
		2 dos-appui
		2 ouverture-poitrine
		2 passage-balai
		2 inclinaison-laterale
		3 extension-dos-debout`, 'montagne'),
	'mollets-chevilles': plan('souplesse', STAND, `
		1 mobilite-cheville
		1 etirement-mollets
		1 etirement-soleaire
		1 balancement-jambe
		1 etirement-mollets-contracter
		2 etirement-soleaire-dynamique
		2 etirement-quadriceps
		2 demi-pince-debout
		3 etirement-adducteurs
		3 deroule-colonne`, 'montagne'),
	'apres-course': plan('souplesse', STAND, `
		1 balancement-jambe
		1 etirement-mollets
		1 etirement-quadriceps
		1 etirement-soleaire
		1 etirement-adducteurs
		1 demi-pince-debout
		2 balancement-lateral-jambe
		2 mobilite-cheville
		2 inclinaison-laterale
		3 ouverture-poitrine
		3 extension-dos-debout`, 'dos-appui montagne'),
	'apres-velo': plan('souplesse', BOTH, `
		1 extension-dos-debout
		1 ouverture-poitrine
		1 etirement-quadriceps
		2 etirement-mollets
		1 etirement-hanche
		1 sphinx
		1 ischios-allonge
		2 fessier-allonge
		2 rotation-thoracique
		3 papillon
		3 chat-vache`, 'savasana genou-poitrine'),
	'apres-musculation': plan('souplesse', BOTH, `
		1 cercles-bras
		1 ouverture-poitrine
		1 etirement-triceps
		2 dos-appui
		1 etirement-quadriceps
		1 etirement-hanche
		1 ischios-allonge
		2 posture-enfant
		2 fessier-allonge
		3 papillon
		3 sphinx`, 'savasana genou-poitrine'),
	'apres-jardinage': plan('souplesse', STAND, `
		1 cercles-bras
		1 extension-dos-debout
		1 inclinaison-laterale
		1 dos-appui
		1 etirement-quadriceps
		2 pectoraux-mur
		2 demi-pince-debout
		2 etirement-mollets
		2 etirement-triceps
		3 deroule-colonne`, 'montagne'),
	mobilite: plan('souplesse', BOTH, `
		1 cercles-bras
		1 balancement-jambe
		1 balancement-lateral-jambe
		2 mobilite-cheville
		2 etirement-adducteurs-dynamique
		2 anges-mur
		1 chat-vache
		1 rotation-thoracique
		1 etirement-hanche-dynamique
		2 papillon-dynamique
		3 cobra-dynamique
		3 torsion-allongee-dynamique`, 'savasana genou-poitrine'),
	'hanches-ouvertes': plan('souplesse', FLOOR, `
		1 genou-poitrine
		1 papillon
		1 etirement-hanche
		1 fessier-allonge
		2 lezard bebe-heureux
		2 pigeon ecart-assis
		2 papillon-contracter
		2 quadriceps-ventre
		3 ischios-allonge
		3 torsion-allongee`, 'savasana bascule-bassin'),
	'ischios-souples': plan('souplesse', FLOOR, `
		1 bascule-bassin
		1 ischios-allonge
		1 etirement-ischios-sol
		1 tete-genou
		1 ischios-allonge-contracter
		2 demi-grand-ecart baton
		2 etirement-ischios-sol-dynamique
		2 fessier-allonge
		3 papillon
		3 sphinx`, 'savasana genou-poitrine'),
	'grand-ecart': plan('souplesse', BOTH, `
		1 balancement-jambe
		1 balancement-lateral-jambe
		2 etirement-adducteurs
		1 etirement-hanche
		1 demi-grand-ecart ischios-allonge
		1 papillon
		1 ecart-assis
		2 lezard genou-poitrine
		2 etirement-hanche-contracter
		2 papillon-contracter
		3 quadriceps-ventre
		3 tete-genou`, 'savasana bascule-bassin'),
	'dos-tournant': plan('souplesse', FLOOR, `
		1 chat-vache
		1 rotation-thoracique
		1 torsion-allongee
		1 posture-enfant
		2 torsion-allongee-dynamique
		2 inclinaison-tailleur
		2 chiot
		2 genou-poitrine
		3 bascule-bassin
		3 sphinx-dynamique`, 'savasana papillon'),
	balai: plan('souplesse', STAND, `
		1 cercles-bras
		1 passage-balai
		1 inclinaison-balai
		1 charniere-balai
		1 squat-balai deesse
		2 ouverture-poitrine
		2 etirement-quadriceps
		2 etirement-triceps
		3 extension-dos-debout
		3 etirement-mollets`, 'dos-appui montagne'),

	/* Renforcement */
	pilates: plan('renfo', FLOOR, `
		1 bascule-bassin
		2 chat-vache
		1! dead-bug
		1! cercles-jambe-sol
		1! pont-marche pont-fessier
		1! bird-dog
		1! abduction-allongee
		2! extension-dos-sol
		2! adduction-allongee
		3! bateau crunch-mains-dos
		1 posture-enfant
		3 torsion-allongee`, 'savasana papillon'),
	crunchs: plan('renfo', FLOOR, `
		1 bascule-bassin
		3 chat-vache
		1! crunch
		1! toucher-talons
		1! crunch-croise crunch-mains-dos
		1! crunch-inverse dead-bug
		1! crunch-bras-tendus crunch-bras-croises
		2! crunch-toucher-pieds cercles-jambe-sol
		2! double-crunch crunch-tenue
		3! velo-au-sol pont-fessier
		1 sphinx
		3 posture-enfant`, 'savasana papillon'),
	gainage: plan('renfo', FLOOR, `
		1 chat-vache
		3 bascule-bassin
		1! planche planche-genoux
		1! planche-laterale planche-laterale-genoux
		1! dead-bug
		1! bird-dog
		1! planche-inversee pont-fessier-tenue
		2! gainage-ours extension-dos-sol
		2! planche-jambe-levee pont-fessier
		3! gainage-creux superman nageur
		1 posture-enfant
		3 sphinx`, 'savasana papillon'),
	pompes: plan('renfo', BOTH, `
		1 cercles-bras
		2 ouverture-poitrine
		1! pompe-mur
		1! pompe-inclinee
		1! pompe pompe-genoux
		1! pompe-large pompe-genoux-demi
		1! nageur
		2! pompe-genoux-tenue pompe-genoux
		2! pompe-serree planche-genoux
		3! dead-bug
		1 posture-enfant
		3 rotation-thoracique`, 'savasana papillon'),
	squats: plan('renfo', STAND, `
		1 marche-sur-place marche-appui
		2 balancement-jambe
		1! squat
		1! squat-sumo
		1! squat-mollets
		1! squat-pause squat-demi
		1! squat-boxe squat-bras-leves
		2! squat-pulse squat-tenue
		2! chaise-mur
		3! squat-cosaque squat-sumo-demi
		1 etirement-quadriceps
		3 etirement-adducteurs`, 'dos-appui montagne'),
	fentes: plan('renfo', STAND, `
		1 marche-sur-place marche-appui
		2 balancement-jambe
		1! fente-statique fente-appui
		1! fente-arriere fente-appui
		1! mollets-debout
		1! fente-laterale fente-laterale-demi
		1! charniere-hanche
		2! fente-croisee pas-lateral
		2! fente-avant fente-statique-demi
		3! fente-glissee squat
		1 etirement-quadriceps
		3 etirement-adducteurs`, 'dos-appui montagne'),
	'fessiers-debout': plan('renfo', STAND, `
		1 marche-sur-place marche-appui
		2 balancement-jambe
		1! squat-sumo
		1! hanche-appui
		1! charniere-hanche
		1! fente-arriere fente-appui
		1! pas-lateral
		2! hanche-appui-impulsions mini-squat-appui
		2! souleve-une-jambe talons-fesses-marches
		3! fente-croisee squat
		1 etirement-adducteurs
		3 dos-appui`, 'demi-pince-debout montagne'),
	'barre-danse': plan('renfo', STAND, `
		1 marche-sur-place marche-appui
		2 balancement-lateral-jambe
		1! squat-sumo-demi
		1! mollets-appui
		1! hanche-appui
		1! squat-sumo-tenue
		1! squat-sumo-impulsions pointes-talons
		2! mollets-debout-impulsions mollets-debout-tenue
		2! genou-leve-appui pas-lateral
		3! mollets-une-jambe mollets-debout
		1 etirement-mollets
		3 etirement-adducteurs`, 'inclinaison-laterale montagne'),
	'au-mur': plan('renfo', STAND, `
		1 marche-sur-place marche-appui
		2 anges-mur
		1! pompe-mur
		1! chaise-mur
		1! mollets-debout
		1! pompe-mur-un-bras pompe-mur-lente boxe
		1! rotation-debout
		2! chaise-une-jambe squat
		2! marche-gainee
		3! tirage-serviette
		1 pectoraux-mur
		3 etirement-mollets`, 'dos-appui montagne'),
	chaise: plan('renfo', STAND, `
		1 marche-sur-place marche-appui
		2 cercles-bras
		1! assis-debout
		1! pompe-inclinee pompe-mur
		1! fente-appui
		1! mollets-appui
		1! hanche-appui
		2! squat-une-jambe-chaise squat
		2! genou-leve-appui marche-gainee
		3! rotation-debout
		1 etirement-quadriceps
		3 dos-appui`, 'ouverture-poitrine montagne'),
	serviette: plan('renfo', BOTH, `
		1 passage-serviette
		3 cercles-bras
		1! tirage-serviette
		1! fente-glissee fente-arriere
		1! squat-bras-leves
		1! genoux-glisses planche-genoux
		1! glisse-ischios pont-fessier
		2! nageur
		2! crunch-bras-tendus crunch
		3! extension-dos-sol
		1 posture-enfant
		3 papillon`, 'savasana genou-poitrine'),
	coussin: plan('renfo', FLOOR, `
		1 bascule-bassin
		3 chat-vache
		1! pont-coussin
		1! bassin-coussin
		1! adduction-allongee
		1! coquille
		1! dead-bug
		2! extension-hanche-ventre
		2! crunch
		3! bird-dog
		1 papillon
		3 fessier-allonge`, 'savasana genou-poitrine'),
	escalier: plan('renfo', STAND, `
		1 marche-sur-place marche-appui
		2 mobilite-cheville
		1! montee-marche
		1! step
		1! pompe-inclinee
		1! mollets-debout
		1! descente-marche squat
		2! montee-marche-bras-croises fente-arriere
		2! marche-gainee
		3! fente-statique
		1 etirement-mollets
		3 etirement-quadriceps`, 'dos-appui montagne'),
	animaux: plan('renfo', BOTH, `
		1 marche-sur-place marche-appui
		3 cercles-bras
		1! squat-sumo
		1! pas-lateral
		1! marche-ours planche-genoux
		1! marche-crabe pont-fessier
		1! chenille bird-dog
		2! nageur
		2! gainage-ours dead-bug
		3! planche pompe-genoux
		1 posture-enfant
		3 cobra`, 'savasana papillon'),
	'dos-sans-materiel': plan('renfo', BOTH, `
		1 cercles-bras
		3 anges-mur
		1! tirage-serviette
		1! charniere-hanche
		1! nageur
		1! bird-dog
		1! extension-dos-sol
		2! superman pont-fessier
		2! planche-inversee extension-hanche-ventre
		3! dead-bug
		1 posture-enfant
		3 rotation-thoracique`, 'savasana papillon'),
	coureur: plan('renfo', BOTH, `
		1 marche-sur-place marche-appui
		2 balancement-jambe
		1! mollets-debout
		1! fente-arriere fente-appui
		1! souleve-une-jambe charniere-hanche
		2! mollets-une-jambe pointes-talons
		1! pont-une-jambe pont-fessier
		1! planche-laterale planche-laterale-genoux
		2! coquille
		3! dead-bug
		1 etirement-hanche
		3 etirement-ischios-sol`, 'savasana papillon'),
	ski: plan('renfo', BOTH, `
		1 marche-sur-place marche-appui
		2 balancement-lateral-jambe
		1! chaise-mur
		1! squat-tenue squat
		1! pas-lateral
		1! fente-laterale fente-laterale-demi
		1! mollets-debout
		2! fente-statique
		2! planche planche-genoux
		3! pont-une-jambe pont-fessier
		1 etirement-hanche
		3 fessier-allonge`, 'savasana papillon'),
	'force-douce': plan('renfo', STAND, `
		1 marche-appui marche-sur-place
		2 cercles-bras
		1! assis-debout
		1! pompe-mur
		1! mollets-appui
		1! hanche-appui
		1! mini-squat-appui
		2! rotation-debout
		2! pas-cotes
		3! marche-gainee
		1 etirement-mollets
		3 dos-appui`, 'ouverture-poitrine montagne'),
	express: plan('renfo', BOTH, `
		1 marche-sur-place marche-appui
		1! squat
		1! pompe pompe-genoux
		1! pont-fessier
		1! planche planche-genoux
		1! nageur
		2! crunch
		2! bird-dog
		3! coquille
		3 posture-enfant
		3 etirement-ischios-sol`, 'savasana papillon'),

	/* Cardio */
	hiit: plan('cardio', STAND, `
		1 marche-sur-place marche-appui
		2 cercles-bras
		1! jumping-jack jack-sans-saut
		1! squat-saute squat-boxe squat-bras-leves
		1! montees-genoux genoux-marches
		1! patineur pas-croises
		1! boxe
		2! fente-sautee fente-arriere
		2! talons-fesses talons-fesses-marches
		3! corde-imaginaire talons-avant
		1 etirement-mollets
		3 etirement-quadriceps`, 'dos-appui montagne'),
	'hiit-doux': plan('cardio', STAND, `
		1 marche-sur-place marche-appui
		2 cercles-bras
		1! squat-bras-leves
		1! jack-sans-saut
		1! genoux-marches
		1! squat-boxe boxe
		1! coude-genou
		2! pas-croises
		2! talons-fesses-marches
		3! coups-de-pied talons-avant
		1 etirement-mollets
		3 etirement-quadriceps`, 'dos-appui montagne'),
	'marche-maison': plan('cardio', STAND, `
		1 marche-sur-place marche-appui
		3 cercles-bras
		1! genoux-marches
		1! talons-avant
		1! pas-lateral
		1! talons-fesses-marches
		1! pas-croises
		2! marche-gainee-bras-hauts marche-gainee
		2! coude-genou
		3! boxe
		1 etirement-mollets
		3 inclinaison-laterale`, 'montagne dos-appui'),
	aerobic: plan('cardio', STAND, `
		1 marche-sur-place marche-appui
		2 balancement-lateral-jambe
		1! pas-croises
		1! jack-sans-saut
		1! talons-avant
		1! coups-de-pied genoux-marches
		1! squat-bras-leves
		2! pas-lateral
		2! coude-genou
		3! talons-fesses-marches
		1 etirement-adducteurs
		3 ouverture-poitrine`, 'montagne dos-appui'),
	corde: plan('cardio', STAND, `
		1 marche-sur-place marche-appui
		2 mobilite-cheville
		1! corde-imaginaire talons-avant
		1! mollets-debout
		1! talons-fesses talons-fesses-marches
		1! boxe
		1! jumping-jack jack-sans-saut
		2! genoux-marches
		2! pas-croises
		3! squat-mollets
		1 etirement-mollets
		3 etirement-soleaire`, 'montagne dos-appui'),
	'boxe-intense': plan('cardio', STAND, `
		1 marche-sur-place marche-appui
		2 cercles-bras
		1! boxe
		1! squat-boxe squat-bras-leves
		1! montees-genoux genoux-marches
		1! coups-de-pied talons-avant
		1! corde-imaginaire pas-lateral
		2! rotation-debout
		2! coude-genou
		3! patineur pas-croises
		1 etirement-triceps
		3 pectoraux-mur`, 'dos-appui montagne'),
	'cardio-abdos': plan('cardio', BOTH, `
		1 marche-sur-place marche-appui
		3 inclinaison-laterale
		1! coude-genou
		1! genoux-marches
		1! boxe
		1! grimpeur-croise dead-bug
		1! velo-au-sol crunch
		2! toucher-talons
		2! marche-ours planche-genoux
		3! battements-jambes bird-dog
		1 sphinx
		3 posture-enfant`, 'savasana papillon'),
	'cardio-fessiers': plan('cardio', BOTH, `
		1 marche-sur-place marche-appui
		3 balancement-jambe
		1! squat-bras-leves
		1! talons-fesses-marches
		1! pas-lateral
		1! fente-arriere fente-appui
		2! pas-croises
		1! pont-fessier-rapide pont-fessier
		2! extension-hanche-ventre
		3! coquille
		1 fessier-allonge
		3 papillon`, 'savasana genou-poitrine'),
	'cardio-sol': plan('cardio', FLOOR, `
		1 chat-vache
		2 cobra
		1! grimpeur bird-dog
		1! burpee-marche pont-fessier
		1! marche-ours planche-genoux
		1! velo-au-sol crunch
		1! chenille nageur
		2! marche-crabe pont-marche dead-bug
		2! grimpeur-croise toucher-talons
		3! battements-jambes extension-hanche-ventre
		1 posture-enfant
		3 etirement-hanche`, 'savasana papillon'),
	'cardio-escalier': plan('cardio', STAND, `
		1 marche-sur-place marche-appui
		2 mobilite-cheville
		1! step
		1! montee-escalier
		1! genoux-marches
		1! montee-marche-bras-hauts montee-marche
		1! talons-avant
		2! pas-lateral
		2! mollets-debout
		3! boxe
		1 etirement-mollets
		3 etirement-quadriceps`, 'dos-appui montagne'),
	'cardio-reveil': plan('cardio', STAND, `
		1 marche-sur-place marche-appui
		1 cercles-bras
		1! talons-avant
		1! squat-bras-leves
		1! rotation-debout
		1! pas-lateral
		1! boxe
		2! genoux-marches
		2! coude-genou
		3! squat-mollets
		2 extension-dos-debout
		3 inclinaison-laterale`, 'ouverture-poitrine montagne'),
	'boxe-chaise': plan('cardio', SEAT, `
		1 cercles-epaules
		1! boxe-assise
		1! uppercuts-assis
		1! moulinets-assis
		1! rotation-assise
		1! bucheron-assis
		2! pantin-bras-assis
		2! corde-assise
		3! recul-assis
		1 poitrine-assise
		3 epaule-croisee`, 'respiration-ventre'),
	'natation-chaise': plan('cardio', SEAT, `
		1 cercles-epaules
		1! crawl-assis
		1! rameur-assis
		1! ski-assis
		1! pantin-bras-assis
		1! rotation-assise
		2! moulinets-assis
		2! buste-avant-assis
		3! corde-assise
		1 bras-au-ciel-assis
		3 etreinte-dos`, 'respiration-ventre'),

	/* Avant un sport, selon le lieu ou ce qu'on veut ménager */
	football: plan('renfo', BOTH, `
		1 marche-sur-place marche-appui
		2 balancement-jambe
		1! fente-laterale fente-laterale-demi
		1! souleve-une-jambe charniere-hanche
		1! mollets-une-jambe mollets-debout
		2! pas-croises
		1! planche-laterale planche-laterale-genoux
		1! ischios-nordique pont-une-jambe pont-fessier
		2! adduction-allongee
		3! dead-bug
		1 etirement-hanche
		3 papillon`, 'savasana genou-poitrine'),
	basket: plan('renfo', BOTH, `
		1 marche-sur-place marche-appui
		2 mobilite-cheville
		1! squat-mollets
		1! fente-croisee fente-arriere
		1! pas-lateral
		2! squat-saute squat-bras-leves
		1! pompe pompe-genoux
		1! planche-jambe-levee planche-genoux
		2! pont-une-jambe pont-fessier
		3! nageur
		1 posture-enfant
		3 etirement-hanche`, 'savasana papillon'),
	tennis: plan('renfo', BOTH, `
		1 cercles-bras
		2 marche-sur-place marche-appui
		1! rotation-debout
		1! fente-laterale fente-laterale-demi
		1! tirage-serviette
		2! pas-croises
		1! planche-laterale planche-laterale-genoux
		1! nageur
		2! rotation-russe toucher-talons
		3! pont-fessier
		1 rotation-thoracique
		3 posture-enfant`, 'savasana papillon'),
	natation: plan('renfo', BOTH, `
		1 cercles-bras
		2 anges-mur
		1! tirage-serviette
		1! squat-bras-leves
		1! nageur
		1! superman extension-dos-sol
		1! dead-bug
		2! battements-jambes cercles-jambe-sol
		2! pompe pompe-genoux
		3! pont-fessier
		1 chiot
		3 rotation-thoracique`, 'savasana papillon'),
	randonnee: plan('renfo', STAND, `
		1 marche-sur-place marche-appui
		2 mobilite-cheville
		1! montee-marche
		1! descente-marche squat
		1! mollets-debout
		1! fente-arriere fente-appui
		1! marche-gainee
		2! chaise-mur
		2! pas-lateral
		3! charniere-hanche
		1 etirement-mollets
		3 etirement-quadriceps`, 'dos-appui montagne'),
	escalade: plan('renfo', BOTH, `
		1 cercles-bras
		2 ouverture-poitrine
		1! tirage-serviette
		1! squat-sumo
		1! pompe pompe-genoux
		1! gainage-ours dead-bug
		1! nageur
		2! planche-jambe-levee planche-genoux
		2! crunch-inverse crunch
		3! planche-laterale planche-laterale-genoux
		1 posture-enfant
		3 papillon`, 'savasana genou-poitrine'),
	cycliste: plan('renfo', BOTH, `
		1 marche-sur-place marche-appui
		2 extension-dos-debout
		1! squat
		1! souleve-une-jambe charniere-hanche
		1! mollets-debout
		1! planche planche-genoux
		1! extension-dos-sol
		2! pont-une-jambe pont-fessier
		2! nageur
		3! coquille
		1 sphinx
		3 etirement-hanche`, 'savasana papillon'),
	combat: plan('cardio', BOTH, `
		1 marche-sur-place marche-appui
		2 cercles-bras
		1! boxe
		1! coups-de-pied talons-avant
		1! squat-boxe squat-bras-leves
		2! pas-lateral
		1! pompe pompe-genoux
		1! rotation-russe toucher-talons
		2! gainage-ours dead-bug
		3! releve-buste crunch
		1 papillon
		3 posture-enfant`, 'savasana genou-poitrine'),
	'sans-les-mains': plan('renfo', FLOOR, `
		1 bascule-bassin
		3 genou-poitrine
		1! pont-fessier
		1! coquille
		1! crunch
		1! abduction-allongee
		1! toucher-talons
		2! extension-hanche-ventre
		2! dead-bug
		3! adduction-allongee
		1 papillon
		3 fessier-allonge`, 'savasana genou-poitrine'),
	'genoux-tranquilles': plan('renfo', BOTH, `
		1 cercles-bras
		2 inclinaison-laterale
		1! charniere-hanche
		1! rotation-debout
		1! pompe-mur
		1! pont-fessier
		1! dead-bug
		1! abduction-allongee
		2! extension-dos-sol
		3! toucher-talons
		1 etirement-ischios-sol
		3 rotation-thoracique`, 'savasana papillon'),
	'petit-espace': plan('renfo', STAND, `
		1 marche-sur-place marche-appui
		2 cercles-bras
		1! squat
		1! pompe-mur
		1! mollets-debout
		1! rotation-debout
		1! charniere-hanche
		2! chaise-mur
		2! marche-gainee
		3! squat-sumo
		1 inclinaison-laterale
		3 etirement-quadriceps`, 'ouverture-poitrine montagne'),
	'sans-bruit': plan('cardio', STAND, `
		1 marche-sur-place marche-appui
		2 balancement-jambe
		1! squat-bras-leves
		1! pas-lateral
		1! boxe
		1! genoux-marches
		1! squat-mollets
		2! rotation-debout
		2! fente-arriere fente-appui
		3! coude-genou
		1 etirement-quadriceps
		3 etirement-mollets`, 'dos-appui montagne'),
	hotel: plan('renfo', BOTH, `
		1 marche-sur-place marche-appui
		3 cercles-bras
		1! squat-pause squat
		1! tirage-serviette
		1! dips-chaise pompe-genoux
		1! planche planche-genoux
		1! pont-fessier
		2! crunch-croise crunch
		2! superman nageur
		3! bird-dog`, 'savasana papillon'),
	'plein-air': plan('cardio', STAND, `
		1 marche-sur-place marche-appui
		2 balancement-jambe
		1! talons-fesses talons-fesses-marches
		1! pompe-inclinee
		1! montees-genoux genoux-marches
		1! step
		1! fente-avant fente-arriere
		2! jumping-jack jack-sans-saut
		2! squat
		3! patineur pas-lateral
		1 etirement-mollets
		3 etirement-quadriceps`, 'dos-appui montagne'),
	danse: plan('cardio', STAND, `
		1 marche-sur-place marche-appui
		2 balancement-lateral-jambe
		1! pas-croises
		1! squat-sumo
		1! talons-avant
		1! rotation-debout
		1! jack-sans-saut
		2! squat-mollets
		2! pas-lateral
		3! coups-de-pied genoux-marches
		1 etirement-adducteurs
		3 inclinaison-laterale`, 'montagne ouverture-poitrine'),
	'tout-en-un': plan('cardio', BOTH, `
		1 marche-sur-place marche-appui
		2 cercles-bras
		1! squat-boxe squat-bras-leves
		1! genoux-marches
		1! fente-arriere fente-appui
		1! pompe pompe-genoux
		1! velo-au-sol crunch
		2! pont-fessier
		2! nageur
		3! planche planche-genoux
		1 posture-enfant
		3 etirement-ischios-sol`, 'savasana papillon'),
	'bouger-assis': plan('cardio', SEAT, `
		1 cercles-epaules
		1! marche-assise pantin-bras-assis
		1! boxe-assise
		1! talons-pointes-assis rotation-assise
		1! ski-assis
		1! pantin-assis moulinets-assis
		2! crawl-assis
		2! recul-assis
		3! uppercuts-assis
		1 poitrine-assise
		3 chat-vache-assis`, 'respiration-ventre'),
	'abdos-chaise': plan('renfo', SEAT, `
		1 chat-vache-assis
		1! recul-assis
		1! rotation-assise
		1! crunch-assis
		1! buste-sans-dossier
		1! marche-assise poussee-haute-assise
		2! rameur-assis
		2! serrage-omoplates
		3! atteinte-assise
		1 torsion-assise
		3 inclinaison-cote-assise`, 'respiration-ventre'),
	'dix-mille-pas': plan('cardio', STAND, `
		1 marche-sur-place marche-appui
		2 mobilite-cheville
		1! marche-gainee
		1! genoux-marches
		1! talons-avant
		1! pas-lateral
		1! mollets-debout
		2! talons-fesses-marches
		2! marche-gainee-bras-hauts
		3! coude-genou
		1 etirement-mollets
		3 etirement-soleaire`, 'montagne dos-appui'),
	'yoga-guerriers': plan('yoga', STAND, `
		1 montagne
		1 guerrier-un
		1 guerrier-deux
		1 chaise-yoga
		2 guerrier-inverse etirement-adducteurs
		2 guerrier-trois balancement-jambe
		2 angle-cote inclinaison-laterale
		2 fente-haute etirement-mollets
		3 triangle etirement-quadriceps
		3 ouverture-poitrine`, 'demi-pince-debout dos-appui'),
	'yoga-pleine-lune': plan('yoga', BOTH, `
		1 inclinaison-laterale
		1 deesse
		1 pince-debout
		2 triangle etirement-adducteurs
		1 croissant-lune
		1 ecart-assis
		2 pigeon fessier-allonge
		2 inclinaison-tailleur
		2 bebe-heureux
		3 torsion-allongee
		3 papillon`, 'savasana genou-poitrine'),
	'yoga-ventre': plan('yoga', FLOOR, `
		1 chat-vache
		1 bateau baton
		1 cobra
		2 dauphin chiot
		1 demi-pont
		2 sauterelle sphinx
		1 bascule-bassin
		2 posture-enfant
		2 torsion-allongee
		3 genou-poitrine
		3 papillon`, 'savasana genou-poitrine'),
	'yoga-assis-sol': plan('yoga', FLOOR, `
		1 baton
		1 inclinaison-tailleur
		1 papillon
		1 tete-genou
		1 ecart-assis
		2 etirement-ischios-sol
		2 chat-vache
		2 torsion-allongee
		3 bebe-heureux
		3 genou-poitrine`, 'savasana'),
	'apres-ecran': plan('souplesse', STAND, `
		1 cercles-bras
		1 pectoraux-mur
		1 extension-dos-debout
		1 inclinaison-laterale
		1 etirement-triceps
		2 anges-mur
		2 deroule-colonne
		2 etirement-quadriceps
		2 ouverture-poitrine
		3 etirement-mollets`, 'dos-appui montagne'),
	'apres-marche': plan('souplesse', BOTH, `
		1 etirement-mollets
		1 etirement-soleaire
		1 etirement-quadriceps
		2 mobilite-cheville
		1 fessier-allonge
		1 ischios-allonge
		1 etirement-hanche
		2 papillon
		2 genou-poitrine
		3 jambes-au-mur
		3 posture-enfant`, 'savasana bascule-bassin'),
	'contracter-relacher': plan('souplesse', BOTH, `
		1 balancement-jambe
		1 etirement-mollets-contracter
		1 etirement-quadriceps-contracter
		2 etirement-triceps-contracter
		1 etirement-hanche-contracter
		1 ischios-allonge-contracter
		1 papillon-contracter
		2 fessier-allonge-contracter
		2 quadriceps-ventre-contracter
		3 tete-genou-contracter
		3 posture-enfant`, 'savasana genou-poitrine'),
	'souplesse-duree': plan('souplesse', FLOOR, `
		1 chat-vache
		1 etirement-hanche-longue
		1 ischios-allonge-longue
		1 papillon-longue
		1 fessier-allonge-longue
		2 quadriceps-ventre-longue
		2 torsion-allongee-longue
		2 posture-enfant
		3 genou-poitrine-longue
		3 sphinx`, 'savasana bascule-bassin'),
	'bras-et-dos-souples': plan('souplesse', SEAT, `
		1 cercles-epaules
		1 bras-au-ciel-assis
		1 epaule-croisee
		1 etreinte-dos
		1 torsion-assise
		1 inclinaison-cote-assise
		2 demi-tour-bras-assis
		2 cercles-poignets
		2 poitrine-assise
		3 inclinaison-cou
		3 chat-vache-assis`, 'respiration-ventre'),

	/* À deux */
	'cardio-duo': duo(plan('cardio', STAND, `
		1 marche-sur-place marche-appui
		2 epaules-duo cercles-bras
		1! boxe-duo
		1! squat-duo
		1! genoux-duo genoux-marches
		1! fente-duo
		1! poussee-duo
		2! pas-lateral
		2! dos-a-dos jack-sans-saut
		3! equilibre-duo talons-avant
		1 quadriceps-duo
		3 etirement-mollets`, 'montagne dos-appui')),
	'ventre-duo': duo(plan('renfo', FLOOR, `
		1 chat-vache
		3 bascule-bassin
		1! planche-duo planche-genoux
		1! releve-duo crunch
		1! tirage-duo
		1! bateau-duo dead-bug
		1! toucher-talons
		2! jambes-duo cercles-jambe-sol
		2! brouette bird-dog
		3! pont-fessier
		1 ischios-duo
		3 sphinx`, 'savasana papillon'))
};
