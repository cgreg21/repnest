import type { Day } from '../engine/types.ts';
import { frProgram, type ProgramMessages } from './fr-program.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, ProgramMessages> = { fr: frProgram };
/** Textes du programme dans la langue choisie. */
export const programText = (): ProgramMessages => texts[i18n.locale];

const STYLES = {
	long: { weekday: 'long', day: 'numeric', month: 'long' },
	short: { weekday: 'short', day: 'numeric', month: 'short' },
	day: { day: 'numeric', month: 'short' }
} as const satisfies Record<string, Intl.DateTimeFormatOptions>;
/** Le jour est déjà local : on l'affiche tel quel, sans décalage de fuseau. */
export const formatDay = (day: Day, style: keyof typeof STYLES = 'long') =>
	new Intl.DateTimeFormat(i18n.locale, { ...STYLES[style], timeZone: 'UTC' }).format(Date.parse(`${day}T00:00:00Z`));
