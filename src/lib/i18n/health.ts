import { frHealth, type HealthMessages } from './fr-health.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, HealthMessages> = { fr: frHealth };
export const healthText = (): HealthMessages => texts[i18n.locale];
