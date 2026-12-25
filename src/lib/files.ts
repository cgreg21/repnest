import { isIos } from '#lib/state/install.svelte.ts';

/**
 * Remet un fichier à la personne, sans aucun envoi. Sur iPhone, une application installée ne
 * télécharge pas de façon fiable : la feuille de partage permet de l'enregistrer dans Fichiers.
 * Renvoie faux si la personne a refermé cette feuille.
 */
export async function saveFile(name: string, type: string, content: string): Promise<boolean> {
	const file = new File([content], name, { type });
	if (isIos && navigator.canShare?.({ files: [file] })) {
		try {
			await navigator.share({ files: [file] });
			return true;
		} catch (error) {
			if (error instanceof DOMException && error.name === 'AbortError') return false;
			// Partage refusé par le système : on tente le téléchargement.
		}
	}
	const url = URL.createObjectURL(file);
	const link = document.createElement('a');
	link.href = url;
	link.download = name;
	link.click();
	setTimeout(() => URL.revokeObjectURL(url), 60_000);
	return true;
}
