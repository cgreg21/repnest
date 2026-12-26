import type { HomeMessages } from './fr-home.ts';

export const esHome: HomeMessages = {
	focuses: { corps: 'Cuerpo entero', haut: 'Tren superior', bas: 'Tren inferior', cardio: 'Cardio', mobilite: 'Flexibilidad' },
	absences: {
		decaler: {
			title: 'Seguimos donde lo dejaste',
			text: (days) => `${days} días sin sesión. Aplaza lo que queda: no pierdes nada.`,
			action: 'Aplazar lo que queda'
		},
		alleger: {
			title: 'Vuelta suave',
			text: (days) => `${days} días sin sesión. Lo que queda se aplaza, con una primera semana más ligera.`,
			action: 'Volver con menos carga'
		},
		recommencer: {
			title: '¿Empezar de nuevo?',
			text: (days) => `${days} días sin sesión. Volver al principio suele ser más seguro. Tu historial se conserva.`,
			action: 'Reiniciar el programa'
		}
	},
	program: 'Programa',
	create: 'Tus 26 semanas',
	light: 'Ligera',
	test: 'Prueba',
	minutes: (minutes) => `${minutes} min`,
	exercises: (count) => `${count} ejercicio${count === 1 ? '' : 's'}`,
	done: 'Hecha',
	missed: 'No hecha',
	today: {
		planned: 'En tu programa',
		short: 'Sesiones cortas',
		span: (min, max) => `${min} a ${max} min`,
		session: 'Sesión del día',
		next: 'Próxima sesión',
		missed: 'Sesión por recuperar',
		done: 'Sesión del día hecha. ¡Bien hecho!',
		open: 'Ver la sesión',
		none: 'Tu programa de 26 semanas está listo para crearse.',
		create: 'Crear mi programa',
		over: 'Programa terminado. Puedes empezar uno nuevo.',
		custom: { title: 'Mis sesiones', text: 'Crea tu propia sesión con los ejercicios que te gustan.', open: 'Ver mis sesiones' }
	}
};
