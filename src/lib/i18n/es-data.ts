import type { DataMessages } from './fr-data.ts';

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

export const esData: DataMessages = {
	palette: 'Colores',
	paletteText: 'Las siluetas también cambian.',
	palettes: { turquoise: 'Turquesa', bleu: 'Azul', indigo: 'Índigo', violet: 'Violeta', fuchsia: 'Fucsia', rose: 'Rosa', cerise: 'Cereza', cuivre: 'Cobre', orange: 'Naranja', jaune: 'Amarillo', citron: 'Limón', vert: 'Verde', menthe: 'Menta', argent: 'Plata' },
	preview: 'Muestra de los colores en una silueta',
	dataLocal: 'Todo se queda en este dispositivo. Borrar los datos del navegador también elimina tu historial.',
	persisted: 'Almacenamiento protegido: el navegador no lo borrará por su cuenta.',
	notPersisted: 'Almacenamiento sin proteger: el navegador puede borrarlo si falta espacio.',
	persist: 'Proteger el almacenamiento',
	persistRefused: 'El navegador no lo ha permitido por ahora. Instala la aplicación y vuelve a intentarlo.',
	refusals: {
		autre: 'Este archivo no es una copia de RepNest.',
		recente: 'Esta copia es de una versión más reciente. Actualiza la aplicación y vuelve a intentarlo.',
		abimee: 'Este archivo está incompleto o se ha modificado. Prueba con otra copia.'
	},
	backup: 'Copia de seguridad',
	text: 'Un archivo con tus perfiles, tu programa y tu historial. Es lo único que puede recuperarlo todo si se borran los datos del navegador.',
	private: 'Contiene tus respuestas de salud y no está cifrado: guárdalo en un lugar privado.',
	last: (day) => `Última copia: ${day}.`,
	never: 'Aún no hay ninguna copia.',
	save: 'Guardar copia',
	saved: 'Archivo de copia creado.',
	failed: 'No se ha podido crear la copia. Vuelve a intentarlo.',
	restore: 'Restaurar un archivo',
	restoreTitle: '¿Reemplazar tus datos?',
	restoreFrom: (day) => `Copia del ${day}:`,
	contents: (profiles, sessions, minis) => [
		plural(profiles, 'perfil', 'perfiles'),
		plural(sessions, 'sesión hecha', 'sesiones hechas'),
		plural(minis, 'minisesión', 'minisesiones')
	],
	restoreText: 'Se reemplazará todo lo que hay en este teléfono. Lo que hayas hecho desde esta copia se perderá.',
	saveFirst: 'Guardar copia primero',
	replace: 'Reemplazar',
	restoreFailed: 'La restauración ha fallado. Tus datos no han cambiado.',
	cancel: 'Cancelar',
	close: 'Cerrar',
	erase: 'Borrar todo',
	eraseTitle: '¿Borrar toda la aplicación?',
	eraseText: 'Se eliminarán todos los perfiles, programas e historiales de este teléfono. Sin copia de seguridad, es definitivo.',
	reminder: {
		title: 'Acuérdate de guardar una copia',
		text: 'Tu historial solo existe en este teléfono. Un archivo al mes basta para no perder nada.',
		later: 'Más tarde'
	},
	calendar: {
		open: 'Añadir a mi calendario',
		title: 'Tus sesiones en el calendario',
		text: 'La aplicación no puede enviarte avisos cuando está cerrada. Tu calendario, sí.',
		period: 'Periodo',
		month: '4 semanas',
		all: 'Todo',
		time: 'Hora de las sesiones',
		reminder: 'Aviso',
		reminders: { none: 'Ninguno', short: '30 min antes', long: '2 h antes' },
		event: 'Sesión de deporte',
		private: 'Solo contiene el título «Sesión de deporte», la fecha y la duración.',
		again: 'Si mueves una sesión, vuelve a añadirlas.',
		create: (count) => `Crear el archivo (${plural(count, 'sesión', 'sesiones')})`,
		created: 'Archivo creado. Ábrelo para añadir tus sesiones.',
		none: 'No hay sesiones próximas en este periodo.'
	}
};
