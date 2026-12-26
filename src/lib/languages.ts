/** Langues de l'application, chacune écrite dans sa propre langue. */
export const LANGUAGES = { fr: 'Français', en: 'English', es: 'Español' } as const;
export type Locale = keyof typeof LANGUAGES;
export const LOCALES = Object.keys(LANGUAGES) as Locale[];
/** « auto » : celle du téléphone. */
export type Language = 'auto' | Locale;
export const LANGUAGE_CHOICES = ['auto', ...LOCALES] as const satisfies readonly Language[];

/** « es-MX » donne « es ». */
const base = (tag: string) => tag.toLowerCase().split('-')[0]!;

/** Première langue du téléphone que l'application connaît. Aucune : l'anglais, le plus répandu. */
export const pickLocale = (language: unknown, preferred: readonly string[]): Locale =>
	LOCALES.find((locale) => locale === language) ??
	preferred.map(base).map((tag) => LOCALES.find((locale) => locale === tag)).find((locale) => locale !== undefined) ??
	'en';

/** Variante régionale du téléphone, pour écrire les dates comme la personne en a l'habitude. */
export const regionOf = (locale: Locale, preferred: readonly string[]): string =>
	preferred.find((tag) => base(tag) === locale) ?? locale;
