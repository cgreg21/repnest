import { frData, type DataMessages } from './fr-data.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, DataMessages> = { fr: frData };
export const dataText = (): DataMessages => texts[i18n.locale];
