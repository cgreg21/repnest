import { db } from '#lib/db/index.ts';
import { i18n } from '#lib/i18n/index.svelte.ts';
import type { Language } from '#lib/languages.ts';
import type { Palette } from '#lib/palettes.ts';

export type Theme = 'auto' | 'light' | 'dark';

/** « simple » : l'essentiel pour s'entraîner. « avance » : tout. */
export type Display = 'simple' | 'avance';

export interface Settings {
	display: Display;
	language: Language;
	theme: Theme;
	palette: Palette;
	sound: boolean;
	vibration: boolean;
	/** Heure des séances exportées vers l'agenda. */
	calendarTime: string;
	/** Jour de la dernière sauvegarde, et du dernier « plus tard ». Vide : jamais. */
	backedUpOn: string;
	backupLaterOn: string;
}

const defaults: Settings = { display: 'simple', language: 'auto', theme: 'dark', palette: 'turquoise', sound: true, vibration: true, calendarTime: '18:00', backedUpOn: '', backupLaterOn: '' };
const current = $state<Settings>({ ...defaults });
let loading: Promise<void> | undefined;

/** Thème et palette choisis, posés sur la page. Les silhouettes les suivent. */
export function applyTheme({ theme, palette }: Readonly<Settings> = current) {
	const dark =
		theme === 'dark' || (theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
	const root = document.documentElement;
	Object.assign(root.dataset, { theme: dark ? 'dark' : 'light', palette });
	// Barre d'état du téléphone : même couleur que le fond.
	document.querySelector('meta[name=theme-color]')?.setAttribute('content', getComputedStyle(root).backgroundColor);
	try {
		// Copies lues par static/theme.js avant l'ouverture d'IndexedDB.
		localStorage.setItem('theme', theme);
		localStorage.setItem('palette', palette);
	} catch {
		// Stockage bloqué : le thème reste valable pour cette visite.
	}
}

export const settings = {
	get value(): Readonly<Settings> {
		return current;
	},
	/** Affichage avancé. Rien de ce qui touche à la santé ne dépend de ce réglage. */
	get advanced(): boolean {
		return current.display === 'avance';
	},
	load(): Promise<void> {
		loading ??= (async () => {
			const rows = await db.settings.bulkGet(Object.keys(defaults));
			for (const row of rows) if (row) Object.assign(current, { [row.key]: row.value });
			applyTheme();
			i18n.choose(current.language);
		})();
		return loading;
	},
	/** Enregistre, puis affiche : un réglage visible n'est jamais perdu, même si l'application se ferme. */
	async set<K extends keyof Settings>(key: K, value: Settings[K]) {
		try {
			await db.settings.put({ key, value });
		} finally {
			// Stockage plein ou bloqué : le réglage vaut au moins pour cette visite.
			current[key] = value;
			if (key === 'theme' || key === 'palette') applyTheme();
			if (key === 'language') i18n.choose(current.language);
		}
	}
};
