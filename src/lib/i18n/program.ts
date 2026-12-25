import { frProgram, type ProgramMessages } from './fr-program.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, ProgramMessages> = { fr: frProgram };
/** Textes du programme dans la langue choisie. */
export const programText = (): ProgramMessages => texts[i18n.locale];
