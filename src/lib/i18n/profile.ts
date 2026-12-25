import { frProfile, type ProfileMessages } from './fr-profile.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, ProfileMessages> = { fr: frProfile };
export const profileText = (): ProfileMessages => texts[i18n.locale];
