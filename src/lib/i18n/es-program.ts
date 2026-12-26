import type { Hold } from '../engine/load.ts';
import type { Pattern } from '../data/types.ts';
import type { Item, Rating } from '../engine/program-types.ts';
import type { ProgramMessages } from './fr-program.ts';

const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;
/** « 45 s », « 1 min 30 », avec des espaces insécables, comme en français. */
const duration = (seconds: number) => {
	const minutes = Math.floor(seconds / 60);
	const rest = Math.round(seconds % 60);
	if (minutes === 0) return `${rest}\u00a0s`;
	return rest === 0 ? `${minutes}\u00a0min` : `${minutes}\u00a0min\u00a0${String(rest).padStart(2, '0')}`;
};
const between = ([min, max]: Item['amount']) => (min === max ? `${min}` : `${min} a ${max}`);
const time = (item: Item) => (item.amount[0] === item.amount[1] ? duration(item.amount[0]) : `${between(item.amount)} s`);
const patterns: Record<Pattern, string> = {
	pousser: 'empujar',
	tirer: 'tirar',
	squat: 'sentadilla',
	charniere: 'bisagra de cadera',
	fente: 'zancada',
	gainage: 'core',
	rotation: 'rotación',
	porter: 'cargar peso',
	isolation: 'trabajo aislado',
	cardio: 'cardio',
	mobilite: 'movilidad',
	equilibre: 'equilibrio'
};
const ratings: Record<Rating, string> = { facile: 'Fácil', bien: 'Bien', dur: 'Demasiado duro' };
const holds: Record<Hold, (load: string) => string> = {
	un: (load) => `una mancuerna de ${load}`,
	deux: (load) => `dos mancuernas de ${load} cada una`,
	kettlebell: (load) => `una kettlebell de ${load}`,
	barre: (load) => `${load} en total, barra incluida`,
	machine: (load) => `${load} en la máquina`,
	sac: (load) => `una mochila de ${load}`,
	bouteille: (load) => `una botella llena, unos ${load}`,
	bouteilles: (load) => `dos botellas llenas, unos ${load} cada una`,
	bidon: (load) => `una garrafa con unos ${load}`,
	cabas: (load) => `dos bolsas de la compra, ${load} cada una`,
	boudin: (load) => `un saco de arena de ${load}`,
	chevilleres: (load) => `unos ${load} en el tobillo`,
	enrouleur: (load) => `una botella de unos ${load} en la cuerda`
};
const steps: ProgramMessages['set']['step'] = (step, amount, load) =>
	({
		debut: `Primera vez: intenta ${amount}.`,
		allege: `Semana ligera: quédate en ${amount}.`,
		maintien: `Repite lo mismo: intenta ${amount}.`,
		repetitions: `Un poco más que la última vez: intenta ${amount}.`,
		charge: `Sube el peso${load ? `: ${load}` : ' un paso'}, y vuelve a empezar en ${amount}.`,
		variante: 'Dominas este ejercicio: pasa a una variante más difícil.',
		baisse: `Bajamos un poco${load ? `: ${load}` : ''}. Intenta ${amount}.`,
		'plus-facile': 'Elige una variante más fácil y luego vuelve a esta.'
	})[step];

export const esProgram: ProgramMessages = {
	phases: {
		adaptation: { name: 'Adaptación', text: 'Aprendes los movimientos, con pocas series y margen de sobra.' },
		construction: { name: 'Construcción', text: 'El número de series sube poco a poco.' },
		intensification: { name: 'Intensificación', text: 'Las series se vuelven más difíciles, sin llegar nunca al fallo.' },
		consolidation: { name: 'Consolidación', text: 'Dos selecciones de ejercicios se alternan para variar y conservar tu progreso.' }
	},
	efforts: {
		leger: { name: 'Ligero', text: 'Podrías cantar.' },
		modere: { name: 'Moderado', text: 'Puedes hablar, pero no cantar.' },
		soutenu: { name: 'Intenso', text: 'Solo puedes decir unas pocas palabras.' }
	},
	ratings,
	refusals: { passe: 'Día ya pasado', occupe: 'Ya hay una sesión', recuperation: 'Menos de 48 h de recuperación' },
	duration,
	create: {
		text: 'Un programa hecho con tus respuestas, que se adapta si cambian.',
		frame: (sessions, minutes) => `${sessions} sesiones por semana, ${minutes} min cada una`,
		start: '¿Cuándo quieres empezar?',
		today: 'Hoy',
		tomorrow: 'Mañana',
		monday: 'Lunes',
		button: 'Crear mi programa',
		busy: 'Calculando…',
		weeks: (from, to) => `Semanas ${from} a ${to}`
	},
	week: (index) => `Semana ${index}`,
	weekOf: (index) => `Semana ${index} de 26`,
	weeks: 'Elegir una semana',
	before: 'Semana anterior',
	after: 'Semana siguiente',
	current: 'semana en curso',
	lightText: 'Alrededor de un 40 % menos de series, para recuperar.',
	testText: 'Tres medidas sencillas para seguir tu progreso, sin pesos máximos.',
	doneCount: (done, total) => `${done} de ${plural(total, 'sesión hecha', 'sesiones hechas')}`,
	noSession: 'No hay sesiones esta semana.',
	legend: 'Raya: semana ligera. Punto: prueba.',
	adapted: 'Tu programa sigue tus nuevas respuestas. Las sesiones ya hechas no han cambiado.',
	ok: 'Entendido',
	notices: {
		title: 'Conviene saber',
		materiel: (pattern) => `Ningún ejercicio de «${patterns[pattern]}» con tu material y tu lugar.`,
		sante: (pattern) => `Ningún ejercicio de «${patterns[pattern]}»: tu situación de salud los descarta.`,
		courte: 'Algunas sesiones son más cortas de lo previsto: hay muy pocos ejercicios adecuados. Añade material o un lugar en tu perfil.',
		equilibre: 'A partir de los 65 años, la OMS aconseja trabajar el equilibrio al menos 3 veces por semana. Añade una minisesión otro día: siempre lo incluye.',
		'bilan-partiel': 'La prueba está incompleta: una parte no es adecuada para tu situación.',
		pause: 'El programa se detiene antes del final: habrá que actualizar tus respuestas de salud.'
	},
	restart: 'Volver a la semana 1',
	restartTitle: '¿Reiniciar el programa?',
	restartText: 'Un nuevo programa empieza hoy. Lo que ya has hecho se queda en tu historial.',
	cancel: 'Cancelar',
	session: {
		unknown: 'Esta sesión no existe.',
		doneOn: (day, rating) => `Hecha el ${day}. Sensación: ${rating.toLowerCase()}.`,
		undo: 'Deshacer',
		tests: 'Prueba',
		warmup: 'Calentamiento',
		count: (count) => plural(count, 'ejercicio'),
		balance: 'Equilibrio',
		balanceText: 'Ten un apoyo sólido a mano. Si te tambaleas, agárrate o apoya el pie.',
		main: 'Sesión',
		cooldown: 'Vuelta a la calma',
		move: 'Mover',
		moveTitle: 'Elegir otro día',
		moveText: 'Deja 48 h entre dos sesiones que trabajan los mismos músculos.',
		noDay: 'Ningún día cercano deja suficiente recuperación. Si no puedes hacerla, sáltate esta sesión.',
		close: 'Cerrar',
		swap: 'Sustituir',
		swapTitle: (name) => `Sustituir «${name}»`,
		swapText: 'El cambio vale para todas las próximas sesiones.',
		noSwap: 'Ningún otro ejercicio adecuado con tu material.',
		details: 'Detalle de la serie',
		see: 'Ver el ejercicio',
		finishText: 'Las series se anotan como estaban previstas. Di qué tal ha ido: lo siguiente lo tendrá en cuenta.',
		short: 'Sesión más corta de lo previsto: hay muy pocos ejercicios adecuados.',
		guide: 'Cómo leer una serie',
		guideText: [
			'Quédate en el intervalo indicado. Cuando llegues al máximo en cada serie, el ejercicio se vuelve más difícil.',
			'Guarda repeticiones en reserva: para antes del fallo.',
			'El dolor no es un esfuerzo normal: para el ejercicio.'
		]
	},
	pace: {
		title: 'Tempo',
		phases: { retiens: 'Frena', pause: 'Pausa', pousse: 'Empuja', tire: 'Tira', effort: 'Esfuerzo' },
		seconds: (time) => `${time} s`,
		hint: 'Frena: controla el movimiento, sin impulso.',
		tenu: 'Mantén la posición sin dejar de respirar.',
		lent: 'Despacio: unos 2 segundos de ida y 2 de vuelta.',
		vif: 'Movimiento rápido, pero siempre controlado.',
		regulier: 'A velocidad constante, de principio a fin.'
	},
	set: {
		title: 'Tu serie',
		from: (when) => `Prevista ${when}`,
		advice: 'Cantidad aconsejada para ti esta semana.',
		sets: 'Series',
		reps: 'Repeticiones',
		time: 'Duración',
		rest: 'Descanso',
		line: (item) =>
			item.most
				? item.unit === 'secondes' && item.amount[0] === item.amount[1]
					? `Todas las repeticiones que puedas en ${duration(item.amount[1])}`
					: 'Una serie, todas las que puedas'
				: `${item.sets > 1 ? `${item.sets} × ` : ''}${item.unit === 'reps' ? `${between(item.amount)} repeticiones` : time(item)}`,
		amount: (item) => (item.unit === 'reps' ? between(item.amount) : time(item)),
		perSide: 'por lado',
		onlySide: { gauche: 'solo el lado izquierdo', droite: 'solo el lado derecho' },
		most: 'Todo lo que puedas',
		tempo: 'Tempo',
		tempoText: ([down, pause, up]) => `${down} s para volver, ${pause > 0 ? `${pause} s de pausa, ` : 'sin pausa, '}${up} s de esfuerzo`,
		reserve: 'Reserva',
		reserveText: (reps) => `Para cuando aún podrías hacer ${reps} más.`,
		reserveTime: 'Para en cuanto pierdas la posición.',
		load: 'Peso',
		loadFind: (reps, reserve) => `Elige un peso con el que podrías hacer ${reps + reserve} repeticiones, no más.`,
		loadStart: (hold, load) => `Para empezar: ${holds[hold](load)}.`,
		loadCheck: (reps) => `Es una estimación prudente. El peso adecuado es uno con el que podrías hacer ${reps} repeticiones, no más.`,
		loadCarry: 'Es una estimación prudente: elige menos peso si tu espalda no se mantiene recta.',
		loadMachine: 'Las máquinas varían mucho: prueba primero con un punto menos.',
		loadLight: '¿Muy ligero? Haz más repeticiones o pasa a la mochila llena.',
		loadRough: 'Con tu peso en el perfil, la estimación sería más precisa.',
		loadUse: (load) => `Usar ${load}`,
		loadLast: (load) => `Como la última vez: ${load}.`,
		loadNew: (load) => `Pasa a ${load}.`,
		loadRamp: 'Más o menos la mitad de tu peso de trabajo.',
		band: 'Goma',
		bandText: 'Usa una goma con la que cuesten las 3 últimas repeticiones.',
		effort: 'Esfuerzo',
		ramp: 'Serie de preparación',
		last: 'Última vez',
		lastText: (sets, amount, rating) => `${sets} × ${amount}, ${ratings[rating].toLowerCase()}`,
		first: 'Primera vez',
		target: 'Objetivo',
		step: steps,
		repsValue: (count) => plural(count, 'repetición', 'repeticiones')
	}
};
