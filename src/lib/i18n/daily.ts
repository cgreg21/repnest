import { frDaily, type DailyMessages } from './fr-daily.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, DailyMessages> = { fr: frDaily };
export const dailyText = (): DailyMessages => texts[i18n.locale];
