import type { FlowsMessages } from './fr-flows.ts';

const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;

export const esFlows: FlowsMessages = {
	names: {
		reveil: { name: 'Despertar suave', text: 'Gestos lentos y luego algunos estiramientos.' },
		'yoga-debout': { name: 'Yoga de pie', text: 'Posturas que tonifican las piernas, y luego sueltas.' },
		'yoga-complet': { name: 'Yoga completo', text: 'Todo el cuerpo, con una relajación para terminar.' },
		dos: { name: 'Espalda sin prisa', text: 'La espalda se redondea, gira y descansa.' },
		hanches: { name: 'Caderas y piernas', text: 'Caderas, muslos y gemelos.' },
		souplesse: { name: 'Flexibilidad completa', text: 'Todo el cuerpo, de los hombros a los tobillos.' },
		soir: { name: 'Relajación de la noche', text: 'Posturas tranquilas, sin forzar.' },
		'yoga-chaise': { name: 'Yoga en silla', text: 'En una silla o en tu silla de ruedas.' },
		epaules: { name: 'Hombros y cuello', text: 'Para soltar la parte superior del cuerpo.' },
		abdos: { name: 'Abdominales', text: 'Abdomen, cintura y zona lumbar, sin forzar el cuello.' },
		'jambes-fessiers': { name: 'Piernas y glúteos', text: 'Muslos, glúteos y gemelos.' },
		'haut-du-corps': { name: 'Tren superior', text: 'Brazos, pecho, hombros y espalda.' },
		'corps-entier': { name: 'Cuerpo entero', text: 'Un ejercicio para cada gran grupo muscular.' },
		'renfo-assis': { name: 'Fuerza en silla', text: 'Brazos, abdomen y piernas, en una silla o en tu silla de ruedas.' },
		'a-deux': { name: 'En pareja', text: 'Ejercicios cara a cara, para moveros a la vez.' },
		'cardio-doux': { name: 'Cardio sin saltos', text: 'La respiración se acelera, siempre con un pie en el suelo.' },
		'cardio-assis': { name: 'Cardio en silla', text: 'La respiración se acelera con los brazos, sin levantarte.' }
	},
	positions: { debout: 'De pie', sol: 'En el suelo', assis: 'En silla' },
	title: 'Sesiones guiadas',
	lead: 'Elige una sesión: todo se encadena sin tocar el teléfono.',
	kinds: { yoga: 'Yoga', souplesse: 'Flexibilidad', renfo: 'Fuerza', cardio: 'Cardio' },
	unknown: 'Esta sesión no es adecuada para tu situación.',
	time: '¿Cuánto tiempo?',
	minutes: (values) =>
		(values.length > 1 ? `${values.slice(0, -1).join(', ')} o ${values.at(-1)} min` : `${values[0]} min`).replaceAll(' ', '\u00a0'),
	poses: (count) => plural(count, 'postura'),
	exercises: (count) => plural(count, 'ejercicio'),
	start: 'Empezar',
	needs: 'Necesitas',
	list: 'Contenido de la sesión',
	adapted: (replaced, removed) =>
		`Adaptada a tu salud: ${[
			...(replaced ? [plural(replaced, 'ejercicio sustituido', 'ejercicios sustituidos')] : []),
			...(removed ? [plural(removed, replaced ? 'retirado' : 'ejercicio retirado', replaced ? 'retirados' : 'ejercicios retirados')] : [])
		].join(' y ')}.`,
	how: 'Cómo funciona',
	howText: [
		'Pon el teléfono donde puedas verlo. Un sonido anuncia cada cambio.',
		'Estira hasta notar una tensión ligera, nunca dolor.',
		'Respira despacio, sin retener el aire.',
		'¿Necesitas más tiempo? Toca «Pausa».'
	],
	howEffort: [
		'Pon el teléfono donde puedas verlo. Un sonido anuncia cada cambio.',
		'Trabaja a tu ritmo: debes poder decir una frase corta.',
		'Suelta el aire durante el esfuerzo, sin retenerlo nunca.',
		'¿Demasiado duro? Baja el ritmo o toca «Pausa». Para si notas dolor.'
	]
};
