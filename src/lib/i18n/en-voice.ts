import type { VoiceMessages } from './fr-voice.ts';

const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;
const duration = (seconds: number): string => {
	const [minutes, rest] = [Math.floor(seconds / 60), seconds % 60];
	return [...(minutes ? [plural(minutes, 'minute')] : []), ...(rest ? [plural(rest, 'second')] : [])].join(' and ');
};

export const enVoice: VoiceMessages = {
	on: 'Turn the voice on',
	off: 'Turn the voice off',
	listen: 'Listen to the instructions',
	stop: 'Stop reading',
	duration,
	reps: (count) => plural(count, 'rep'),
	sets: (count) => plural(count, 'set'),
	set: (set, total) => `Set ${set} of ${total}.`,
	perSide: 'on each side',
	onlySide: { gauche: 'on the left side only', droite: 'on the right side only' },
	load: (value, imperial) => `with ${value} ${imperial ? 'pounds' : 'kilos'}`,
	ramp: 'Warm-up set, with a light weight.',
	most: 'Do as many as you can, with a little left in reserve.',
	ready: 'Get ready.',
	go: 'Go.',
	breathe: 'Hold the position and breathe.',
	last: '10 seconds left.',
	switchSide: 'Switch sides.',
	rest: (length) => `Rest, ${length}.`,
	then: (what) => `Next: ${what}`,
	again: (set, total) => `Next, set ${set} of ${total}.`,
	count: 'Done. How many reps?',
	end: 'Session complete. Well done!'
};
