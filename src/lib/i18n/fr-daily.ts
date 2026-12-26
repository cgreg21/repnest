import type { MiniPlace } from '../engine/mini.ts';

const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count > 1 ? many : one}`;
const miniPlaces: Record<MiniPlace, { name: string; text: string }> = {
	maison: { name: 'Maison', text: 'Sans matériel et sans bruit.' },
	travail: { name: 'Travail', text: 'Assis ou debout près du bureau, en tenue de ville.' }
};

/** Textes de l'accueil et des mini-séances, séparés de ceux de la séance guidée. */
export const frDaily = {
	idle: {
		none: 'Aucune séance en cours.',
		open: 'Commencer la séance',
		resume: 'Reprendre la séance',
		resumeTitle: 'Séance en cours',
		resumeText: (item: number, total: number) => `Exercice ${item} sur ${total}`,
		left: (minutes: number) => `environ ${minutes} min restantes`,
		busy: 'Une autre séance est en cours. Termine-la d’abord.',
		offline: 'Faite sans l’application ?'
	},
	daily: {
		title: 'Mini-séance du jour',
		text: 'Quelques minutes pour bouger, même un jour de repos.',
		why: 'Au travail, lève-toi aussi souvent que possible : l’Anses conseille de marcher 5 minutes toutes les 30 minutes.',
		place: 'Où es-tu ?',
		places: miniPlaces,
		time: 'Combien de temps ?',
		minutes: (count: number) => `${count} min`,
		start: 'Commencer',
		other: 'Autre proposition',
		open: 'Choisir ma mini-séance',
		done: 'Déjà faite aujourd’hui. Tu peux en refaire une.',
		none: 'Aucun exercice discret ne convient à ta situation. Essaie l’autre lieu.',
		listLabel: 'Exercices de la mini-séance'
	},
	yoga: {
		title: 'Séances guidées',
		text: 'Yoga, souplesse, renfo et cardio, prêts à suivre de 10 à 30 minutes.',
		open: 'Choisir une séance'
	},
	week: {
		title: 'Ta semaine',
		sessions: (done: number, total: number) => `${done} sur ${plural(total, 'séance')}`,
		streak: (days: number) => `${plural(days, 'jour actif', 'jours actifs')} d’affilée`,
		active: 'actif',
		days: ['L', 'M', 'M', 'J', 'V', 'S', 'D']
	}
};
export type DailyMessages = typeof frDaily;
