import { i18n } from '#lib/i18n/index.svelte.ts';

/**
 * Voix du téléphone. Seulement celles installées dessus (`localService`) : les autres envoient le
 * texte à un serveur, et se tairaient sans réseau.
 */
const synth = typeof speechSynthesis === 'undefined' ? undefined : speechSynthesis;
let voices = $state.raw<SpeechSynthesisVoice[]>([]);
const refresh = () => (voices = synth?.getVoices().filter((voice) => voice.localService) ?? []);
refresh();
// Certains téléphones ne donnent la liste qu'un peu plus tard.
synth?.addEventListener?.('voiceschanged', refresh);

/** Android écrit « fr_FR ». */
const tag = (lang: string) => lang.toLowerCase().replace('_', '-');
const chosen = $derived.by(() => {
	const mine = voices.filter((voice) => tag(voice.lang).split('-')[0] === i18n.locale);
	return mine.find((voice) => tag(voice.lang) === tag(i18n.region)) ?? mine.find((voice) => voice.default) ?? mine[0];
});
/** Un navigateur peut oublier une phrase dont plus rien ne garde la trace. */
let queue: SpeechSynthesisUtterance[] = [];
let speaking = $state(false);
let unlocked = false;

export const voice = {
	/** Une voix de la langue choisie est installée. */
	get available() {
		return chosen !== undefined;
	},
	get speaking() {
		return speaking;
	},
	/** `after` : à la suite de ce qui se dit déjà. */
	say(lines: readonly string[], after = false) {
		if (!synth || !chosen) return;
		if (!after) this.stop();
		// Une phrase à la fois : une voix s'arrête parfois seule au milieu d'un long texte.
		for (const line of lines) {
			const phrase = new SpeechSynthesisUtterance(line);
			phrase.voice = chosen;
			phrase.lang = chosen.lang;
			phrase.onend = phrase.onerror = () => {
				queue = queue.filter((item) => item !== phrase);
				speaking = queue.length > 0;
			};
			queue.push(phrase);
			synth.speak(phrase);
		}
		speaking = queue.length > 0;
	},
	stop() {
		queue = [];
		speaking = false;
		synth?.cancel();
	},
	/** L'iPhone ne laisse parler qu'après un geste : à appeler depuis un clic. */
	unlock() {
		if (!synth || unlocked) return;
		unlocked = true;
		const silence = new SpeechSynthesisUtterance(' ');
		silence.volume = 0;
		synth.speak(silence);
	}
};
