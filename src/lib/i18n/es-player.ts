import type { PlayerMessages } from './fr-player.ts';

const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;
const reps = (count: number) => plural(count, 'repetición', 'repeticiones');

export const esPlayer: PlayerMessages = {
	parts: { warmup: 'Calentamiento', balance: 'Equilibrio', tests: 'Prueba', main: 'Sesión', cooldown: 'Vuelta a la calma' },
	title: 'Sesión',
	mini: 'Minisesión',
	quit: 'Salir',
	quitHint: 'La sesión queda guardada. Podrás reanudarla.',
	stop: 'Terminar',
	set: (set, total) => `Serie ${set} de ${total}`,
	side: (side) => (side === 1 ? 'Primer lado' : 'Otro lado'),
	ramp: 'Serie de preparación',
	exercise: (index, total) => `Ejercicio ${index} de ${total}`,
	reps,
	most: 'Todas las que puedas',
	mostReps: 'Para cuando aún podrías hacer 2 más, o en cuanto empeore la técnica.',
	mostTime: 'Para en cuanto pierdas la posición.',
	mostMinute: 'Cuenta tus repeticiones durante un minuto.',
	begin: 'Empezar',
	done: 'Serie hecha',
	finished: 'He terminado',
	stopTime: 'Parar',
	ready: 'Prepárate',
	work: 'Adelante',
	hold: 'Pausa',
	resume: 'Seguir',
	skip: 'Saltar',
	rest: 'Descanso',
	settle: 'Colócate',
	breathe: 'Aguanta y respira',
	switchSide: 'Cambia de lado',
	more: '+ 15 s',
	next: 'Continuar',
	after: 'A continuación',
	max: 'Máx.',
	how: 'Cómo se hace',
	timer: (seconds) => `Tiempo: ${seconds}`,
	madeReps: 'Repeticiones',
	madeRepsDone: 'Repeticiones hechas',
	count: '¿Cuántas repeticiones?',
	save: 'Guardar',
	load: (unit) => `Peso en ${unit}`,
	noLoad: 'Libre',
	less: (label) => `${label}: menos`,
	plus: (label) => `${label}: más`,
	pain: {
		button: 'Me duele',
		title: '¿Qué pasa?',
		urgent: 'Urgente',
		urgentText: 'Con uno solo de estos signos, para todo.',
		pregnancy: 'Otra señal de alerta del embarazo',
		where: 'Me duele algo',
		whereText: 'Para este movimiento e indica la zona.',
		other: 'Un músculo u otra cosa',
		side: '¿De qué lado?',
		cancel: 'Todo bien, sigo',
		nextTitle: 'Cambiamos de ejercicio',
		nextText: 'Estos ejercicios no cargan esa zona. Para si vuelve el dolor.',
		none: 'Ningún ejercicio seguro sustituye a este. Mejor sáltalo o déjalo aquí.',
		skip: 'Pasar al siguiente',
		skipText: 'Se quita todo lo que trabaja esa zona.',
		end: 'Terminar la sesión',
		back: 'Atrás'
	},
	alarm: {
		alarms: {
			poitrine: 'Dolor o presión en el pecho',
			malaise: 'Desmayo, mareo o palpitaciones',
			souffle: 'Falta de aire anormal que no se pasa'
		},
		title: 'Para ahora mismo',
		steps: [
			'Siéntate o túmbate, y busca compañía.',
			'Llama enseguida al número de emergencias del lugar donde estás y describe lo que sientes.',
			'No vuelvas a hacer esfuerzos, aunque se te pase.'
		],
		calls: [
			{ number: '112', label: 'Llamar al 112 (Europa)' },
			{ number: '911', label: 'Llamar al 911 (América)' }
		],
		other: { text: 'El 911 no funciona en toda América. Si no responde, llama al número de emergencias de tu país.' },
		blocked: 'Las sesiones quedan bloqueadas hasta que un médico dé su visto bueno.',
		close: 'Cerrar la sesión',
		mistake: 'Ha sido un error',
		pregnancyTitle: 'Para tu sesión',
		pregnancySigns: [
			'Sangrado o pérdida de líquido',
			'Contracciones regulares y dolorosas',
			'Dolor de cabeza, mareo',
			'Debilidad que afecta al equilibrio',
			'Dolor o hinchazón en un gemelo'
		],
		pregnancySteps: [
			'Contacta sin esperar con tu maternidad, tu matrona o tu médico.',
			'Si tienes dolor en el pecho, un desmayo o un sangrado abundante, llama al 112, al 911 o al número de emergencias de tu país.'
		]
	},
	end: {
		title: 'Sesión terminada',
		mini: 'Minisesión hecha',
		stats: (done, total) => `${done} de ${plural(total, 'serie')}`,
		sets: 'Series hechas',
		poses: 'Posturas hechas',
		minutes: 'Minutos',
		how: '¿Qué tal ha ido?',
		howText: 'La próxima sesión lo tendrá en cuenta.',
		save: 'Guardar',
		empty: 'Ninguna serie hecha: no se guardará nada.',
		leave: 'Salir de la sesión',
		goOn: 'Continuar la sesión',
		painTitle: 'Después del dolor',
		painText: 'Si dura o vuelve, coméntalo con un médico o un fisioterapeuta.',
		painProfile: 'Añadir la zona a mi perfil de salud',
		swap: (from, to) => `Sustituir también «${from}» por «${to}» en las próximas sesiones`,
		swapped: 'Sustituido en las próximas sesiones.'
	},
	amount: ({ item, goal }, duration) => (item.unit === 'reps' ? reps(goal) : duration(goal))
};
