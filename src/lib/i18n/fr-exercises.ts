import type { ExerciseText } from '../data/types.ts';

/** Respirations les plus courantes. */
const LOWER = 'Inspire en descendant, souffle en remontant.';
const PULL = 'Souffle en tirant, inspire en revenant.';
const PUSH = 'Souffle en poussant, inspire en revenant.';
const EFFORT = 'Souffle pendant l’effort, inspire en revenant.';
const CALM = 'Respire lentement, sans jamais bloquer ton souffle.';
const EVEN = 'Garde un souffle régulier : tu dois pouvoir dire une phrase courte.';

/** Conseils de placement partagés par plusieurs exercices. */
const LONG_LEGS = 'Écarte un peu plus les pieds et surélève les talons de 2 cm : ton buste restera plus droit.';
const SHORT_LEGS = 'Tu peux garder les pieds à largeur de hanches et le buste bien droit.';
const LONG_ARMS = 'Descends moins bas : tes bras longs étirent davantage les épaules.';
const LONG_LEGS_HINGE = 'Plie un peu plus les genoux pour garder le dos plat jusqu’en bas.';
const SHORT_ARMS_HINGE = 'Arrête la descente sous les genoux si ton dos commence à s’arrondir.';
const STURDY_SQUAT = 'Tourne les pointes de pieds vers l’extérieur pour laisser de la place à tes hanches.';
const LONG_LEGS_LUNGE = 'Fais un pas plus grand, pour garder le tibia avant presque vertical.';

export const exercises: Record<string, ExerciseText> = {
	/* Haltères */
	'squat-goblet': {
		name: 'Squat gobelet à l’haltère',
		steps: [
			'Tiens un haltère à deux mains contre ta poitrine.',
			'Écarte les pieds à la largeur des épaules.',
			'Descends les fesses en arrière, comme pour t’asseoir.',
			'Pousse dans tout le pied pour remonter.'
		],
		breathing: LOWER,
		mistakes: ['Laisser les genoux rentrer vers l’intérieur', 'Décoller les talons'],
		tips: { 'jambes-longues': LONG_LEGS, 'jambes-courtes': SHORT_LEGS, robuste: STURDY_SQUAT }
	},
	'fente-arriere-halteres': {
		name: 'Fente arrière avec haltères',
		steps: [
			'Debout, un haltère dans chaque main, bras le long du corps.',
			'Fais un grand pas en arrière.',
			'Descends jusqu’à ce que le genou arrière frôle le sol.',
			'Pousse dans le pied avant pour revenir.'
		],
		breathing: LOWER,
		mistakes: ['Faire un pas trop court', 'Pencher le buste sur le côté'],
		tips: { 'jambes-longues': LONG_LEGS_LUNGE }
	},
	'souleve-roumain-halteres': {
		name: 'Soulevé roumain aux haltères',
		steps: [
			'Debout, haltères devant les cuisses, genoux à peine pliés.',
			'Recule les fesses et laisse le buste s’incliner.',
			'Descends les haltères le long des jambes, dos plat.',
			'Serre les fessiers pour te redresser.'
		],
		breathing: LOWER,
		mistakes: ['Arrondir le dos', 'Plier les genoux comme pour un squat'],
		tips: { 'jambes-longues': LONG_LEGS_HINGE, 'bras-courts': SHORT_ARMS_HINGE }
	},
	'developpe-sol-halteres': {
		name: 'Développé au sol aux haltères',
		steps: [
			'Allonge-toi sur le dos, pieds à plat, haltères au-dessus de la poitrine.',
			'Descends jusqu’à poser doucement les coudes au sol.',
			'Garde les coudes à mi-chemin entre le corps et les épaules.',
			'Repousse les haltères vers le plafond.'
		],
		breathing: PUSH,
		mistakes: ['Laisser tomber les coudes au sol', 'Écarter les coudes à hauteur des épaules'],
		tips: { 'bras-longs': 'Le sol limite la descente : cette version convient bien à tes bras longs.' }
	},
	'developpe-epaules-halteres': {
		name: 'Développé des épaules aux haltères',
		steps: [
			'Debout, haltères à hauteur des épaules, paumes vers l’avant.',
			'Serre les fessiers et le ventre.',
			'Pousse les haltères au-dessus de la tête.',
			'Redescends lentement jusqu’aux épaules.'
		],
		breathing: PUSH,
		mistakes: ['Creuser le bas du dos', 'Avancer la tête sous la charge'],
		tips: { 'bras-longs': 'Prends plus léger qu’à la poitrine : la barre de levier est plus longue.' }
	},
	'elevations-laterales': {
		name: 'Élévations latérales aux haltères',
		steps: [
			'Debout, un haltère léger dans chaque main.',
			'Lève les bras sur les côtés, coudes un peu pliés.',
			'Arrête à hauteur des épaules.',
			'Redescends en deux secondes.'
		],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Prendre de l’élan avec le dos', 'Hausser les épaules vers les oreilles'],
		tips: { 'bras-longs': 'Plie un peu plus les coudes pour soulager les épaules.' }
	},
	'rowing-haltere': {
		name: 'Tirage à un bras avec haltère',
		steps: [
			'Pose une main sur un banc ou une chaise stable, dos plat.',
			'Laisse pendre l’autre bras avec l’haltère.',
			'Tire le coude vers la hanche, près du corps.',
			'Redescends lentement, puis change de côté.'
		],
		breathing: PULL,
		mistakes: ['Tourner le buste pour finir le geste', 'Tirer vers l’épaule au lieu de la hanche']
	},
	'curl-halteres': {
		name: 'Flexion des bras aux haltères',
		steps: [
			'Debout, bras tendus, paumes vers l’avant.',
			'Garde les coudes collés au corps.',
			'Plie les bras jusqu’à la poitrine.',
			'Redescends en deux secondes.'
		],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Balancer le buste', 'Avancer les coudes']
	},
	'extension-triceps-haltere': {
		name: 'Extension des triceps derrière la tête',
		steps: [
			'Tiens un haltère à deux mains au-dessus de la tête.',
			'Plie les coudes pour le descendre derrière la nuque.',
			'Garde les coudes pointés vers le plafond.',
			'Tends les bras sans bouger les épaules.'
		],
		breathing: 'Inspire en descendant, souffle en tendant les bras.',
		mistakes: ['Écarter les coudes', 'Creuser le bas du dos']
	},
	'marche-fermier': {
		name: 'Marche du fermier',
		steps: [
			'Prends un haltère dans chaque main, dos plat.',
			'Tiens-toi grand, épaules basses.',
			'Marche à petits pas réguliers.',
			'Repose les haltères en pliant les genoux.'
		],
		breathing: EVEN,
		mistakes: ['Laisser les épaules tomber en avant', 'Marcher trop vite'],
		tips: { 'bras-longs': 'Plie à peine les coudes pour que les haltères ne touchent pas les genoux.' }
	},
	'mollets-halteres': {
		name: 'Montée sur pointes avec haltères',
		steps: [
			'Debout, un haltère dans chaque main.',
			'Monte sur la pointe des pieds.',
			'Tiens une seconde en haut.',
			'Redescends lentement les talons.'
		],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Rebondir en bas', 'Laisser les chevilles partir vers l’extérieur']
	},
	'squat-bulgare-halteres': {
		name: 'Squat bulgare avec haltères',
		steps: [
			'Pose le dessus d’un pied sur un banc derrière toi.',
			'Tiens un haltère dans chaque main.',
			'Descends droit vers le sol sur la jambe avant.',
			'Remonte en poussant dans le talon avant.'
		],
		breathing: LOWER,
		mistakes: ['Pousser avec la jambe arrière', 'Se placer trop près du banc'],
		tips: { 'jambes-longues': 'Avance davantage le pied avant pour garder le talon au sol.' }
	},

	/* Kettlebell */
	'swing-kettlebell': {
		name: 'Balancier à la kettlebell',
		steps: [
			'Pieds écartés, saisis la kettlebell à deux mains.',
			'Recule les fesses et passe la charge entre tes jambes.',
			'Tends les hanches d’un coup pour la faire monter.',
			'Laisse-la redescendre et enchaîne, bras relâchés.'
		],
		breathing: 'Souffle d’un coup sec quand les hanches se tendent.',
		mistakes: ['Lever la charge avec les bras', 'Faire un squat au lieu de reculer les fesses'],
		tips: { 'jambes-longues': LONG_LEGS_HINGE }
	},
	'souleve-kettlebell': {
		name: 'Soulevé de terre à la kettlebell',
		steps: [
			'Place la kettlebell entre tes pieds.',
			'Recule les fesses, plie les genoux et saisis la poignée.',
			'Dos plat, pousse le sol pour te redresser.',
			'Repose-la en reculant les fesses.'
		],
		breathing: EFFORT,
		mistakes: ['Arrondir le dos', 'Tirer avec les bras'],
		tips: { 'bras-courts': 'Pose la kettlebell sur une marche ou un gros livre pour partir plus haut.' }
	},
	'squat-kettlebell': {
		name: 'Squat gobelet à la kettlebell',
		steps: [
			'Tiens la kettlebell par les côtés, contre la poitrine.',
			'Écarte les pieds à la largeur des épaules.',
			'Descends entre tes genoux, buste droit.',
			'Pousse dans tout le pied pour remonter.'
		],
		breathing: LOWER,
		mistakes: ['Éloigner la charge du corps', 'Laisser les genoux rentrer'],
		tips: { 'jambes-longues': LONG_LEGS, robuste: STURDY_SQUAT }
	},
	'rowing-kettlebell': {
		name: 'Tirage à un bras à la kettlebell',
		steps: [
			'Un pied devant, appuie l’avant-bras libre sur la cuisse.',
			'Penche-toi, dos plat, kettlebell au bout du bras.',
			'Tire le coude vers la hanche.',
			'Redescends lentement, puis change de côté.'
		],
		breathing: PULL,
		mistakes: ['Arrondir le dos', 'Tourner les épaules']
	},
	'porter-valise': {
		name: 'Marche avec une seule charge',
		steps: [
			'Tiens la kettlebell d’un seul côté, comme une valise.',
			'Garde les deux épaules à la même hauteur.',
			'Marche lentement, bien droit.',
			'Change de main à chaque série.'
		],
		breathing: EVEN,
		mistakes: ['Se pencher du côté de la charge', 'Se pencher du côté opposé']
	},

	/* Barre et banc */
	'developpe-couche': {
		name: 'Développé couché à la barre',
		steps: [
			'Allonge-toi, pieds au sol, omoplates serrées sur le banc.',
			'Descends la barre vers le milieu de la poitrine.',
			'Garde les poignets droits au-dessus des coudes.',
			'Repousse la barre. Demande à quelqu’un de t’assurer.'
		],
		breathing: PUSH,
		mistakes: ['Faire rebondir la barre', 'Décoller les fesses du banc'],
		tips: { 'bras-longs': LONG_ARMS, robuste: 'Une prise un peu plus large peut être plus confortable.' }
	},
	'developpe-incline-halteres': {
		name: 'Développé incliné aux haltères',
		steps: [
			'Règle le dossier à environ 30 degrés.',
			'Place les haltères au-dessus des épaules.',
			'Descends-les de chaque côté de la poitrine.',
			'Repousse-les vers le plafond.'
		],
		breathing: PUSH,
		mistakes: ['Trop redresser le dossier', 'Descendre plus bas que les épaules ne le permettent'],
		tips: { 'bras-longs': LONG_ARMS }
	},
	'squat-barre': {
		name: 'Squat à la barre',
		steps: [
			'Pose la barre sur le haut du dos, jamais sur le cou.',
			'Écarte les pieds, prends une grande inspiration.',
			'Descends en gardant la barre au-dessus du milieu du pied.',
			'Remonte en poussant le sol. Règle les sécurités avant de commencer.'
		],
		breathing: LOWER,
		mistakes: ['Décoller les talons', 'Laisser le buste plonger en avant', 'Oublier les barres de sécurité'],
		tips: {
			'jambes-longues': 'Commence par le squat gobelet ou sur caisse, talons surélevés, avant la barre.',
			'jambes-courtes': SHORT_LEGS,
			robuste: STURDY_SQUAT
		}
	},
	'squat-box': {
		name: 'Squat sur caisse à la barre',
		steps: [
			'Place une caisse ou un banc stable derrière toi.',
			'Barre sur le haut du dos, recule les fesses.',
			'Assieds-toi doucement, sans te relâcher.',
			'Remonte en poussant dans les talons.'
		],
		breathing: LOWER,
		mistakes: ['Se laisser tomber sur la caisse', 'Basculer le buste pour se relever'],
		tips: { 'jambes-longues': 'La caisse te donne un repère de profondeur : elle convient bien à tes jambes longues.' }
	},
	'souleve-de-terre': {
		name: 'Soulevé de terre',
		steps: [
			'Barre au-dessus du milieu des pieds, contre les tibias.',
			'Saisis-la, dos plat, épaules juste devant la barre.',
			'Pousse le sol et garde la barre près de toi.',
			'Redresse-toi, puis repose-la en reculant les fesses.'
		],
		breathing: 'Inspire en bas, souffle une fois debout.',
		mistakes: ['Arrondir le dos', 'Éloigner la barre des jambes', 'Se pencher en arrière en haut'],
		tips: {
			'bras-courts': 'Surélève la barre de quelques centimètres pour garder le dos plat.',
			'jambes-longues': 'Pars les hanches un peu plus hautes, sans arrondir le dos.'
		}
	},
	'souleve-roumain': {
		name: 'Soulevé de terre roumain',
		steps: [
			'Debout, barre contre les cuisses, genoux à peine pliés.',
			'Recule les fesses en gardant le dos plat.',
			'Descends jusqu’à sentir l’arrière des cuisses s’étirer.',
			'Serre les fessiers pour te redresser.'
		],
		breathing: LOWER,
		mistakes: ['Arrondir le dos', 'Chercher à toucher le sol'],
		tips: { 'jambes-longues': LONG_LEGS_HINGE, 'bras-courts': SHORT_ARMS_HINGE }
	},
	'rowing-barre': {
		name: 'Tirage buste penché à la barre',
		steps: [
			'Penche le buste à partir des hanches, dos plat.',
			'Laisse pendre la barre, bras tendus.',
			'Tire la barre vers le nombril.',
			'Redescends-la sans bouger le dos.'
		],
		breathing: PULL,
		mistakes: ['Se redresser à chaque répétition', 'Tirer avec les poignets'],
		tips: { 'jambes-longues': 'Plie davantage les genoux pour soulager le bas du dos.' }
	},
	'developpe-militaire': {
		name: 'Développé militaire à la barre',
		steps: [
			'Debout, barre en haut de la poitrine, mains juste plus larges que les épaules.',
			'Serre le ventre et les fessiers.',
			'Pousse la barre au-dessus de la tête, en reculant un peu le menton.',
			'Redescends-la avec contrôle.'
		],
		breathing: PUSH,
		mistakes: ['Se pencher en arrière', 'Pousser la barre vers l’avant'],
		tips: { 'bras-longs': 'Progresse par très petites charges : le trajet est plus long pour toi.' }
	},
	'hip-thrust': {
		name: 'Poussée de hanches à la barre',
		steps: [
			'Appuie le haut du dos sur un banc stable.',
			'Place la barre sur le pli des hanches, avec une protection.',
			'Monte les hanches jusqu’à aligner épaules et genoux.',
			'Serre les fessiers une seconde, puis redescends.'
		],
		breathing: EFFORT,
		mistakes: ['Creuser le bas du dos en haut', 'Pousser sur la pointe des pieds'],
		tips: { 'jambes-longues': 'Avance un peu les pieds : les tibias doivent être verticaux en haut.' }
	},

	/* Barre de traction */
	traction: {
		name: 'Traction à la barre fixe',
		steps: [
			'Suspends-toi, mains plus larges que les épaules, paumes devant.',
			'Descends les épaules, loin des oreilles.',
			'Tire les coudes vers le bas jusqu’à passer le menton.',
			'Redescends lentement, bras presque tendus.'
		],
		breathing: PULL,
		mistakes: ['Se balancer', 'Redescendre d’un coup'],
		tips: { 'bras-longs': 'Fais moins de répétitions par série : ton trajet est plus long.' }
	},
	'traction-supination': {
		name: 'Traction paumes vers toi',
		steps: [
			'Suspends-toi, mains à largeur d’épaules, paumes vers toi.',
			'Descends les épaules, loin des oreilles.',
			'Tire jusqu’à amener le menton au-dessus de la barre.',
			'Redescends lentement.'
		],
		breathing: PULL,
		mistakes: ['Se balancer', 'Tendre brusquement les coudes en bas']
	},
	'traction-elastique': {
		name: 'Traction aidée par un élastique',
		steps: [
			'Accroche un élastique épais à la barre et place les pieds dedans.',
			'Suspends-toi, bras tendus.',
			'Tire les coudes vers les côtes.',
			'Redescends lentement, sans te laisser tomber.'
		],
		breathing: PULL,
		mistakes: ['Prendre un élastique usé ou mal accroché', 'Rebondir en bas']
	},
	'suspension-active': {
		name: 'Suspension active',
		steps: [
			'Suspends-toi, mains à largeur d’épaules.',
			'Sans plier les bras, descends les épaules loin des oreilles.',
			'Tiens la position, ventre serré.',
			'Pose les pieds au sol pour finir, sans sauter.'
		],
		breathing: CALM,
		mistakes: ['Se laisser pendre, épaules aux oreilles', 'Plier les coudes']
	},
	'releve-genoux-suspendu': {
		name: 'Relevé de genoux suspendu',
		steps: [
			'Suspends-toi à la barre, épaules basses.',
			'Monte les genoux vers la poitrine.',
			'Enroule légèrement le bassin en haut.',
			'Redescends lentement, sans te balancer.'
		],
		breathing: 'Souffle en montant les genoux, inspire en descendant.',
		mistakes: ['Prendre de l’élan', 'Laisser retomber les jambes']
	},
	'rowing-australien': {
		name: 'Tirage allongé sous une barre basse',
		steps: [
			'Règle une barre solide à hauteur de hanches.',
			'Allonge-toi dessous, corps droit, talons au sol.',
			'Tire la poitrine vers la barre.',
			'Redescends lentement, bras tendus.'
		],
		breathing: PULL,
		mistakes: ['Laisser tomber les hanches', 'Utiliser une barre qui peut bouger'],
		tips: { 'jambes-longues': 'Plie les genoux, pieds à plat, si le corps est trop lourd à tenir droit.' }
	},

	/* Élastiques */
	'tirage-elastique-assis': {
		name: 'Tirage assis à l’élastique',
		steps: [
			'Assis au sol, passe l’élastique autour de tes pieds.',
			'Dos droit, bras tendus devant toi.',
			'Tire les coudes en arrière, le long du corps.',
			'Serre les omoplates, puis reviens lentement.'
		],
		breathing: PULL,
		mistakes: ['Se pencher en arrière', 'Hausser les épaules'],
		tips: { 'jambes-longues': 'Plie un peu les genoux ou assieds-toi sur un coussin pour garder le dos droit.' }
	},
	'tirage-vertical-elastique': {
		name: 'Tirage vertical à l’élastique',
		steps: [
			'Accroche l’élastique en hauteur, à un point solide.',
			'Saisis une extrémité dans chaque main, bras levés.',
			'Tire les coudes vers les côtes.',
			'Remonte lentement en résistant.'
		],
		breathing: PULL,
		mistakes: ['Se pencher en arrière', 'Accrocher l’élastique à un point fragile']
	},
	'developpe-elastique': {
		name: 'Développé debout à l’élastique',
		steps: [
			'Accroche l’élastique derrière toi, à hauteur de poitrine.',
			'Un pied devant l’autre, mains près de la poitrine.',
			'Pousse les mains droit devant toi.',
			'Reviens lentement, sans te laisser tirer.'
		],
		breathing: PUSH,
		mistakes: ['Se pencher en avant', 'Hausser les épaules']
	},
	'ecarte-elastique': {
		name: 'Écarté à l’élastique',
		steps: [
			'Debout, tiens l’élastique devant toi à hauteur d’épaules.',
			'Écarte les bras jusqu’à former un T.',
			'Serre les omoplates.',
			'Reviens lentement.'
		],
		breathing: PULL,
		mistakes: ['Creuser le dos', 'Hausser les épaules'],
		tips: { 'bras-longs': 'Rapproche les mains sur l’élastique pour garder de la tension.' }
	},
	'curl-elastique': {
		name: 'Flexion des bras à l’élastique',
		steps: [
			'Place les pieds au milieu de l’élastique.',
			'Tiens une extrémité dans chaque main, coudes au corps.',
			'Plie les bras vers les épaules.',
			'Redescends lentement.'
		],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Avancer les coudes', 'Laisser l’élastique redescendre d’un coup']
	},
	'extension-triceps-elastique': {
		name: 'Extension des triceps à l’élastique',
		steps: [
			'Accroche l’élastique en hauteur, devant toi.',
			'Colle les coudes au corps, avant-bras pliés.',
			'Tends les bras vers le bas.',
			'Remonte lentement jusqu’à l’angle droit.'
		],
		breathing: EFFORT,
		mistakes: ['Décoller les coudes', 'Pousser avec le poids du corps']
	},
	'squat-elastique': {
		name: 'Squat à l’élastique',
		steps: [
			'Place les pieds sur l’élastique, à largeur d’épaules.',
			'Tiens les extrémités à hauteur des épaules.',
			'Descends les fesses en arrière.',
			'Remonte en poussant contre la résistance.'
		],
		breathing: LOWER,
		mistakes: ['Laisser l’élastique glisser sous les pieds', 'Laisser les genoux rentrer'],
		tips: { 'jambes-longues': LONG_LEGS, robuste: STURDY_SQUAT }
	},
	'charniere-elastique': {
		name: 'Charnière de hanche à l’élastique',
		steps: [
			'Accroche l’élastique derrière toi, près du sol.',
			'Passe-le entre tes jambes et tiens-le à deux mains.',
			'Recule les fesses, dos plat.',
			'Pousse les hanches vers l’avant pour te redresser.'
		],
		breathing: EFFORT,
		mistakes: ['Tirer avec les bras', 'Arrondir le dos'],
		tips: { 'jambes-longues': LONG_LEGS_HINGE }
	},
	'pas-lateral-elastique': {
		name: 'Pas latéraux avec élastique',
		steps: [
			'Place un petit élastique juste au-dessus des genoux.',
			'Plie légèrement les genoux.',
			'Fais un pas de côté sans relâcher la tension.',
			'Ramène l’autre pied lentement.'
		],
		breathing: EVEN,
		mistakes: ['Laisser les genoux rentrer', 'Balancer le buste']
	},
	'rotation-elastique': {
		name: 'Rotation en diagonale à l’élastique',
		steps: [
			'Accroche l’élastique en hauteur, sur ton côté.',
			'Saisis-le à deux mains, bras presque tendus.',
			'Tire en diagonale vers la hanche opposée.',
			'Reviens lentement, puis change de côté.'
		],
		breathing: PULL,
		mistakes: ['Tirer seulement avec les bras', 'Aller trop vite']
	},
	'kickback-elastique': {
		name: 'Extension de hanche à l’élastique',
		steps: [
			'Passe un élastique autour de tes chevilles.',
			'Tiens le dossier d’une chaise stable.',
			'Tends une jambe vers l’arrière.',
			'Reviens lentement, puis change de jambe.'
		],
		breathing: EFFORT,
		mistakes: ['Creuser le bas du dos', 'Se pencher de plus en plus']
	},
	'rotation-externe-elastique': {
		name: 'Rotation des épaules à l’élastique',
		steps: [
			'Coudes pliés contre le corps, tiens l’élastique devant toi.',
			'Écarte les mains sans décoller les coudes.',
			'Tiens une seconde.',
			'Reviens lentement.'
		],
		breathing: EFFORT,
		mistakes: ['Décoller les coudes', 'Casser les poignets']
	},

	/* Machines */
	'presse-cuisses': {
		name: 'Presse à cuisses',
		steps: [
			'Installe-toi, dos et bassin collés au dossier.',
			'Place les pieds à largeur de hanches sur le plateau.',
			'Plie les genoux sans décoller le bassin.',
			'Repousse le plateau sans bloquer les genoux.'
		],
		breathing: LOWER,
		mistakes: ['Décoller le bas du dos', 'Verrouiller les genoux'],
		tips: { 'jambes-longues': 'Place les pieds un peu plus haut et réduis la descente.' }
	},
	'extension-jambes-machine': {
		name: 'Extension des jambes à la machine',
		steps: [
			'Aligne tes genoux avec l’axe de la machine.',
			'Place le boudin au-dessus des chevilles.',
			'Tends les jambes sans à-coup.',
			'Redescends en deux secondes.'
		],
		breathing: EFFORT,
		mistakes: ['Lancer la charge', 'Décoller les fesses du siège']
	},
	'flexion-jambes-machine': {
		name: 'Flexion des jambes à la machine',
		steps: [
			'Aligne tes genoux avec l’axe de la machine.',
			'Place le boudin derrière les chevilles.',
			'Plie les genoux vers l’arrière.',
			'Reviens lentement, jambes presque tendues.'
		],
		breathing: EFFORT,
		mistakes: ['Creuser le dos', 'Laisser la charge remonter d’un coup']
	},
	'tirage-vertical-machine': {
		name: 'Tirage vertical à la poulie',
		steps: [
			'Assieds-toi, cuisses calées, bras levés.',
			'Descends d’abord les épaules.',
			'Tire la barre vers le haut de la poitrine.',
			'Remonte lentement, bras presque tendus.'
		],
		breathing: PULL,
		mistakes: ['Tirer derrière la nuque', 'Se pencher loin en arrière']
	},
	'tirage-horizontal-machine': {
		name: 'Tirage assis à la poulie',
		steps: [
			'Assieds-toi, pieds calés, genoux un peu pliés.',
			'Dos droit, bras tendus devant toi.',
			'Tire la poignée vers le nombril.',
			'Reviens lentement sans arrondir le dos.'
		],
		breathing: PULL,
		mistakes: ['Se balancer d’avant en arrière', 'Hausser les épaules']
	},
	'developpe-machine': {
		name: 'Développé assis à la machine',
		steps: [
			'Règle le siège : poignées à hauteur de poitrine.',
			'Garde le dos contre le dossier.',
			'Pousse les poignées devant toi.',
			'Reviens lentement.'
		],
		breathing: PUSH,
		mistakes: ['Verrouiller les coudes', 'Décoller le dos'],
		tips: { 'bras-longs': 'Règle le départ un peu plus en avant pour ne pas trop étirer les épaules.' }
	},
	'triceps-poulie': {
		name: 'Extension des triceps à la poulie',
		steps: [
			'Debout face à la poulie haute, coudes au corps.',
			'Tends les bras vers le bas.',
			'Tiens une seconde.',
			'Remonte jusqu’à l’angle droit.'
		],
		breathing: EFFORT,
		mistakes: ['Avancer les épaules', 'Écarter les coudes']
	},

	/* Poids du corps : squat */
	'assis-debout': {
		name: 'Assis-debout',
		steps: [
			'Assieds-toi au bord d’une chaise stable, pieds à plat.',
			'Avance le buste au-dessus de tes pieds.',
			'Lève-toi sans t’aider des mains si tu peux.',
			'Rassieds-toi lentement.'
		],
		breathing: 'Souffle en te levant, inspire en t’asseyant.',
		mistakes: ['Se laisser tomber sur la chaise', 'Laisser les genoux rentrer'],
		tips: { 'jambes-longues': 'Prends une chaise plus haute ou ajoute un coussin ferme.' }
	},
	squat: {
		name: 'Squat au poids du corps',
		steps: [
			'Debout, pieds à largeur d’épaules.',
			'Recule les fesses et plie les genoux.',
			'Descends aussi bas que ton dos reste plat.',
			'Pousse dans tout le pied pour remonter.'
		],
		breathing: LOWER,
		mistakes: ['Décoller les talons', 'Laisser les genoux rentrer'],
		tips: { 'jambes-longues': LONG_LEGS, 'jambes-courtes': SHORT_LEGS, robuste: STURDY_SQUAT }
	},
	'squat-sumo': {
		name: 'Squat jambes écartées',
		steps: [
			'Écarte largement les pieds, pointes vers l’extérieur.',
			'Garde le buste droit.',
			'Descends en ouvrant les genoux.',
			'Remonte en serrant l’intérieur des cuisses.'
		],
		breathing: LOWER,
		mistakes: ['Laisser les genoux rentrer', 'Pencher le buste'],
		tips: { 'jambes-longues': 'Cette position large demande moins de pencher le buste : elle te convient bien.' }
	},
	'chaise-mur': {
		name: 'Chaise contre un mur',
		steps: [
			'Colle ton dos au mur, pieds avancés.',
			'Glisse vers le bas jusqu’à plier les genoux.',
			'Tiens la position, dos contre le mur.',
			'Remonte en poussant dans les talons.'
		],
		breathing: CALM,
		mistakes: ['Appuyer les mains sur les cuisses', 'Avancer les genoux au-delà des orteils'],
		tips: { 'jambes-longues': 'Éloigne un peu plus les pieds du mur.' }
	},

	/* Pousser */
	pompe: {
		name: 'Pompe',
		steps: [
			'Mains au sol, un peu plus larges que les épaules.',
			'Garde le corps droit, de la tête aux talons.',
			'Descends la poitrine près du sol.',
			'Repousse le sol sans creuser le dos.'
		],
		breathing: PUSH,
		mistakes: ['Laisser tomber les hanches', 'Écarter les coudes à angle droit'],
		tips: { 'bras-longs': 'Écarte un peu plus les mains pour réduire le trajet.' }
	},
	'pompe-genoux': {
		name: 'Pompe sur les genoux',
		steps: [
			'Mains au sol, genoux sur un tapis.',
			'Aligne la tête, le dos et les cuisses.',
			'Descends la poitrine près du sol.',
			'Repousse le sol en gardant l’alignement.'
		],
		breathing: PUSH,
		mistakes: ['Laisser les fesses en l’air', 'Avancer la tête']
	},
	'pompe-mur': {
		name: 'Pompe contre un mur',
		steps: [
			'Face au mur, mains à hauteur de poitrine.',
			'Recule d’un pas, corps droit.',
			'Plie les coudes pour approcher le visage du mur.',
			'Repousse le mur lentement.'
		],
		breathing: PUSH,
		mistakes: ['Plier aux hanches', 'Hausser les épaules']
	},
	'pompe-inclinee': {
		name: 'Pompe mains surélevées',
		steps: [
			'Pose les mains sur un banc ou une chaise bien calée.',
			'Recule les pieds, corps droit.',
			'Descends la poitrine vers l’appui.',
			'Repousse en gardant le ventre serré.'
		],
		breathing: PUSH,
		mistakes: ['Utiliser un appui qui glisse', 'Creuser le dos']
	},
	'pompe-declinee': {
		name: 'Pompe pieds surélevés',
		steps: [
			'Pose les pieds sur un banc stable, mains au sol.',
			'Serre le ventre et les fessiers.',
			'Descends lentement la poitrine.',
			'Repousse le sol, corps droit.'
		],
		breathing: PUSH,
		mistakes: ['Creuser le bas du dos', 'Laisser la tête toucher le sol']
	},
	'pompe-pike': {
		name: 'Pompe hanches hautes',
		steps: [
			'Mains et pieds au sol, fesses vers le plafond.',
			'Regarde tes pieds, nuque longue.',
			'Plie les coudes pour approcher la tête du sol.',
			'Repousse le sol vers l’arrière.'
		],
		breathing: PUSH,
		mistakes: ['Descendre les hanches', 'Poser la tête au sol'],
		tips: { 'jambes-longues': 'Plie un peu les genoux pour garder les hanches hautes.' }
	},
	'dips-chaise': {
		name: 'Dips sur une chaise',
		steps: [
			'Mains au bord d’une chaise calée contre un mur.',
			'Avance les pieds, fesses juste devant le siège.',
			'Plie les coudes vers l’arrière, sans forcer sur les épaules.',
			'Tends les bras pour remonter.'
		],
		breathing: PUSH,
		mistakes: ['Descendre trop bas', 'Éloigner les fesses de la chaise'],
		tips: { 'bras-longs': LONG_ARMS }
	},

	/* Tirer sans matériel */
	nageur: {
		name: 'Nageur au sol',
		steps: [
			'Allongé sur le ventre, bras tendus devant toi.',
			'Décolle légèrement la poitrine et les bras.',
			'Ramène les mains vers les hanches par les côtés.',
			'Serre les omoplates, puis repars devant.'
		],
		breathing: 'Souffle en ramenant les bras, inspire en les tendant.',
		mistakes: ['Relever la tête', 'Forcer sur le bas du dos']
	},
	'tirage-serviette': {
		name: 'Tirage à la serviette',
		steps: [
			'Tiens une serviette tendue au-dessus de la tête.',
			'Tire les deux mains vers l’extérieur, sans relâcher.',
			'Descends les coudes vers les côtes en gardant la tension.',
			'Remonte lentement.'
		],
		breathing: PULL,
		mistakes: ['Relâcher la serviette', 'Hausser les épaules']
	},

	/* Fentes */
	'fente-appui': {
		name: 'Petite fente avec appui',
		steps: [
			'Tiens le dossier d’une chaise stable.',
			'Place un pied devant, l’autre derrière sur la pointe.',
			'Descends de quelques centimètres, buste droit.',
			'Remonte en poussant dans le pied avant.'
		],
		breathing: LOWER,
		mistakes: ['Descendre dans la douleur', 'S’appuyer lourdement sur la chaise']
	},
	'fente-arriere': {
		name: 'Fente arrière',
		steps: [
			'Debout, mains sur les hanches.',
			'Fais un grand pas en arrière.',
			'Descends le genou arrière près du sol.',
			'Pousse dans le pied avant pour revenir.'
		],
		breathing: LOWER,
		mistakes: ['Faire un pas trop court', 'Laisser le genou avant rentrer'],
		tips: { 'jambes-longues': LONG_LEGS_LUNGE }
	},
	'fente-avant': {
		name: 'Fente avant',
		steps: [
			'Debout, mains sur les hanches.',
			'Fais un grand pas en avant.',
			'Descends jusqu’à plier les deux genoux à angle droit.',
			'Repousse le sol pour revenir debout.'
		],
		breathing: LOWER,
		mistakes: ['Pencher le buste en avant', 'Poser le pied trop près'],
		tips: { 'jambes-longues': LONG_LEGS_LUNGE }
	},
	'fente-laterale': {
		name: 'Fente latérale',
		steps: [
			'Debout, pieds très écartés.',
			'Plie un genou et recule les fesses de ce côté.',
			'Garde l’autre jambe tendue, pied à plat.',
			'Repousse le sol pour revenir au centre.'
		],
		breathing: LOWER,
		mistakes: ['Décoller le talon', 'Laisser le genou rentrer']
	},
	'squat-bulgare': {
		name: 'Squat bulgare',
		steps: [
			'Pose le dessus d’un pied sur un appui stable derrière toi.',
			'Avance l’autre pied d’un grand pas.',
			'Descends droit vers le sol.',
			'Remonte en poussant dans le talon avant.'
		],
		breathing: LOWER,
		mistakes: ['Pousser avec la jambe arrière', 'Se placer trop près de l’appui'],
		tips: { 'jambes-longues': 'Avance davantage le pied avant pour garder le talon au sol.' }
	},
	'montee-marche': {
		name: 'Montée sur une marche',
		steps: [
			'Pose un pied entier sur une marche stable.',
			'Penche-toi légèrement en avant.',
			'Monte en poussant sur la jambe du haut.',
			'Redescends lentement avec contrôle.'
		],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['S’élancer avec la jambe du bas', 'Poser seulement la pointe du pied'],
		tips: { 'jambes-courtes': 'Choisis une marche plus basse, pour ne pas dépasser l’angle droit au genou.' }
	},

	/* Charnière */
	'pont-fessier': {
		name: 'Pont fessier',
		steps: [
			'Allongé sur le dos, pieds à plat près des fesses.',
			'Serre les fessiers et monte les hanches.',
			'Aligne épaules, hanches et genoux.',
			'Redescends lentement.'
		],
		breathing: EFFORT,
		mistakes: ['Creuser le bas du dos', 'Pousser avec les orteils']
	},
	'pont-une-jambe': {
		name: 'Pont fessier sur une jambe',
		steps: [
			'Allongé sur le dos, un pied au sol, l’autre jambe tendue.',
			'Monte les hanches en poussant dans le talon.',
			'Garde le bassin bien horizontal.',
			'Redescends lentement, puis change de jambe.'
		],
		breathing: EFFORT,
		mistakes: ['Laisser une hanche tomber', 'Creuser le dos']
	},
	'charniere-hanche': {
		name: 'Charnière de hanche',
		steps: [
			'Debout, mains sur les hanches, genoux souples.',
			'Recule les fesses comme pour fermer une porte.',
			'Garde le dos plat, le buste s’incline tout seul.',
			'Serre les fessiers pour te redresser.'
		],
		breathing: LOWER,
		mistakes: ['Arrondir le dos', 'Plier trop les genoux'],
		tips: { 'jambes-longues': LONG_LEGS_HINGE }
	},
	'souleve-une-jambe': {
		name: 'Bascule sur une jambe',
		steps: [
			'Debout sur une jambe, genou souple.',
			'Penche le buste pendant que l’autre jambe part en arrière.',
			'Garde les hanches tournées vers le sol.',
			'Reviens debout, puis change de jambe.'
		],
		breathing: LOWER,
		mistakes: ['Ouvrir la hanche sur le côté', 'Arrondir le dos']
	},
	'extension-hanche-sol': {
		name: 'Extension de hanche à quatre pattes',
		steps: [
			'À quatre pattes, mains sous les épaules.',
			'Garde le genou plié et pousse un talon vers le plafond.',
			'Arrête quand la cuisse est alignée avec le dos.',
			'Redescends lentement, puis change de jambe.'
		],
		breathing: EFFORT,
		mistakes: ['Creuser le bas du dos', 'Balancer la jambe']
	},
	'mollets-debout': {
		name: 'Montée sur la pointe des pieds',
		steps: [
			'Debout, pieds à largeur de hanches.',
			'Monte sur la pointe des pieds.',
			'Tiens une seconde.',
			'Redescends lentement. Appuie-toi à un mur si besoin.'
		],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Rebondir', 'Rouler sur le bord des pieds']
	},
	'abduction-allongee': {
		name: 'Lever de jambe sur le côté',
		steps: [
			'Allongé sur le côté, jambes tendues, tête sur le bras.',
			'Lève la jambe du dessus, pied vers l’avant.',
			'Arrête avant que le bassin bascule.',
			'Redescends lentement, puis change de côté.'
		],
		breathing: 'Souffle en levant la jambe, inspire en descendant.',
		mistakes: ['Rouler le bassin en arrière', 'Tourner le pied vers le plafond']
	},

	/* Gainage */
	'planche-genoux': {
		name: 'Planche sur les genoux',
		steps: [
			'Avant-bras au sol, coudes sous les épaules.',
			'Recule les genoux et baisse les hanches.',
			'Aligne la tête, le dos et les cuisses.',
			'Serre le ventre et tiens.'
		],
		breathing: CALM,
		mistakes: ['Laisser le ventre tomber', 'Monter les fesses']
	},
	planche: {
		name: 'Planche',
		steps: [
			'Avant-bras au sol, coudes sous les épaules.',
			'Tends les jambes, appui sur les orteils.',
			'Serre le ventre et les fessiers.',
			'Tiens sans creuser le dos.'
		],
		breathing: CALM,
		mistakes: ['Laisser tomber les hanches', 'Bloquer sa respiration'],
		tips: { 'jambes-longues': 'Écarte un peu les pieds pour être plus stable.' }
	},
	'planche-laterale-genoux': {
		name: 'Planche latérale sur les genoux',
		steps: [
			'Sur le côté, genoux pliés, bras tendu ou avant-bras au sol.',
			'Monte les hanches.',
			'Aligne la tête, le bassin et les genoux.',
			'Tiens, puis change de côté.'
		],
		breathing: CALM,
		mistakes: ['Laisser le bassin descendre', 'S’affaisser sur l’épaule']
	},
	'planche-laterale': {
		name: 'Planche latérale',
		steps: [
			'Sur le côté, jambes tendues, main ou avant-bras sous l’épaule.',
			'Monte les hanches.',
			'Garde le corps en ligne droite.',
			'Tiens, puis change de côté.'
		],
		breathing: CALM,
		mistakes: ['Laisser le bassin descendre', 'Tourner le buste vers le sol'],
		tips: { 'jambes-longues': 'Place le pied du dessus devant l’autre pour gagner en stabilité.' }
	},
	'planche-epaules': {
		name: 'Planche avec toucher d’épaule',
		steps: [
			'En position haute de pompe, pieds écartés.',
			'Décolle une main et touche l’épaule opposée.',
			'Repose-la doucement.',
			'Alterne sans bouger les hanches.'
		],
		breathing: EVEN,
		mistakes: ['Balancer le bassin', 'Aller trop vite']
	},
	'gainage-ours': {
		name: 'Position de l’ours',
		steps: [
			'À quatre pattes, orteils retournés au sol.',
			'Décolle les genoux de quelques centimètres.',
			'Garde le dos plat.',
			'Tiens, puis repose les genoux.'
		],
		breathing: CALM,
		mistakes: ['Monter trop les fesses', 'Arrondir le dos']
	},
	'dead-bug': {
		name: 'Bras et jambe opposés sur le dos',
		steps: [
			'Sur le dos, bras vers le plafond, genoux à angle droit.',
			'Plaque le bas du dos au sol.',
			'Tends un bras et la jambe opposée.',
			'Reviens lentement et change de côté.'
		],
		breathing: 'Souffle en tendant, inspire en revenant.',
		mistakes: ['Décoller le bas du dos', 'Aller trop vite']
	},
	'bird-dog': {
		name: 'Bras et jambe opposés à quatre pattes',
		steps: [
			'À quatre pattes, dos plat.',
			'Tends une jambe derrière et le bras opposé devant.',
			'Tiens une à deux secondes.',
			'Reviens lentement et change de côté.'
		],
		breathing: 'Souffle en tendant, inspire en revenant.',
		mistakes: ['Creuser le dos', 'Lever la jambe trop haut']
	},
	superman: {
		name: 'Extension du dos au sol',
		steps: [
			'Allongé sur le ventre, bras devant toi.',
			'Décolle un peu les bras et les jambes.',
			'Garde la nuque longue, regard vers le sol.',
			'Redescends lentement.'
		],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Relever la tête', 'Monter trop haut']
	},
	crunch: {
		name: 'Enroulement du buste',
		steps: [
			'Sur le dos, pieds à plat, bras vers les genoux.',
			'Rentre légèrement le menton.',
			'Décolle les épaules en soufflant.',
			'Redescends lentement, vertèbre après vertèbre.'
		],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Tirer sur la nuque', 'Prendre de l’élan']
	},
	'abaisse-jambes': {
		name: 'Abaissé de jambes',
		steps: [
			'Sur le dos, jambes vers le plafond.',
			'Plaque le bas du dos au sol.',
			'Descends les jambes aussi bas que ton dos reste au sol.',
			'Remonte en serrant le ventre.'
		],
		breathing: 'Souffle en descendant, inspire en remontant.',
		mistakes: ['Laisser le dos se creuser', 'Descendre d’un coup'],
		tips: { 'jambes-longues': 'Plie les genoux : tes jambes longues pèsent davantage sur le dos.' }
	},
	'gainage-creux': {
		name: 'Gainage en barque',
		steps: [
			'Sur le dos, plaque les lombaires au sol.',
			'Décolle les épaules, bras derrière la tête.',
			'Tends les jambes juste au-dessus du sol.',
			'Tiens sans creuser le dos.'
		],
		breathing: CALM,
		mistakes: ['Décoller le bas du dos', 'Bloquer sa respiration'],
		tips: { 'jambes-longues': 'Garde les genoux pliés tant que ton dos se creuse.' }
	},

	/* Rotation */
	'rotation-debout': {
		name: 'Rotation du buste debout',
		steps: [
			'Debout, pieds à largeur de hanches, bras devant toi.',
			'Tourne doucement le buste d’un côté.',
			'Garde le bassin vers l’avant.',
			'Reviens au centre, puis tourne de l’autre côté.'
		],
		breathing: 'Souffle en tournant, inspire au centre.',
		mistakes: ['Tourner par à-coups', 'Forcer en fin de mouvement']
	},
	'velo-au-sol': {
		name: 'Pédalage au sol',
		steps: [
			'Sur le dos, mains près des tempes.',
			'Décolle les épaules et plie un genou.',
			'Tourne le buste vers ce genou, l’autre jambe se tend.',
			'Alterne lentement.'
		],
		breathing: EVEN,
		mistakes: ['Tirer sur la nuque', 'Pédaler trop vite']
	},

	/* Porter */
	'porter-sac': {
		name: 'Marche avec un sac contre soi',
		steps: [
			'Remplis un sac à dos avec un poids léger.',
			'Serre-le contre ta poitrine à deux bras.',
			'Tiens-toi grand, ventre serré.',
			'Marche lentement, sur place ou en avançant.'
		],
		breathing: EVEN,
		mistakes: ['Se pencher en arrière', 'Ramasser le sac le dos rond']
	},
	'marche-gainee': {
		name: 'Marche lente, corps gainé',
		steps: [
			'Debout, serre les poings le long du corps.',
			'Tiens-toi grand, ventre serré.',
			'Monte lentement un genou à hauteur de hanche.',
			'Tiens une seconde, puis change. Reste près d’un appui si besoin.'
		],
		breathing: EVEN,
		mistakes: ['Se pencher en arrière', 'Aller trop vite']
	},

	/* Cardio */
	'marche-sur-place': {
		name: 'Marche sur place',
		steps: ['Debout, bras pliés.', 'Lève les genoux l’un après l’autre.', 'Balance les bras à l’opposé des jambes.'],
		breathing: EVEN,
		mistakes: ['Taper fort des pieds', 'Regarder le sol']
	},
	'marche-rapide': {
		name: 'Marche rapide',
		steps: [
			'Marche dehors ou sur un tapis de course.',
			'Attaque le sol avec le talon et déroule le pied.',
			'Accélère jusqu’à respirer un peu plus vite.'
		],
		breathing: EVEN,
		mistakes: ['Faire des pas trop grands', 'Pencher le buste en avant']
	},
	course: {
		name: 'Course à pied',
		steps: [
			'Cours dehors ou sur un tapis de course.',
			'Fais de petites foulées, pied sous le corps.',
			'Garde les épaules relâchées.',
			'Alterne avec de la marche si tu t’essouffles.'
		],
		breathing: EVEN,
		mistakes: ['Partir trop vite', 'Poser le pied loin devant toi'],
		tips: { 'jambes-longues': 'Raccourcis ta foulée et augmente la cadence pour ménager les genoux.' }
	},
	'montees-genoux': {
		name: 'Montées de genoux',
		steps: [
			'Cours sur place en montant les genoux.',
			'Reste sur l’avant du pied.',
			'Garde le buste droit et le ventre serré.'
		],
		breathing: 'Souffle court et régulier.',
		mistakes: ['Se pencher en arrière', 'Retomber sur les talons']
	},
	'talons-fesses': {
		name: 'Talons-fesses',
		steps: [
			'Cours sur place.',
			'Ramène les talons vers les fesses.',
			'Garde les cuisses presque verticales.'
		],
		breathing: EVEN,
		mistakes: ['Creuser le dos', 'Taper fort au sol']
	},
	'jumping-jack': {
		name: 'Jumping jack',
		steps: [
			'Debout, pieds joints, bras le long du corps.',
			'Saute en écartant les pieds et en levant les bras.',
			'Saute de nouveau pour revenir.',
			'Amortis en pliant un peu les genoux.'
		],
		breathing: 'Souffle court et régulier.',
		mistakes: ['Retomber jambes raides', 'Laisser les genoux rentrer']
	},
	'pas-lateral': {
		name: 'Pas chassés sans saut',
		steps: [
			'Fais un pas sur le côté en ouvrant les bras.',
			'Ramène l’autre pied.',
			'Repars dans l’autre sens, sans sauter.'
		],
		breathing: EVEN,
		mistakes: ['Croiser les pieds', 'Traîner les pieds']
	},
	patineur: {
		name: 'Sauts du patineur',
		steps: [
			'Saute sur le côté et retombe sur une jambe.',
			'Amortis en pliant le genou et la hanche.',
			'Laisse l’autre jambe passer derrière.',
			'Repars de l’autre côté.'
		],
		breathing: 'Souffle à chaque saut.',
		mistakes: ['Laisser le genou rentrer', 'Sauter trop loin pour rester stable']
	},
	'corde-imaginaire': {
		name: 'Corde à sauter imaginaire',
		steps: [
			'Coudes au corps, fais tourner les poignets.',
			'Saute à quelques centimètres du sol.',
			'Reste sur l’avant du pied, genoux souples.'
		],
		breathing: EVEN,
		mistakes: ['Sauter trop haut', 'Retomber sur les talons']
	},
	boxe: {
		name: 'Boxe dans le vide',
		steps: [
			'Un pied devant, poings devant le visage.',
			'Lance un poing droit devant toi.',
			'Ramène-le vite en protection.',
			'Alterne les bras sans verrouiller les coudes.'
		],
		breathing: 'Souffle à chaque coup.',
		mistakes: ['Verrouiller les coudes', 'Baisser l’autre poing']
	},
	step: {
		name: 'Montées de marche en rythme',
		steps: [
			'Face à une marche basse et stable, monte un pied entier.',
			'Monte l’autre pied.',
			'Redescends un pied après l’autre.',
			'Change de jambe de départ à mi-temps.'
		],
		breathing: EVEN,
		mistakes: ['Poser seulement la pointe du pied', 'Regarder ailleurs que la marche']
	},
	'squat-saute': {
		name: 'Squat sauté',
		steps: [
			'Descends en squat, bras en arrière.',
			'Saute en lançant les bras devant.',
			'Retombe doucement, genoux pliés.',
			'Reprends ton équilibre avant de repartir.'
		],
		breathing: 'Inspire en descendant, souffle en sautant.',
		mistakes: ['Retomber jambes raides', 'Laisser les genoux rentrer']
	},
	grimpeur: {
		name: 'Grimpeur',
		steps: [
			'En position haute de pompe, ventre serré.',
			'Amène un genou vers la poitrine.',
			'Change de jambe d’un petit saut.',
			'Garde les épaules au-dessus des mains.'
		],
		breathing: 'Souffle court et régulier.',
		mistakes: ['Monter les fesses', 'Laisser le dos se creuser']
	},
	burpee: {
		name: 'Burpee',
		steps: [
			'Accroupis-toi et pose les mains au sol.',
			'Envoie les pieds en arrière, corps droit.',
			'Ramène les pieds près des mains.',
			'Relève-toi et saute, bras en l’air.'
		],
		breathing: 'Souffle en sautant, inspire en descendant.',
		mistakes: ['Laisser tomber les hanches', 'Retomber jambes raides']
	},
	velo: {
		name: 'Vélo',
		steps: [
			'Règle la selle : jambe presque tendue en bas.',
			'Pédale avec une résistance légère à moyenne.',
			'Garde les épaules et les mains relâchées.'
		],
		breathing: EVEN,
		mistakes: ['Régler la selle trop bas', 'Se crisper sur le guidon'],
		tips: { 'jambes-longues': 'Monte et recule la selle : le genou ne doit pas dépasser la pédale à l’horizontale.' }
	},
	'velo-danseuse': {
		name: 'Vélo debout sur les pédales',
		steps: [
			'Augmente la résistance avant de te lever.',
			'Lève-toi, hanches au-dessus du pédalier.',
			'Pédale à un rythme régulier.',
			'Rassieds-toi pour récupérer.'
		],
		breathing: 'Souffle fort et régulier.',
		mistakes: ['Se lever sans résistance', 'S’appuyer lourdement sur le guidon']
	},
	rameur: {
		name: 'Rameur',
		steps: [
			'Pars genoux pliés, bras tendus, dos droit.',
			'Pousse d’abord avec les jambes.',
			'Incline un peu le buste, puis tire la poignée vers le ventre.',
			'Reviens dans l’ordre inverse : bras, buste, jambes.'
		],
		breathing: PULL,
		mistakes: ['Tirer avec les bras avant de pousser', 'Arrondir le dos'],
		tips: { 'jambes-longues': 'Arrête le retour quand les tibias sont verticaux.' }
	},

	/* Mobilité au sol */
	'chat-vache': {
		name: 'Chat-vache',
		steps: [
			'À quatre pattes, mains sous les épaules.',
			'Arrondis le dos en regardant ton ventre.',
			'Creuse doucement le dos en ouvrant la poitrine.',
			'Enchaîne lentement.'
		],
		breathing: 'Souffle en arrondissant, inspire en creusant.',
		mistakes: ['Aller trop vite', 'Forcer sur la nuque']
	},
	'posture-enfant': {
		name: 'Posture de l’enfant',
		steps: [
			'À quatre pattes, recule les fesses vers les talons.',
			'Allonge les bras devant toi.',
			'Relâche la tête et les épaules.',
			'Respire profondément.'
		],
		breathing: CALM,
		mistakes: ['Forcer sur les genoux', 'Garder les épaules crispées'],
		tips: { robuste: 'Écarte les genoux pour laisser de la place à ton buste.' }
	},
	cobra: {
		name: 'Cobra',
		steps: [
			'Allongé sur le ventre, mains sous les épaules.',
			'Pousse doucement pour lever la poitrine.',
			'Garde le bassin au sol et les épaules basses.',
			'Redescends lentement.'
		],
		breathing: CALM,
		mistakes: ['Hausser les épaules', 'Monter au-delà du confort']
	},
	'chien-tete-en-bas': {
		name: 'Chien tête en bas',
		steps: [
			'Mains et pieds au sol, genoux pliés.',
			'Pousse les fesses vers le plafond.',
			'Tends doucement les jambes, talons vers le sol.',
			'Garde le dos long et la tête relâchée.'
		],
		breathing: CALM,
		mistakes: ['Arrondir le dos pour tendre les jambes', 'Forcer pour poser les talons'],
		tips: { 'jambes-longues': 'Garde les genoux pliés : un dos long compte plus que des jambes tendues.' }
	},
	'rotation-thoracique': {
		name: 'Ouverture du buste à quatre pattes',
		steps: [
			'À quatre pattes, dos plat.',
			'Lève un bras vers le plafond en ouvrant la poitrine.',
			'Suis ta main du regard.',
			'Reviens lentement, puis change de côté.'
		],
		breathing: 'Inspire en ouvrant, souffle en revenant.',
		mistakes: ['Tourner le bassin', 'Forcer sur l’épaule']
	},
	'genou-poitrine': {
		name: 'Genou vers la poitrine',
		steps: [
			'Sur le dos, pieds à plat.',
			'Attrape un genou à deux mains.',
			'Ramène-le doucement vers toi.',
			'Tiens, puis change de jambe.'
		],
		breathing: CALM,
		mistakes: ['Tirer par à-coups', 'Décoller la tête']
	},
	'bascule-bassin': {
		name: 'Bascule du bassin',
		steps: [
			'Sur le dos, pieds à plat.',
			'Plaque doucement le bas du dos au sol.',
			'Relâche pour retrouver le creux naturel.',
			'Répète lentement.'
		],
		breathing: 'Souffle en plaquant le dos, inspire en relâchant.',
		mistakes: ['Pousser avec les jambes', 'Bloquer sa respiration']
	},
	'etirement-ischios-sol': {
		name: 'Étirement de l’arrière des cuisses, assis',
		steps: [
			'Assis au sol, jambes tendues.',
			'Grandis-toi, puis penche-toi à partir des hanches.',
			'Avance les mains vers les pieds, sans forcer.',
			'Tiens et respire.'
		],
		breathing: CALM,
		mistakes: ['Donner des à-coups', 'Arrondir le haut du dos pour aller plus loin'],
		tips: { 'jambes-longues': 'Assieds-toi sur un coussin et plie un peu les genoux.' }
	},
	'etirement-hanche': {
		name: 'Étirement de l’avant de la hanche',
		steps: [
			'Un genou au sol sur un tapis, l’autre pied devant.',
			'Serre le fessier du côté du genou au sol.',
			'Avance doucement le bassin.',
			'Tiens, puis change de côté.'
		],
		breathing: CALM,
		mistakes: ['Creuser le bas du dos', 'Pencher le buste en avant']
	},

	/* Mobilité debout */
	'etirement-adducteurs': {
		name: 'Étirement de l’intérieur des cuisses',
		steps: [
			'Debout, pieds très écartés, mains sur les hanches.',
			'Plie un genou et déplace le bassin de ce côté.',
			'Garde l’autre jambe tendue.',
			'Tiens, puis change de côté.'
		],
		breathing: CALM,
		mistakes: ['Donner des à-coups', 'Décoller le pied de la jambe tendue']
	},
	'etirement-ischios-debout': {
		name: 'Étirement de l’arrière des cuisses, debout',
		steps: [
			'Pose un talon sur une marche ou une chaise basse.',
			'Garde la jambe presque tendue.',
			'Penche-toi à partir des hanches, dos plat.',
			'Tiens, puis change de jambe.'
		],
		breathing: CALM,
		mistakes: ['Arrondir le dos', 'Verrouiller le genou']
	},
	'etirement-quadriceps': {
		name: 'Étirement de l’avant de la cuisse',
		steps: [
			'Tiens une chaise d’une main.',
			'Attrape ta cheville derrière toi.',
			'Garde les genoux proches et le bassin droit.',
			'Tiens, puis change de jambe.'
		],
		breathing: CALM,
		mistakes: ['Creuser le dos', 'Tirer fort sur le pied'],
		tips: { 'bras-courts': 'Passe une serviette autour de la cheville si tu ne l’atteins pas.' }
	},
	'etirement-mollets': {
		name: 'Étirement des mollets au mur',
		steps: [
			'Mains au mur, un pied loin derrière.',
			'Garde le talon arrière au sol, jambe tendue.',
			'Avance le bassin vers le mur.',
			'Tiens, puis change de jambe.'
		],
		breathing: CALM,
		mistakes: ['Décoller le talon', 'Tourner le pied arrière vers l’extérieur']
	},
	'mobilite-cheville': {
		name: 'Genou vers le mur',
		steps: [
			'Un pied devant, à une main du mur.',
			'Avance le genou vers le mur.',
			'Garde le talon bien au sol.',
			'Reviens, puis change de pied après la série.'
		],
		breathing: CALM,
		mistakes: ['Décoller le talon', 'Laisser le genou rentrer']
	},
	'squat-profond-tenu': {
		name: 'Position accroupie tenue',
		steps: [
			'Pieds un peu plus larges que les épaules.',
			'Descends aussi bas que possible, talons au sol.',
			'Écarte les genoux avec les coudes.',
			'Tiens et respire. Aide-toi d’un appui si besoin.'
		],
		breathing: CALM,
		mistakes: ['Décoller les talons', 'Forcer malgré une douleur au genou'],
		tips: { 'jambes-longues': 'Place une petite cale sous les talons.' }
	},
	'balancement-jambe': {
		name: 'Balancement de jambe',
		steps: [
			'Tiens une chaise stable d’une main.',
			'Balance une jambe d’avant en arrière.',
			'Augmente peu à peu l’amplitude, sans forcer.',
			'Change de jambe.'
		],
		breathing: EVEN,
		mistakes: ['Lancer la jambe trop fort', 'Balancer le buste']
	},
	'ouverture-poitrine': {
		name: 'Ouverture de la poitrine',
		steps: [
			'Debout, joins les mains derrière le dos.',
			'Descends les épaules.',
			'Éloigne les mains du corps en ouvrant la poitrine.',
			'Tiens et respire.'
		],
		breathing: CALM,
		mistakes: ['Creuser le bas du dos', 'Avancer la tête'],
		tips: { 'bras-courts': 'Tiens une serviette entre les mains si tu ne peux pas les joindre.' }
	},
	'cercles-bras': {
		name: 'Grands cercles des bras',
		steps: [
			'Debout, bras le long du corps.',
			'Fais de grands cercles vers l’arrière.',
			'Passe les bras près des oreilles.',
			'Change de sens à mi-série.'
		],
		breathing: 'Inspire bras en haut, souffle en descendant.',
		mistakes: ['Creuser le dos', 'Aller trop vite']
	},
	'inclinaison-laterale': {
		name: 'Inclinaison sur le côté',
		steps: [
			'Debout, pieds écartés.',
			'Lève un bras au-dessus de la tête.',
			'Incline-toi du côté opposé.',
			'Reviens lentement, puis change de côté.'
		],
		breathing: 'Souffle en t’inclinant, inspire en revenant.',
		mistakes: ['Pencher le buste en avant', 'Bloquer la hanche']
	},
	'etirement-triceps': {
		name: 'Étirement de l’arrière du bras',
		steps: [
			'Lève un bras et plie le coude, main dans le dos.',
			'Avec l’autre main, tire doucement le coude.',
			'Garde la tête droite.',
			'Tiens, puis change de bras.'
		],
		breathing: CALM,
		mistakes: ['Pousser la tête en avant', 'Tirer fort sur le coude']
	},
	'extension-dos-debout': {
		name: 'Extension du dos debout',
		steps: [
			'Debout, mains sur le bas du dos.',
			'Serre légèrement les fessiers.',
			'Penche-toi doucement en arrière.',
			'Reviens droit et recommence.'
		],
		breathing: 'Souffle en t’inclinant, inspire en revenant.',
		mistakes: ['Laisser tomber la tête en arrière', 'Aller jusqu’à la douleur']
	},

	/* Au bureau */
	'extension-genou-bureau': {
		name: 'Extension de jambe assis au bureau',
		steps: [
			'Assis, dos droit, pieds à plat.',
			'Tends une jambe sous le bureau.',
			'Tiens une à deux secondes, pointe vers toi.',
			'Redescends lentement, puis change de jambe.'
		],
		breathing: EFFORT,
		mistakes: ['S’affaisser sur le siège', 'Lancer la jambe']
	},
	'mollets-assis': {
		name: 'Montée des talons assis',
		steps: [
			'Assis, pieds à plat sous les genoux.',
			'Décolle les deux talons.',
			'Tiens une seconde.',
			'Redescends lentement.'
		],
		breathing: EVEN,
		mistakes: ['Rebondir', 'Avancer les pieds trop loin']
	},
	'marche-assise': {
		name: 'Marche assise',
		steps: [
			'Assis au bord du siège, dos droit.',
			'Lève un genou de quelques centimètres.',
			'Repose le pied doucement.',
			'Alterne sans te pencher en arrière.'
		],
		breathing: EVEN,
		mistakes: ['S’appuyer sur le dossier', 'Arrondir le dos']
	},
	'serrage-omoplates': {
		name: 'Serrage des omoplates',
		steps: [
			'Assis ou debout, coudes pliés de chaque côté.',
			'Tire les coudes vers l’arrière et le bas.',
			'Serre les omoplates pendant trois secondes.',
			'Relâche.'
		],
		breathing: 'Souffle en serrant, inspire en relâchant.',
		mistakes: ['Hausser les épaules', 'Creuser le dos']
	},
	'pompe-bureau': {
		name: 'Pompe contre un bureau',
		steps: [
			'Mains au bord d’un bureau lourd et stable.',
			'Recule les pieds, corps droit.',
			'Descends la poitrine vers le bureau.',
			'Repousse lentement.'
		],
		breathing: PUSH,
		mistakes: ['Utiliser un bureau à roulettes', 'Creuser le dos']
	},
	'extension-hanche-bureau': {
		name: 'Extension de hanche au bureau',
		steps: [
			'Debout, mains sur un bureau stable.',
			'Penche-toi légèrement, dos plat.',
			'Tends une jambe vers l’arrière.',
			'Reviens lentement, puis change de jambe.'
		],
		breathing: EFFORT,
		mistakes: ['Creuser le bas du dos', 'Monter la jambe trop haut']
	},
	'abduction-bureau': {
		name: 'Lever de jambe de côté au bureau',
		steps: [
			'Debout face au bureau, mains posées dessus.',
			'Écarte une jambe sur le côté.',
			'Garde le buste droit et le pied vers l’avant.',
			'Reviens lentement, puis change de jambe.'
		],
		breathing: EFFORT,
		mistakes: ['Pencher le buste', 'Tourner le pied vers le plafond']
	},
	'pression-paumes': {
		name: 'Pression des paumes',
		steps: [
			'Assis ou debout, joins les paumes devant la poitrine, coudes ouverts.',
			'Pousse les mains l’une contre l’autre.',
			'Tiens sans bloquer ta respiration.',
			'Relâche doucement.'
		],
		breathing: CALM,
		mistakes: ['Hausser les épaules', 'Bloquer sa respiration']
	},
	'inclinaison-cou': {
		name: 'Inclinaison du cou',
		steps: [
			'Assis ou debout, épaules relâchées.',
			'Penche doucement l’oreille vers l’épaule.',
			'Tiens sans tirer avec la main.',
			'Reviens au centre, puis change de côté.'
		],
		breathing: CALM,
		mistakes: ['Monter l’épaule vers l’oreille', 'Faire des cercles rapides']
	},
	'chat-vache-assis': {
		name: 'Chat-vache assis',
		steps: [
			'Assis au bord du siège, mains sur les genoux.',
			'Ouvre la poitrine et regarde devant toi.',
			'Arrondis doucement le dos en regardant ton ventre.',
			'Enchaîne lentement.'
		],
		breathing: 'Inspire en ouvrant, souffle en arrondissant.',
		mistakes: ['Bouger seulement la tête', 'Aller trop vite']
	},
	'inclinaison-assise': {
		name: 'Relâchement du dos assis',
		steps: [
			'Assis, pieds à plat et écartés.',
			'Penche-toi en avant et laisse pendre les bras.',
			'Relâche la nuque.',
			'Remonte lentement, en t’aidant des mains sur les cuisses.'
		],
		breathing: CALM,
		mistakes: ['Remonter trop vite', 'Utiliser une chaise à roulettes non bloquée']
	},
	'etirement-poignets': {
		name: 'Étirement des poignets',
		steps: [
			'Assis ou debout, tends un bras devant toi.',
			'Relève la main, doigts vers le plafond, et tiens.',
			'Baisse la main, doigts vers le sol, et tiens.',
			'Change de bras.'
		],
		breathing: CALM,
		mistakes: ['Tirer fort avec l’autre main', 'Hausser l’épaule']
	},

	/* Équilibre */
	'pieds-decales': {
		name: 'Équilibre, pieds décalés',
		steps: [
			'Pose une main sur un plan de travail ou un mur.',
			'Avance un pied de moitié : son talon touche l’avant de l’autre pied, sur le côté.',
			'Tiens-toi grand, regard loin devant.',
			'Tiens la position, puis change de pied.'
		],
		breathing: CALM,
		mistakes: ['Regarder ses pieds', 'S’appuyer de tout son poids sur la main']
	},
	'pieds-ligne-appui': {
		name: 'Équilibre, pieds en ligne avec appui',
		steps: [
			'Pose une main sur un plan de travail ou un mur.',
			'Place un pied juste devant l’autre, talon contre orteils.',
			'Tiens-toi grand, regard loin devant.',
			'Allège peu à peu ta main, puis change de pied.'
		],
		breathing: CALM,
		mistakes: ['Regarder ses pieds', 'Bloquer les genoux']
	},
	'pieds-ligne': {
		name: 'Équilibre, pieds en ligne sans appui',
		steps: [
			'Commence avec une main sur l’appui, un pied juste devant l’autre.',
			'Lâche l’appui et garde la main juste au-dessus.',
			'Tiens sans bouger les pieds.',
			'Moins de 10 s ? Reviens à la version avec appui.'
		],
		breathing: CALM,
		mistakes: ['S’éloigner de l’appui', 'Regarder ses pieds']
	},
	'une-jambe-appui': {
		name: 'Équilibre sur une jambe avec appui',
		steps: [
			'Pose une main sur un plan de travail ou un mur.',
			'Décolle un pied du sol, genou devant toi.',
			'Garde le bassin droit et le regard loin devant.',
			'Repose le pied en douceur, puis change de jambe.'
		],
		breathing: CALM,
		mistakes: ['Pencher le buste sur le côté', 'Coller la jambe levée contre l’autre']
	},
	'une-jambe': {
		name: 'Équilibre sur une jambe sans appui',
		steps: [
			'Commence avec une main sur l’appui et un pied décollé.',
			'Lâche l’appui et garde la main juste au-dessus.',
			'Tiens, puis repose le pied et change de jambe.',
			'Moins de 10 s ? Reviens à la version avec appui.'
		],
		breathing: CALM,
		mistakes: ['S’éloigner de l’appui', 'Sautiller pour rester debout']
	},
	'transfert-poids': {
		name: 'Transfert de poids',
		steps: [
			'Face à un plan de travail, pose les deux mains et écarte les pieds.',
			'Glisse lentement ton poids sur un pied.',
			'Allège l’autre pied sans le décoller.',
			'Reviens au milieu et passe de l’autre côté.'
		],
		breathing: EVEN,
		mistakes: ['Pencher le buste au lieu de déplacer le bassin', 'Aller trop vite']
	},
	'pointes-talons': {
		name: 'Pointes puis talons',
		steps: [
			'Pose les deux mains sur un plan de travail.',
			'Monte sur la pointe des pieds et marque un temps.',
			'Repose les talons.',
			'Lève les orteils, talons au sol, puis repose.'
		],
		breathing: EVEN,
		mistakes: ['Se balancer d’avant en arrière', 'Reculer les fesses en levant les orteils']
	},
	'pas-cotes': {
		name: 'Pas de côté lents',
		steps: [
			'Face à un plan de travail ou un mur, garde les mains dessus.',
			'Fais un pas de côté, puis ramène l’autre pied.',
			'Fais une dizaine de pas dans un sens.',
			'Reviens dans l’autre sens.'
		],
		breathing: EVEN,
		mistakes: ['Croiser les pieds', 'Traîner les pieds au sol']
	},
	'marche-ligne': {
		name: 'Marche sur une ligne',
		steps: [
			'Longe un plan de travail ou un mur, une main dessus.',
			'À chaque pas, pose le talon juste devant les orteils de l’autre pied.',
			'Regarde loin devant et fais une dizaine de pas.',
			'Demi-tour lentement, puis reviens.'
		],
		breathing: EVEN,
		mistakes: ['Regarder ses pieds', 'Se retourner d’un coup']
	},
	'marche-arriere': {
		name: 'Marche arrière lente',
		steps: [
			'Vérifie que le sol est libre derrière toi.',
			'Longe un plan de travail ou un mur, une main dessus.',
			'Recule un pied, pose la pointe puis le talon.',
			'Fais une dizaine de petits pas, puis reviens en avant.'
		],
		breathing: EVEN,
		mistakes: ['Faire de grands pas', 'Pencher le buste en arrière']
	},

	/* Vélo elliptique */
	elliptique: {
		name: 'Vélo elliptique',
		steps: [
			'Tiens les poignées mobiles et pose tout le pied sur la pédale.',
			'Pousse et tire avec les bras en même temps que les jambes.',
			'Garde le buste droit et les épaules basses.',
			'Règle la résistance pour pouvoir encore parler.'
		],
		breathing: EVEN,
		mistakes: ['S’accrocher aux poignées', 'Décoller les talons', 'Se pencher en avant']
	},
	'elliptique-arriere': {
		name: 'Vélo elliptique en arrière',
		steps: [
			'Démarre en avant, puis ralentis jusqu’à l’arrêt.',
			'Pédale en arrière, lentement, avec peu de résistance.',
			'Garde les genoux souples et les mains sur les poignées.'
		],
		breathing: EVEN,
		mistakes: ['Changer de sens d’un coup', 'Tendre les genoux à fond']
	},
	'elliptique-intervalles': {
		name: 'Vélo elliptique par intervalles',
		steps: [
			'Échauffe-toi à un rythme facile.',
			'Accélère franchement pendant l’effort, sans perdre le contrôle.',
			'Pédale doucement pendant le repos, sans descendre.',
			'Finis par quelques minutes tranquilles.'
		],
		breathing: EVEN,
		mistakes: ['Partir trop vite dès la première série', 'S’arrêter net après l’effort']
	},

	/* Dehors */
	'marche-nordique': {
		name: 'Marche nordique',
		steps: [
			'Marche d’un bon pas, le bras opposé à la jambe.',
			'Plante le bâton derrière toi, en biais.',
			'Pousse dessus jusqu’à passer la main derrière la hanche.',
			'Ouvre la main à la fin de la poussée.'
		],
		breathing: EVEN,
		mistakes: ['Planter les bâtons devant soi', 'Avancer le bras et la jambe du même côté']
	},
	'marche-cote': {
		name: 'Marche en côte',
		steps: [
			'Choisis un chemin qui monte ou un terrain vallonné.',
			'Raccourcis tes pas et penche-toi à peine, depuis les chevilles.',
			'Pousse le sol avec tout le pied.',
			'Descends lentement, genoux souples.'
		],
		breathing: EVEN,
		mistakes: ['Se plier en deux dans la montée', 'Dévaler la pente']
	},
	'course-fractionnee': {
		name: 'Course par intervalles',
		steps: [
			'Trottine 10 minutes pour t’échauffer.',
			'Cours vite mais relâché pendant l’effort.',
			'Marche ou trottine pendant le repos.',
			'Garde la même vitesse de la première à la dernière série.'
		],
		breathing: EVEN,
		mistakes: ['Sprinter dès le début', 'Le faire deux jours de suite']
	},
	'course-cote': {
		name: 'Course en côte',
		steps: [
			'Choisis une montée régulière, au sol stable.',
			'Monte à petites foulées, genoux hauts et bras actifs.',
			'Regarde quelques mètres devant toi.',
			'Redescends en marchant : c’est ton repos.'
		],
		breathing: EVEN,
		mistakes: ['Redescendre en courant', 'Se plier en deux']
	},
	'foulees-bondissantes': {
		name: 'Foulées bondissantes',
		steps: [
			'Va sur un sol souple : herbe, terre ou piste.',
			'Pousse fort dans le sol et monte le genou opposé.',
			'Reste un court instant en l’air à chaque foulée.',
			'Atterris souple, pied sous le corps.'
		],
		breathing: EVEN,
		mistakes: ['Atterrir jambe tendue', 'Le faire sur du béton', 'Continuer quand les appuis deviennent lourds']
	},
	'pas-chasses': {
		name: 'Pas chassés',
		steps: [
			'Plie un peu les genoux, pieds écartés.',
			'Déplace-toi sur le côté, un pied chassant l’autre.',
			'Reste bas et léger sur l’avant des pieds.',
			'Après une dizaine de pas, repars dans l’autre sens.'
		],
		breathing: EVEN,
		mistakes: ['Croiser les pieds', 'Se redresser à chaque pas']
	},

	/* Avec un chien */
	'marche-chien': {
		name: 'Marche avec ton chien',
		steps: [
			'Tiens la laisse à la main, sans l’enrouler autour du poignet.',
			'Laisse-le d’abord renifler, puis marche d’un bon pas.',
			'Garde-le à côté de toi ou juste devant.',
			'Prends de l’eau pour vous deux et évite les heures chaudes.'
		],
		breathing: EVEN,
		mistakes: ['Regarder son téléphone', 'Enrouler la laisse autour de la main']
	},
	'marche-chien-rythmee': {
		name: 'Balade rythmée avec ton chien',
		steps: [
			'Marche quelques minutes tranquillement.',
			'Accélère pendant l’effort, jusqu’à respirer plus vite.',
			'Ralentis pendant le repos et laisse-le renifler.',
			'Adapte-toi à lui : s’il traîne, ralentis.'
		],
		breathing: EVEN,
		mistakes: ['Tirer sur la laisse pour le faire suivre', 'Accélérer sur un sol glissant']
	},
	'course-chien': {
		name: 'Course avec ton chien',
		steps: [
			'Vérifie avec ton vétérinaire qu’il peut courir et qu’il a fini sa croissance.',
			'Mets-lui un harnais, relié à ta ceinture par une longe élastique.',
			'Commence par de courtes sorties, à son rythme.',
			'Évite la chaleur et arrête-toi s’il halète fort ou traîne.'
		],
		breathing: EVEN,
		mistakes: ['Attacher la longe à un collier', 'Courir juste après son repas', 'Allonger trop vite les sorties']
	},

	/* Assis : renforcement */
	'poussee-haute-assise': {
		name: 'Poussée vers le haut, assis',
		steps: [
			'Assis, dos droit, poings à hauteur d’épaules.',
			'Pousse les bras vers le plafond, sans creuser le dos.',
			'Contracte les épaules une seconde en haut.',
			'Redescends lentement.'
		],
		breathing: PUSH,
		mistakes: ['Creuser le bas du dos', 'Hausser les épaules vers les oreilles']
	},
	'rameur-assis': {
		name: 'Rameur imaginaire, assis',
		steps: [
			'Assis, dos droit, bras tendus devant toi, poings fermés.',
			'Tire les coudes loin derrière toi, près du corps.',
			'Serre fort les omoplates deux secondes.',
			'Tends à nouveau les bras, lentement.'
		],
		breathing: PULL,
		mistakes: ['Hausser les épaules', 'Se balancer pour prendre de l’élan']
	},
	'recul-assis': {
		name: 'Recul du buste, assis',
		steps: [
			'Assis à l’avant du siège, mains devant la poitrine.',
			'Serre le ventre et grandis-toi.',
			'Recule lentement le buste, dos droit, sans toucher le dossier.',
			'Reviens à la verticale.'
		],
		breathing: 'Inspire en reculant, souffle en revenant.',
		mistakes: ['Arrondir le dos', 'Reculer trop loin', 'Bloquer sa respiration']
	},
	'rotation-assise': {
		name: 'Rotation du buste, assis',
		steps: [
			'Assis, dos droit, bras devant toi.',
			'Tourne doucement le buste d’un côté.',
			'Garde le bassin immobile sur le siège.',
			'Reviens au centre, puis tourne de l’autre côté.'
		],
		breathing: 'Souffle en tournant, inspire au centre.',
		mistakes: ['Tourner par à-coups', 'Décoller une fesse du siège']
	},
	'poussee-accoudoirs': {
		name: 'Poussée sur les accoudoirs',
		steps: [
			'Serre les freins et pose les mains sur les accoudoirs.',
			'Abaisse les épaules, loin des oreilles.',
			'Tends les bras pour soulever les fesses du coussin.',
			'Redescends lentement, sans te laisser tomber.'
		],
		breathing: PUSH,
		mistakes: ['Hausser les épaules', 'Oublier les freins', 'Continuer malgré une gêne à l’épaule']
	},

	/* Assis : haltères et élastique */
	'developpe-epaules-assis': {
		name: 'Développé épaules assis aux haltères',
		steps: [
			'Assis, dos droit, un haltère dans chaque main à hauteur d’épaules.',
			'Serre le ventre.',
			'Pousse les haltères vers le plafond.',
			'Redescends lentement jusqu’aux épaules.'
		],
		breathing: PUSH,
		mistakes: ['Creuser le dos', 'Prendre trop lourd', 'Laisser retomber les bras']
	},
	'elevations-assises': {
		name: 'Élévations latérales assis',
		steps: [
			'Assis, un haltère léger dans chaque main, bras de chaque côté.',
			'Lève les bras sur les côtés, coudes un peu pliés.',
			'Arrête-toi à hauteur d’épaules.',
			'Redescends lentement.'
		],
		breathing: EFFORT,
		mistakes: ['Monter plus haut que les épaules', 'Hausser les épaules']
	},
	'curl-assis': {
		name: 'Curl assis aux haltères',
		steps: [
			'Assis au bord du siège, un haltère dans chaque main.',
			'Garde les coudes près du corps.',
			'Plie les coudes pour monter les haltères.',
			'Redescends lentement, sans toucher les cuisses ou les roues.'
		],
		breathing: EFFORT,
		mistakes: ['Se balancer', 'Avancer les coudes']
	},
	'triceps-assis': {
		name: 'Extension des triceps assis',
		steps: [
			'Assis, tiens un haltère léger à deux mains au-dessus de la tête.',
			'Garde les coudes près des oreilles.',
			'Plie les coudes pour descendre l’haltère derrière la tête.',
			'Tends les bras pour remonter.'
		],
		breathing: 'Inspire en pliant, souffle en tendant les bras.',
		mistakes: ['Écarter les coudes', 'Creuser le dos']
	},
	'tirage-assis': {
		name: 'Tirage vers soi sur un siège, à l’élastique',
		steps: [
			'Accroche l’élastique devant toi, à hauteur de poitrine.',
			'Assis, dos droit, tiens-le bras tendus.',
			'Tire les coudes vers l’arrière en serrant les omoplates.',
			'Reviens lentement.'
		],
		breathing: PULL,
		mistakes: ['Hausser les épaules', 'Partir en arrière avec le buste']
	},
	'developpe-assis': {
		name: 'Développé assis à l’élastique',
		steps: [
			'Accroche l’élastique derrière toi, à hauteur de poitrine.',
			'Assis, dos droit, mains près de la poitrine.',
			'Pousse les mains droit devant toi.',
			'Reviens lentement, sans te laisser tirer.'
		],
		breathing: PUSH,
		mistakes: ['Se pencher en avant', 'Hausser les épaules']
	},
	'tirage-haut-assis': {
		name: 'Tirage du haut, assis à l’élastique',
		steps: [
			'Accroche l’élastique solidement au-dessus de toi.',
			'Assis, dos droit, tiens-le bras levés.',
			'Tire les coudes vers les côtes.',
			'Remonte lentement les bras.'
		],
		breathing: PULL,
		mistakes: ['Tirer derrière la nuque', 'Se pencher en arrière']
	},
	'ecarte-assis': {
		name: 'Écarté assis à l’élastique',
		steps: [
			'Assis, tiens l’élastique devant toi à hauteur d’épaules.',
			'Écarte les bras jusqu’à former un T.',
			'Serre les omoplates.',
			'Reviens lentement.'
		],
		breathing: PULL,
		mistakes: ['Hausser les épaules', 'Plier les poignets']
	},
	'rotation-epaule-assise': {
		name: 'Rotation des épaules à l’élastique, assis',
		steps: [
			'Assis, coudes pliés collés au corps, élastique entre les mains.',
			'Écarte les mains sans décoller les coudes.',
			'Serre les omoplates une seconde.',
			'Reviens lentement.'
		],
		breathing: EFFORT,
		mistakes: ['Décoller les coudes', 'Prendre un élastique trop dur']
	},

	/* Assis : souffle */
	'moulinets-assis': {
		name: 'Pédalage des bras, assis',
		steps: [
			'Assis, dos droit, poings devant la poitrine.',
			'Fais tourner les mains comme sur un pédalier.',
			'Garde les épaules basses.',
			'Change de sens à mi-temps.'
		],
		breathing: EVEN,
		mistakes: ['Hausser les épaules', 'Aller trop vite dès le début']
	},
	'boxe-assise': {
		name: 'Boxe assise',
		steps: [
			'Assis, dos droit, poings devant le visage.',
			'Lance un poing droit devant toi.',
			'Ramène-le vite en protection.',
			'Alterne les bras sans verrouiller les coudes.'
		],
		breathing: 'Souffle à chaque coup.',
		mistakes: ['Verrouiller les coudes', 'Arrondir le dos']
	},
	'talons-pointes-assis': {
		name: 'Talons devant, assis',
		steps: [
			'Assis au bord du siège, pieds à plat.',
			'Avance un talon devant toi, pointe levée.',
			'Ramène le pied à plat.',
			'Alterne les jambes en rythme.'
		],
		breathing: EVEN,
		mistakes: ['S’affaisser contre le dossier', 'Taper fort du talon']
	},
	'pantin-assis': {
		name: 'Pantin assis',
		steps: [
			'Assis au bord du siège, dos droit, pieds joints.',
			'Écarte les pieds en levant les bras sur les côtés.',
			'Ramène les pieds et les bras ensemble.',
			'Trouve un rythme régulier.'
		],
		breathing: EVEN,
		mistakes: ['Creuser le dos en levant les bras', 'Poser les pieds lourdement']
	},
	'propulsion-fauteuil': {
		name: 'Sortie en fauteuil',
		steps: [
			'Choisis un sol plat, dégagé et sans danger.',
			'Pose les mains en arrière sur les mains courantes.',
			'Pousse longuement vers l’avant, puis lâche.',
			'Laisse les mains revenir en bas, sans à-coup.',
			'Garde une allure où tu peux parler.'
		],
		breathing: EVEN,
		mistakes: ['Faire beaucoup de petites poussées sèches', 'Hausser les épaules', 'Oublier de t’hydrater']
	},
	'propulsion-intervalles': {
		name: 'Accélérations en fauteuil',
		steps: [
			'Échauffe-toi 5 minutes à allure tranquille.',
			'Accélère sur un sol plat et dégagé.',
			'Pousse longuement, sans raccourcir le geste.',
			'Récupère en roulant doucement.'
		],
		breathing: 'Souffle à chaque poussée.',
		mistakes: ['Démarrer trop fort', 'Accélérer dans une pente ou près de la circulation']
	},

	/* Assis : équilibre du buste */
	'atteinte-assise': {
		name: 'Bras loin devant, assis',
		steps: [
			'Assis, dos droit, une main posée sur la cuisse.',
			'Tends l’autre bras devant toi.',
			'Avance le buste pour toucher un point imaginaire, plus loin.',
			'Tiens, puis reviens en contrôlant.'
		],
		breathing: CALM,
		mistakes: ['Aller plus loin que ce que tu contrôles', 'Retenir son souffle']
	},
	'inclinaison-equilibre-assise': {
		name: 'Balancier assis',
		steps: [
			'Assis, dos droit, bras un peu écartés.',
			'Déplace lentement ton poids sur une fesse.',
			'Garde l’équilibre un instant.',
			'Reviens au centre, puis passe de l’autre côté.'
		],
		breathing: CALM,
		mistakes: ['Aller trop vite', 'S’écarter d’un appui si ton buste est fragile']
	},

	/* Assis : souplesse */
	'torsion-assise': {
		name: 'Torsion assise',
		steps: [
			'Assis, dos bien droit, mains sur les cuisses.',
			'Pose une main sur le genou opposé, l’autre derrière toi.',
			'Grandis-toi, puis tourne doucement le buste.',
			'Tiens et respire, puis change de côté.'
		],
		breathing: 'Inspire pour te grandir, souffle pour tourner un peu plus.',
		mistakes: ['Tirer fort avec les bras', 'Arrondir le dos']
	},
	'inclinaison-cote-assise': {
		name: 'Inclinaison sur le côté, assis',
		steps: [
			'Assis, une main posée sur le siège ou la roue.',
			'Lève l’autre bras au-dessus de la tête.',
			'Incline-toi doucement du côté de la main posée.',
			'Reviens lentement, puis change de côté.'
		],
		breathing: 'Souffle en t’inclinant, inspire en revenant.',
		mistakes: ['Décoller une fesse', 'Pencher le buste en avant']
	},
	'epaule-croisee': {
		name: 'Étirement de l’épaule, bras croisé',
		steps: [
			'Assis, amène un bras tendu devant la poitrine.',
			'Avec l’autre bras, ramène-le doucement vers toi.',
			'Garde l’épaule basse.',
			'Tiens, puis change de bras.'
		],
		breathing: CALM,
		mistakes: ['Hausser l’épaule', 'Appuyer sur le coude']
	},
	'poitrine-assise': {
		name: 'Ouverture de la poitrine, assis',
		steps: [
			'Assis à l’avant du siège, dos droit.',
			'Passe les bras derrière toi, paumes vers l’avant.',
			'Recule les mains en ouvrant la poitrine.',
			'Tiens et respire.'
		],
		breathing: CALM,
		mistakes: ['Creuser le bas du dos', 'Avancer la tête']
	},
	'cercles-epaules': {
		name: 'Cercles des coudes',
		steps: [
			'Assis, doigts posés sur les épaules.',
			'Dessine de grands cercles avec les coudes.',
			'Ralentis là où c’est raide.',
			'Change de sens à mi-série.'
		],
		breathing: 'Inspire en montant les coudes, souffle en descendant.',
		mistakes: ['Aller trop vite', 'Forcer si l’épaule pince']
	},
	'etreinte-dos': {
		name: 'Étirement du haut du dos',
		steps: [
			'Assis, tends les bras devant toi, mains jointes.',
			'Pousse les mains loin devant.',
			'Arrondis le haut du dos et baisse la tête.',
			'Tiens, puis redresse-toi lentement.'
		],
		breathing: CALM,
		mistakes: ['Hausser les épaules', 'Forcer sur la nuque']
	},
	'fessier-assis': {
		name: 'Étirement du fessier, assis',
		steps: [
			'Assis, pose une cheville sur le genou opposé.',
			'Laisse le genou s’ouvrir vers le côté.',
			'Penche le buste en avant, dos droit.',
			'Tiens, puis change de jambe.'
		],
		breathing: CALM,
		mistakes: ['Appuyer fort sur le genou', 'Arrondir le dos']
	},
	'ischios-assis': {
		name: 'Étirement arrière des cuisses, assis',
		steps: [
			'Assis au bord du siège, tends une jambe, talon au sol.',
			'Garde l’autre pied à plat.',
			'Penche le buste en avant à partir des hanches.',
			'Tiens dès que ça tire, puis change de jambe.'
		],
		breathing: CALM,
		mistakes: ['Arrondir le dos', 'Donner des à-coups']
	},
	'respiration-ventre': {
		name: 'Respiration par le ventre',
		steps: [
			'Assis confortablement, une main sur le ventre.',
			'Inspire par le nez quatre secondes : le ventre se gonfle.',
			'Souffle doucement par la bouche six secondes.',
			'Relâche les épaules et la mâchoire.'
		],
		breathing: 'Quatre secondes pour inspirer, six pour souffler.',
		mistakes: ['Lever les épaules', 'Continuer si la tête tourne']
	},

	/* Yoga et assouplissements */
	montagne: {
		name: 'Posture de la montagne',
		steps: [
			'Debout, pieds parallèles, poids réparti sur tout le pied.',
			'Grandis-toi, épaules basses.',
			'Lève les bras vers le ciel.',
			'Tiens et respire calmement.'
		],
		breathing: 'Inspire en levant les bras, puis respire lentement.',
		mistakes: ['Creuser le bas du dos', 'Verrouiller les genoux']
	},
	'chaise-yoga': {
		name: 'Posture de la chaise',
		steps: [
			'Debout, pieds à largeur de hanches, bras levés.',
			'Recule les fesses comme pour t’asseoir.',
			'Garde les talons au sol et la poitrine ouverte.',
			'Tiens, puis remonte en poussant dans les pieds.'
		],
		breathing: CALM,
		mistakes: ['Laisser les genoux rentrer', 'Décoller les talons', 'Bloquer sa respiration']
	},
	'guerrier-un': {
		name: 'Guerrier 1',
		steps: [
			'Fais un grand pas en avant.',
			'Plie le genou avant, jambe arrière tendue.',
			'Lève les bras vers le ciel, bassin vers l’avant.',
			'Tiens, puis change de jambe.'
		],
		breathing: CALM,
		mistakes: ['Laisser le genou rentrer', 'Creuser le bas du dos']
	},
	'guerrier-deux': {
		name: 'Guerrier 2',
		steps: [
			'Écarte largement les pieds, un pied tourné vers l’extérieur.',
			'Plie ce genou, au-dessus de la cheville.',
			'Tends les bras sur les côtés, à hauteur d’épaules.',
			'Regarde au-dessus de la main avant et tiens.',
			'Change de côté.'
		],
		breathing: CALM,
		mistakes: ['Pencher le buste vers le genou', 'Laisser le genou rentrer']
	},
	triangle: {
		name: 'Posture du triangle',
		steps: [
			'Pieds très écartés, bras tendus sur les côtés.',
			'Allonge le buste vers un côté, à partir de la hanche.',
			'Pose la main sur le tibia, l’autre bras vers le ciel.',
			'Tiens, remonte doucement, puis change de côté.'
		],
		breathing: 'Souffle en t’inclinant, puis respire lentement.',
		mistakes: ['Appuyer sur le genou', 'Tomber en avant avec le buste']
	},
	arbre: {
		name: 'Posture de l’arbre',
		steps: [
			'Debout près d’un mur, poids sur une jambe.',
			'Pose l’autre pied sur le mollet ou la cuisse, jamais sur le genou.',
			'Joins les mains devant la poitrine.',
			'Fixe un point devant toi, tiens, puis change de jambe.'
		],
		breathing: CALM,
		mistakes: ['Appuyer le pied sur le genou', 'Pousser la hanche sur le côté']
	},
	'guerrier-trois': {
		name: 'Guerrier 3',
		steps: [
			'Debout près d’un mur, poids sur une jambe.',
			'Penche le buste en levant l’autre jambe derrière.',
			'Allonge les bras devant toi, dos plat.',
			'Tiens, reviens lentement, puis change de jambe.'
		],
		breathing: CALM,
		mistakes: ['Ouvrir la hanche', 'Arrondir le dos', 'Verrouiller le genou d’appui']
	},
	'pince-debout': {
		name: 'Flexion avant debout',
		steps: [
			'Debout, pieds à largeur de hanches, genoux souples.',
			'Penche-toi à partir des hanches.',
			'Laisse pendre la tête et les bras.',
			'Tiens, puis remonte lentement, tête en dernier.'
		],
		breathing: 'Souffle en descendant, puis respire lentement.',
		mistakes: ['Tendre les genoux de force', 'Remonter d’un coup'],
		tips: { 'jambes-longues': 'Plie davantage les genoux : ton dos se relâchera plus facilement.' }
	},
	'salutation-soleil': {
		name: 'Salutation au soleil',
		steps: [
			'Debout, lève les bras, puis penche-toi en avant.',
			'Pose les mains et recule les pieds en planche.',
			'Baisse le bassin et ouvre la poitrine.',
			'Pousse les fesses vers le ciel et tiens trois respirations.',
			'Avance les pieds et déroule le dos pour te relever.'
		],
		breathing: 'Un mouvement par respiration : inspire en ouvrant, souffle en pliant.',
		mistakes: ['Aller trop vite', 'Laisser tomber le bassin en planche']
	},
	sphinx: {
		name: 'Posture du sphinx',
		steps: [
			'Allonge-toi sur le ventre, coudes sous les épaules.',
			'Pose les avant-bras au sol.',
			'Soulève doucement la poitrine, bassin au sol.',
			'Tiens et respire dans le ventre.'
		],
		breathing: CALM,
		mistakes: ['Rentrer la tête dans les épaules', 'Forcer si le bas du dos pince']
	},
	papillon: {
		name: 'Papillon',
		steps: [
			'Assis au sol, plantes de pieds l’une contre l’autre.',
			'Tiens tes chevilles et grandis-toi.',
			'Laisse descendre les genoux sur les côtés.',
			'Tiens sans appuyer.'
		],
		breathing: CALM,
		mistakes: ['Rebondir avec les genoux', 'Arrondir le dos']
	},
	bateau: {
		name: 'Posture du bateau',
		steps: [
			'Assis au sol, genoux pliés, dos droit.',
			'Recule un peu le buste en serrant le ventre.',
			'Décolle les pieds, tibias parallèles au sol.',
			'Tends les bras devant toi et tiens.'
		],
		breathing: 'Respire par petites inspirations régulières, sans bloquer.',
		mistakes: ['Arrondir le bas du dos', 'Bloquer sa respiration']
	},
	'ischios-allonge': {
		name: 'Étirement arrière de la cuisse, allongé',
		steps: [
			'Sur le dos, un pied à plat au sol.',
			'Lève l’autre jambe et tiens l’arrière de la cuisse.',
			'Tends doucement le genou vers le plafond.',
			'Tiens, puis change de jambe.'
		],
		breathing: CALM,
		mistakes: ['Décoller la tête', 'Tirer derrière le genou'],
		tips: { 'bras-courts': 'Passe une serviette derrière la cuisse pour l’attraper sans décoller la tête.' }
	},
	'fente-ouverture': {
		name: 'Fente avec ouverture du bras',
		steps: [
			'En grande fente, une main au sol à côté du pied avant.',
			'Garde la jambe arrière longue.',
			'Ouvre l’autre bras vers le ciel et suis-le du regard.',
			'Repose la main, puis change de côté à la fin.'
		],
		breathing: 'Inspire en ouvrant le bras, souffle en revenant.',
		mistakes: ['Laisser tomber le bassin', 'Tourner par à-coups']
	},
	savasana: {
		name: 'Relaxation allongée',
		steps: [
			'Allonge-toi sur le dos, jambes tendues.',
			'Écarte un peu les bras, paumes vers le ciel.',
			'Relâche chaque partie du corps, des pieds à la tête.',
			'Reste immobile et observe ta respiration.',
			'Pour te relever, passe par le côté.'
		],
		breathing: 'Laisse le souffle venir tout seul.',
		mistakes: ['Se relever d’un coup', 'Avoir froid : couvre-toi']
	},
	'pectoraux-mur': {
		name: 'Étirement de la poitrine au mur',
		steps: [
			'Debout dos au mur, un bras en arrière, main posée dessus.',
			'Garde l’épaule basse.',
			'Avance doucement la poitrine.',
			'Tiens, puis change de bras.'
		],
		breathing: CALM,
		mistakes: ['Hausser l’épaule', 'Creuser le bas du dos']
	},
	'dos-appui': {
		name: 'Étirement du dos avec appui',
		steps: [
			'Pose les mains sur un plan de travail solide.',
			'Recule les pieds et les fesses.',
			'Abaisse la poitrine entre les bras, dos long.',
			'Tiens, puis avance pour te redresser.'
		],
		breathing: CALM,
		mistakes: ['Arrondir le dos', 'Prendre appui sur un meuble instable']
	},

	/* Remise en forme, avec un appui */
	'assis-debout-appui': {
		name: 'Se lever d’une chaise, avec appui',
		steps: [
			'Assis, pose les mains sur un plan de travail solide.',
			'Avance le buste, pieds bien à plat.',
			'Pousse dans les jambes pour te lever.',
			'Rassieds-toi lentement, sans te laisser tomber.'
		],
		breathing: 'Souffle en te levant, inspire en t’asseyant.',
		mistakes: ['Tirer fort sur les bras', 'Se laisser tomber sur la chaise']
	},
	'mini-squat-appui': {
		name: 'Petite flexion avec appui',
		steps: [
			'Debout, mains sur un plan de travail solide.',
			'Pieds à largeur de hanches.',
			'Recule un peu les fesses en pliant les genoux.',
			'Remonte en serrant les fessiers.'
		],
		breathing: LOWER,
		mistakes: ['Laisser les genoux rentrer', 'Décoller les talons']
	},
	'mollets-appui': {
		name: 'Montée sur la pointe des pieds, avec appui',
		steps: [
			'Debout, mains sur un plan de travail solide.',
			'Monte lentement sur la pointe des pieds.',
			'Tiens une seconde.',
			'Redescends lentement les talons.'
		],
		breathing: EFFORT,
		mistakes: ['Retomber sur les talons', 'Partir en avant']
	},
	'hanche-appui': {
		name: 'Jambe vers l’arrière, avec appui',
		steps: [
			'Debout, mains sur un plan de travail solide.',
			'Serre le ventre et garde le dos droit.',
			'Recule une jambe en serrant le fessier.',
			'Reviens lentement, puis change de jambe à la fin.'
		],
		breathing: EFFORT,
		mistakes: ['Creuser le bas du dos', 'Lancer la jambe']
	},
	'marche-appui': {
		name: 'Marche sur place, avec appui',
		steps: [
			'Debout, mains sur un plan de travail solide.',
			'Lève un genou, puis repose le pied sans bruit.',
			'Alterne les jambes.',
			'Garde le dos droit et regarde devant toi.'
		],
		breathing: EVEN,
		mistakes: ['Se pencher sur l’appui', 'Taper des pieds']
	},

	/* Marcher avec son aide */
	'marche-canne': {
		name: 'Marche avec une canne',
		steps: [
			'Tiens la canne du côté opposé à la jambe la plus faible.',
			'Avance la canne et la jambe faible en même temps.',
			'Fais suivre l’autre jambe.',
			'Regarde devant toi, sur un sol plat et dégagé.'
		],
		breathing: EVEN,
		mistakes: ['Tenir la canne du mauvais côté', 'Faire de trop grands pas', 'Garder un embout usé']
	},
	'marche-deambulateur': {
		name: 'Marche avec un déambulateur',
		steps: [
			'Règle les poignées à hauteur de poignets, bras le long du corps.',
			'Avance un peu le déambulateur.',
			'Marche entre les poignées, sans rester loin derrière.',
			'Redresse-toi et regarde devant toi.'
		],
		breathing: EVEN,
		mistakes: ['Pousser le déambulateur trop loin', 'Se pencher en avant', 'S’arrêter sans mettre les freins']
	},
	'marche-bequilles': {
		name: 'Marche avec deux béquilles',
		steps: [
			'Appuie-toi sur les mains, coudes un peu pliés.',
			'Avance une béquille et la jambe opposée.',
			'Continue avec l’autre béquille et l’autre jambe.',
			'Fais de petits pas, sur un sol sec et dégagé.'
		],
		breathing: EVEN,
		mistakes: ['Porter le poids sous les aisselles', 'Faire de grands pas', 'Continuer si une épaule ou un poignet fait mal']
	},

	/* Remise en forme, debout */
	'coude-genou': {
		name: 'Coude vers le genou opposé, debout',
		steps: [
			'Debout, mains près des tempes, coudes ouverts.',
			'Lève un genou et amène le coude opposé vers lui.',
			'Redresse-toi entièrement.',
			'Alterne en rythme.'
		],
		breathing: 'Souffle quand le coude s’approche du genou.',
		mistakes: ['Tirer sur la nuque', 'Se pencher au lieu de lever le genou']
	},
	'squat-bras-leves': {
		name: 'Petit squat, bras vers le ciel',
		steps: [
			'Debout, pieds à largeur d’épaules.',
			'Descends un peu les fesses en arrière, bras vers l’avant.',
			'Remonte en levant les bras vers le ciel.',
			'Enchaîne à un rythme régulier.'
		],
		breathing: LOWER,
		mistakes: ['Laisser les genoux rentrer', 'Creuser le dos bras en l’air']
	},

	/* Assis, sans matériel et sans les jambes */
	'ecarte-bras-assis': {
		name: 'Bras en T, assis',
		steps: [
			'Assis, bras tendus devant toi, paumes face à face.',
			'Ouvre les bras sur les côtés, à hauteur d’épaule.',
			'Serre les omoplates une seconde.',
			'Reviens lentement devant toi.'
		],
		breathing: PULL,
		mistakes: ['Hausser les épaules', 'Creuser le dos']
	},
	'bras-en-y-assis': {
		name: 'Bras en Y, assis',
		steps: [
			'Assis, bras le long du corps, pouces vers le haut.',
			'Monte les bras en diagonale pour former un Y.',
			'Garde les épaules loin des oreilles.',
			'Redescends lentement.'
		],
		breathing: EFFORT,
		mistakes: ['Hausser les épaules', 'Continuer si l’épaule pince']
	},
	'mains-crochetees-assis': {
		name: 'Mains crochetées, assis',
		steps: [
			'Assis, accroche les doigts d’une main à ceux de l’autre, devant la poitrine.',
			'Tire les coudes vers l’extérieur, sans lâcher.',
			'Sens le haut du dos travailler.',
			'Relâche doucement.'
		],
		breathing: CALM,
		mistakes: ['Bloquer sa respiration', 'Hausser les épaules']
	},
	'rotation-externe-assise': {
		name: 'Rotation des épaules, assis',
		steps: [
			'Assis, coudes pliés, collés au corps.',
			'Écarte les mains sans décoller les coudes.',
			'Serre les omoplates une seconde.',
			'Reviens lentement.'
		],
		breathing: PULL,
		mistakes: ['Décoller les coudes', 'Tourner les poignets à la place des épaules']
	},
	'flexion-contre-main': {
		name: 'Flexion du bras contre ta main',
		steps: [
			'Assis, un coude plié, paume vers le haut.',
			'Pose l’autre main dessus et appuie vers le bas.',
			'Monte le bras malgré cette résistance.',
			'Redescends en freinant, puis change de bras.'
		],
		breathing: EFFORT,
		mistakes: ['Appuyer trop fort', 'Décoller le coude du corps']
	},
	'mains-contre-cuisses': {
		name: 'Mains contre cuisses, assis',
		steps: [
			'Assis, dos droit, mains posées sur les cuisses.',
			'Appuie les mains vers le bas.',
			'Rentre le ventre et arrondis un peu le bas du dos.',
			'Tiens sans bloquer ta respiration, puis relâche.'
		],
		breathing: CALM,
		mistakes: ['Bloquer sa respiration', 'Hausser les épaules']
	},
	'buste-avant-assis': {
		name: 'Buste vers l’avant, assis',
		steps: [
			'Assis, dos droit, mains sur les cuisses.',
			'Penche le buste depuis les hanches, sans arrondir le dos.',
			'Fais glisser les mains : elles te retiennent.',
			'Reviens droit avec les muscles du dos.'
		],
		breathing: 'Souffle en te penchant, inspire en revenant.',
		mistakes: ['Se pencher plus loin que ce que tu contrôles', 'Lâcher l’appui des mains']
	},
	'flexion-cote-assise': {
		name: 'Buste d’un côté à l’autre, assis',
		steps: [
			'Assis, dos droit, bras le long du corps.',
			'Descends une main vers le sol, sur le côté.',
			'Remonte avec les muscles de la taille.',
			'Change de côté.'
		],
		breathing: 'Souffle en remontant, inspire en descendant.',
		mistakes: ['Pencher le buste en avant', 'Descendre plus bas que ce que tu contrôles']
	},
	'bucheron-assis': {
		name: 'Diagonale du bûcheron, assis',
		steps: [
			'Assis, mains jointes près d’une hanche.',
			'Monte les mains en diagonale, vers l’épaule opposée.',
			'Suis-les du regard, le buste tourne un peu.',
			'Redescends en freinant, puis change de côté.'
		],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Prendre de l’élan', 'Forcer la rotation du dos']
	},
	'pantin-bras-assis': {
		name: 'Pantin des bras, assis',
		steps: [
			'Assis, dos droit, bras le long du corps.',
			'Monte les bras sur les côtés, au-dessus de la tête.',
			'Redescends-les tout de suite.',
			'Garde un rythme régulier.'
		],
		breathing: EVEN,
		mistakes: ['Hausser les épaules', 'Creuser le dos']
	},
	'crawl-assis': {
		name: 'Crawl, assis',
		steps: [
			'Assis, buste un peu penché vers l’avant.',
			'Tends un bras loin devant toi.',
			'Tire-le vers la hanche, comme dans l’eau.',
			'Alterne les bras, sans t’arrêter.'
		],
		breathing: EVEN,
		mistakes: ['Hausser les épaules', 'Balancer tout le buste']
	},
	'uppercuts-assis': {
		name: 'Uppercuts, assis',
		steps: [
			'Assis, dos droit, poings devant toi, coudes pliés.',
			'Monte un poing vers le haut, à hauteur du menton.',
			'Redescends-le pendant que l’autre monte.',
			'Garde les coudes pliés.'
		],
		breathing: 'Souffle à chaque coup.',
		mistakes: ['Creuser le dos', 'Tendre le bras d’un coup']
	},
	'buste-sans-dossier': {
		name: 'Buste droit sans dossier',
		steps: [
			'Assis, dos décollé du dossier, mains sur les cuisses.',
			'Grandis-toi, regard loin devant.',
			'Lève les bras devant toi, si tu restes stable.',
			'Tiens, puis repose les mains.'
		],
		breathing: CALM,
		mistakes: ['S’éloigner trop du dossier', 'Bloquer sa respiration']
	},
	'triceps-etire-assis': {
		name: 'Étirement de l’arrière du bras, assis',
		steps: [
			'Assis, lève un bras et plie le coude, main dans le dos.',
			'De l’autre main, tire doucement le coude vers toi.',
			'Tiens sans à-coup.',
			'Change de bras.'
		],
		breathing: CALM,
		mistakes: ['Pousser la tête en avant', 'Tirer fort sur le coude']
	},
	'bras-au-ciel-assis': {
		name: 'Bras au ciel, assis',
		steps: [
			'Assis, croise les doigts devant toi.',
			'Tourne les paumes et monte les bras au-dessus de la tête.',
			'Grandis-toi, comme pour toucher le plafond.',
			'Tiens, puis redescends.'
		],
		breathing: CALM,
		mistakes: ['Hausser les épaules', 'Creuser le dos']
	},
	'cercles-poignets': {
		name: 'Cercles des poignets',
		steps: [
			'Assis ou debout, avant-bras devant toi, poings souples.',
			'Dessine de grands cercles avec les mains.',
			'Change de sens à la moitié.',
			'Ouvre et ferme les doigts pour finir.'
		],
		breathing: CALM,
		mistakes: ['Aller trop vite', 'Bouger les coudes']
	},
	'demi-tour-bras-assis': {
		name: 'Ouverture des bras, assis',
		steps: [
			'Assis, mains sur les cuisses, paumes vers le bas.',
			'Ouvre les bras sur les côtés, en bas.',
			'Tourne les paumes vers le haut.',
			'Reviens lentement, paumes vers le bas.'
		],
		breathing: 'Inspire en ouvrant, souffle en revenant.',
		mistakes: ['Hausser les épaules', 'Forcer en fin de mouvement']
	},

	/* Compléments : salle */
	'curl-marteau': {
		name: 'Curl marteau',
		steps: ['Debout, un haltère dans chaque main, paumes face aux cuisses.', 'Colle les coudes au corps.', 'Plie les bras sans tourner les poignets.', 'Redescends lentement.'],
		breathing: EFFORT,
		mistakes: ['Balancer le buste', 'Avancer les coudes'],
		tips: { 'bras-longs': 'Prends un peu plus léger : ton bras de levier est plus grand.' }
	},
	'developpe-couche-halteres': {
		name: 'Développé couché aux haltères',
		steps: ['Allongé sur un banc, pieds au sol, haltères au-dessus de la poitrine.', 'Serre les omoplates contre le banc.', 'Descends les haltères de chaque côté de la poitrine.', 'Pousse vers le haut sans les cogner.'],
		breathing: PUSH,
		mistakes: ['Écarter les coudes à angle droit', 'Décoller les fesses du banc'],
		tips: { 'bras-longs': LONG_ARMS }
	},
	'pullover-haltere': {
		name: 'Pullover à l’haltère',
		steps: ['Allongé sur un banc, tiens un haltère à deux mains au-dessus de la poitrine.', 'Garde les coudes à peine pliés.', 'Recule les bras derrière la tête, sans creuser le dos.', 'Ramène l’haltère au-dessus de la poitrine.'],
		breathing: 'Inspire en reculant les bras, souffle en revenant.',
		mistakes: ['Creuser le bas du dos', 'Descendre plus bas que ce que l’épaule permet'],
		tips: { 'bras-longs': LONG_ARMS }
	},
	'fente-marchee-halteres': {
		name: 'Fentes marchées avec haltères',
		steps: ['Debout, un haltère dans chaque main.', 'Fais un grand pas en avant et descends droit.', 'Pousse dans le pied avant pour te relever.', 'Enchaîne avec l’autre jambe, en avançant.'],
		breathing: LOWER,
		mistakes: ['Faire des pas trop courts', 'Laisser le genou avant rentrer'],
		tips: { 'jambes-longues': LONG_LEGS_LUNGE }
	},
	'montee-marche-halteres': {
		name: 'Montée sur marche avec haltères',
		steps: ['Face à une marche ou une caisse stable, un haltère dans chaque main.', 'Pose tout le pied sur la marche.', 'Monte en poussant dans cette jambe.', 'Redescends lentement, puis change de côté après ta série.'],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Pousser avec la jambe du bas', 'Se laisser tomber à la descente']
	},
	'souleve-une-jambe-haltere': {
		name: 'Soulevé une jambe avec haltères',
		steps: ['Debout sur une jambe, genou à peine plié, haltères devant toi.', 'Penche le buste en tendant l’autre jambe derrière.', 'Garde le dos plat et le bassin de face.', 'Serre le fessier pour te redresser.'],
		breathing: LOWER,
		mistakes: ['Ouvrir le bassin sur le côté', 'Arrondir le dos'],
		tips: { 'jambes-longues': LONG_LEGS_HINGE, 'bras-courts': SHORT_ARMS_HINGE }
	},
	'squat-presse-halteres': {
		name: 'Squat et poussée au-dessus de la tête',
		steps: ['Debout, haltères à hauteur d’épaules.', 'Descends en squat, buste haut.', 'Remonte d’un trait et pousse les haltères vers le plafond.', 'Ramène-les aux épaules avant de redescendre.'],
		breathing: 'Inspire en descendant, souffle en poussant.',
		mistakes: ['Creuser le dos, bras en l’air', 'Partir trop lourd'],
		tips: { 'jambes-longues': LONG_LEGS, 'jambes-courtes': SHORT_LEGS }
	},
	'fente-kettlebell': {
		name: 'Fente arrière avec kettlebell',
		steps: ['Debout, tiens la kettlebell à deux mains contre ta poitrine.', 'Fais un grand pas en arrière.', 'Descends jusqu’à ce que le genou arrière frôle le sol.', 'Pousse dans le pied avant pour revenir.'],
		breathing: LOWER,
		mistakes: ['Pencher le buste en avant', 'Éloigner la charge du corps'],
		tips: { 'jambes-longues': LONG_LEGS_LUNGE }
	},
	'developpe-kettlebell': {
		name: 'Développé d’un bras à la kettlebell',
		steps: ['Debout, kettlebell à l’épaule, posée contre l’avant-bras.', 'Serre le ventre et les fessiers.', 'Pousse la charge au-dessus de l’épaule.', 'Redescends lentement, puis change de bras après ta série.'],
		breathing: PUSH,
		mistakes: ['Pencher le buste sur le côté', 'Casser le poignet en arrière']
	},
	'epaule-kettlebell': {
		name: 'Épaulé à la kettlebell',
		steps: ['Jambes écartées, une main sur la kettlebell, dos plat.', 'Tends les hanches d’un coup pour faire monter la charge.', 'Garde-la près du corps et amène-la à l’épaule.', 'Laisse-la redescendre entre les jambes en reculant les fesses.'],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Tirer avec le bras au lieu des hanches', 'Laisser la charge cogner l’avant-bras']
	},
	'squat-avant': {
		name: 'Squat avant à la barre',
		steps: ['Pose la barre sur l’avant des épaules, coudes hauts.', 'Écarte les pieds à la largeur des épaules.', 'Descends droit, buste vertical.', 'Remonte en gardant les coudes hauts.'],
		breathing: LOWER,
		mistakes: ['Laisser tomber les coudes', 'Décoller les talons'],
		tips: { 'jambes-longues': LONG_LEGS, 'jambes-courtes': SHORT_LEGS, robuste: STURDY_SQUAT }
	},
	'curl-barre': {
		name: 'Curl à la barre',
		steps: ['Debout, barre dans les mains, paumes vers l’avant.', 'Colle les coudes au corps.', 'Plie les bras jusqu’à la poitrine.', 'Redescends lentement, bras presque tendus.'],
		breathing: EFFORT,
		mistakes: ['Se pencher en arrière', 'Laisser tomber la barre à la descente']
	},
	'developpe-serre': {
		name: 'Développé couché prise serrée',
		steps: ['Allongé sur un banc, prends la barre à largeur d’épaules.', 'Garde les coudes près du corps.', 'Descends la barre vers le bas de la poitrine.', 'Pousse jusqu’à tendre les bras.'],
		breathing: PUSH,
		mistakes: ['Prendre la barre trop serrée : les poignets souffrent', 'Écarter les coudes'],
		tips: { 'bras-longs': LONG_ARMS }
	},
	'flexion-buste-barre': {
		name: 'Flexion du buste avec barre',
		steps: ['Barre sur le haut du dos, genoux à peine pliés.', 'Recule les fesses et incline le buste, dos plat.', 'Arrête-toi dès que l’arrière des cuisses tire.', 'Serre les fessiers pour te redresser.'],
		breathing: LOWER,
		mistakes: ['Arrondir le dos', 'Charger lourd avant de maîtriser le geste'],
		tips: { 'jambes-longues': LONG_LEGS_HINGE }
	},
	'tirage-visage-poulie': {
		name: 'Tirage vers le visage à la poulie',
		steps: ['Face à la poulie, réglée à hauteur du visage, une corde dans les mains.', 'Recule d’un pas, bras tendus devant toi.', 'Tire la corde vers le visage, coudes hauts et écartés.', 'Serre les omoplates, puis reviens lentement.'],
		breathing: PULL,
		mistakes: ['Se pencher en arrière', 'Laisser tomber les coudes']
	},
	'tirage-bras-tendus-poulie': {
		name: 'Tirage bras tendus à la poulie',
		steps: ['Face à la poulie haute, barre dans les mains, buste un peu penché.', 'Garde les bras presque tendus.', 'Descends la barre jusqu’aux cuisses.', 'Remonte lentement jusqu’à hauteur du visage.'],
		breathing: PULL,
		mistakes: ['Plier les coudes pour tricher', 'Balancer le buste']
	},
	'developpe-epaules-machine': {
		name: 'Développé des épaules à la machine',
		steps: ['Assis, dos collé au dossier, poignées à hauteur d’épaules.', 'Pousse vers le haut sans hausser les épaules.', 'Arrête-toi juste avant de verrouiller les coudes.', 'Redescends lentement.'],
		breathing: PUSH,
		mistakes: ['Décoller le dos du dossier', 'Régler le siège trop bas']
	},
	'enroulement-poulie': {
		name: 'Enroulement à genoux à la poulie',
		steps: ['À genoux face à la poulie haute, corde tenue près de la tête.', 'Garde les hanches immobiles.', 'Enroule le buste vers les cuisses.', 'Remonte lentement, sans creuser le dos.'],
		breathing: 'Souffle en enroulant, inspire en remontant.',
		mistakes: ['Tirer avec les bras', 'S’asseoir sur les talons']
	},
	'tirage-visage-elastique': {
		name: 'Tirage vers le visage à l’élastique',
		steps: ['Attache l’élastique à hauteur du visage, à un point solide.', 'Prends une extrémité dans chaque main, bras tendus.', 'Tire vers le visage, coudes hauts et écartés.', 'Reviens lentement, sans relâcher la tension.'],
		breathing: PULL,
		mistakes: ['Se pencher en arrière', 'Hausser les épaules']
	},
	'developpe-epaules-elastique': {
		name: 'Développé des épaules à l’élastique',
		steps: ['Debout, les deux pieds sur l’élastique, mains à hauteur d’épaules.', 'Serre le ventre.', 'Pousse les mains vers le plafond.', 'Redescends lentement jusqu’aux épaules.'],
		breathing: PUSH,
		mistakes: ['Creuser le dos', 'Laisser l’élastique ramener les bras d’un coup']
	},
	'diagonale-elastique': {
		name: 'Diagonale montante à l’élastique',
		steps: ['Attache l’élastique au ras du sol, sur le côté.', 'Prends-le à deux mains, près de la hanche.', 'Monte les mains en diagonale jusqu’au-dessus de l’épaule opposée.', 'Reviens lentement, puis change de côté après ta série.'],
		breathing: EFFORT,
		mistakes: ['Tourner seulement avec les bras', 'Bloquer les hanches et tordre le bas du dos']
	},

	/* Compléments : poids du corps */
	'pompe-serree': {
		name: 'Pompe serrée',
		steps: ['En appui sur les mains, posées juste sous la poitrine.', 'Garde le corps droit, ventre serré.', 'Descends, coudes le long du corps.', 'Pousse pour remonter.'],
		breathing: PUSH,
		mistakes: ['Laisser tomber le bassin', 'Écarter les coudes'],
		tips: { 'bras-longs': 'Écarte un peu plus les mains si tes poignets tirent.' }
	},
	'rotation-russe': {
		name: 'Rotation assise au sol',
		steps: ['Assis au sol, genoux pliés, talons posés.', 'Recule un peu le buste, dos long.', 'Joins les mains et tourne le buste d’un côté.', 'Passe de l’autre côté, sans élan.'],
		breathing: 'Souffle en tournant, inspire au milieu.',
		mistakes: ['Arrondir le dos', 'Bouger seulement les bras']
	},
	'planche-dynamique': {
		name: 'Planche montante',
		steps: ['En planche sur les avant-bras.', 'Pose une main, puis l’autre, et tends les bras.', 'Redescends un avant-bras après l’autre.', 'Change de main de départ à chaque fois.'],
		breathing: CALM,
		mistakes: ['Balancer le bassin d’un côté à l’autre', 'Creuser le dos']
	},
	coquille: {
		name: 'Coquille',
		steps: ['Allongé sur le côté, genoux pliés, tête posée sur le bras.', 'Garde les talons collés.', 'Ouvre le genou du dessus, sans rouler le bassin.', 'Referme lentement, puis change de côté après ta série.'],
		breathing: EFFORT,
		mistakes: ['Basculer le bassin en arrière', 'Aller trop vite']
	},
	'marche-crabe': {
		name: 'Marche du crabe',
		steps: ['Assis, mains posées derrière toi, pieds à plat.', 'Soulève les fesses, poitrine ouverte.', 'Avance une main et le pied opposé.', 'Continue en petits pas, sans reposer les fesses.'],
		breathing: EVEN,
		mistakes: ['Laisser tomber les fesses', 'Enfoncer la tête dans les épaules']
	},
	chenille: {
		name: 'Chenille',
		steps: ['Debout, penche-toi et pose les mains devant tes pieds.', 'Avance les mains en petits pas jusqu’à la planche.', 'Tiens une seconde, corps droit.', 'Reviens en marchant sur les mains, puis redresse-toi.'],
		breathing: CALM,
		mistakes: ['Laisser tomber le bassin en planche', 'Se relever d’un coup'],
		tips: { 'jambes-longues': 'Plie les genoux pour poser les mains sans forcer sur le dos.' }
	},
	portefeuille: {
		name: 'Relevé en portefeuille',
		steps: ['Allongé sur le dos, bras derrière la tête, jambes tendues.', 'Monte en même temps les bras et les jambes.', 'Touche tes tibias, ventre serré.', 'Redescends lentement, sans creuser le dos.'],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Prendre de l’élan', 'Tirer sur la nuque'],
		tips: { 'jambes-longues': 'Plie un peu les genoux : le geste reste efficace.' }
	},

	/* Compléments : cardio */
	'fente-sautee': {
		name: 'Fentes sautées',
		steps: ['Pars en fente, buste droit.', 'Saute et change de jambe en l’air.', 'Atterris en douceur, genoux souples.', 'Enchaîne sans précipitation.'],
		breathing: 'Souffle à chaque saut.',
		mistakes: ['Atterrir jambes raides', 'Laisser le genou avant rentrer']
	},
	'saut-groupe': {
		name: 'Saut groupé',
		steps: ['Debout, fléchis un peu les jambes, bras en arrière.', 'Saute en lançant les bras.', 'Ramène les genoux vers la poitrine.', 'Atterris en douceur et reprends ton équilibre.'],
		breathing: 'Souffle en sautant.',
		mistakes: ['Atterrir jambes raides', 'Pencher le buste vers les genoux']
	},
	'pas-croises': {
		name: 'Pas croisés',
		steps: ['Debout, pieds écartés, mains sur les hanches.', 'Fais un pas de côté.', 'Croise l’autre pied, puis fais encore un pas de côté.', 'Repars dans l’autre sens.'],
		breathing: EVEN,
		mistakes: ['Regarder ses pieds sans arrêt', 'Croiser trop loin']
	},

	/* Compléments : équilibre */
	'pas-obstacle': {
		name: 'Pas au-dessus d’un obstacle',
		steps: ['Une main sur un appui solide, pose un livre épais devant toi.', 'Lève le genou et passe le pied au-dessus.', 'Pose le talon de l’autre côté.', 'Reviens de la même façon, puis change de pied après ta série.'],
		breathing: CALM,
		mistakes: ['Frôler l’obstacle', 'Se pencher en arrière']
	},
	'etoile-equilibre': {
		name: 'Étoile sur une jambe',
		steps: ['Debout sur une jambe, un appui à portée de main.', 'Tends l’autre pied loin devant, sans le poser.', 'Reviens au centre, puis tends-le loin derrière.', 'Change de jambe après ta série.'],
		breathing: CALM,
		mistakes: ['Poser le poids sur le pied qui bouge', 'Laisser rentrer le genou d’appui']
	},
	'fente-genou-leve': {
		name: 'Fente et genou levé',
		steps: ['Une main sur un appui solide, recule un pied et fléchis un peu.', 'Pousse dans la jambe avant pour te redresser.', 'Lève le genou devant toi et tiens une seconde.', 'Recule le pied et recommence.'],
		breathing: 'Souffle en montant, inspire en reculant.',
		mistakes: ['Tirer sur l’appui avec la main', 'Aller trop vite']
	},

	/* Crunchs et abdominaux */
	'crunch-mains-dos': {
		name: 'Petit crunch, mains sous le dos',
		steps: ['Sur le dos, un genou plié, l’autre jambe tendue.', 'Glisse les mains sous le creux du dos pour garder sa forme.', 'Décolle à peine la tête et les épaules, d’un seul bloc.', 'Tiens deux secondes, redescends, puis change de jambe après ta série.'],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Plaquer le dos sur les mains', 'Monter trop haut']
	},
	'crunch-jambes-levees': {
		name: 'Crunch jambes levées',
		steps: ['Sur le dos, hanches et genoux pliés à angle droit.', 'Pose le bout des doigts près des tempes.', 'Décolle les épaules en soufflant, sans bouger les jambes.', 'Redescends lentement.'],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Tirer sur la nuque', 'Laisser les jambes partir vers l’avant']
	},
	'crunch-croise': {
		name: 'Crunch croisé',
		steps: ['Sur le dos, pieds à plat, mains près des tempes.', 'Décolle les épaules en levant un genou.', 'Tourne le buste pour rapprocher l’épaule du genou opposé.', 'Redescends lentement, puis change de côté après ta série.'],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Avancer seulement le coude', 'Tirer sur la nuque']
	},
	'toucher-talons': {
		name: 'Toucher de talons',
		steps: ['Sur le dos, pieds à plat, bras le long du corps.', 'Décolle un peu les épaules et garde-les levées.', 'Penche-toi sur un côté pour toucher ton talon.', 'Passe à l’autre côté sans reposer les épaules.'],
		breathing: EVEN,
		mistakes: ['Casser la nuque sur le côté', 'Aller trop vite'],
		tips: { 'bras-courts': 'Rapproche les talons des fesses pour les atteindre.' }
	},
	'crunch-inverse': {
		name: 'Crunch inversé',
		steps: ['Sur le dos, bras au sol, genoux pliés au-dessus des hanches.', 'Enroule le bassin pour amener les genoux vers la poitrine.', 'Décolle les fesses du sol, sans élan.', 'Déroule le dos lentement.'],
		breathing: 'Souffle en enroulant le bassin, inspire en déroulant.',
		mistakes: ['Lancer les jambes', 'Laisser le dos se creuser au retour']
	},
	'crunch-toucher-pieds': {
		name: 'Crunch vers les pieds',
		steps: ['Sur le dos, jambes levées, presque tendues.', 'Tends les bras vers le plafond.', 'Décolle les épaules pour approcher les mains des pieds.', 'Redescends lentement, jambes toujours levées.'],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Balancer les jambes', 'Rentrer fort le menton'],
		tips: { 'jambes-longues': 'Plie un peu les genoux et vise les tibias.' }
	},
	'crunch-bras-tendus': {
		name: 'Crunch bras tendus',
		steps: ['Sur le dos, pieds à plat, bras tendus derrière la tête.', 'Garde les bras près des oreilles.', 'Décolle les épaules en soufflant, bras et buste ensemble.', 'Redescends lentement.'],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Lancer les bras pour prendre de l’élan', 'Creuser le bas du dos'],
		tips: { 'bras-longs': 'Croise les bras sur la poitrine si c’est trop dur.' }
	},
	'double-crunch': {
		name: 'Double crunch',
		steps: ['Sur le dos, mains près des tempes, pieds décollés du sol.', 'Enroule en même temps le buste et le bassin.', 'Rapproche les genoux et la poitrine.', 'Reviens lentement, sans reposer les pieds.'],
		breathing: 'Souffle en te repliant, inspire en revenant.',
		mistakes: ['Tirer sur la nuque', 'Laisser le dos se creuser']
	},
	'releve-buste': {
		name: 'Relevé de buste',
		steps: ['Sur le dos, pieds à plat, bras vers les genoux.', 'Rentre le menton et enroule le dos, vertèbre après vertèbre.', 'Monte jusqu’à être assis.', 'Redescends lentement, en déroulant le dos.'],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Lancer les bras', 'Se laisser tomber en arrière'],
		tips: { 'jambes-courtes': 'Cale tes pieds sous un meuble lourd et stable si tu bascules.' }
	},
	'battements-jambes': {
		name: 'Battements de jambes',
		steps: ['Sur le dos, bras le long du corps, bas du dos plaqué au sol.', 'Lève les deux jambes, presque tendues.', 'Fais de petits battements, une jambe après l’autre.', 'Remonte les jambes si ton dos se creuse.'],
		breathing: CALM,
		mistakes: ['Creuser le bas du dos', 'Descendre les jambes trop bas'],
		tips: { 'jambes-longues': 'Garde les jambes plus hautes : leur poids tire davantage sur ton dos.' }
	},
	'rentre-genoux': {
		name: 'Rentrés de genoux assis',
		steps: ['Assis au sol, mains derrière toi, buste un peu incliné.', 'Décolle les pieds et allonge les jambes devant toi.', 'Ramène les genoux vers la poitrine.', 'Allonge à nouveau les jambes, sans poser les pieds.'],
		breathing: 'Souffle en ramenant les genoux, inspire en allongeant.',
		mistakes: ['S’effondrer sur les bras', 'Balancer le buste']
	},
	'crunch-haltere': {
		name: 'Crunch avec haltère',
		steps: ['Sur le dos, pieds à plat, un haltère tenu contre la poitrine.', 'Rentre légèrement le menton.', 'Décolle les épaules en soufflant.', 'Redescends lentement, sans relâcher le ventre.'],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Prendre trop lourd', 'Pousser l’haltère avec les bras']
	},
	'crunch-assis': {
		name: 'Crunch assis',
		steps: ['Assis, dos droit, mains près des tempes, pieds au sol.', 'Souffle et rapproche les côtes du bassin.', 'Arrondis le haut du dos en serrant le ventre.', 'Redresse-toi lentement.'],
		breathing: 'Souffle en t’enroulant, inspire en te redressant.',
		mistakes: ['Se pencher depuis les hanches', 'Tirer sur la nuque']
	},

	/* Haltères et barre de traction, suite */
	'developpe-crush': {
		name: 'Développé serré aux haltères (crush press)',
		steps: ['Allongé au sol, pieds à plat, un haltère dans chaque main.', 'Colle les haltères l’un contre l’autre au-dessus de la poitrine.', 'Presse-les fort l’un contre l’autre pendant tout le mouvement.', 'Descends vers la poitrine, puis pousse vers le haut.'],
		breathing: PUSH,
		mistakes: ['Relâcher la pression entre les haltères', 'Écarter les coudes']
	},
	'barre-front-halteres': {
		name: 'Extension des triceps allongé',
		steps: ['Allongé au sol, haltères au-dessus des épaules, bras tendus.', 'Garde les bras immobiles, coudes vers le plafond.', 'Plie les coudes pour descendre les haltères de chaque côté de la tête.', 'Tends les bras sans bouger les épaules.'],
		breathing: EFFORT,
		mistakes: ['Écarter les coudes', 'Descendre trop vite vers le visage']
	},
	'oiseau-halteres': {
		name: 'Oiseau aux haltères',
		steps: ['Debout, buste incliné, dos plat, genoux un peu pliés.', 'Laisse pendre les haltères sous les épaules.', 'Écarte les bras sur les côtés, coudes un peu pliés.', 'Redescends lentement.'],
		breathing: EFFORT,
		mistakes: ['Donner de l’élan avec le dos', 'Hausser les épaules']
	},
	'elevations-frontales': {
		name: 'Élévations frontales',
		steps: ['Debout, un haltère dans chaque main, devant les cuisses.', 'Serre le ventre, épaules basses.', 'Monte les bras devant toi jusqu’à hauteur d’épaule.', 'Redescends lentement.'],
		breathing: EFFORT,
		mistakes: ['Se pencher en arrière', 'Monter au-dessus des épaules'],
		tips: { 'bras-longs': 'Prends plus léger : ton bras de levier est plus grand.' }
	},
	'rowing-penche-halteres': {
		name: 'Rowing buste penché aux haltères',
		steps: ['Debout, un haltère dans chaque main, genoux un peu pliés.', 'Incline le buste, dos plat, bras pendants.', 'Tire les coudes en arrière, le long du corps.', 'Redescends sans arrondir le dos.'],
		breathing: PULL,
		mistakes: ['Arrondir le dos', 'Se redresser à chaque tirage'],
		tips: { 'jambes-longues': LONG_LEGS_HINGE }
	},
	'squat-sumo-haltere': {
		name: 'Squat sumo avec haltère',
		steps: ['Debout, pieds très écartés, pointes vers l’extérieur.', 'Tiens un haltère à deux mains entre les jambes.', 'Descends droit, genoux dans l’axe des pieds.', 'Pousse dans les talons pour remonter.'],
		breathing: LOWER,
		mistakes: ['Laisser les genoux rentrer', 'Pencher le buste en avant']
	},
	'pont-fessier-haltere': {
		name: 'Pont fessier avec haltère',
		steps: ['Sur le dos, pieds à plat, un haltère posé sur le bas du ventre.', 'Tiens l’haltère à deux mains.', 'Monte les hanches en serrant les fessiers.', 'Redescends lentement.'],
		breathing: EFFORT,
		mistakes: ['Creuser le bas du dos', 'Pousser sur la pointe des pieds']
	},
	'curl-concentre': {
		name: 'Curl concentré',
		steps: ['Assis, pieds écartés, un haltère dans une main.', 'Cale l’arrière du bras contre l’intérieur de la cuisse.', 'Plie le bras sans décoller le coude.', 'Redescends lentement, puis change de bras après ta série.'],
		breathing: EFFORT,
		mistakes: ['Lever le coude de la cuisse', 'Tirer avec le dos']
	},
	'traction-negative': {
		name: 'Traction descendante',
		steps: ['Monte sur une marche stable pour amener le menton au-dessus de la barre.', 'Serre la barre, puis quitte la marche.', 'Descends le plus lentement possible, jusqu’aux bras tendus.', 'Repose les pieds sur la marche et recommence.'],
		breathing: 'Souffle lentement pendant la descente.',
		mistakes: ['Se laisser tomber', 'Remonter à la force des bras déjà fatigués']
	},

	/* Poids du corps, suite */
	'mollets-une-jambe': {
		name: 'Montée sur pointe, une jambe',
		steps: ['Debout, tiens un appui solide d’une main.', 'Décolle un pied du sol.', 'Monte sur la pointe de l’autre pied.', 'Redescends lentement, puis change de côté après ta série.'],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Tirer sur l’appui', 'Laisser la cheville tourner vers l’extérieur']
	},
	'squat-cosaque': {
		name: 'Squat cosaque',
		steps: ['Debout, pieds très écartés.', 'Descends sur une jambe, l’autre reste tendue.', 'Garde le talon de la jambe pliée au sol.', 'Pousse pour revenir au centre, puis change de côté après ta série.'],
		breathing: LOWER,
		mistakes: ['Décoller le talon', 'Laisser le genou rentrer'],
		tips: { 'jambes-longues': 'Tiens un appui devant toi ou descends moins bas.' }
	},
	'fente-croisee': {
		name: 'Fente croisée',
		steps: ['Debout, mains sur les hanches.', 'Recule un pied en le croisant derrière l’autre jambe.', 'Descends droit, le poids sur la jambe avant.', 'Pousse pour revenir, puis change de côté après ta série.'],
		breathing: LOWER,
		mistakes: ['Tourner le bassin', 'Laisser le genou avant rentrer']
	},
	'pont-marche': {
		name: 'Pont fessier en marchant',
		steps: ['Sur le dos, pieds à plat, monte les hanches.', 'Lève un pied sans laisser tomber le bassin.', 'Repose-le, puis lève l’autre.', 'Garde les hanches à la même hauteur.'],
		breathing: EVEN,
		mistakes: ['Laisser le bassin basculer', 'Creuser le bas du dos']
	},
	'adduction-allongee': {
		name: 'Lever de la jambe du dessous',
		steps: ['Sur le côté, jambe du dessous tendue.', 'Pose le pied du dessus au sol, devant toi.', 'Lève la jambe du dessous, pied à l’horizontale.', 'Redescends lentement, puis change de côté après ta série.'],
		breathing: EFFORT,
		mistakes: ['Rouler le bassin en arrière', 'Donner de l’élan']
	},
	'ischios-nordique': {
		name: 'Descente nordique',
		steps: ['À genoux sur un tapis, chevilles bloquées sous un meuble lourd et stable.', 'Garde le corps droit des genoux à la tête.', 'Laisse-toi descendre vers l’avant le plus lentement possible.', 'Rattrape-toi avec les mains, puis repousse pour revenir.'],
		breathing: 'Souffle pendant la descente, inspire en revenant.',
		mistakes: ['Plier les hanches', 'Choisir un appui qui peut glisser ou basculer']
	},
	'marche-ours': {
		name: 'Marche de l’ours',
		steps: ['À quatre pattes, mains sous les épaules.', 'Décolle les genoux de quelques centimètres.', 'Avance une main et le pied opposé.', 'Continue à petits pas, dos plat.'],
		breathing: EVEN,
		mistakes: ['Lever les fesses', 'Faire de trop grands pas']
	},

	/* Cardio, suite */
	'talons-avant': {
		name: 'Talons devant',
		steps: ['Debout, bras le long du corps.', 'Pose un talon devant toi en pliant les bras.', 'Reviens au centre.', 'Alterne en rythme, sans sauter.'],
		breathing: EVEN,
		mistakes: ['Se pencher en arrière', 'Taper le talon trop fort']
	},
	'jack-sans-saut': {
		name: 'Jumping jack sans saut',
		steps: ['Debout, pieds serrés, bras le long du corps.', 'Fais un pas sur le côté en levant les bras.', 'Reviens au centre en les baissant.', 'Alterne les côtés, à bon rythme.'],
		breathing: EVEN,
		mistakes: ['Hausser les épaules', 'Garder les genoux raides']
	},
	'coups-de-pied': {
		name: 'Coups de pied avant',
		steps: ['Debout, poings devant le visage.', 'Lève un genou devant toi.', 'Tends la jambe, puis replie-la.', 'Repose le pied et change de jambe.'],
		breathing: 'Souffle à chaque coup de pied.',
		mistakes: ['Claquer le genou en tendant la jambe', 'S’affaisser sur la jambe d’appui']
	},
	'burpee-marche': {
		name: 'Burpee sans saut',
		steps: ['Debout, accroupis-toi et pose les mains au sol.', 'Recule un pied, puis l’autre, jusqu’à la planche.', 'Ramène un pied, puis l’autre, près des mains.', 'Relève-toi en poussant dans les jambes.'],
		breathing: EVEN,
		mistakes: ['Creuser le dos en planche', 'Se relever dos rond']
	},
	'saut-etoile': {
		name: 'Saut en étoile',
		steps: ['Debout, plie les genoux, bras le long du corps.', 'Saute en écartant les bras et les jambes.', 'Resserre les jambes avant de toucher le sol.', 'Amortis en pliant les genoux.'],
		breathing: 'Souffle en sautant, inspire en te plaçant.',
		mistakes: ['Atterrir jambes raides', 'Laisser les genoux rentrer']
	},

	/* Yoga, suite */
	'angle-cote': {
		name: 'Posture de l’angle étiré',
		steps: ['Pieds très écartés, une pointe de pied vers l’extérieur.', 'Plie ce genou au-dessus de la cheville.', 'Pose l’avant-bras sur la cuisse.', 'Tends l’autre bras dans le prolongement du corps, puis change de côté.'],
		breathing: CALM,
		mistakes: ['S’effondrer sur la cuisse', 'Laisser le genou rentrer']
	},
	'demi-lune': {
		name: 'Posture de la demi-lune',
		steps: ['Debout, pose un support stable et bas devant un pied.', 'Penche-toi sur le côté et pose la main sur le support.', 'Lève l’autre jambe à hauteur de hanche.', 'Ouvre le bras vers le ciel, tiens, puis change de côté.'],
		breathing: CALM,
		mistakes: ['Verrouiller le genou d’appui', 'Laisser la hanche tomber vers l’avant']
	},
	'croissant-lune': {
		name: 'Fente basse, bras levés',
		steps: ['À genoux, avance un pied devant toi.', 'Avance le bassin jusqu’à sentir l’avant de la cuisse arrière.', 'Lève les bras et grandis-toi.', 'Tiens, puis change de côté.'],
		breathing: CALM,
		mistakes: ['Creuser le bas du dos', 'Avancer le genou loin devant les orteils']
	},
	'demi-pont': {
		name: 'Posture du demi-pont',
		steps: ['Sur le dos, pieds à plat, écartés comme les hanches.', 'Appuie dans les pieds et monte le bassin.', 'Garde les genoux parallèles, nuque longue.', 'Tiens, puis déroule le dos lentement.'],
		breathing: CALM,
		mistakes: ['Tourner la tête pendant la posture', 'Laisser les genoux s’ouvrir']
	},
	'chien-trois-pattes': {
		name: 'Chien tête en bas, jambe levée',
		steps: ['Mains et pieds au sol, monte les fesses vers le plafond.', 'Répartis ton poids dans les deux mains.', 'Lève une jambe dans le prolongement du dos.', 'Tiens, puis change de jambe.'],
		breathing: CALM,
		mistakes: ['Ouvrir beaucoup la hanche', 'Reporter le poids sur un seul bras']
	},
	sauterelle: {
		name: 'Posture de la sauterelle',
		steps: ['Sur le ventre, bras le long du corps.', 'Allonge les jambes et serre les fessiers.', 'Décolle la poitrine, les bras et les jambes.', 'Tiens, puis repose-toi doucement.'],
		breathing: CALM,
		mistakes: ['Casser la nuque en arrière', 'Chercher la hauteur plutôt que la longueur']
	},
	arc: {
		name: 'Posture de l’arc',
		steps: ['Sur le ventre, plie les genoux et attrape tes chevilles.', 'Garde les genoux écartés comme les hanches.', 'Pousse les pieds dans les mains pour décoller la poitrine et les cuisses.', 'Tiens, puis redescends doucement.'],
		breathing: CALM,
		mistakes: ['Tirer avec les bras', 'Forcer si le bas du dos pince'],
		tips: { 'bras-courts': 'Passe une serviette autour de tes chevilles pour les attraper.' }
	},
	chameau: {
		name: 'Demi-posture du chameau',
		steps: ['À genoux, cuisses verticales, mains dans le bas du dos.', 'Serre les fessiers et pousse les hanches vers l’avant.', 'Ouvre la poitrine vers le haut, regard devant toi.', 'Tiens, puis reviens lentement.'],
		breathing: CALM,
		mistakes: ['Renverser la tête', 'Plier seulement le bas du dos']
	},
	pigeon: {
		name: 'Posture du pigeon',
		steps: ['Au sol, une jambe pliée devant toi, l’autre allongée derrière.', 'Garde le bassin de face.', 'Penche le buste vers l’avant, bras allongés.', 'Tiens, puis change de côté.'],
		breathing: CALM,
		mistakes: ['Forcer sur le genou avant', 'Basculer sur une fesse'],
		tips: { robuste: 'Glisse un coussin sous la fesse de la jambe pliée.' }
	},
	'tete-genou': {
		name: 'Pince sur une jambe',
		steps: ['Assis, une jambe tendue, l’autre pied contre la cuisse.', 'Grandis-toi, dos long.', 'Penche-toi vers la jambe tendue.', 'Tiens, puis change de côté.'],
		breathing: CALM,
		mistakes: ['Tirer sur le pied par à-coups', 'Arrondir le dos pour aller plus loin'],
		tips: { 'jambes-longues': 'Pose les mains sur le tibia ou plie un peu le genou.' }
	},
	'planche-inversee': {
		name: 'Planche inversée',
		steps: ['Assis, jambes tendues, mains au sol derrière toi.', 'Appuie dans les mains et les talons.', 'Monte le bassin jusqu’à aligner le corps.', 'Tiens, puis redescends doucement.'],
		breathing: CALM,
		mistakes: ['Laisser tomber le bassin', 'Renverser la tête en arrière']
	},
	'bebe-heureux': {
		name: 'Posture du bébé heureux',
		steps: ['Sur le dos, ramène les genoux vers la poitrine.', 'Attrape l’extérieur de tes pieds, ou tes chevilles.', 'Ouvre les genoux de chaque côté du buste.', 'Tiens, dos posé au sol.'],
		breathing: CALM,
		mistakes: ['Décoller la tête', 'Tirer fort sur les pieds'],
		tips: { 'jambes-longues': 'Attrape l’arrière de tes cuisses si tes pieds sont trop loin.' }
	},
	'jambes-au-mur': {
		name: 'Jambes contre le mur',
		steps: ['Assis de côté contre un mur, allonge-toi en pivotant.', 'Lève les jambes le long du mur.', 'Approche les fesses du mur, sans forcer.', 'Relâche les bras et reste là quelques minutes.'],
		breathing: CALM,
		mistakes: ['Tendre les genoux de force', 'Se relever trop vite'],
		tips: { 'jambes-longues': 'Éloigne un peu les fesses du mur si l’arrière des cuisses tire.' }
	},

	/* Souplesse, suite */
	'fessier-allonge': {
		name: 'Étirement des fessiers, allongé',
		steps: ['Sur le dos, pose une cheville sur le genou opposé.', 'Attrape l’arrière de la cuisse du dessous.', 'Ramène-la doucement vers toi.', 'Tiens, puis change de côté.'],
		breathing: CALM,
		mistakes: ['Décoller la tête', 'Appuyer sur le genou plié']
	},
	'quadriceps-ventre': {
		name: 'Étirement des quadriceps, sur le ventre',
		steps: ['Sur le ventre, front posé sur une main.', 'Plie un genou et attrape ta cheville.', 'Rapproche le talon de la fesse.', 'Tiens, bassin au sol, puis change de côté.'],
		breathing: CALM,
		mistakes: ['Décoller la hanche', 'Creuser le bas du dos'],
		tips: { 'bras-courts': 'Passe une serviette autour de ta cheville.' }
	},
	'demi-grand-ecart': {
		name: 'Demi-grand écart',
		steps: ['À genoux, tends une jambe devant toi, talon au sol.', 'Recule les fesses au-dessus du genou arrière.', 'Penche le buste, dos long, mains sur la jambe.', 'Tiens, puis change de côté.'],
		breathing: CALM,
		mistakes: ['Arrondir le dos', 'Verrouiller le genou tendu']
	},
	'ecart-assis': {
		name: 'Inclinaison en écart assis',
		steps: ['Assis, jambes écartées, genoux vers le plafond.', 'Lève un bras et grandis-toi.', 'Penche-toi vers la jambe opposée.', 'Tiens, puis change de côté.'],
		breathing: CALM,
		mistakes: ['Écarter trop les jambes', 'Décoller une fesse'],
		tips: { robuste: 'Assieds-toi sur un coussin pour redresser le bassin.' }
	},
	'inclinaison-tailleur': {
		name: 'Inclinaison en tailleur',
		steps: ['Assis en tailleur, dos long.', 'Pose une main au sol, à côté de toi.', 'Lève l’autre bras et incline-toi sur le côté.', 'Tiens, puis change de côté.'],
		breathing: CALM,
		mistakes: ['Décoller les fesses', 'Tomber vers l’avant']
	},
	'torsion-allongee': {
		name: 'Torsion allongée',
		steps: ['Sur le dos, genoux pliés au-dessus des hanches.', 'Pose les bras au sol, un peu écartés.', 'Laisse descendre les genoux d’un côté.', 'Tiens, épaules au sol, puis change de côté.'],
		breathing: CALM,
		mistakes: ['Pousser sur les genoux', 'Laisser l’épaule se décoller']
	},
	'passage-serviette': {
		name: 'Passage de serviette',
		steps: ['Debout, tiens une serviette, mains très écartées.', 'Garde les bras tendus et la serviette tirée.', 'Monte les bras devant toi, jusqu’au-dessus de la tête.', 'Redescends lentement.'],
		breathing: 'Inspire en montant, souffle en descendant.',
		mistakes: ['Creuser le dos', 'Hausser les épaules'],
		tips: { robuste: 'Écarte encore les mains pour passer sans forcer.' }
	},

	/* Un bras ou une jambe en moins, un côté faible */
	'tirage-un-bras-assis': {
		name: 'Tirage d’un bras, assis à l’élastique',
		steps: [
			'Attache l’élastique devant toi, à hauteur de poitrine, à un point solide.',
			'Assis, dos droit, prends-le dans une main, bras tendu.',
			'Tire le coude vers l’arrière, près des côtes.',
			'Reviens lentement, sans laisser l’épaule partir en avant.'
		],
		breathing: PULL,
		mistakes: ['Tourner le buste pour tirer', 'Hausser l’épaule']
	},
	'developpe-un-bras-assis': {
		name: 'Développé d’un bras, assis à l’élastique',
		steps: [
			'Attache l’élastique derrière toi, à hauteur de poitrine, à un point solide.',
			'Assis, dos droit, amène la main devant la poitrine.',
			'Pousse droit devant toi, sans verrouiller le coude.',
			'Reviens lentement, le ventre serré.'
		],
		breathing: PUSH,
		mistakes: ['Laisser le buste tourner', 'Laisser l’élastique ramener la main d’un coup']
	},
	'rotation-un-bras-assis': {
		name: 'Rotation d’une épaule, assis à l’élastique',
		steps: [
			'Attache l’élastique sur le côté opposé, à hauteur du coude.',
			'Assis, coude plié contre les côtes, la main devant le ventre.',
			'Écarte la main vers l’extérieur sans décoller le coude.',
			'Reviens lentement.'
		],
		breathing: EFFORT,
		mistakes: ['Décoller le coude', 'Prendre un élastique trop dur']
	},
	'epaule-un-bras-assis': {
		name: 'Développé d’une épaule, assis',
		steps: [
			'Assis, dos droit, un haltère léger à hauteur d’épaule.',
			'Serre le ventre pour rester bien au milieu du siège.',
			'Pousse l’haltère vers le haut, sans verrouiller le coude.',
			'Redescends lentement jusqu’à l’épaule.'
		],
		breathing: PUSH,
		mistakes: ['Se pencher de l’autre côté', 'Creuser le bas du dos']
	},
	'rowing-un-bras-assis': {
		name: 'Tirage d’un haltère, assis',
		steps: [
			'Assis au bord du siège, buste penché vers l’avant, dos plat.',
			'Laisse pendre un haltère le long de la jambe.',
			'Tire le coude vers le plafond, près des côtes.',
			'Redescends lentement, sans arrondir le dos.'
		],
		breathing: PULL,
		mistakes: ['Arrondir le dos', 'Balancer le buste pour monter le poids']
	},
	'pompe-mur-un-bras': {
		name: 'Pompe d’un bras contre un mur',
		steps: [
			'Face au mur, une main à plat à hauteur de poitrine.',
			'Recule d’un pas, pieds écartés, corps droit.',
			'Plie le coude pour approcher le buste du mur.',
			'Repousse le mur lentement, sans tourner les épaules.'
		],
		breathing: PUSH,
		mistakes: ['Tourner le buste vers la main', 'Trop reculer les pieds']
	},
	'extension-hanche-ventre': {
		name: 'Lever de cuisse, sur le ventre',
		steps: [
			'Allonge-toi sur le ventre, le front posé sur les mains.',
			'Serre la fesse, puis décolle la cuisse du sol.',
			'Garde le bassin collé au sol et tiens une seconde.',
			'Redescends lentement.'
		],
		breathing: EFFORT,
		mistakes: ['Creuser le bas du dos', 'Basculer le bassin sur le côté']
	},
	'bassin-coussin': {
		name: 'Bassin levé, cuisses sur un coussin',
		steps: [
			'Allonge-toi sur le dos, un coussin ferme sous les cuisses.',
			'Pose les bras le long du corps.',
			'Appuie les cuisses dans le coussin pour décoller le bassin.',
			'Tiens une seconde, puis redescends lentement.'
		],
		breathing: EFFORT,
		mistakes: ['Pousser avec la nuque', 'Prendre un coussin trop mou']
	},
	'serrage-coussin': {
		name: 'Serrage d’un coussin, assis',
		steps: [
			'Assis, dos droit, place un coussin entre les cuisses.',
			'Serre le coussin sans bloquer ton souffle.',
			'Tiens deux secondes.',
			'Relâche doucement, sans le laisser tomber.'
		],
		breathing: 'Souffle en serrant, inspire en relâchant.',
		mistakes: ['Bloquer la respiration', 'S’affaisser contre le dossier']
	},
	'repos-ventre': {
		name: 'Repos sur le ventre',
		steps: [
			'Allonge-toi sur le ventre en t’aidant des avant-bras.',
			'Pose le front ou la joue sur les mains.',
			'Laisse les deux hanches bien à plat, jambes serrées.',
			'Respire et laisse l’avant des hanches s’allonger.'
		],
		breathing: CALM,
		mistakes: ['Glisser un coussin sous la hanche', 'Rester si le bas du dos fait mal']
	},
	'glisse-table': {
		name: 'Glissé vers l’avant, sur une table',
		steps: [
			'Assis face à une table, pose les mains sur une serviette.',
			'Si un bras est faible, pose l’autre main par-dessus pour le guider.',
			'Fais glisser la serviette loin devant toi, le buste suit.',
			'Reviens lentement, sans tirer sur l’épaule.'
		],
		breathing: 'Souffle en avançant, inspire en revenant.',
		mistakes: ['Hausser les épaules', 'Aller jusqu’à la douleur']
	},
	'bras-joints-leves': {
		name: 'Bras joints levés, assis',
		steps: [
			'Assis, dos droit, la main valide tient le poignet de la main faible.',
			'Tends les bras autant que possible, sans forcer.',
			'Monte-les ensemble devant toi, jusqu’à l’épaule au plus.',
			'Redescends lentement, en gardant le poignet soutenu.'
		],
		breathing: EFFORT,
		mistakes: ['Monter plus haut que l’épaule', 'Tirer sur les doigts de la main faible']
	},
	/* À deux */
	'squat-duo': {
		name: 'Squat face à face',
		steps: [
			'Face à face, tenez-vous par les poignets, bras tendus.',
			'Écartez les pieds à la largeur des épaules.',
			'Descendez ensemble, comme pour vous asseoir. Chacun retient l’autre.',
			'Poussez dans les talons pour remonter en même temps.'
		],
		breathing: LOWER,
		mistakes: ['Tirer d’un coup sur les bras', 'Laisser les genoux rentrer vers l’intérieur']
	},
	'dos-a-dos': {
		name: 'Chaise dos à dos',
		steps: [
			'Dos contre dos, avancez les pieds d’un grand pas.',
			'Appuyez-vous l’un sur l’autre et descendez ensemble, lentement.',
			'Tenez, cuisses presque à l’horizontale, bras le long du corps.',
			'Pour finir, poussez dans les pieds et remontez en même temps.'
		],
		breathing: CALM,
		mistakes: ['Se relever sans prévenir l’autre', 'Avancer les genoux plus loin que les orteils']
	},
	'fente-duo': {
		name: 'Fente arrière face à face',
		steps: [
			'Face à face, tenez-vous les mains pour l’équilibre.',
			'Reculez tous les deux un pied, d’un grand pas.',
			'Descendez jusqu’à ce que le genou arrière frôle le sol.',
			'Poussez dans le pied avant pour revenir ensemble.'
		],
		breathing: LOWER,
		mistakes: ['S’accrocher aux mains de l’autre pour remonter', 'Faire un pas trop court']
	},
	'poussee-duo': {
		name: 'Poussée paume contre paume',
		steps: [
			'Face à face, un pied devant, paumes contre paumes.',
			'L’un pousse pendant que l’autre résiste un peu et recule les mains.',
			'Bras presque tendus, inversez : l’autre pousse à son tour.',
			'Gardez un effort égal et lent, sans chercher à gagner.'
		],
		breathing: PUSH,
		mistakes: ['Pousser d’un coup', 'Creuser le bas du dos']
	},
	'equilibre-duo': {
		name: 'Équilibre sur une jambe à deux',
		steps: [
			'Face à face, touchez-vous le bout des doigts, bras tendus devant.',
			'Pliez un genou pour décoller le pied du sol.',
			'Regarde un point fixe, derrière l’épaule de l’autre.',
			'Tenez, puis changez de jambe.'
		],
		breathing: CALM,
		mistakes: ['S’appuyer lourdement sur l’autre', 'Bloquer le genou de la jambe au sol']
	},
	'tirage-duo': {
		name: 'Tirage assis pieds contre pieds',
		steps: [
			'Assis au sol, pieds contre pieds, genoux un peu pliés.',
			'Tenez-vous par les poignets, dos long.',
			'L’un tire les coudes vers l’arrière, l’autre résiste et avance un peu.',
			'Inversez lentement, comme un mouvement de rameurs.'
		],
		breathing: PULL,
		mistakes: ['Arrondir le dos', 'Tirer par à-coups']
	},
	'pompe-duo': {
		name: 'Pompe et tape dans la main',
		steps: [
			'En planche, face à face, à une longueur de bras.',
			'Descendez ensemble en pompe, le corps bien droit.',
			'Remontez, puis tapez dans la main d’en face.',
			'Refaites une pompe, puis changez de main.'
		],
		breathing: 'Inspire en descendant, souffle en poussant.',
		mistakes: ['Laisser le bassin tourner en levant la main', 'Partir sans attendre l’autre']
	},
	'planche-duo': {
		name: 'Planche et tape dans la main',
		steps: [
			'En planche, face à face, mains sous les épaules.',
			'Écarte un peu les pieds pour rester stable.',
			'Tapez ensemble dans la main d’en face, puis reposez-la.',
			'Changez de main à chaque fois.'
		],
		breathing: CALM,
		mistakes: ['Laisser le bassin tourner', 'Laisser le ventre descendre']
	},
	'releve-duo': {
		name: 'Relevé de buste à deux',
		steps: [
			'Allongés face à face, genoux pliés, pieds à plat.',
			'Souffle et enroule le dos pour te redresser.',
			'En haut, tapez dans les mains de l’autre.',
			'Redescendez ensemble, lentement, une vertèbre après l’autre.'
		],
		breathing: EFFORT,
		mistakes: ['Tirer sur la nuque', 'Se laisser retomber']
	},
	'bateau-duo': {
		name: 'Bateau à deux',
		steps: [
			'Assis face à face, tenez-vous les mains, plantes de pieds collées.',
			'Dos long, montez les deux jambes ensemble.',
			'Tendez les genoux seulement si votre dos reste droit.',
			'Tenez en respirant, puis redescendez doucement.'
		],
		breathing: CALM,
		mistakes: ['Arrondir le dos pour tendre les jambes', 'Tirer sur les bras de l’autre']
	},
	'jambes-duo': {
		name: 'Levé de jambes, chevilles tenues',
		steps: [
			'Allonge-toi sur le dos et tiens les chevilles de l’autre, debout derrière toi.',
			'Monte les deux jambes jusqu’à la verticale, genoux souples.',
			'Redescends lentement, sans toucher le sol.',
			'Garde le bas du dos collé au tapis. Échangez ensuite vos places.'
		],
		breathing: EFFORT,
		mistakes: ['Creuser le bas du dos', 'Descendre les jambes trop bas ou trop vite']
	},
	'nordique-duo': {
		name: 'Flexion nordique',
		steps: [
			'À genoux sur un tapis, l’autre tient fermement tes chevilles au sol.',
			'Serre les fessiers et garde le corps droit, des genoux à la tête.',
			'Penche-toi en avant le plus lentement possible.',
			'Freine avec l’arrière des cuisses, puis reviens. Aide-toi des mains si besoin.'
		],
		breathing: 'Inspire en descendant, souffle en revenant.',
		mistakes: ['Plier les hanches', 'Descendre plus bas que tu ne peux freiner']
	},
	brouette: {
		name: 'Brouette',
		steps: [
			'Mains au sol, l’autre soulève tes jambes et les tient aux chevilles.',
			'Serre le ventre : ton corps reste droit.',
			'Avance une main après l’autre, à petits pas. L’autre te suit.',
			'Préviens avant d’arrêter, pose les pieds, puis échangez.'
		],
		breathing: EVEN,
		mistakes: ['Laisser le ventre descendre', 'Pousser celui ou celle qui marche sur les mains']
	},
	'genoux-duo': {
		name: 'Montées de genoux face à face',
		steps: [
			'Face à face, bras devant, paumes contre paumes.',
			'Cours sur place en montant les genoux à hauteur de hanches.',
			'Gardez le même rythme, comme en miroir.',
			'Retombe sur l’avant du pied, sans bruit.'
		],
		breathing: EVEN,
		mistakes: ['Se pencher en arrière', 'S’appuyer sur les mains de l’autre']
	},
	'mains-duo': {
		name: 'Tape dans les mains, assis',
		steps: [
			'Assis face à face, dos droit, pieds à plat.',
			'Tends un bras et tape dans la main d’en face.',
			'Ramène la main, puis change de bras.',
			'Accélérez ensemble, sans perdre le rythme.'
		],
		breathing: EVEN,
		mistakes: ['S’enfoncer dans le dossier', 'Tendre le coude d’un coup sec']
	},
	'epaules-duo': {
		name: 'Étirement du dos face à face',
		steps: [
			'Face à face, posez les mains sur les épaules de l’autre.',
			'Reculez les pieds et penchez le buste, genoux souples.',
			'Laissez la poitrine descendre entre les bras, dos long.',
			'Pour revenir, avancez d’un pas et redressez-vous lentement.'
		],
		breathing: CALM,
		mistakes: ['Appuyer sur les épaules de l’autre', 'Forcer sur les épaules']
	},
	'ischios-duo': {
		name: 'Étirement des ischios à deux',
		steps: [
			'Allonge-toi sur le dos, une jambe levée. L’autre, à genoux, tient ta cheville.',
			'Laisse ta jambe monter doucement, genou presque tendu.',
			'Dis stop dès que ça tire un peu : l’autre s’arrête là.',
			'Tiens, relâche lentement, puis change de jambe.'
		],
		breathing: CALM,
		mistakes: ['Pousser sans demander à l’autre', 'Aller jusqu’à la douleur']
	},
	'haussement-epaules-halteres': {
		name: 'Haussements d’épaules avec haltères',
		steps: [
			'Debout, un haltère dans chaque main, bras le long du corps.',
			'Monte les épaules vers les oreilles, bras tendus.',
			'Marque un temps en haut.',
			'Redescends lentement, jusqu’en bas.'
		],
		breathing: PULL,
		mistakes: ['Faire rouler les épaules', 'Plier les coudes pour tricher']
	},
	'curl-inverse-halteres': {
		name: 'Curl inversé avec haltères',
		steps: [
			'Tiens les haltères paumes vers l’arrière, bras tendus.',
			'Garde les coudes près du corps et les poignets droits.',
			'Plie les coudes pour monter les haltères.',
			'Redescends en freinant.'
		],
		breathing: PULL,
		mistakes: ['Casser les poignets', 'Balancer le buste']
	},
	'curl-poignets-halteres': {
		name: 'Flexion des poignets, assis',
		steps: [
			'Assis, pose les avant-bras sur les cuisses, poignets au-delà des genoux.',
			'Laisse descendre les mains, paumes vers le haut.',
			'Enroule les poignets pour monter les haltères.',
			'Redescends lentement.'
		],
		breathing: PULL,
		mistakes: ['Décoller les avant-bras des cuisses', 'Prendre trop lourd']
	},
	'developpe-arnold': {
		name: 'Développé Arnold',
		steps: [
			'Haltères devant le visage, paumes vers toi.',
			'Écarte les coudes en tournant les paumes vers l’avant.',
			'Pousse les haltères au-dessus de la tête.',
			'Refais le chemin inverse, lentement.'
		],
		breathing: PUSH,
		mistakes: ['Cambrer le bas du dos', 'Tourner les poignets trop vite']
	},
	'kickback-halteres': {
		name: 'Extension des triceps buste penché',
		steps: [
			'Penche le buste, dos plat, genoux souples.',
			'Colle les bras au corps, coudes pliés.',
			'Tends les coudes vers l’arrière sans bouger les bras.',
			'Reviens lentement.'
		],
		breathing: PUSH,
		mistakes: ['Laisser tomber les coudes', 'Donner de l’élan']
	},
	'fente-laterale-halteres': {
		name: 'Fente latérale avec haltères',
		steps: [
			'Pieds bien écartés, un haltère dans chaque main.',
			'Plie un genou et pousse les fesses en arrière.',
			'Garde l’autre jambe tendue, pieds à plat.',
			'Pousse dans le pied pour revenir.'
		],
		breathing: LOWER,
		mistakes: ['Laisser le genou rentrer vers l’intérieur', 'Arrondir le dos']
	},
	'rowing-planche-halteres': {
		name: 'Rowing en planche avec haltères',
		steps: [
			'En planche, mains sur les haltères, pieds écartés.',
			'Serre le ventre et les fessiers.',
			'Tire un haltère vers la hanche, coude près du corps.',
			'Repose-le sans bruit, puis change de bras.'
		],
		breathing: PULL,
		mistakes: ['Laisser le bassin tourner', 'Prendre des haltères ronds, qui roulent']
	},
	'mollets-barre': {
		name: 'Montées sur pointes à la barre',
		steps: [
			'Barre posée sur le haut du dos, pieds à largeur de hanches.',
			'Monte le plus haut possible sur la pointe des pieds.',
			'Tiens une seconde en haut.',
			'Redescends lentement, talons au sol.'
		],
		breathing: LOWER,
		mistakes: ['Poser la barre sur la nuque', 'Rebondir en bas']
	},
	'fente-arriere-barre': {
		name: 'Fente arrière à la barre',
		steps: [
			'Barre posée sur le haut du dos, ventre serré.',
			'Recule un pied, d’un grand pas.',
			'Descends jusqu’à ce que le genou arrière frôle le sol.',
			'Pousse dans le pied avant pour revenir.'
		],
		breathing: LOWER,
		mistakes: ['Pencher le buste en avant', 'Faire un pas trop court']
	},
	'souleve-une-jambe-kettlebell': {
		name: 'Soulevé une jambe au kettlebell',
		steps: [
			'Tiens le kettlebell du côté de la jambe qui se lève.',
			'Penche le buste pendant que la jambe part en arrière.',
			'Garde le dos plat et le bassin de face.',
			'Serre le fessier pour te redresser.'
		],
		breathing: LOWER,
		mistakes: ['Ouvrir le bassin sur le côté', 'Arrondir le dos']
	},
	'swing-un-bras-kettlebell': {
		name: 'Swing à un bras',
		steps: [
			'Tiens le kettlebell d’une main, dos plat, fesses en arrière.',
			'Passe-le entre les jambes.',
			'Tends les hanches d’un coup : le poids monte tout seul.',
			'Laisse-le redescendre et enchaîne.'
		],
		breathing: EFFORT,
		mistakes: ['Lever le poids avec le bras', 'Laisser l’épaule partir vers l’avant']
	},
	'marche-rack-kettlebell': {
		name: 'Marche, kettlebell à l’épaule',
		steps: [
			'Cale le kettlebell contre l’épaule, coude près du corps.',
			'Tiens-toi grand, ventre serré.',
			'Marche à petits pas, sans pencher.',
			'Change de côté à mi-temps.'
		],
		breathing: EVEN,
		mistakes: ['Se pencher sur le côté', 'Creuser le bas du dos']
	},
	'releve-jambes-suspendu': {
		name: 'Relevé de jambes suspendu',
		steps: [
			'Suspends-toi à la barre, bras tendus.',
			'Monte les jambes presque tendues, jusqu’à l’horizontale.',
			'Enroule un peu le bassin en haut.',
			'Redescends lentement, sans te balancer.'
		],
		breathing: EFFORT,
		mistakes: ['Prendre de l’élan', 'Laisser tomber les jambes']
	},
	'rowing-australien-supination': {
		name: 'Traction inclinée, paumes vers toi',
		steps: [
			'Sous une barre basse et solide, saisis-la paumes vers toi.',
			'Garde le corps droit, talons au sol.',
			'Tire la poitrine vers la barre.',
			'Redescends en freinant, bras tendus.'
		],
		breathing: PULL,
		mistakes: ['Laisser le bassin descendre', 'Hausser les épaules']
	},
	'curl-poulie': {
		name: 'Curl à la poulie basse',
		steps: [
			'Debout face à la poulie basse, bras tendus.',
			'Colle les coudes au corps.',
			'Plie les coudes pour monter la poignée.',
			'Redescends sans laisser les poids se poser.'
		],
		breathing: PULL,
		mistakes: ['Avancer les coudes', 'Se pencher en arrière']
	},
	'rowing-poulie-debout': {
		name: 'Tirage debout à la poulie',
		steps: [
			'Debout face à la poulie, genoux souples, un pied devant.',
			'Tire la poignée vers le ventre, coudes en arrière.',
			'Serre les omoplates un instant.',
			'Reviens bras tendus, dos long.'
		],
		breathing: PULL,
		mistakes: ['Tirer avec le buste', 'Hausser les épaules']
	},
	'mollets-presse': {
		name: 'Mollets à la presse',
		steps: [
			'Assis dans la presse, avant des pieds en bas du plateau.',
			'Tends les jambes sans bloquer les genoux.',
			'Pousse avec la pointe des pieds.',
			'Reviens lentement, talons vers toi.'
		],
		breathing: PUSH,
		mistakes: ['Bloquer les genoux', 'Oublier les sécurités de la machine']
	},
	'abduction-elastique': {
		name: 'Écart de jambe à l’élastique',
		steps: [
			'Passe l’élastique autour de tes chevilles.',
			'Mains sur les hanches, tiens-toi grand sur une jambe.',
			'Écarte l’autre jambe sur le côté, sans pencher.',
			'Reviens en freinant l’élastique.'
		],
		breathing: EFFORT,
		mistakes: ['Pencher le buste', 'Laisser l’élastique ramener la jambe']
	},
	'adduction-elastique': {
		name: 'Jambe vers l’intérieur à l’élastique',
		steps: [
			'Fixe l’élastique bas, sur le côté, et passe-le à la cheville la plus proche.',
			'Écarte-toi jusqu’à ce qu’il soit tendu.',
			'Ramène la jambe vers l’autre, sans pencher.',
			'Reviens lentement vers l’extérieur.'
		],
		breathing: EFFORT,
		mistakes: ['Tourner le bassin', 'Fixer l’élastique à un objet qui bouge']
	},
	'flexion-jambe-elastique': {
		name: 'Talon-fesse à l’élastique',
		steps: [
			'Élastique aux chevilles, mains sur le dossier d’une chaise.',
			'Garde les genoux côte à côte.',
			'Plie un genou pour monter le talon vers les fesses.',
			'Redescends en freinant.'
		],
		breathing: EFFORT,
		mistakes: ['Creuser le bas du dos', 'Avancer le genou']
	},
	'rowing-penche-elastique': {
		name: 'Rowing penché à l’élastique',
		steps: [
			'Debout sur l’élastique, une poignée dans chaque main.',
			'Penche le buste, dos plat, genoux souples.',
			'Tire les coudes vers l’arrière.',
			'Redescends lentement, bras tendus.'
		],
		breathing: PULL,
		mistakes: ['Arrondir le dos', 'Se redresser en tirant']
	},
	'squat-pulse': {
		name: 'Squat avec rebond court',
		steps: [
			'Pieds à largeur d’épaules, descends en squat.',
			'Remonte d’une dizaine de centimètres seulement.',
			'Redescends aussitôt.',
			'Puis remonte tout en haut.'
		],
		breathing: LOWER,
		mistakes: ['Rebondir d’un coup sec', 'Laisser les genoux rentrer vers l’intérieur']
	},
	'squat-mollets': {
		name: 'Squat et montée sur pointes',
		steps: [
			'Descends en squat, bras devant toi.',
			'Remonte en poussant dans tout le pied.',
			'Enchaîne en montant sur la pointe des pieds.',
			'Repose les talons, puis recommence.'
		],
		breathing: LOWER,
		mistakes: ['Partir vers l’avant sur les pointes', 'Décoller les talons pendant le squat']
	},
	'fente-statique': {
		name: 'Fente sur place',
		steps: [
			'Un pied loin devant, l’autre derrière, talon levé.',
			'Descends tout droit, sans déplacer les pieds.',
			'Arrête-toi quand le genou arrière frôle le sol.',
			'Remonte et recommence du même côté.'
		],
		breathing: LOWER,
		mistakes: ['Mettre les pieds sur une même ligne', 'Pencher le buste en avant']
	},
	'squat-une-jambe-chaise': {
		name: 'Lever de chaise sur une jambe',
		steps: [
			'Assis au bord d’une chaise stable, tends une jambe devant toi.',
			'Penche le buste et tends les bras.',
			'Lève-toi sur une seule jambe.',
			'Rassieds-toi en freinant jusqu’au bout.'
		],
		breathing: LOWER,
		mistakes: ['Se laisser tomber sur la chaise', 'Laisser le genou rentrer vers l’intérieur']
	},
	'descente-marche': {
		name: 'Descente de marche contrôlée',
		steps: [
			'Debout sur une marche, un pied au bord.',
			'Plie le genou pour descendre l’autre pied devant.',
			'Effleure le sol avec le talon, sans t’y appuyer.',
			'Remonte en poussant dans le pied resté sur la marche.'
		],
		breathing: LOWER,
		mistakes: ['Se laisser tomber', 'Laisser le genou rentrer vers l’intérieur']
	},
	'chaise-une-jambe': {
		name: 'Chaise au mur, une jambe',
		steps: [
			'Dos au mur, descends jusqu’à avoir les cuisses à l’horizontale.',
			'Tends une jambe devant toi.',
			'Garde le dos collé au mur.',
			'Tiens, repose le pied, puis change de jambe.'
		],
		breathing: CALM,
		mistakes: ['Appuyer les mains sur la cuisse', 'Laisser le bassin glisser d’un côté']
	},
	'pompe-large': {
		name: 'Pompe, mains écartées',
		steps: [
			'En planche, mains plus larges que les épaules.',
			'Garde le corps droit, des talons à la tête.',
			'Descends la poitrine entre les mains.',
			'Pousse pour remonter.'
		],
		breathing: LOWER,
		mistakes: ['Écarter trop les mains', 'Laisser le ventre descendre']
	},
	'planche-jambe-levee': {
		name: 'Planche, jambe levée',
		steps: [
			'En planche sur les avant-bras, corps droit.',
			'Lève un pied de quelques centimètres, jambe tendue.',
			'Tiens un instant, repose-le.',
			'Change de jambe, sans bouger le bassin.'
		],
		breathing: CALM,
		mistakes: ['Lever la jambe trop haut', 'Laisser le ventre descendre']
	},
	'planche-laterale-dynamique': {
		name: 'Planche latérale, montées de bassin',
		steps: [
			'Sur le côté, en appui sur l’avant-bras.',
			'Monte le bassin jusqu’à être bien droit.',
			'Marque un temps en haut.',
			'Redescends sans te poser, puis recommence.'
		],
		breathing: EFFORT,
		mistakes: ['Laisser l’épaule s’enfoncer', 'Basculer le bassin vers l’arrière']
	},
	'extension-dos-sol': {
		name: 'Lever de poitrine au sol',
		steps: [
			'Allonge-toi sur le ventre, mains près des tempes.',
			'Garde les pieds au sol et le regard vers le tapis.',
			'Décolle doucement la poitrine.',
			'Tiens un instant, puis redescends.'
		],
		breathing: EFFORT,
		mistakes: ['Lever la tête vers le plafond', 'Monter trop haut']
	},
	'glisse-ischios': {
		name: 'Glissés des talons',
		steps: [
			'Sur le dos, talons sur une serviette, sur un sol lisse.',
			'Monte le bassin.',
			'Fais glisser les talons loin de toi, bassin décollé.',
			'Ramène-les vers les fesses.'
		],
		breathing: EFFORT,
		mistakes: ['Laisser tomber le bassin', 'Aller trop loin dès le début']
	},
	'pont-banc': {
		name: 'Pont, dos sur un banc',
		steps: [
			'Haut du dos contre un banc ou un canapé calé au mur.',
			'Pieds à plat, descends le bassin.',
			'Pousse dans les talons pour monter les hanches.',
			'Serre les fessiers en haut, puis redescends.'
		],
		breathing: EFFORT,
		mistakes: ['Creuser le bas du dos', 'Utiliser un support qui glisse']
	},
	'pont-coussin': {
		name: 'Pont avec coussin entre les genoux',
		steps: [
			'Sur le dos, pieds à plat, un coussin entre les genoux.',
			'Serre le coussin.',
			'Monte le bassin en gardant la pression.',
			'Redescends lentement, puis relâche.'
		],
		breathing: EFFORT,
		mistakes: ['Relâcher le coussin en montant', 'Creuser le bas du dos']
	},
	'cercles-jambe-sol': {
		name: 'Cercles de jambe au sol',
		steps: [
			'Sur le dos, un pied à plat, l’autre jambe vers le plafond.',
			'Dessine un petit cercle avec la jambe levée.',
			'Garde le bassin immobile.',
			'Change de sens, puis de jambe.'
		],
		breathing: CALM,
		mistakes: ['Faire de trop grands cercles', 'Laisser le bassin rouler']
	},
	'tirage-serviette-assis': {
		name: 'Tirage à la serviette, assis',
		steps: [
			'Assis bien droit, une serviette tendue au-dessus de la tête.',
			'Écarte les mains comme pour l’étirer.',
			'Descends les coudes le long du corps, serviette tendue.',
			'Remonte sans relâcher la tension.'
		],
		breathing: PULL,
		mistakes: ['Avancer la tête', 'Hausser les épaules']
	},
	'essorage-serviette': {
		name: 'Essorage de serviette',
		steps: [
			'Assis, tiens une serviette roulée devant toi.',
			'Tourne les mains en sens contraire, comme pour l’essorer.',
			'Tiens le serrage deux secondes.',
			'Relâche, puis tourne dans l’autre sens.'
		],
		breathing: CALM,
		mistakes: ['Hausser les épaules', 'Forcer si le poignet fait mal']
	},
	'squat-boxe': {
		name: 'Squat et coups de poing',
		steps: [
			'Descends en squat, poings près du visage.',
			'Remonte et donne un coup de poing devant toi.',
			'Redescends aussitôt.',
			'Remonte et change de bras.'
		],
		breathing: EVEN,
		mistakes: ['Tendre le coude d’un coup sec', 'Arrondir le dos en bas']
	},
	'talons-fesses-marches': {
		name: 'Talons-fesses sans saut',
		steps: [
			'Debout, plie un genou et monte le talon vers les fesses.',
			'Repose le pied, puis change de jambe.',
			'Balance les bras au même rythme.',
			'Garde les genoux côte à côte.'
		],
		breathing: EVEN,
		mistakes: ['Pencher le buste en avant', 'Poser le pied bruyamment']
	},
	'genoux-marches': {
		name: 'Montées de genoux sans saut',
		steps: [
			'Monte un genou à hauteur de hanche.',
			'Repose le pied en douceur, puis change de jambe.',
			'Balance le bras opposé.',
			'Accélère sans jamais décoller les deux pieds.'
		],
		breathing: EVEN,
		mistakes: ['Se pencher en arrière', 'Arrondir le dos']
	},
	'grimpeur-croise': {
		name: 'Grimpeur croisé',
		steps: [
			'En planche, bras tendus, mains sous les épaules.',
			'Amène un genou vers le coude opposé.',
			'Ramène le pied, puis change de jambe.',
			'Garde les épaules au-dessus des mains.'
		],
		breathing: EVEN,
		mistakes: ['Monter les fesses', 'Aller trop vite et perdre l’alignement']
	},
	'montee-escalier': {
		name: 'Montée d’escalier',
		steps: [
			'Pose tout le pied sur la marche.',
			'Pousse dans la jambe avant pour monter.',
			'Enchaîne les marches, buste droit.',
			'Redescends calmement, la rampe à portée de main.'
		],
		breathing: EVEN,
		mistakes: ['Regarder ses pieds tout le temps', 'Descendre en courant']
	},
	fartlek: {
		name: 'Course au jeu d’allures',
		steps: [
			'Cours tranquillement cinq minutes.',
			'Accélère jusqu’à un repère : un arbre, un banc.',
			'Ralentis jusqu’à reprendre ton souffle.',
			'Choisis un nouveau repère et recommence.'
		],
		breathing: EVEN,
		mistakes: ['Partir trop vite', 'Oublier de ralentir entre deux accélérations']
	},
	'marche-nordique-cote': {
		name: 'Marche nordique en côte',
		steps: [
			'Choisis une pente régulière.',
			'Penche-toi un peu, depuis les chevilles.',
			'Pousse sur les bâtons, derrière toi.',
			'Redescends à petits pas, genoux souples.'
		],
		breathing: EVEN,
		mistakes: ['Planter les bâtons devant toi', 'Plier le dos au lieu des chevilles']
	},
	'velo-intervalles': {
		name: 'Vélo en intervalles',
		steps: [
			'Pédale doucement pour t’échauffer.',
			'Augmente la résistance et pédale fort.',
			'Relâche et pédale doucement pour récupérer.',
			'Garde le dos long et les épaules basses.'
		],
		breathing: EVEN,
		mistakes: ['Rebondir sur la selle', 'Continuer à fond sans récupérer']
	},
	'rameur-intervalles': {
		name: 'Rameur en intervalles',
		steps: [
			'Commence par quelques minutes tranquilles.',
			'Pousse fort avec les jambes, puis tire les bras.',
			'Reviens dans l’ordre inverse : bras, buste, jambes.',
			'Entre deux efforts, rame doucement.'
		],
		breathing: EVEN,
		mistakes: ['Tirer avant de pousser', 'Arrondir le dos quand la fatigue arrive']
	},
	'corde-assise': {
		name: 'Corde à sauter assise',
		steps: [
			'Assis bien droit, coudes près du corps.',
			'Dessine de petits cercles avec les poignets.',
			'Lève les talons à chaque tour, si tu peux.',
			'Accélère en gardant les épaules basses.'
		],
		breathing: EVEN,
		mistakes: ['Faire de grands cercles avec les bras', 'Hausser les épaules']
	},
	'ski-assis': {
		name: 'Ski assis',
		steps: [
			'Assis au milieu de l’assise, bras levés devant toi.',
			'Tire les deux bras vers le bas et l’arrière.',
			'Penche un peu le buste, dos long.',
			'Remonte les bras et enchaîne.'
		],
		breathing: EVEN,
		mistakes: ['Arrondir le dos', 'Forcer sur les épaules en montant']
	},
	'boxe-duo': {
		name: 'Boxe contre les paumes',
		steps: [
			'L’autre se place face à toi, paumes ouvertes à hauteur d’épaules.',
			'Donne un coup de poing léger dans une paume.',
			'Ramène le poing au menton, puis change de bras.',
			'Échangez vos rôles à mi-temps.'
		],
		breathing: EVEN,
		mistakes: ['Frapper fort sans gants', 'Tendre le coude d’un coup sec']
	},
	'marche-pointes': {
		name: 'Marche sur la pointe des pieds',
		steps: [
			'Une main au-dessus d’un appui, monte sur les pointes.',
			'Avance à petits pas, sans reposer les talons.',
			'Regarde loin devant toi.',
			'Au bout, repose les talons et fais demi-tour.'
		],
		breathing: CALM,
		mistakes: ['Regarder ses pieds', 'S’éloigner de l’appui']
	},
	'marche-talons': {
		name: 'Marche sur les talons',
		steps: [
			'Une main au-dessus d’un appui, lève la pointe des pieds.',
			'Avance à petits pas sur les talons.',
			'Garde le buste droit et les genoux souples.',
			'Au bout, repose les pieds et fais demi-tour.'
		],
		breathing: CALM,
		mistakes: ['Pousser les fesses en arrière', 'Marcher trop vite']
	},
	'genou-leve-appui': {
		name: 'Genou levé tenu, avec appui',
		steps: [
			'Une main sur un appui solide, tiens-toi grand.',
			'Monte un genou à hauteur de hanche.',
			'Tiens, sans pencher le bassin.',
			'Repose le pied, puis change de jambe.'
		],
		breathing: CALM,
		mistakes: ['S’affaisser sur la jambe au sol', 'Se pencher en arrière']
	},
	'pas-avant-arriere': {
		name: 'Pas avant, pas arrière',
		steps: [
			'Une main sur un appui, les deux pieds à plat.',
			'Fais un pas devant et transfère ton poids.',
			'Reviens au centre.',
			'Fais un pas derrière avec le même pied, puis reviens.'
		],
		breathing: CALM,
		mistakes: ['Laisser le poids sur la jambe arrière', 'Regarder ses pieds']
	},
	'ramasse-une-jambe': {
		name: 'Ramasser sur une jambe',
		steps: [
			'Près d’un appui, tiens-toi sur une jambe, genou souple.',
			'Penche le buste, dos plat, et tends la main vers le bas.',
			'L’autre jambe part en arrière pour t’équilibrer.',
			'Redresse-toi en serrant le fessier.'
		],
		breathing: LOWER,
		mistakes: ['Arrondir le dos', 'Tourner le bassin']
	},
	'genou-leve-assis': {
		name: 'Genou levé, dos décollé',
		steps: [
			'Assis au bord de la chaise, dos droit, sans le dossier.',
			'Lève un pied de quelques centimètres.',
			'Tiens sans pencher le buste.',
			'Repose-le, puis change de côté.'
		],
		breathing: CALM,
		mistakes: ['S’appuyer sur le dossier', 'Partir en arrière']
	},
	'guerrier-inverse': {
		name: 'Guerrier inversé',
		steps: [
			'Pars du guerrier 2, genou avant plié.',
			'Pose la main arrière sur la jambe arrière, sans appuyer.',
			'Lève l’autre bras vers le plafond et incline-toi en arrière.',
			'Garde le genou avant plié, puis reviens.'
		],
		breathing: CALM,
		mistakes: ['Tendre le genou avant', 'S’appuyer sur la jambe arrière']
	},
	'fente-haute': {
		name: 'Fente haute',
		steps: [
			'Un grand pas en avant, talon arrière levé.',
			'Plie le genou avant, au-dessus de la cheville.',
			'Lève les bras, épaules basses.',
			'Tiens, puis change de côté.'
		],
		breathing: CALM,
		mistakes: ['Creuser le bas du dos', 'Laisser le genou rentrer vers l’intérieur']
	},
	deesse: {
		name: 'Posture de la déesse',
		steps: [
			'Écarte bien les pieds, pointes vers l’extérieur.',
			'Plie les genoux dans l’axe des pieds.',
			'Ouvre les bras, coudes à hauteur d’épaules.',
			'Tiens, dos droit, puis remonte.'
		],
		breathing: CALM,
		mistakes: ['Laisser les genoux rentrer vers l’intérieur', 'Pencher le buste en avant']
	},
	'demi-pince-debout': {
		name: 'Demi-pince debout',
		steps: [
			'Debout, genoux souples, penche-toi depuis les hanches.',
			'Pose les mains sur les tibias.',
			'Allonge le dos, regard vers le sol.',
			'Tiens, puis remonte dos plat.'
		],
		breathing: CALM,
		mistakes: ['Arrondir le dos', 'Appuyer sur les genoux']
	},
	danseur: {
		name: 'Posture du danseur',
		steps: [
			'Debout sur une jambe, attrape l’autre pied derrière toi.',
			'Tends le bras libre devant toi.',
			'Pousse le pied dans la main : la jambe s’ouvre.',
			'Tiens, reviens doucement, puis change de côté.'
		],
		breathing: CALM,
		mistakes: ['Ouvrir le bassin sur le côté', 'Bloquer le genou au sol']
	},
	dauphin: {
		name: 'Posture du dauphin',
		steps: [
			'À quatre pattes, pose les avant-bras au sol.',
			'Monte les fesses vers le plafond.',
			'Appuie dans les avant-bras, nuque relâchée.',
			'Plie les genoux si ton dos s’arrondit.'
		],
		breathing: CALM,
		mistakes: ['S’enfoncer dans les épaules', 'Poser la tête au sol']
	},
	chiot: {
		name: 'Posture du chiot',
		steps: [
			'À quatre pattes, avance les mains loin devant toi.',
			'Garde les hanches au-dessus des genoux.',
			'Laisse descendre la poitrine vers le sol.',
			'Tiens en respirant, puis reviens.'
		],
		breathing: CALM,
		mistakes: ['Reculer les fesses sur les talons', 'Forcer sur les épaules']
	},
	baton: {
		name: 'Posture du bâton',
		steps: [
			'Assis au sol, jambes tendues devant toi.',
			'Pose les mains près des hanches.',
			'Grandis-toi et ramène les orteils vers toi.',
			'Tiens. Assieds-toi sur un coussin si ton dos s’arrondit.'
		],
		breathing: CALM,
		mistakes: ['Arrondir le bas du dos', 'Hausser les épaules']
	},
	lezard: {
		name: 'Posture du lézard',
		steps: [
			'En grande fente, pose les deux mains à l’intérieur du pied avant.',
			'Recule la jambe arrière, talon levé.',
			'Descends sur les avant-bras si c’est possible.',
			'Tiens, puis change de côté.'
		],
		breathing: CALM,
		mistakes: ['Forcer pour toucher le sol', 'Laisser tomber le genou avant sur le côté']
	},
	'deroule-colonne': {
		name: 'Déroulé de la colonne',
		steps: [
			'Debout, rentre le menton.',
			'Enroule le dos, une vertèbre après l’autre.',
			'Laisse pendre les bras, genoux souples.',
			'Remonte aussi lentement, la tête en dernier.'
		],
		breathing: CALM,
		mistakes: ['Descendre d’un seul bloc', 'Bloquer les genoux']
	},
	'etirement-soleaire': {
		name: 'Étirement bas du mollet',
		steps: [
			'Mains au mur, un pied devant l’autre.',
			'Plie les deux genoux, talon arrière au sol.',
			'Avance un peu le bassin vers le mur.',
			'Tiens, puis change de côté.'
		],
		breathing: CALM,
		mistakes: ['Décoller le talon arrière', 'Tourner le pied vers l’extérieur']
	},
	'balancement-lateral-jambe': {
		name: 'Balancement de jambe sur le côté',
		steps: [
			'Face à un appui solide, pose les deux mains.',
			'Balance une jambe devant l’autre, puis vers l’extérieur.',
			'Garde le buste immobile.',
			'Augmente peu à peu, puis change de jambe.'
		],
		breathing: CALM,
		mistakes: ['Balancer trop fort dès le début', 'Pencher le buste']
	},
	'anges-mur': {
		name: 'Anges au mur',
		steps: [
			'Dos contre un mur, pieds un peu avancés.',
			'Pose les bras au mur, coudes pliés.',
			'Fais glisser les bras vers le haut.',
			'Redescends en gardant le contact autant que possible.'
		],
		breathing: CALM,
		mistakes: ['Creuser le bas du dos', 'Forcer si l’épaule fait mal']
	},
	'chevilles-assises': {
		name: 'Mobilité des chevilles, assis',
		steps: [
			'Assis, avance une jambe et décolle le pied.',
			'Tire les orteils vers toi.',
			'Pousse la pointe du pied loin devant.',
			'Continue lentement, puis change de pied.'
		],
		breathing: CALM,
		mistakes: ['Bouger toute la jambe', 'Aller trop vite']
	},
	'quadriceps-duo': {
		name: 'Étirement des cuisses à deux',
		steps: [
			'Face à face, une main sur l’épaule de l’autre.',
			'Attrapez chacun un pied derrière vous.',
			'Rapprochez les genoux, bassin droit.',
			'Tenez, puis changez de jambe.'
		],
		breathing: CALM,
		mistakes: ['Tirer sur l’épaule de l’autre', 'Creuser le bas du dos']
	},
	'squat-sac': {
		name: 'Squat avec un sac contre soi',
		steps: [
			'Remplis un sac à dos et serre-le contre ta poitrine.',
			'Écarte les pieds à la largeur des épaules.',
			'Descends les fesses en arrière, comme pour t’asseoir.',
			'Pousse dans tout le pied pour remonter.'
		],
		breathing: LOWER,
		mistakes: ['Laisser les genoux rentrer vers l’intérieur', 'Décoller les talons']
	},
	'souleve-roumain-sac': {
		name: 'Soulevé roumain avec un sac',
		steps: [
			'Debout, tiens un sac rempli par la poignée, à deux mains.',
			'Recule les fesses et laisse le buste s’incliner, dos plat.',
			'Descends le sac le long des jambes.',
			'Serre les fessiers pour te redresser.'
		],
		breathing: LOWER,
		mistakes: ['Arrondir le dos', 'Plier les genoux comme pour un squat']
	},
	'rowing-sac': {
		name: 'Rowing buste penché avec un sac',
		steps: [
			'Debout, tiens un sac rempli par la poignée, à deux mains.',
			'Plie un peu les genoux et incline le buste, dos plat.',
			'Tire le sac vers le ventre, coudes le long du corps.',
			'Redescends lentement, bras tendus.'
		],
		breathing: PULL,
		mistakes: ['Arrondir le dos', 'Se redresser à chaque tirage']
	},
	'curl-sac': {
		name: 'Flexion des bras avec un sac',
		steps: [
			'Debout, tiens un sac rempli par la poignée, à deux mains.',
			'Garde les coudes collés au corps.',
			'Plie les bras jusqu’à la poitrine.',
			'Redescends en deux secondes.'
		],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Balancer le buste', 'Avancer les coudes']
	},
	'developpe-sac': {
		name: 'Développé des épaules avec un sac',
		steps: [
			'Debout, tiens un sac rempli par les côtés, devant les épaules.',
			'Serre les fessiers et le ventre.',
			'Pousse le sac au-dessus de la tête.',
			'Redescends lentement jusqu’aux épaules.'
		],
		breathing: PUSH,
		mistakes: ['Creuser le bas du dos', 'Avancer la tête sous le sac']
	},
	'extension-triceps-sac': {
		name: 'Extension des triceps avec un sac',
		steps: [
			'Debout, tiens un sac léger par les côtés, au-dessus de la tête.',
			'Plie les coudes pour le descendre derrière la nuque.',
			'Garde les coudes pointés vers le plafond.',
			'Tends les bras sans bouger les épaules.'
		],
		breathing: 'Inspire en descendant, souffle en tendant les bras.',
		mistakes: ['Écarter les coudes', 'Creuser le bas du dos']
	},
	'developpe-sol-sac': {
		name: 'Développé au sol avec un sac',
		steps: [
			'Allonge-toi sur le dos, pieds à plat, le sac au-dessus de la poitrine.',
			'Tiens-le par les côtés, fermé et bien équilibré.',
			'Descends jusqu’à poser doucement les coudes au sol.',
			'Repousse le sac vers le plafond.'
		],
		breathing: PUSH,
		mistakes: ['Laisser tomber les coudes au sol', 'Prendre un sac mal fermé']
	},
	'curl-bouteilles': {
		name: 'Flexion des bras avec des bouteilles',
		steps: [
			'Debout, une bouteille pleine dans chaque main, bras tendus.',
			'Garde les coudes collés au corps.',
			'Plie les bras jusqu’à la poitrine.',
			'Redescends en deux secondes.'
		],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Balancer le buste', 'Avancer les coudes']
	},
	'elevations-laterales-bouteilles': {
		name: 'Élévations latérales avec des bouteilles',
		steps: [
			'Debout, une bouteille dans chaque main, le long du corps.',
			'Monte les bras sur les côtés, coudes à peine pliés.',
			'Arrête-toi à hauteur des épaules.',
			'Redescends lentement.'
		],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Hausser les épaules', 'Prendre de l’élan']
	},
	'elevations-frontales-bouteilles': {
		name: 'Élévations frontales avec des bouteilles',
		steps: [
			'Debout, une bouteille dans chaque main, devant les cuisses.',
			'Monte les bras tendus devant toi.',
			'Arrête-toi à hauteur des épaules.',
			'Redescends lentement, sans balancer.'
		],
		breathing: 'Souffle en montant, inspire en descendant.',
		mistakes: ['Se pencher en arrière', 'Monter plus haut que les épaules']
	},
	'developpe-epaules-bouteilles': {
		name: 'Développé des épaules avec des bouteilles',
		steps: [
			'Debout, une bouteille dans chaque main, à hauteur des épaules.',
			'Serre les fessiers et le ventre.',
			'Pousse les bouteilles au-dessus de la tête.',
			'Redescends lentement jusqu’aux épaules.'
		],
		breathing: PUSH,
		mistakes: ['Creuser le bas du dos', 'Avancer la tête']
	},
	'oiseau-bouteilles': {
		name: 'Oiseau avec des bouteilles',
		steps: [
			'Debout, une bouteille dans chaque main, buste incliné, dos plat.',
			'Laisse pendre les bras, coudes à peine pliés.',
			'Ouvre les bras sur les côtés en serrant les omoplates.',
			'Redescends lentement.'
		],
		breathing: EFFORT,
		mistakes: ['Arrondir le dos', 'Lancer les bras']
	},
	'rowing-penche-bouteilles': {
		name: 'Rowing penché avec des bouteilles',
		steps: [
			'Debout, une bouteille dans chaque main, genoux un peu pliés.',
			'Incline le buste, dos plat, bras pendants.',
			'Tire les coudes en arrière, le long du corps.',
			'Redescends sans arrondir le dos.'
		],
		breathing: PULL,
		mistakes: ['Arrondir le dos', 'Se redresser à chaque tirage']
	},
	'kickback-bouteilles': {
		name: 'Extension des bras vers l’arrière, bouteilles',
		steps: [
			'Buste incliné, dos plat, une bouteille dans chaque main.',
			'Colle les coudes au corps, pliés à angle droit.',
			'Tends les bras vers l’arrière.',
			'Reviens sans bouger les coudes.'
		],
		breathing: EFFORT,
		mistakes: ['Laisser tomber les coudes', 'Balancer les bras']
	},
	'extension-triceps-bouteille': {
		name: 'Extension des triceps avec une bouteille',
		steps: [
			'Debout, tiens une bouteille bien fermée à deux mains, bras levés.',
			'Plie les coudes pour la descendre derrière la nuque.',
			'Garde les coudes pointés vers le plafond.',
			'Tends les bras sans bouger les épaules.'
		],
		breathing: 'Inspire en descendant, souffle en tendant les bras.',
		mistakes: ['Écarter les coudes', 'Creuser le bas du dos']
	},
	'developpe-sol-bouteilles': {
		name: 'Développé au sol avec des bouteilles',
		steps: [
			'Allonge-toi sur le dos, pieds à plat, bouteilles au-dessus de la poitrine.',
			'Descends jusqu’à poser doucement les coudes au sol.',
			'Garde les coudes à mi-chemin entre le corps et les épaules.',
			'Repousse les bouteilles vers le plafond.'
		],
		breathing: PUSH,
		mistakes: ['Laisser tomber les coudes au sol', 'Écarter les coudes à hauteur des épaules']
	},
	'curl-poignets-bouteilles': {
		name: 'Flexion des poignets avec des bouteilles',
		steps: [
			'Assis, avant-bras posés sur les cuisses, poignets dans le vide.',
			'Tiens une bouteille dans chaque main, paumes vers le haut.',
			'Monte les mains en pliant seulement les poignets.',
			'Redescends lentement.'
		],
		breathing: EFFORT,
		mistakes: ['Décoller les avant-bras', 'Aller trop vite']
	},
	'fente-arriere-bouteilles': {
		name: 'Fente arrière avec des bouteilles',
		steps: [
			'Debout, une bouteille dans chaque main, le long du corps.',
			'Fais un grand pas en arrière.',
			'Descends le genou arrière vers le sol, buste droit.',
			'Pousse dans le pied avant pour revenir.'
		],
		breathing: LOWER,
		mistakes: ['Pencher le buste en avant', 'Laisser le genou avant rentrer']
	},
	'squat-presse-bouteilles': {
		name: 'Squat et poussée avec des bouteilles',
		steps: [
			'Debout, une bouteille dans chaque main, devant les épaules.',
			'Descends en squat, dos droit, talons au sol.',
			'Remonte et pousse les bouteilles au-dessus de la tête.',
			'Ramène-les aux épaules avant de redescendre.'
		],
		breathing: LOWER,
		mistakes: ['Décoller les talons', 'Creuser le bas du dos en poussant']
	},
	'crunch-bouteille': {
		name: 'Crunch avec une bouteille',
		steps: [
			'Sur le dos, pieds à plat, tiens une bouteille contre la poitrine.',
			'Garde le bas du dos au sol.',
			'Décolle les épaules en enroulant le haut du dos.',
			'Redescends lentement, nuque longue.'
		],
		breathing: EFFORT,
		mistakes: ['Tirer sur la nuque', 'Prendre de l’élan']
	},
	'rotation-russe-bouteille': {
		name: 'Rotation russe avec une bouteille',
		steps: [
			'Assis au sol, genoux pliés, talons au sol, une bouteille à deux mains.',
			'Penche-toi un peu en arrière, dos long.',
			'Tourne le buste pour amener la bouteille d’un côté.',
			'Passe de l’autre côté sans t’affaisser.'
		],
		breathing: CALM,
		mistakes: ['Arrondir le dos', 'Bouger seulement les bras']
	},
	'curl-assis-bouteilles': {
		name: 'Flexion des bras assis, bouteilles',
		steps: [
			'Assis, dos droit, une bouteille dans chaque main, bras pendants.',
			'Garde les coudes près du corps.',
			'Plie les bras jusqu’à la poitrine.',
			'Redescends lentement.'
		],
		breathing: EFFORT,
		mistakes: ['Balancer le buste', 'Avancer les coudes']
	},
	'elevations-assises-bouteilles': {
		name: 'Élévations latérales assis, bouteilles',
		steps: [
			'Assis, dos droit, une bouteille dans chaque main.',
			'Monte les bras sur les côtés.',
			'Arrête-toi à hauteur des épaules.',
			'Redescends lentement.'
		],
		breathing: EFFORT,
		mistakes: ['Hausser les épaules', 'Se pencher d’un côté']
	},
	'developpe-epaules-assis-bouteilles': {
		name: 'Développé des épaules assis, bouteilles',
		steps: [
			'Assis, dos droit, une bouteille dans chaque main, près des épaules.',
			'Serre le ventre.',
			'Pousse les bouteilles au-dessus de la tête.',
			'Redescends lentement.'
		],
		breathing: PUSH,
		mistakes: ['Creuser le bas du dos', 'Avancer la tête']
	},
	'triceps-assis-bouteille': {
		name: 'Extension des triceps assis, bouteille',
		steps: [
			'Assis, tiens une bouteille bien fermée à deux mains, bras levés.',
			'Plie les coudes pour la descendre derrière la nuque.',
			'Garde les coudes vers le plafond.',
			'Tends les bras lentement.'
		],
		breathing: 'Inspire en descendant, souffle en tendant les bras.',
		mistakes: ['Écarter les coudes', 'Creuser le bas du dos']
	},
	'squat-bidon': {
		name: 'Squat avec un bidon d’eau',
		steps: [
			'Tiens un bidon fermé par la poignée, à deux mains, près du corps.',
			'Écarte les pieds à la largeur des épaules.',
			'Descends les fesses en arrière, comme pour t’asseoir.',
			'Pousse dans tout le pied pour remonter.'
		],
		breathing: LOWER,
		mistakes: ['Laisser les genoux rentrer vers l’intérieur', 'Décoller les talons']
	},
	'souleve-bidon': {
		name: 'Soulevé de terre avec un bidon',
		steps: [
			'Pose le bidon entre tes pieds, écartés comme les hanches.',
			'Recule les fesses, dos plat, et attrape la poignée à deux mains.',
			'Pousse dans le sol pour te redresser.',
			'Repose le bidon en reculant les fesses.'
		],
		breathing: 'Souffle en te redressant, inspire en descendant.',
		mistakes: ['Arrondir le dos', 'Tirer avec les bras']
	},
	'rowing-bidon': {
		name: 'Rowing d’un bras avec un bidon',
		steps: [
			'Un pied devant, l’autre derrière, main libre en appui sur la cuisse.',
			'Incline le buste, dos plat, le bidon dans l’autre main.',
			'Tire le coude vers la hanche.',
			'Redescends lentement, puis change de bras après ta série.'
		],
		breathing: PULL,
		mistakes: ['Tourner le buste', 'Arrondir le dos']
	},
	'porter-bidon': {
		name: 'Marche avec un bidon d’un côté',
		steps: [
			'Tiens un bidon dans une main, bras le long du corps.',
			'Tiens-toi grand, épaules à la même hauteur.',
			'Marche à petits pas, sans pencher.',
			'Change de main à mi-temps.'
		],
		breathing: EVEN,
		mistakes: ['Se pencher du côté du bidon', 'Hausser l’épaule']
	},
	'marche-cabas': {
		name: 'Marche avec des sacs de courses',
		steps: [
			'Prends un sac dans chaque main, de poids égal.',
			'Tiens-toi grand, épaules basses, ventre serré.',
			'Marche à petits pas réguliers.',
			'Repose les sacs en pliant les genoux.'
		],
		breathing: EVEN,
		mistakes: ['Arrondir le dos pour ramasser les sacs', 'Hausser les épaules']
	},
	'haussement-cabas': {
		name: 'Haussement d’épaules avec des sacs',
		steps: [
			'Debout, un sac de courses dans chaque main, bras tendus.',
			'Monte les épaules vers les oreilles.',
			'Tiens une seconde en haut.',
			'Redescends lentement.'
		],
		breathing: EFFORT,
		mistakes: ['Rouler les épaules', 'Plier les coudes']
	},
	'mollets-cabas': {
		name: 'Montées sur pointes avec des sacs',
		steps: [
			'Debout, un sac de courses dans chaque main, bras tendus.',
			'Monte sur la pointe des pieds.',
			'Tiens une seconde en haut.',
			'Redescends lentement les talons.'
		],
		breathing: EFFORT,
		mistakes: ['Basculer vers l’avant', 'Redescendre d’un coup']
	},
	'presse-livre': {
		name: 'Poussée d’un livre entre les paumes',
		steps: [
			'Debout, serre un gros livre entre tes paumes, devant la poitrine.',
			'Garde la pression et pousse le livre devant toi.',
			'Tiens une seconde, bras presque tendus.',
			'Ramène-le lentement sans relâcher les paumes.'
		],
		breathing: PUSH,
		mistakes: ['Relâcher la pression', 'Hausser les épaules']
	},
	'fente-glissee': {
		name: 'Fente glissée avec une serviette',
		steps: [
			'Sur un sol qui glisse, pose la pointe d’un pied sur une serviette.',
			'Fais glisser ce pied en arrière en pliant l’autre genou.',
			'Descends sans poser le genou, buste droit.',
			'Pousse dans le pied avant pour ramener la serviette.'
		],
		breathing: LOWER,
		mistakes: ['Mettre tout le poids sur la serviette', 'Laisser le genou avant rentrer']
	},
	'genoux-glisses': {
		name: 'Genoux vers la poitrine sur serviette',
		steps: [
			'En appui sur les mains, pose les deux pointes de pieds sur une serviette.',
			'Serre le ventre, corps aligné.',
			'Fais glisser les genoux vers la poitrine.',
			'Repousse les pieds en arrière, sans creuser le dos.'
		],
		breathing: EFFORT,
		mistakes: ['Creuser le bas du dos', 'Avancer les épaules devant les mains']
	},
	'charniere-balai': {
		name: 'Bascule du buste avec un balai',
		steps: [
			'Debout, pose un manche à balai en haut du dos, tenu à deux mains.',
			'Plie à peine les genoux.',
			'Recule les fesses et incline le buste, dos plat.',
			'Serre les fessiers pour te redresser.'
		],
		breathing: LOWER,
		mistakes: ['Arrondir le dos', 'Appuyer le manche sur la nuque']
	},
	'squat-balai': {
		name: 'Squat bras levés avec un balai',
		steps: [
			'Debout, tiens un manche à balai bras levés, mains bien écartées.',
			'Garde les bras tendus au-dessus de la tête.',
			'Descends en squat, talons au sol.',
			'Remonte sans laisser le manche partir en avant.'
		],
		breathing: LOWER,
		mistakes: ['Laisser tomber les bras vers l’avant', 'Décoller les talons']
	},
	'passage-balai': {
		name: 'Mobilité des épaules avec un balai',
		steps: [
			'Debout, tiens un manche à balai devant toi, mains très écartées.',
			'Monte les bras tendus au-dessus de la tête.',
			'Va aussi loin que possible sans douleur.',
			'Redescends lentement devant toi.'
		],
		breathing: CALM,
		mistakes: ['Serrer trop les mains', 'Creuser le bas du dos']
	},
	'inclinaison-balai': {
		name: 'Inclinaisons du buste avec un balai',
		steps: [
			'Debout, tiens un manche à balai au-dessus de la tête, mains écartées.',
			'Incline le buste d’un côté, sans avancer.',
			'Reviens au centre.',
			'Incline-toi de l’autre côté.'
		],
		breathing: CALM,
		mistakes: ['Se pencher en avant', 'Pousser la hanche trop loin']
	},
	'squat-boudin': {
		name: 'Squat avec un boudin de sable',
		steps: [
			'Serre le boudin contre ta poitrine, à deux bras.',
			'Écarte les pieds à la largeur des épaules.',
			'Descends les fesses en arrière, comme pour t’asseoir.',
			'Pousse dans tout le pied pour remonter.'
		],
		breathing: LOWER,
		mistakes: ['Laisser le boudin tirer le buste vers l’avant', 'Décoller les talons']
	},
	'souleve-roumain-boudin': {
		name: 'Soulevé roumain avec un boudin de sable',
		steps: [
			'Debout, tiens le boudin par ses deux poignées, bras tendus.',
			'Recule les fesses, dos droit, genoux à peine pliés.',
			'Descends le boudin le long des cuisses, jusque sous les genoux.',
			'Serre les fesses pour te redresser.'
		],
		breathing: LOWER,
		mistakes: ['Arrondir le dos', 'Éloigner le boudin des jambes']
	},
	'rowing-boudin': {
		name: 'Rowing penché avec un boudin de sable',
		steps: [
			'Tiens le boudin par ses poignées et penche-toi, dos droit.',
			'Laisse-le pendre sous tes épaules.',
			'Tire-le vers ton nombril, coudes près du corps.',
			'Redescends lentement, sans arrondir le dos.'
		],
		breathing: PULL,
		mistakes: ['Se redresser à chaque traction', 'Monter les épaules vers les oreilles']
	},
	'porter-boudin': {
		name: 'Marche avec un boudin de sable',
		steps: [
			'Plie les genoux pour ramasser le boudin, dos droit.',
			'Serre-le contre ta poitrine, à deux bras.',
			'Tiens-toi grand, ventre serré.',
			'Marche lentement, sur place ou en avançant.'
		],
		breathing: EVEN,
		mistakes: ['Se pencher en arrière', 'Ramasser le boudin le dos rond']
	},
	'developpe-sol-boudin': {
		name: 'Développé au sol avec un boudin de sable',
		steps: [
			'Allongé, genoux pliés, tiens le boudin par ses poignées.',
			'Pose l’arrière des bras au sol, boudin au-dessus de la poitrine.',
			'Pousse-le vers le plafond, bras presque tendus.',
			'Redescends jusqu’à toucher le sol avec les coudes.'
		],
		breathing: PUSH,
		mistakes: ['Passer le boudin au-dessus du visage', 'Laisser tomber les coudes']
	},
	'pont-boudin': {
		name: 'Pont fessier avec un boudin de sable',
		steps: [
			'Allongé, genoux pliés, pose le boudin en travers des hanches.',
			'Tiens-le des deux mains pour qu’il ne roule pas.',
			'Monte le bassin en serrant les fesses.',
			'Redescends lentement, dos après dos.'
		],
		breathing: EFFORT,
		mistakes: ['Creuser le bas du dos', 'Laisser rouler le boudin vers le ventre']
	},
	'fente-arriere-boudin': {
		name: 'Fente arrière avec un boudin de sable',
		steps: [
			'Debout, serre le boudin contre ta poitrine.',
			'Recule un pied et pose l’avant du pied au sol.',
			'Plie les deux genoux, buste droit.',
			'Pousse dans le talon avant pour revenir.'
		],
		breathing: LOWER,
		mistakes: ['Faire un pas trop court', 'Pencher le buste sous le poids']
	},
	'extension-genou-lestee': {
		name: 'Extension de jambe avec une chevillère',
		steps: [
			'Assis, dos droit, attache la chevillère au-dessus de la cheville.',
			'Tends la jambe devant toi, sans la lancer.',
			'Tiens une seconde, pointe vers toi.',
			'Redescends en trois secondes, puis change de jambe.'
		],
		breathing: EFFORT,
		mistakes: ['Lancer la jambe', 'Décoller la cuisse de la chaise']
	},
	'abduction-lestee': {
		name: 'Levée de jambe sur le côté avec une chevillère',
		steps: [
			'Allongé sur le côté, attache la chevillère à la jambe du dessus.',
			'Aligne tête, bassin et pieds.',
			'Monte la jambe du dessus, pied à l’horizontale.',
			'Redescends lentement, puis change de côté.'
		],
		breathing: EFFORT,
		mistakes: ['Rouler le bassin vers l’arrière', 'Monter trop haut']
	},
	'adduction-lestee': {
		name: 'Levée de la jambe du dessous avec une chevillère',
		steps: [
			'Allongé sur le côté, attache la chevillère à la jambe du dessous.',
			'Pose le pied du dessus au sol, devant toi.',
			'Monte la jambe du dessous, tendue, de quelques centimètres.',
			'Redescends lentement, puis change de côté.'
		],
		breathing: EFFORT,
		mistakes: ['Basculer le buste en avant', 'Plier la jambe qui travaille']
	},
	'extension-hanche-lestee': {
		name: 'Extension de hanche au sol avec une chevillère',
		steps: [
			'À quatre pattes, attache la chevillère à une jambe.',
			'Serre le ventre, dos plat.',
			'Pousse le talon vers le plafond, genou plié.',
			'Redescends lentement, puis change de jambe.'
		],
		breathing: EFFORT,
		mistakes: ['Creuser le dos', 'Donner un élan à la jambe']
	},
	'hanche-appui-lestee': {
		name: 'Jambe en arrière avec appui et chevillère',
		steps: [
			'Debout face à un plan de travail, attache une chevillère.',
			'Pose les deux mains sur l’appui.',
			'Recule la jambe tendue, sans pencher le buste.',
			'Reviens lentement, puis change de jambe.'
		],
		breathing: EFFORT,
		mistakes: ['Cambrer pour monter plus haut', 'Lâcher l’appui']
	},
	'flexion-jambe-lestee': {
		name: 'Flexion de jambe debout avec une chevillère',
		steps: [
			'Debout derrière une chaise stable, tiens le dossier.',
			'Attache la chevillère et garde les genoux côte à côte.',
			'Monte le talon vers la fesse.',
			'Redescends en trois secondes, puis change de jambe.'
		],
		breathing: EFFORT,
		mistakes: ['Avancer le genou', 'Se pencher sur la chaise']
	},
	'marche-assise-lestee': {
		name: 'Marche assise avec chevillères',
		steps: [
			'Assis au milieu de la chaise, une chevillère à chaque jambe.',
			'Tiens-toi grand, sans t’appuyer au dossier.',
			'Monte un genou, repose le pied sans bruit.',
			'Continue avec l’autre jambe, au même rythme.'
		],
		breathing: EVEN,
		mistakes: ['Se pencher en arrière', 'Laisser tomber le pied']
	},
	'serrage-balle': {
		name: 'Serrage de la balle',
		steps: [
			'Assis, avant-bras posé sur la cuisse, balle dans la main.',
			'Serre la balle avec tous les doigts, pouce compris.',
			'Tiens deux secondes, sans bloquer ton souffle.',
			'Relâche complètement, puis change de main.'
		],
		breathing: EFFORT,
		mistakes: ['Serrer jusqu’à la douleur', 'Monter l’épaule']
	},
	'massage-pied-balle': {
		name: 'Massage du pied avec une balle',
		steps: [
			'Assis, pose la balle sous la voûte d’un pied nu.',
			'Fais-la rouler du talon vers les orteils, sans te presser.',
			'Appuie un peu plus là où c’est agréable.',
			'Change de pied à la moitié du temps.'
		],
		breathing: CALM,
		mistakes: ['Appuyer jusqu’à la douleur', 'Le faire debout, sans se tenir']
	},
	'massage-dos-balle': {
		name: 'Massage du haut du dos contre un mur',
		steps: [
			'Dos au mur, place la balle à côté de la colonne, jamais dessus.',
			'Avance les pieds et appuie-toi doucement sur la balle.',
			'Plie et tends un peu les genoux pour la faire rouler.',
			'Change de côté à la moitié du temps.'
		],
		breathing: CALM,
		mistakes: ['Rouler sur la colonne ou sur le cou', 'Appuyer jusqu’à la douleur']
	},
	'balle-des-yeux': {
		name: 'Équilibre, balle suivie des yeux',
		steps: [
			'Debout à côté d’un appui, un pied juste devant l’autre.',
			'Pose une main sur l’appui et prends la balle dans l’autre.',
			'Monte la balle lentement et suis-la des yeux et de la tête.',
			'Redescends-la, toujours sans la quitter du regard.'
		],
		breathing: CALM,
		mistakes: ['Bouger la tête trop vite', 'Lâcher l’appui en cas de vertige']
	},
	'echelle-un-pied': {
		name: 'Échelle au sol, un pied par case',
		steps: [
			'Place-toi au bout de l’échelle, regard devant.',
			'Pose un seul pied par case, sur l’avant du pied.',
			'Balance les bras au rythme des pas.',
			'Au bout, reviens en marchant et recommence.'
		],
		breathing: EVEN,
		mistakes: ['Regarder ses pieds tout le temps', 'Poser le pied sur le ruban']
	},
	'echelle-genoux': {
		name: 'Échelle au sol, montées de genoux',
		steps: [
			'Place-toi au bout de l’échelle, buste droit.',
			'Avance en montant les genoux à hauteur de hanche.',
			'Pose les deux pieds dans chaque case, l’un après l’autre.',
			'Au bout, reviens en marchant et recommence.'
		],
		breathing: EVEN,
		mistakes: ['Se pencher en arrière', 'Retomber sur les talons']
	},
	'echelle-cote': {
		name: 'Échelle au sol, pas de côté',
		steps: [
			'Place-toi de côté, au bout de l’échelle, genoux souples.',
			'Pose le premier pied dans la case, puis l’autre à côté.',
			'Avance de case en case, buste face à toi.',
			'Repars dans l’autre sens au bout de l’échelle.'
		],
		breathing: EVEN,
		mistakes: ['Croiser les pieds', 'Sauter au lieu de glisser d’une case à l’autre']
	},
	'echelle-croisee': {
		name: 'Échelle au sol, pas croisés',
		steps: [
			'Place-toi de côté, au bout de l’échelle.',
			'Croise un pied devant l’autre pour entrer dans la case.',
			'Décroise dans la case suivante, sans te presser.',
			'Accélère seulement quand le geste est sûr.'
		],
		breathing: EVEN,
		mistakes: ['Aller vite avant de connaître le pas', 'Tourner tout le corps']
	},
	'echelle-dedans-dehors': {
		name: 'Échelle au sol, dedans dehors',
		steps: [
			'Debout, les deux pieds dans une case.',
			'Sors un pied à gauche, puis l’autre à droite.',
			'Rentre le premier pied, puis le second.',
			'Continue au même rythme, ou avance d’une case à chaque tour.'
		],
		breathing: EVEN,
		mistakes: ['Garder les jambes raides', 'Poser le pied sur le ruban']
	},
	'obstacles-genoux': {
		name: 'Passage d’obstacle, genou haut',
		steps: [
			'Debout à côté d’un appui, un petit obstacle devant toi.',
			'Monte le genou et passe le pied au-dessus.',
			'Pose le talon, puis tout le pied.',
			'Fais suivre l’autre pied, puis reviens de la même façon.'
		],
		breathing: CALM,
		mistakes: ['Passer le pied sur le côté', 'Regarder seulement par terre']
	},
	'obstacles-cote': {
		name: 'Passage d’obstacle sur le côté',
		steps: [
			'Debout, l’obstacle juste à côté de ton pied.',
			'Monte le genou et passe un pied de l’autre côté.',
			'Fais suivre l’autre pied, genou haut aussi.',
			'Reviens dans l’autre sens, sans toucher l’obstacle.'
		],
		breathing: EVEN,
		mistakes: ['Croiser les pieds', 'Pencher le buste pour passer']
	},
	'obstacles-saut': {
		name: 'Saut par-dessus un petit obstacle',
		steps: [
			'Debout devant l’obstacle, pieds à la largeur du bassin.',
			'Plie les genoux et lance les bras vers l’avant.',
			'Saute par-dessus et retombe sur tout le pied, genoux pliés.',
			'Tiens la réception, puis reviens en marchant.'
		],
		breathing: EFFORT,
		mistakes: ['Retomber jambes tendues', 'Laisser les genoux rentrer vers l’intérieur']
	},
	'pieds-ligne-carre': {
		name: 'Pieds en ligne sur une serviette pliée',
		steps: [
			'Pose la serviette pliée à côté d’un appui solide.',
			'Monte dessus en te tenant, un pied juste devant l’autre.',
			'Tiens la position, une main sur l’appui.',
			'Change le pied de devant à la moitié du temps.'
		],
		breathing: CALM,
		mistakes: ['Fixer ses pieds', 'S’éloigner de l’appui']
	},
	'une-jambe-carre': {
		name: 'Une jambe sur une serviette pliée',
		steps: [
			'Pose la serviette pliée à côté d’un appui solide.',
			'Monte dessus en te tenant.',
			'Décolle un pied de quelques centimètres, une main sur l’appui.',
			'Repose le pied, puis change de jambe.'
		],
		breathing: CALM,
		mistakes: ['Bloquer le genou en arrière', 'Lâcher l’appui trop tôt']
	},
	'genou-leve-carre': {
		name: 'Genou levé sur une serviette pliée',
		steps: [
			'Monte sur la serviette pliée, une main sur l’appui.',
			'Monte un genou jusqu’à la hauteur de la hanche.',
			'Tiens, bassin droit et regard devant.',
			'Redescends lentement, puis change de jambe.'
		],
		breathing: CALM,
		mistakes: ['S’écrouler sur la hanche d’appui', 'Se pencher vers l’appui']
	},
	'mini-squat-carre': {
		name: 'Mini-squat sur une serviette pliée',
		steps: [
			'Monte sur la serviette pliée, face à un plan de travail.',
			'Pose les deux mains sur l’appui.',
			'Plie un peu les genoux, fesses en arrière.',
			'Remonte lentement, tout le pied au sol.'
		],
		breathing: LOWER,
		mistakes: ['Se balancer sur les orteils', 'Descendre trop bas']
	},
	'ischios-sangle': {
		name: 'Étirement des ischios avec une sangle',
		steps: [
			'Allongé, passe la sangle sous un pied et tiens les deux bouts.',
			'Tends la jambe vers le plafond, genou un peu souple.',
			'Rapproche-la doucement en tirant sur la sangle.',
			'Tiens, épaules au sol, puis change de jambe.'
		],
		breathing: CALM,
		mistakes: ['Tirer par à-coups', 'Décoller la tête et les épaules']
	},
	'quadriceps-sangle': {
		name: 'Étirement de la cuisse avec une sangle',
		steps: [
			'Allongé sur le ventre, passe la sangle autour d’un pied.',
			'Plie le genou et tiens les bouts d’une main.',
			'Tire doucement le talon vers la fesse.',
			'Tiens, bassin au sol, puis change de jambe.'
		],
		breathing: CALM,
		mistakes: ['Décoller le bassin', 'Forcer sur le genou']
	},
	'mollets-sangle': {
		name: 'Étirement des mollets avec une sangle',
		steps: [
			'Assis au sol, jambes devant toi, sangle sous l’avant des pieds.',
			'Tiens-toi grand, genoux un peu souples.',
			'Tire la sangle pour ramener les orteils vers toi.',
			'Tiens sans à-coup, puis relâche lentement.'
		],
		breathing: CALM,
		mistakes: ['Arrondir le dos', 'Tirer avec les épaules hautes']
	},
	'triangle-brique': {
		name: 'Triangle, main sur une brique',
		steps: [
			'Écarte les pieds, brique debout contre le pied avant.',
			'Tends les bras à l’horizontale.',
			'Penche-toi sur le côté et pose la main sur la brique.',
			'Ouvre la poitrine, tiens, puis change de côté.'
		],
		breathing: CALM,
		mistakes: ['Mettre tout son poids sur la brique', 'Pencher le buste en avant']
	},
	'pince-brique': {
		name: 'Pince debout, mains sur une brique',
		steps: [
			'Debout, brique posée devant tes pieds.',
			'Plie un peu les genoux et penche-toi à partir des hanches.',
			'Pose les mains sur la brique, nuque relâchée.',
			'Tiens, puis remonte lentement.'
		],
		breathing: CALM,
		mistakes: ['Tendre les genoux de force', 'Remonter d’un coup']
	},
	'pont-brique': {
		name: 'Pont posé sur une brique',
		steps: [
			'Allongé, genoux pliés, monte un peu le bassin.',
			'Glisse la brique à plat sous l’os plat en bas du dos.',
			'Pose le bassin dessus et relâche les fesses.',
			'Pour finir, monte le bassin, retire la brique, puis redescends.'
		],
		breathing: CALM,
		mistakes: ['Placer la brique sous la taille', 'Tourner la tête pendant la pose']
	},
	'enroule-poignets': {
		name: 'Enrouleur de poignets',
		steps: [
			'Debout, tiens le bâton devant toi, bouteille en bas.',
			'Tourne le bâton d’une main puis de l’autre pour la monter.',
			'Redescends-la de la même façon, en freinant.',
			'Pose la bouteille au sol pour te reposer.'
		],
		breathing: EVEN,
		mistakes: ['Laisser la corde se dérouler d’un coup', 'Monter les épaules']
	}
};
