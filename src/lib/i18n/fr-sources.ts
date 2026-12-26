import type { ReferenceId, SourceGroup } from '../data/sources.ts';

/** Titre simple, et ce que la source apporte à l’application. */
const references: Record<ReferenceId, { title: string; text: string }> = {
	assis: {
		title: 'Exercices assis',
		text: 'Des gestes simples à faire sur une chaise. Ils ont guidé les exercices assis de l’application.'
	},
	epaules: {
		title: 'Épaules en fauteuil roulant',
		text: 'Un programme pour étirer et renforcer les épaules, très sollicitées quand on pousse un fauteuil.'
	},
	amputation: {
		title: 'Exercices après une amputation de la jambe',
		text: 'Une fiche de kinésithérapeutes : garder la hanche souple et forte, avec ou sans prothèse.'
	},
	bras: {
		title: 'Rééducation après une amputation du bras',
		text: 'Pourquoi ménager le bras valide, qui fait tout le travail, et renforcer aussi le dos et le ventre.'
	},
	otago: {
		title: 'Programme d’équilibre Otago',
		text: 'Un programme pour prévenir les chutes : d’abord avec un appui, puis sans. L’application suit cette progression.'
	},
	pompes: {
		title: 'Position des mains pendant les pompes',
		text: 'Mesure des muscles sur 40 personnes : mains serrées, la poitrine et les triceps travaillent plus que mains écartées.'
	},
	hanches: {
		title: 'Exercices pour les fessiers',
		text: 'Comparaison de 18 exercices. Elle a servi à classer la coquille, les planches latérales et les gestes sur une jambe.'
	},
	abdos: {
		title: 'Exercices courants pour les abdominaux',
		text: 'Mesure des muscles du ventre et des hanches. Le crunch fait fortement travailler les abdominaux.'
	},
	'crunch-inverse': {
		title: 'Exercices classiques et originaux pour les abdominaux',
		text: 'Une autre comparaison, dont le crunch inversé et des gestes moins connus.'
	},
	'bas-ventre': {
		title: 'Haut et bas des abdominaux',
		text: 'Les études ne sont pas d’accord sur ce point. L’application ne promet donc pas de cibler le bas du ventre.'
	},
	'dos-menage': {
		title: 'Renforcer le ventre en ménageant le dos',
		text: 'Les travaux du chercheur Stuart McGill, à l’origine du petit crunch avec les mains sous le dos.'
	},
	visage: {
		title: 'Tirage vers le visage',
		text: 'La fiche du mouvement, pour vérifier les muscles : l’arrière des épaules et le haut du dos.'
	},
	pullover: {
		title: 'Pullover',
		text: 'Une présentation du mouvement : il fait travailler la poitrine avant le dos.'
	},
	elliptique: {
		title: 'Articulations sur un vélo elliptique',
		text: 'Peu de chocs, mais les genoux et l’avant des cuisses travaillent plus qu’à la marche.'
	},
	etirements: {
		title: 'Nouvelles recommandations sur les étirements',
		text: 'Le résumé d’un accord entre experts : combien de temps tenir, et combien de fois.'
	},
	'limites-etirements': {
		title: 'Ce que les étirements ne font pas',
		text: 'Le même accord les déconseille pour éviter les blessures ou mieux récupérer. L’application ne le promet pas.'
	},
	duo: {
		title: 'Exercices à deux au poids du corps',
		text: 'La planche et tape dans la main, la brouette, le levé de jambes, et le conseil de choisir une personne de force proche.'
	},
	'duo-force': {
		title: 'Musculation à deux',
		text: 'La chaise dos à dos, la planche avec tape dans la main et la brouette.'
	},
	'etirement-aide': {
		title: 'Se faire aider pour s’étirer',
		text: 'Parler tout au long de l’étirement, et n’aller que quelques degrés plus loin.'
	},
	nordique: {
		title: 'Flexion nordique et blessures',
		text: 'Chez des sportifs, cet exercice a réduit jusqu’à 51 % les blessures à l’arrière de la cuisse.'
	},
	yoga: {
		title: 'Construire une séance de yoga',
		text: 'L’ordre des postures : mise en route, debout, au sol, puis détente.'
	},
	force: {
		title: 'Musculation : combien de séries et de séances',
		text: 'La synthèse la plus récente : séances par semaine, séries par muscle et répétitions gardées en réserve.'
	},
	progression: {
		title: 'Augmenter les charges',
		text: 'De combien monter le poids, et à quel moment.'
	},
	charges: {
		title: 'Poids de départ',
		text: 'Ce que soulèvent des pratiquants volontaires, selon leur sexe, leur poids et leur âge. L’appli propose moins.'
	},
	repetitions: {
		title: 'Du poids maximal au poids d’une série',
		text: 'La formule d’Epley, qui estime le poids à prendre selon le nombre de répétitions.'
	},
	repos: {
		title: 'Repos entre les séries',
		text: 'Pour développer un muscle, plus de 60 secondes de repos valent mieux ; au-delà de 90, le gain est peu visible.'
	},
	allegees: {
		title: 'Semaines allégées',
		text: 'L’avis d’experts sur ces semaines plus légères : à quel rythme, et comment réduire le travail.'
	},
	arret: {
		title: 'Effets d’un arrêt de l’entraînement',
		text: 'Ce que l’on perd en force et en muscle après une pause. Utile pour bien reprendre.'
	},
	oms: {
		title: 'Activité physique : les recommandations mondiales',
		text: 'Combien bouger chaque semaine à chaque âge, y compris en situation de handicap.'
	},
	marche: {
		title: 'Marcher 5 minutes toutes les 30 minutes',
		text: 'Le conseil affiché avec les mini-séances, pour qui reste longtemps assis.'
	},
	portee: {
		title: 'Test d’équilibre assis',
		text: 'Un test fiable, mais écarté du bilan : fait sans aide, il peut faire tomber du fauteuil.'
	},
	'has-guide': {
		title: 'Activité physique et santé : le guide des médecins',
		text: 'La base du questionnaire : quand demander un avis médical, et les signes qui doivent faire arrêter.'
	},
	urgence: {
		title: 'Infarctus et arrêt cardiaque : réagir',
		text: 'Appeler les secours tout de suite, et quoi leur dire. Page française : elle cite le 15 et le 112.'
	},
	'has-hta': {
		title: 'Hypertension',
		text: 'Les précautions quand la tension est élevée : souffle, intensité et limites à ne pas dépasser.'
	},
	'has-asthme': {
		title: 'Asthme',
		text: 'L’échauffement, le traitement de crise à portée de main et les conditions à éviter.'
	},
	'has-diabete': {
		title: 'Diabète de type 2',
		text: 'Surveiller sa glycémie et ses pieds, et éviter l’hypoglycémie.'
	},
	'has-surpoids': {
		title: 'Surpoids et obésité',
		text: 'Allonger d’abord la durée, puis monter l’intensité, avec peu de chocs.'
	},
	'has-lombalgie': {
		title: 'Mal de dos',
		text: 'Rester actif aide à guérir. La source des signes qui demandent une consultation rapide.'
	},
	'has-arthrose': {
		title: 'Arthrose',
		text: 'Bouger protège l’articulation, sauf pendant une poussée, où elle doit se reposer.'
	},
	bjsm: {
		title: 'Ostéoporose',
		text: 'L’accord d’experts britanniques : renforcement et équilibre oui, dos arrondi sous charge non.'
	},
	'yoga-os': {
		title: 'Yoga et vertèbres fragiles',
		text: 'Pourquoi certaines postures sont écartées en cas d’ostéoporose : flexions, extensions et torsions fortes.'
	},
	'has-grossesse': {
		title: 'Grossesse et après l’accouchement',
		text: 'Quels efforts garder, lesquels éviter, et les signes qui doivent faire arrêter.'
	},
	csep: {
		title: 'La première année après l’accouchement',
		text: 'Les recommandations canadiennes pour reprendre l’activité petit à petit.'
	},
	'has-ado': {
		title: 'Enfants et adolescents',
		text: 'Pourquoi l’application ne propose pas de charges avant 16 ans.'
	},
	'has-chutes': {
		title: 'Personnes âgées à risque de chute',
		text: 'Pourquoi l’équilibre est travaillé à chaque séance dès 65 ans, avec un appui tout près.'
	},
	'chiens-chutes': {
		title: 'Chutes en promenant un chien',
		text: 'Des fractures plus fréquentes après 65 ans. D’où les consignes sur la laisse.'
	},
	moelle: {
		title: 'Lésion de la moelle épinière',
		text: 'Les recommandations internationales : combien de cardio et de renforcement chaque semaine.'
	},
	avc: {
		title: 'Activité physique après un AVC',
		text: 'Le guide des médecins : bénéfices, précautions et choix des exercices.'
	},
	'avc-chronique': {
		title: 'Rééducation longtemps après un AVC',
		text: 'Pourquoi continuer à faire travailler le côté faible, même des mois après.'
	},
	'avc-epaule': {
		title: 'Épaule douloureuse après un AVC',
		text: 'Ne jamais tirer sur le bras faible, ni le lever trop haut sans contrôle.'
	},
	ansur: {
		title: 'Mesures du corps humain',
		text: 'Les mesures d’environ 6 000 personnes. Elles ont servi à vérifier les proportions des silhouettes.'
	},
	opensim: {
		title: 'Modèle du squelette et des muscles',
		text: 'Un modèle de recherche. Il a servi à placer les attaches des muscles autour de la hanche.'
	},
	'grand-fessier': {
		title: 'Le grand fessier',
		text: 'Une description du muscle : où il s’attache et à quoi il sert.'
	},
	'moyen-fessier': {
		title: 'Le moyen fessier',
		text: 'Une description du muscle qui tient le bassin droit quand on marche.'
	}
};
const groups: Record<SourceGroup, string> = { exercices: 'Exercices', programme: 'Programme', sante: 'Santé et sécurité', silhouettes: 'Silhouettes' };

export const frSources = {
	references,
	groups,
	title: 'Sources',
	open: 'Voir les sources',
	intro: 'Études, guides et recommandations derrière les exercices et le programme.',
	lead: 'Ce qui a servi à choisir les exercices, à doser le programme et à écrire les règles de santé.',
	online: 'Les pages s’ouvrent dans le navigateur, en français ou en anglais. Il faut une connexion.',
	limits: {
		title: 'Sans source directe',
		text: [
			'Les consignes de chaque exercice ont été écrites pour l’application : ils n’ont pas chacun leur étude.',
			'Quand aucune source ne tranchait, le choix le plus prudent a été retenu, surtout pour les articulations fragiles et les aides pour marcher.',
			'Aucun professionnel de santé ou du sport n’a encore relu l’ensemble.'
		]
	}
};
export type SourcesMessages = typeof frSources;
