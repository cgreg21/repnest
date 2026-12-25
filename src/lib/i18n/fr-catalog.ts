import type { Category, Pattern, Prop } from '../data/types.ts';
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
	mobilite: 'Mobilité'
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
	mobilite: 'Mobilité'
};
const props: Record<Prop, string> = {
	tapis: 'Tapis ou serviette épaisse, conseillé',
	chaise: 'Chaise stable',
	mur: 'Mur',
	marche: 'Marche ou caisse stable',
	bureau: 'Bureau stable',
	serviette: 'Serviette',
	sac: 'Sac à dos',
	support: 'Banc ou chaise bien calée'
};
const levels: Record<Level, string> = { 1: 'Débutant', 2: 'Intermédiaire', 3: 'Avancé' };

/** Textes du catalogue, chargés seulement par les pages qui affichent des exercices. */
export const frCatalog = {
	exercises,
	muscles,
	categories,
	patterns,
	props,
	levels,
	lead: 'Choisis un exercice pour voir le mouvement et les consignes.',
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
