import { fr, type Messages } from './fr.ts';

export const locales = { fr } satisfies Record<string, Messages>;
export type Locale = keyof typeof locales;

let locale = $state<Locale>('fr');

export const i18n = {
	get t(): Messages {
		return locales[locale];
	},
	get locale() {
		return locale;
	},
	set locale(value: Locale) {
		locale = value;
	}
};
