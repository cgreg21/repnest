import { enProgress } from './en-progress.ts';
import { esProgress } from './es-progress.ts';
import { frProgress, type ProgressMessages } from './fr-progress.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, ProgressMessages> = { fr: frProgress, en: enProgress, es: esProgress };
export const progressText = (): ProgressMessages => texts[i18n.locale];
