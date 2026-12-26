import { enDaily } from './en-daily.ts';
import { esDaily } from './es-daily.ts';
import { frDaily, type DailyMessages } from './fr-daily.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, DailyMessages> = { fr: frDaily, en: enDaily, es: esDaily };
export const dailyText = (): DailyMessages => texts[i18n.locale];
