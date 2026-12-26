import { enFlows } from './en-flows.ts';
import { esFlows } from './es-flows.ts';
import { frFlows, type FlowsMessages } from './fr-flows.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, FlowsMessages> = { fr: frFlows, en: enFlows, es: esFlows };
/** Textes des séances de yoga et de souplesse. */
export const flowsText = (): FlowsMessages => texts[i18n.locale];
