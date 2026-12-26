import { enProfile } from './en-profile.ts';
import { esProfile } from './es-profile.ts';
import { frProfile, type ProfileMessages } from './fr-profile.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, ProfileMessages> = { fr: frProfile, en: enProfile, es: esProfile };
export const profileText = (): ProfileMessages => texts[i18n.locale];
