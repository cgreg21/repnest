import { enCustom } from './en-custom.ts';
import { esCustom } from './es-custom.ts';
import { frCustom, type CustomMessages } from './fr-custom.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, CustomMessages> = { fr: frCustom, en: enCustom, es: esCustom };
export const customText = (): CustomMessages => texts[i18n.locale];
