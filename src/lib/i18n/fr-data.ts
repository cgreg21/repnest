import type { BackupRefusal } from '../engine/backup.ts';

const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count > 1 ? many : one}`;
const refusals: Record<BackupRefusal, string> = {
	autre: 'Ce fichier n’est pas une sauvegarde de RepNest.',
	recente: 'Cette sauvegarde vient d’une version plus récente. Mets l’application à jour, puis réessaie.',
	abimee: 'Ce fichier est incomplet ou a été modifié. Essaie une autre sauvegarde.'
};
/** Sauvegarde, effacement et agenda. */
export const frData = {
	palette: 'Couleurs',
	paletteText: 'Les silhouettes changent aussi.',
	palettes: { turquoise: 'Turquoise', bleu: 'Bleu', indigo: 'Indigo', violet: 'Violet', fuchsia: 'Fuchsia', rose: 'Rose', cerise: 'Cerise', cuivre: 'Cuivre', orange: 'Orange', jaune: 'Jaune', citron: 'Citron', vert: 'Vert', menthe: 'Menthe', argent: 'Argent' },
	preview: 'Aperçu des couleurs sur une silhouette',
	dataLocal:
		'Tout reste sur cet appareil. Effacer les données du navigateur supprime aussi ton historique.',
	persisted: 'Stockage protégé : le navigateur ne l’effacera pas de lui-même.',
	notPersisted: 'Stockage non protégé : le navigateur peut l’effacer s’il manque de place.',
	persist: 'Protéger le stockage',
	persistRefused:
		'Le navigateur a refusé pour l’instant. Installe l’application, puis réessaie.',
	refusals,
	backup: 'Sauvegarde',
	text: 'Un fichier avec tes profils, ton programme et ton historique. Lui seul peut tout récupérer si les données du navigateur sont effacées.',
	private: 'Il contient tes réponses de santé et n’est pas chiffré : range-le dans un endroit à toi.',
	last: (day: string) => `Dernière sauvegarde : ${day}.`,
	never: 'Aucune sauvegarde pour l’instant.',
	save: 'Sauvegarder',
	saved: 'Fichier de sauvegarde créé.',
	failed: 'La sauvegarde n’a pas pu être créée. Réessaie.',
	restore: 'Restaurer un fichier',
	restoreTitle: 'Remplacer tes données ?',
	restoreFrom: (day: string) => `Sauvegarde du ${day} :`,
	contents: (profiles: number, sessions: number, minis: number) =>
		[plural(profiles, 'profil'), plural(sessions, 'séance faite', 'séances faites'), plural(minis, 'mini-séance')],
	restoreText: 'Tout ce qui est sur ce téléphone sera remplacé. Ce que tu as fait depuis cette sauvegarde sera perdu.',
	saveFirst: 'Sauvegarder d’abord',
	replace: 'Remplacer',
	restoreFailed: 'La restauration a échoué. Tes données n’ont pas changé.',
	cancel: 'Annuler',
	close: 'Fermer',
	erase: 'Tout effacer',
	eraseTitle: 'Effacer toute l’application ?',
	eraseText: 'Tous les profils, programmes et historiques de ce téléphone seront supprimés. Sans sauvegarde, c’est définitif.',
	reminder: {
		title: 'Pense à sauvegarder',
		text: 'Ton historique existe seulement sur ce téléphone. Un fichier par mois suffit pour ne rien perdre.',
		later: 'Plus tard'
	},
	calendar: {
		open: 'Ajouter à mon agenda',
		title: 'Tes séances dans l’agenda',
		text: 'L’application ne peut pas t’envoyer de rappel quand elle est fermée. Ton agenda, si.',
		period: 'Période',
		month: '4 semaines',
		all: 'Tout',
		time: 'Heure des séances',
		reminder: 'Rappel',
		reminders: { none: 'Aucun', short: '30 min avant', long: '2 h avant' },
		event: 'Séance de sport',
		private: 'Seuls le titre « Séance de sport », la date et la durée y figurent.',
		again: 'Si tu déplaces une séance, refais l’ajout.',
		create: (count: number) => `Créer le fichier (${plural(count, 'séance')})`,
		created: 'Fichier créé. Ouvre-le pour ajouter tes séances.',
		none: 'Aucune séance à venir sur cette période.'
	}
};
export type DataMessages = typeof frData;
