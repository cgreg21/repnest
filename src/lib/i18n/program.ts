import { enProgram } from './en-program.ts';
import { esProgram } from './es-program.ts';
import { frProgram, type ProgramMessages } from './fr-program.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, ProgramMessages> = { fr: frProgram, en: enProgram, es: esProgram };
/** Textes du programme dans la langue choisie. */
export const programText = (): ProgramMessages => texts[i18n.locale];
