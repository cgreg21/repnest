import { frHome, type HomeMessages } from './fr-home.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, HomeMessages> = { fr: frHome };
export const homeText = (): HomeMessages => texts[i18n.locale];
