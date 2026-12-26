/**
 * Ce qu'un exercice demande aux bras et aux jambes, relu à la main. Un exercice absent de ces listes
 * demande deux mains, et deux jambes : un oubli écarte l'exercice, il ne met personne en danger.
 */
const list = (text: string): ReadonlySet<string> => new Set(text.trim().split(/\s+/));

/** Les bras restent libres ou posés. */
export const NO_HANDS = list(`
	assis-debout squat squat-sumo chaise-mur fente-arriere fente-avant fente-laterale squat-bulgare montee-marche
	pont-fessier pont-une-jambe charniere-hanche souleve-une-jambe mollets-debout abduction-allongee
	abaisse-jambes velo-au-sol rotation-debout marche-gainee marche-sur-place marche-rapide course montees-genoux
	talons-fesses pas-lateral patineur corde-imaginaire step squat-saute bascule-bassin
	etirement-ischios-sol etirement-hanche etirement-adducteurs etirement-ischios-debout squat-profond-tenu
	extension-dos-debout pas-lateral-elastique presse-cuisses extension-jambes-machine flexion-jambes-machine
	extension-genou-bureau mollets-assis marche-assise inclinaison-cou chat-vache-assis inclinaison-assise
	marche-cote course-fractionnee course-cote foulees-bondissantes pas-chasses
	recul-assis talons-pointes-assis fessier-assis ischios-assis respiration-ventre buste-avant-assis
	flexion-cote-assise buste-sans-dossier crunch-assis
	pince-debout papillon bateau savasana coquille fente-sautee saut-groupe pas-croises squat-cosaque fente-croisee
	pont-marche adduction-allongee talons-avant coups-de-pied
	crunch crunch-jambes-levees crunch-inverse double-crunch releve-buste battements-jambes
	demi-pont sauterelle tete-genou jambes-au-mur dos-a-dos
	squat-pulse squat-mollets fente-statique squat-une-jambe-chaise descente-marche chaise-une-jambe glisse-ischios
	pont-banc pont-coussin cercles-jambe-sol abduction-elastique adduction-elastique mollets-presse
	talons-fesses-marches genoux-marches montee-escalier fartlek genou-leve-assis chevilles-assises fente-haute deesse
	massage-pied-balle massage-dos-balle echelle-un-pied echelle-genoux echelle-cote echelle-croisee echelle-dedans-dehors
	obstacles-cote obstacles-saut
`);

/** Se fait aussi avec un seul bras : un seul poids, un seul côté, ou une seule main sur l'appui. */
export const ONE_HAND = list(`
	fente-arriere-halteres souleve-roumain-halteres developpe-sol-halteres developpe-epaules-halteres
	elevations-laterales curl-halteres marche-fermier mollets-halteres squat-bulgare-halteres
	rowing-kettlebell porter-valise curl-elastique kickback-elastique
	fente-appui superman nageur dead-bug gainage-creux jumping-jack boxe velo genou-poitrine posture-enfant
	etirement-mollets mobilite-cheville balancement-jambe ouverture-poitrine cercles-bras inclinaison-laterale
	serrage-omoplates extension-hanche-bureau abduction-bureau cercles-poignets
	pieds-decales pieds-ligne-appui pieds-ligne une-jambe-appui une-jambe transfert-poids pointes-talons
	pas-cotes marche-ligne marche-arriere pas-obstacle etoile-equilibre fente-genou-leve mollets-une-jambe
	elliptique elliptique-arriere elliptique-intervalles marche-nordique marche-chien marche-chien-rythmee course-chien
	poussee-haute-assise rameur-assis rotation-assise developpe-epaules-assis elevations-assises curl-assis
	moulinets-assis boxe-assise pantin-assis atteinte-assise inclinaison-equilibre-assise torsion-assise
	inclinaison-cote-assise poitrine-assise cercles-epaules
	montagne chaise-yoga guerrier-un guerrier-deux triangle arbre guerrier-trois
	pectoraux-mur assis-debout-appui mini-squat-appui mollets-appui hanche-appui marche-appui marche-canne
	coude-genou squat-bras-leves ecarte-bras-assis bras-en-y-assis rotation-externe-assise mains-contre-cuisses
	bucheron-assis pantin-bras-assis crawl-assis uppercuts-assis bras-au-ciel-assis demi-tour-bras-assis
	curl-marteau fente-marchee-halteres montee-marche-halteres souleve-une-jambe-haltere squat-presse-halteres
	developpe-kettlebell epaule-kettlebell barre-front-halteres oiseau-halteres elevations-frontales
	rowing-penche-halteres squat-sumo-haltere pont-fessier-haltere curl-concentre
	rotation-russe portefeuille jack-sans-saut saut-etoile
	crunch-mains-dos crunch-croise toucher-talons crunch-toucher-pieds crunch-bras-tendus
	angle-cote croissant-lune quadriceps-ventre ecart-assis inclinaison-tailleur torsion-allongee
	mains-duo releve-duo genoux-duo boxe-duo
	haussement-epaules-halteres curl-inverse-halteres curl-poignets-halteres developpe-arnold kickback-halteres
	fente-laterale-halteres souleve-une-jambe-kettlebell swing-un-bras-kettlebell marche-rack-kettlebell
	flexion-jambe-elastique extension-dos-sol squat-boxe corde-assise ski-assis velo-intervalles marche-nordique-cote
	marche-pointes marche-talons genou-leve-appui pas-avant-arriere ramasse-une-jambe
	curl-bouteilles elevations-laterales-bouteilles elevations-frontales-bouteilles developpe-epaules-bouteilles developpe-sol-bouteilles
	oiseau-bouteilles rowing-penche-bouteilles kickback-bouteilles curl-poignets-bouteilles fente-arriere-bouteilles curl-assis-bouteilles
	elevations-assises-bouteilles developpe-epaules-assis-bouteilles rowing-bidon porter-bidon marche-cabas haussement-cabas mollets-cabas
	guerrier-inverse demi-pince-debout danseur baton deroule-colonne etirement-soleaire balancement-lateral-jambe anges-mur
	serrage-balle obstacles-genoux pieds-ligne-carre une-jambe-carre genou-leve-carre mini-squat-carre triangle-brique
`);

/** Au sol ou assis, avec une seule jambe : elle travaille seule, ou le buste et les bras font tout. */
export const ONE_LEG = list(`
	presse-cuisses extension-jambes-machine flexion-jambes-machine extension-genou-bureau mollets-assis marche-assise
	talons-pointes-assis pantin-assis ischios-assis
	developpe-sol-halteres developpe-crush barre-front-halteres
	nageur superman pont-une-jambe abduction-allongee sauterelle cobra sphinx quadriceps-ventre
	crunch crunch-mains-dos crunch-jambes-levees crunch-croise crunch-inverse crunch-toucher-pieds crunch-bras-tendus
	double-crunch crunch-haltere releve-buste abaisse-jambes dead-bug gainage-creux portefeuille rotation-russe
	genou-poitrine bascule-bassin etirement-ischios-sol tete-genou ischios-allonge jambes-au-mur torsion-allongee savasana
	mollets-presse extension-dos-sol cercles-jambe-sol baton chevilles-assises
	extension-genou-lestee abduction-lestee marche-assise-lestee massage-pied-balle developpe-sol-boudin ischios-sangle quadriceps-sangle
`);

/** Debout sur une seule jambe : possible quand l'autre fait mal. */
export const STAND_ONE_LEG = list(`
	mollets-une-jambe souleve-une-jambe souleve-une-jambe-haltere souleve-une-jambe-kettlebell chaise-une-jambe squat-une-jambe-chaise
`);
