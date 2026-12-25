import type { Category, Pattern, Prop } from '../data/types.ts';
import type { Note } from '../engine/health-rules.ts';
import type { Kind } from '../state/filters.svelte.ts';
import type { Level } from '../engine/types.ts';
import type { Muscle } from '../silhouette/types.ts';
import { exercises } from './fr-exercises.ts';

const muscles: Record<Muscle, string> = {
	pectoraux: 'Pectoraux',
	dorsaux: 'Dos',
	trapezes: 'Trapèzes',
	deltoides: 'Épaules',
	biceps: 'Biceps',
	triceps: 'Triceps',
	'avant-bras': 'Avant-bras',
	abdominaux: 'Abdominaux',
	obliques: 'Obliques',
	lombaires: 'Bas du dos',
	fessiers: 'Fessiers',
	quadriceps: 'Avant des cuisses',
	ischios: 'Arrière des cuisses',
	adducteurs: 'Intérieur des cuisses',
	abducteurs: 'Extérieur des hanches',
	mollets: 'Mollets'
};
const categories: Record<Category, string> = {
	musculation: 'Musculation',
	renforcement: 'Renfo',
	cardio: 'Cardio',
	mobilite: 'Souplesse',
	equilibre: 'Équilibre'
};
const kinds: Record<Kind, string> = { ...categories, yoga: 'Yoga', assis: 'Assis' };
/** Mots que les gens tapent dans la recherche, en plus des noms. */
const words: Record<Kind, string> = {
	musculation: '',
	renforcement: 'renforcement remise en forme',
	cardio: 'souffle remise en forme',
	mobilite: 'mobilité assouplissement étirement souplesse',
	equilibre: '',
	yoga: 'yoga',
	assis: 'assis fauteuil chaise'
};
const patterns: Record<Pattern, string> = {
	pousser: 'Pousser',
	tirer: 'Tirer',
	squat: 'Squat',
	charniere: 'Charnière de hanche',
	fente: 'Fente',
	gainage: 'Gainage',
	rotation: 'Rotation',
	porter: 'Porter',
	isolation: 'Ciblé',
	cardio: 'Cardio',
	mobilite: 'Souplesse',
	equilibre: 'Équilibre'
};
const props: Record<Prop, string> = {
	tapis: 'Tapis ou serviette épaisse, conseillé',
	chaise: 'Chaise stable',
	mur: 'Mur',
	marche: 'Marche ou caisse stable',
	bureau: 'Bureau stable',
	serviette: 'Serviette',
	sac: 'Sac à dos',
	support: 'Banc ou chaise bien calée',
	appui: 'Appui solide : plan de travail ou mur'
};
const wheelchair = 'Ton fauteuil, freins serrés';
const levels: Record<Level, string> = { 1: 'Débutant', 2: 'Intermédiaire', 3: 'Avancé' };

const notes: Record<Note, string> = {
	'pas-pour-toi': 'Pas adapté à ta situation.',
	impact: 'Trop de chocs pour ta situation.',
	'sans-saut': 'Fais-le sans saut, un pied toujours au sol.',
	'dos-neutre': 'Garde le dos droit et penche-toi à partir des hanches.',
	'petit-mouvement': 'Réduis l’amplitude et reste dans la zone sans douleur.',
	'charge-legere': 'Prends une charge légère, que tu contrôles du début à la fin.',
	souffle: 'Souffle pendant l’effort, sans jamais bloquer ta respiration.',
	'effort-modere': 'Reste à un effort modéré : tu dois pouvoir parler.',
	'bras-bas': 'Ne monte pas les bras au-dessus de la zone sans douleur.',
	'coude-doux': 'Charge légère, sans verrouiller le coude.',
	'poignet-neutre': 'Garde le poignet dans l’axe de l’avant-bras.',
	'hanche-courte': 'Descends moins bas, sans pincement à la hanche.',
	'genou-court': 'Plie moins le genou.',
	coussin: 'Mets un coussin ou un tapis épais sous les genoux.',
	'cheville-courte': 'Réduis l’amplitude de la cheville.',
	'appui-proche': 'Fais-le à côté d’un mur ou d’une chaise stable.',
	court: 'Tiens moins longtemps, et respire en continu.',
	'cote-ou-assis': 'En cas de malaise sur le dos, passe sur le côté ou assis·e.',
	bouge: 'Ne reste pas immobile debout : marche entre les séries.',
	progressif: 'Échauffe-toi bien et augmente l’effort petit à petit.',
	'chien-calme': 'Seulement avec un chien calme. Tiens la laisse à la main, sans l’enrouler : s’il tire fort, lâche-la.',
	'chien-tire': 'Un chien qui tire d’un coup peut te faire tomber.',
	'garde-appui': 'Garde toujours une main sur un appui : choisis la version avec appui.',
	releve: 'Pose une chaise solide à côté, pour descendre au sol et te relever.',
	'tiens-toi': 'Tiens-toi à un appui solide et fixe, jamais seulement sur ta canne ou ton déambulateur.',
	'plutot-assis': 'Choisis plutôt une version assise.',
	jambes: 'Cet exercice demande de te servir de tes jambes.',
	freins: 'Dans ton fauteuil : freins serrés sauf pour rouler, dos droit, et ceinture si ton buste manque d’appui.',
	transfert: 'Il faut quitter ton fauteuil : freins serrés, et quelqu’un à côté si besoin.',
	'fauteuil-derriere': 'Freins serrés, ton fauteuil juste derrière toi, et quelqu’un à côté.',
	'autre-aide': 'Prévu pour les personnes qui utilisent une aide pour se déplacer.'
};

/** Textes du catalogue, chargés seulement par les pages qui affichent des exercices. */
export const frCatalog = {
	exercises,
	muscles,
	categories,
	kinds,
	words,
	patterns,
	props,
	wheelchair,
	levels,
	notes,
	lead: 'Choisis un exercice pour voir le mouvement et les consignes.',
	flows: 'Suivre une séance de yoga toute prête',
	search: 'Rechercher un exercice',
	filters: 'Filtres',
	all: 'Tous',
	allMuscles: 'Tous les muscles',
	allEquipment: 'Tout le matériel',
	noEquipment: 'Sans matériel',
	allPlaces: 'Tous les lieux',
	allLevels: 'Tous les niveaux',
	muscle: 'Muscle',
	equipment: 'Matériel',
	place: 'Lieu',
	level: 'Niveau',
	category: 'Catégorie',
	group: 'Exercices affichés',
	groups: { ok: 'Pour toi', autre: 'Autre matériel ou lieu', ecarte: 'Écartés' },
	leads: {
		ok: 'Adaptés à ta santé, ton matériel et tes lieux.',
		autre: 'Sûrs pour toi, mais il te manque le matériel ou le lieu.',
		ecarte: 'Écartés pour ta sécurité. La fiche explique pourquoi.'
	},
	count: (n: number) => (n > 1 ? `${n} exercices` : `${n} exercice`),
	none: 'Aucun exercice ne correspond. Change ou efface les filtres.',
	reset: 'Effacer les filtres',
	pullTitle: 'Tirer sans matériel',
	pull: 'Sans élastique ni barre, on ne peut pas vraiment tirer une charge. Les exercices de tirage proposés entretiennent le haut du dos, mais un élastique changerait tout.',
	back: 'Tous les exercices',
	unknown: 'Cet exercice n’existe pas.',
	motion: 'Mouvement',
	start: 'Départ',
	end: 'Arrivée',
	view: 'Vue affichée',
	side: 'Côté affiché',
	sides: { face: 'Face', dos: 'Dos' },
	mapLabel: (side: string) => `Carte des muscles, vue de ${side}`,
	targets: 'Muscles',
	primary: 'Principaux',
	secondary: 'Secondaires',
	need: 'Il te faut',
	nothing: 'Rien du tout',
	steps: 'Comment faire',
	breathing: 'Respiration',
	mistakes: 'À éviter',
	tips: 'Pour ta morphologie',
	safety: 'Pour ta santé',
	forbidden: 'Cet exercice n’est pas pour toi en ce moment',
	forbiddenText: 'Choisis plutôt une des alternatives ci-dessous.',
	variants: 'Varier',
	easier: 'Plus facile',
	harder: 'Plus difficile',
	alternatives: 'Pour le remplacer',
	noAlternative: 'Aucune alternative sûre avec ton matériel.',
	unilateral: 'Un côté après l’autre',
	young: 'Avec charge : demande à un adulte compétent de t’accompagner.',
	arrival: (name: string) => `${name}, arrivée du mouvement`,
	beginning: (name: string) => `${name}, position de départ`,
	animated: (name: string) => `${name}, mouvement complet`
};
export type CatalogMessages = typeof frCatalog;
