import type { Absence } from '../engine/absence.ts';
import type { Focus } from '../engine/program-types.ts';

const focuses: Record<Focus, string> = {
	corps: 'Corps entier',
	haut: 'Haut du corps',
	bas: 'Bas du corps',
	cardio: 'Cardio',
	mobilite: 'Souplesse'
};
const absences: Record<Exclude<Absence['kind'], 'aucune'>, { title: string; text: (days: number) => string; action: string }> = {
	decaler: {
		title: 'On reprend où tu en étais',
		text: (days) => `${days} jours sans séance. Décale la suite : tu ne perds rien.`,
		action: 'Décaler la suite'
	},
	alleger: {
		title: 'Reprise en douceur',
		text: (days) => `${days} jours sans séance. La suite est décalée, avec une première semaine allégée.`,
		action: 'Reprendre plus léger'
	},
	recommencer: {
		title: 'Nouveau départ ?',
		text: (days) => `${days} jours sans séance. Repartir du début est souvent plus sûr. Ton historique est gardé.`,
		action: 'Recommencer le programme'
	}
};

/**
 * Textes du programme affichés dès l'accueil. Le reste est dans `fr-program.ts`, chargé seulement par
 * les pages qui en ont besoin.
 */
export const frHome = {
	focuses,
	absences,
	program: 'Programme',
	create: 'Tes 26 semaines',
	light: 'Allégée',
	test: 'Bilan',
	minutes: (minutes: number) => `${minutes} min`,
	exercises: (count: number) => `${count} exercice${count > 1 ? 's' : ''}`,
	done: 'Faite',
	missed: 'Pas faite',
	today: {
		planned: 'Dans ton programme',
		short: 'Séances courtes',
		span: (min: number, max: number) => `${min} à ${max} min`,
		session: 'Séance du jour',
		next: 'Prochaine séance',
		missed: 'Séance à rattraper',
		done: 'Séance du jour faite. Bien joué !',
		open: 'Voir la séance',
		none: 'Ton programme de 26 semaines est prêt à être créé.',
		create: 'Créer mon programme',
		over: 'Programme terminé. Tu peux en commencer un nouveau.',
		custom: { title: 'Mes séances', text: 'Compose ta propre séance avec les exercices que tu aimes.', open: 'Voir mes séances' }
	}
};
export type HomeMessages = typeof frHome;
