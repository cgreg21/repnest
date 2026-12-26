import { enData } from './en-data.ts';
import { esData } from './es-data.ts';
import { frData, type DataMessages } from './fr-data.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, DataMessages> = { fr: frData, en: enData, es: esData };
export const dataText = (): DataMessages => texts[i18n.locale];
