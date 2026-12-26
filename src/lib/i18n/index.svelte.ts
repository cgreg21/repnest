import { pickLocale, regionOf, type Language, type Locale } from '../languages.ts';
import { en } from './en.ts';
import { es } from './es.ts';
import { fr, type Messages } from './fr.ts';

export type { Locale };
export const locales: Record<Locale, Messages> = { fr, en, es };

/** Hors du navigateur (tests, scripts), les textes sont en français. */
const browser = typeof document !== 'undefined';
const preferred = (): readonly string[] => (browser ? navigator.languages : ['fr']);
function remembered(): string | null {
	try {
		return browser ? localStorage.getItem('language') : null;
	} catch {
		return null;
	}
}

let locale = $state<Locale>('fr');
let region = $state('fr');

function use(language: unknown) {
	locale = pickLocale(language, preferred());
	region = regionOf(locale, preferred());
	if (browser) document.documentElement.lang = locale;
}
// La copie du réglage évite d'afficher une autre langue pendant l'ouverture d'IndexedDB.
use(remembered());

export const i18n = {
	get t(): Messages {
		return locales[locale];
	},
	get locale() {
		return locale;
	},
	/** Pour les dates : « en-GB » et « en-US » ne les écrivent pas pareil. */
	get region() {
		return region;
	},
	/** Change la langue tout de suite, et la garde pour la prochaine ouverture. */
	choose(language: Language) {
		use(language);
		try {
			localStorage.setItem('language', language);
		} catch {
			// Stockage bloqué : la langue reste valable pour cette visite.
		}
	}
};
