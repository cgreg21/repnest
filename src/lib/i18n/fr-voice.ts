const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count > 1 ? many : one}`;
/** En toutes lettres : une voix lirait « 45 s » « quarante-cinq esse ». */
const duration = (seconds: number): string => {
	const [minutes, rest] = [Math.floor(seconds / 60), seconds % 60];
	return [...(minutes ? [plural(minutes, 'minute')] : []), ...(rest ? [plural(rest, 'seconde')] : [])].join(' et ');
};

/** Phrases dites pendant la séance. Courtes : la personne est en plein effort. */
export const frVoice = {
	/** Boutons. */
	on: 'Activer la voix',
	off: 'Couper la voix',
	listen: 'Écouter les consignes',
	stop: 'Arrêter la lecture',
	duration,
	reps: (count: number) => plural(count, 'répétition'),
	sets: (count: number) => plural(count, 'série'),
	set: (set: number, total: number) => `Série ${set} sur ${total}.`,
	perSide: 'de chaque côté',
	onlySide: { gauche: 'du côté gauche seulement', droite: 'du côté droit seulement' },
	load: (value: string, imperial: boolean) => `avec ${value} ${imperial ? 'livres' : 'kilos'}`,
	ramp: 'Série de préparation, avec une charge légère.',
	most: 'Fais-en le plus possible, en gardant une marge.',
	ready: 'Prépare-toi.',
	go: 'C’est parti.',
	breathe: 'Tiens la position et respire.',
	last: 'Encore 10 secondes.',
	switchSide: 'Change de côté.',
	rest: (length: string) => `Repos, ${length}.`,
	then: (what: string) => `Ensuite : ${what}`,
	again: (set: number, total: number) => `Ensuite, série ${set} sur ${total}.`,
	count: 'Terminé. Combien de répétitions ?',
	end: 'Séance terminée. Bravo !'
};
export type VoiceMessages = typeof frVoice;
