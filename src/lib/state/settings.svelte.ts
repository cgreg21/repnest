import { db } from '#lib/db/index.ts';
import { i18n } from '#lib/i18n/index.svelte.ts';
import type { Language } from '#lib/languages.ts';
import type { Palette } from '#lib/palettes.ts';
import type { UnitChoice } from '#lib/units.ts';

export type Theme = 'auto' | 'light' | 'dark';

/** « simple » : l'essentiel pour s'entraîner. « avance » : tout. */
export type Display = 'simple' | 'avance';

export interface Settings {
	display: Display;
	language: Language;
	units: UnitChoice;
	theme: Theme;
	palette: Palette;
	sound: boolean;
	vibration: boolean;
	/** Consignes lues à voix haute pendant la séance. */
	voice: boolean;
	/** Sans choix : comme le téléphone. */
	contrast: boolean | 'auto';
	/** Minuteur et répétitions en très grand. */
	large: boolean;
	/** Heure des séances exportées vers l'agenda. */
	calendarTime: string;
	/** Jour de la dernière sauvegarde, et du dernier « plus tard ». Vide : jamais. */
	backedUpOn: string;
	backupLaterOn: string;
}

const defaults: Settings = { display: 'simple', language: 'auto', units: 'auto', theme: 'dark', palette: 'turquoise', sound: true, vibration: true, voice: false, contrast: 'auto', large: false, calendarTime: '18:00', backedUpOn: '', backupLaterOn: '' };
const current = $state<Settings>({ ...defaults });
let loading: Promise<void> | undefined;

const strong = (contrast: Settings['contrast']) => (contrast === 'auto' ? matchMedia('(prefers-contrast: more)').matches : contrast);

/** Thème, palette et contraste choisis, posés sur la page. Les silhouettes les suivent. */
export function applyTheme({ theme, palette, contrast }: Readonly<Settings> = current) {
	const dark =
		theme === 'dark' || (theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
	const root = document.documentElement;
	Object.assign(root.dataset, { theme: dark ? 'dark' : 'light', palette });
	root.toggleAttribute('data-contrast', strong(contrast));
	// Barre d'état du téléphone : même couleur que le fond.
	document.querySelector('meta[name=theme-color]')?.setAttribute('content', getComputedStyle(root).backgroundColor);
	try {
		// Copies lues par static/theme.js avant l'ouverture d'IndexedDB.
		localStorage.setItem('theme', theme);
		localStorage.setItem('palette', palette);
		localStorage.setItem('contrast', String(contrast));
	} catch {
		// Stockage bloqué : le thème reste valable pour cette visite.
	}
}

export const settings = {
	get value(): Readonly<Settings> {
		return current;
	},
	/** Contraste renforcé, choisi ici ou dans les réglages du téléphone. */
	get contrast(): boolean {
		return strong(current.contrast);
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
			if (key === 'theme' || key === 'palette' || key === 'contrast') applyTheme();
			if (key === 'language') i18n.choose(current.language);
		}
	}
};
