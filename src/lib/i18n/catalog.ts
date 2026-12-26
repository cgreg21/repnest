import type { ExerciseText } from '../data/types.ts';
import { enCatalog } from './en-catalog.ts';
import { esCatalog } from './es-catalog.ts';
import { frCatalog, type CatalogMessages } from './fr-catalog.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, CatalogMessages> = { fr: frCatalog, en: enCatalog, es: esCatalog };

/** Textes du catalogue dans la langue choisie. */
export const catalogText = (): CatalogMessages => texts[i18n.locale];
/** Un test garantit que chaque exercice a son texte. */
export const exerciseText = (id: string): ExerciseText => catalogText().exercises[id]!;
