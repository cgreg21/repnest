/**
 * Accès à la base pour ce qui sert dès l'ouverture. Dexie pèse 30 Ko : au tout premier lancement, il
 * n'y a rien à lire, donc elle n'est chargée qu'au premier enregistrement.
 */
let opened: Promise<typeof import('./index.ts').db> | undefined;
export const database = () =>
	(opened ??= import('./index.ts').then(
		({ db }) => db,
		(error: unknown) => {
			// Réseau coupé pendant l'installation : le prochain appel réessaie.
			opened = undefined;
			throw error;
		}
	));

/** Faux seulement si rien n'a jamais été enregistré sur cet appareil. */
export async function hasData(): Promise<boolean> {
	if (opened) return true;
	try {
		return (await indexedDB.databases()).some(({ name }) => name === 'repnest');
	} catch {
		// Navigateur qui ne sait pas répondre : dans le doute, on ouvre la base.
		return true;
	}
}
/** Commence à charger la base pendant que la page se prépare. Une erreur ressortira à la lecture. */
export const warmUp = async () => {
	if (await hasData()) await database().catch(() => {});
};
