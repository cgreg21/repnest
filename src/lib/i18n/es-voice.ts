import type { VoiceMessages } from './fr-voice.ts';

const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;
const duration = (seconds: number): string => {
	const [minutes, rest] = [Math.floor(seconds / 60), seconds % 60];
	return [...(minutes ? [plural(minutes, 'minuto')] : []), ...(rest ? [plural(rest, 'segundo')] : [])].join(' y ');
};

export const esVoice: VoiceMessages = {
	on: 'Activar la voz',
	off: 'Quitar la voz',
	listen: 'Escuchar las indicaciones',
	stop: 'Parar la lectura',
	duration,
	reps: (count) => plural(count, 'repetición', 'repeticiones'),
	sets: (count) => plural(count, 'serie'),
	set: (set, total) => `Serie ${set} de ${total}.`,
	perSide: 'por cada lado',
	onlySide: { gauche: 'solo del lado izquierdo', droite: 'solo del lado derecho' },
	load: (value, imperial) => `con ${value} ${imperial ? 'libras' : 'kilos'}`,
	ramp: 'Serie de preparación, con poco peso.',
	most: 'Haz todas las que puedas, con un poco de margen.',
	ready: 'Prepárate.',
	go: 'Empieza.',
	breathe: 'Mantén la posición y respira.',
	last: 'Quedan 10 segundos.',
	switchSide: 'Cambia de lado.',
	rest: (length) => `Descanso, ${length}.`,
	then: (what) => `Después: ${what}`,
	again: (set, total) => `Después, serie ${set} de ${total}.`,
	count: 'Listo. ¿Cuántas repeticiones?',
	end: 'Sesión terminada. ¡Muy bien!'
};
