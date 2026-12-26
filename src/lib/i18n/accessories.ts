import { enAccessories } from './en-accessories.ts';
import { esAccessories } from './es-accessories.ts';
import { frAccessories, type AccessoriesMessages } from './fr-accessories.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, AccessoriesMessages> = { fr: frAccessories, en: enAccessories, es: esAccessories };
/** Textes des accessoires à fabriquer, dans la langue choisie. */
export const accessoriesText = (): AccessoriesMessages => texts[i18n.locale];
