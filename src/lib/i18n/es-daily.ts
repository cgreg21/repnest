import type { DailyMessages } from './fr-daily.ts';

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

export const esDaily: DailyMessages = {
	idle: {
		none: 'No hay ninguna sesión en curso.',
		open: 'Empezar la sesión',
		resume: 'Reanudar la sesión',
		resumeTitle: 'Sesión en curso',
		resumeText: (item, total) => `Ejercicio ${item} de ${total}`,
		left: (minutes) => `quedan unos ${minutes} min`,
		busy: 'Hay otra sesión en curso. Termínala primero.',
		offline: '¿Hecha sin la aplicación?'
	},
	daily: {
		title: 'Minisesión del día',
		text: 'Unos minutos para moverte, incluso en un día de descanso.',
		why: 'En el trabajo, levántate tan a menudo como puedas: la agencia sanitaria francesa Anses aconseja caminar 5 minutos cada 30 minutos.',
		place: '¿Dónde estás?',
		places: {
			maison: { name: 'Casa', text: 'Sin material y sin ruido.' },
			travail: { name: 'Trabajo', text: 'En la silla o de pie junto al escritorio, con ropa de calle.' }
		},
		time: '¿Cuánto tiempo?',
		minutes: (count) => `${count} min`,
		start: 'Empezar',
		other: 'Otra propuesta',
		open: 'Elegir mi minisesión',
		done: 'Ya la has hecho hoy. Puedes hacer otra.',
		none: 'Ningún ejercicio discreto encaja con tu situación. Prueba el otro lugar.',
		listLabel: 'Ejercicios de la minisesión'
	},
	yoga: {
		title: 'Sesiones guiadas',
		text: 'Yoga, flexibilidad, fuerza y cardio, listas para seguir, de 10 a 30 minutos.',
		open: 'Elegir una sesión'
	},
	week: {
		title: 'Tu semana',
		sessions: (done, total) => `${done} de ${plural(total, 'sesión', 'sesiones')}`,
		streak: (days) => `${plural(days, 'día activo', 'días activos')} en racha`,
		active: 'activo',
		days: ['L', 'M', 'M', 'J', 'V', 'S', 'D']
	}
};
