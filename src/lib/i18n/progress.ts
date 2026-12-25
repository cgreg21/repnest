import { frProgress, type ProgressMessages } from './fr-progress.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, ProgressMessages> = { fr: frProgress };
export const progressText = (): ProgressMessages => texts[i18n.locale];
