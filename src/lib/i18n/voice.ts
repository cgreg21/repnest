import { enVoice } from './en-voice.ts';
import { esVoice } from './es-voice.ts';
import { frVoice, type VoiceMessages } from './fr-voice.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, VoiceMessages> = { fr: frVoice, en: enVoice, es: esVoice };
export const voiceText = (): VoiceMessages => texts[i18n.locale];
