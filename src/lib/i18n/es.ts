import type { Messages } from './fr.ts';

export const es: Messages = {
	app: { name: 'RepNest' },
	colon: ':',
	decimal: ',',
	portrait: { title: 'Pon el teléfono en vertical', text: 'RepNest se usa en vertical. No se ha perdido nada.' },
	nav: {
		label: 'Navegación principal',
		today: 'Hoy',
		program: 'Programa',
		exercises: 'Ejercicios',
		progress: 'Progreso',
		profile: 'Perfil y ajustes',
		back: 'Atrás'
	},
	home: { hello: (name) => `Hola, ${name}`, plan: 'Tus límites de entrenamiento' },
	leave: 'Pulsa Atrás otra vez para salir.',
	update: { ready: 'Hay una nueva versión lista.', apply: 'Actualizar', later: 'Más tarde' },
	offline: { ready: 'La aplicación ya funciona sin conexión.', ok: 'Entendido' },
	error: {
		notFound: 'Esta página no existe.',
		generic: 'No se ha podido mostrar esta página.',
		home: 'Volver al inicio'
	}
};
