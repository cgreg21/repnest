import { enPlayer } from './en-player.ts';
import { esPlayer } from './es-player.ts';
import { frPlayer, type PlayerMessages } from './fr-player.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, PlayerMessages> = { fr: frPlayer, en: enPlayer, es: esPlayer };
/** Textes de la séance guidée et des mini-séances. */
export const playerText = (): PlayerMessages => texts[i18n.locale];
