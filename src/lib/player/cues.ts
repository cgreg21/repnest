import { settings } from '#lib/state/settings.svelte.ts';
import { voice } from './voice.svelte.ts';

export type Cue = 'bip' | 'depart' | 'fin';
let audio: AudioContext | undefined;

/** Les navigateurs n'autorisent le son qu'après un geste : à appeler depuis un clic. */
export function unlock() {
	if (settings.value.voice) voice.unlock();
	try {
		audio ??= new AudioContext();
		void audio.resume();
	} catch {
		// Son indisponible : la séance reste utilisable à l'écran.
	}
}

const NOTES: Record<Cue, readonly (readonly [frequency: number, at: number, length: number])[]> = {
	bip: [[660, 0, 0.09]],
	depart: [[990, 0, 0.35]],
	fin: [[880, 0, 0.14], [660, 0.18, 0.3]]
};
const PULSES: Record<Cue, number[]> = { bip: [40], depart: [200], fin: [120, 80, 120] };

/** Son généré sur l'appareil, et vibration si elle existe. Chacun suit son réglage. */
export function cue(kind: Cue) {
	if (settings.value.vibration) navigator.vibrate?.(PULSES[kind]);
	if (!settings.value.sound || audio?.state !== 'running') return;
	for (const [frequency, at, length] of NOTES[kind]) {
		const start = audio.currentTime + at;
		const tone = audio.createOscillator();
		const volume = audio.createGain();
		tone.frequency.value = frequency;
		volume.gain.setValueAtTime(0.0001, start);
		volume.gain.exponentialRampToValueAtTime(0.35, start + 0.015);
		volume.gain.exponentialRampToValueAtTime(0.0001, start + length);
		tone.connect(volume).connect(audio.destination);
		tone.start(start);
		tone.stop(start + length + 0.02);
	}
}

/** Garde l'écran allumé, et le redemande au retour d'arrière-plan. Renvoie de quoi arrêter. */
export function keepAwake(): () => void {
	let lock: WakeLockSentinel | undefined;
	let stopped = false;
	const ask = async () => {
		if (stopped || document.visibilityState !== 'visible') return;
		try {
			const next = await navigator.wakeLock?.request('screen');
			if (stopped) void next?.release();
			else lock = next;
		} catch {
			// Refusé, par exemple en économie d'énergie : sans conséquence.
		}
	};
	void ask();
	document.addEventListener('visibilitychange', ask);
	return () => {
		stopped = true;
		document.removeEventListener('visibilitychange', ask);
		void lock?.release();
	};
}
