import { enSources } from './en-sources.ts';
import { esSources } from './es-sources.ts';
import { frSources, type SourcesMessages } from './fr-sources.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, SourcesMessages> = { fr: frSources, en: enSources, es: esSources };
export const sourcesText = (): SourcesMessages => texts[i18n.locale];
