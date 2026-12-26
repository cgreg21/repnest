import type { ReferenceId } from '../data/sources.ts';
import type { SourcesMessages } from './fr-sources.ts';

/** Titre simple, et ce que la source apporte à l’application. */
const references: Record<ReferenceId, { title: string; text: string }> = {
	assis: {
		title: 'Ejercicios en silla',
		text: 'Gestos sencillos para hacer en una silla. Han guiado los ejercicios en silla de la aplicación.'
	},
	epaules: {
		title: 'Hombros en silla de ruedas',
		text: 'Un programa para estirar y fortalecer los hombros, que trabajan mucho al empujar una silla de ruedas.'
	},
	amputation: {
		title: 'Ejercicios tras la amputación de una pierna',
		text: 'Una ficha de fisioterapia: mantener la cadera flexible y fuerte, con o sin prótesis.'
	},
	bras: {
		title: 'Rehabilitación tras la amputación de un brazo',
		text: 'Por qué cuidar el brazo hábil, que hace todo el trabajo, y fortalecer también la espalda y el abdomen.'
	},
	otago: {
		title: 'Programa de equilibrio Otago',
		text: 'Un programa para prevenir caídas: primero con apoyo y luego sin él. La aplicación sigue esa progresión.'
	},
	pompes: {
		title: 'Posición de las manos en las flexiones',
		text: 'Medida de los músculos en 40 personas: con las manos juntas, el pecho y los tríceps trabajan más que con las manos abiertas.'
	},
	hanches: {
		title: 'Ejercicios para los glúteos',
		text: 'Comparación de 18 ejercicios. Sirvió para situar la almeja, las planchas laterales y los gestos a una pierna.'
	},
	abdos: {
		title: 'Ejercicios habituales de abdominales',
		text: 'Medida de los músculos del abdomen y la cadera. El encogimiento hace trabajar mucho los abdominales.'
	},
	'crunch-inverse': {
		title: 'Ejercicios de abdominales clásicos y menos conocidos',
		text: 'Otra comparación, con el encogimiento inverso y gestos menos habituales.'
	},
	'bas-ventre': {
		title: 'Parte alta y baja de los abdominales',
		text: 'Los estudios no coinciden en este punto. Por eso la aplicación no promete trabajar solo la parte baja del abdomen.'
	},
	'dos-menage': {
		title: 'Fortalecer el abdomen cuidando la espalda',
		text: 'Los trabajos del investigador Stuart McGill, origen del encogimiento corto con las manos bajo la espalda.'
	},
	visage: {
		title: 'Tirón a la cara',
		text: 'La ficha del movimiento, para comprobar los músculos: la parte trasera de los hombros y la espalda alta.'
	},
	pullover: {
		title: 'Pullover',
		text: 'Una presentación del movimiento: trabaja el pecho antes que la espalda.'
	},
	elliptique: {
		title: 'Articulaciones en la bicicleta elíptica',
		text: 'Poco impacto, pero las rodillas y la parte delantera de los muslos trabajan más que al caminar.'
	},
	etirements: {
		title: 'Nuevas recomendaciones sobre los estiramientos',
		text: 'El resumen de un consenso de expertos: cuánto tiempo aguantar y cuántas veces.'
	},
	'limites-etirements': {
		title: 'Lo que los estiramientos no hacen',
		text: 'El mismo consenso los desaconseja para evitar lesiones o recuperar mejor. La aplicación no lo promete.'
	},
	duo: {
		title: 'Ejercicios en pareja con el peso del cuerpo',
		text: 'La plancha con choque de manos, la carretilla, la elevación de piernas y el consejo de elegir a alguien de fuerza parecida.'
	},
	'duo-force': {
		title: 'Fuerza en pareja',
		text: 'La silla espalda con espalda, la plancha con choque de manos y la carretilla.'
	},
	'etirement-aide': {
		title: 'Estirar con ayuda',
		text: 'Hablar durante todo el estiramiento y avanzar solo unos grados más.'
	},
	nordique: {
		title: 'Curl nórdico y lesiones',
		text: 'En deportistas, este ejercicio redujo hasta un 51 % las lesiones de la parte trasera del muslo.'
	},
	yoga: {
		title: 'Construir una sesión de yoga',
		text: 'El orden de las posturas: puesta en marcha, de pie, en el suelo y relajación.'
	},
	force: {
		title: 'Fuerza: cuántas series y sesiones',
		text: 'La síntesis más reciente: sesiones por semana, series por músculo y repeticiones en reserva.'
	},
	progression: {
		title: 'Subir el peso',
		text: 'Cuánto peso añadir y en qué momento.'
	},
	charges: {
		title: 'Pesos de inicio',
		text: 'Lo que levantan practicantes voluntarios, según su sexo, su peso y su edad. La aplicación propone menos.'
	},
	repetitions: {
		title: 'Del peso máximo al peso de una serie',
		text: 'La fórmula de Epley, que estima el peso según el número de repeticiones.'
	},
	repos: {
		title: 'Descanso entre series',
		text: 'Para desarrollar un músculo, conviene descansar más de 60 segundos; a partir de 90, apenas se nota la mejora.'
	},
	allegees: {
		title: 'Semanas ligeras',
		text: 'La opinión de expertos sobre estas semanas: cada cuánto y cómo reducir el trabajo.'
	},
	arret: {
		title: 'Efectos de dejar de entrenar',
		text: 'Lo que se pierde de fuerza y de músculo tras una pausa. Útil para volver bien.'
	},
	oms: {
		title: 'Actividad física: las recomendaciones mundiales',
		text: 'Cuánto moverse cada semana a cada edad, también para personas con discapacidad.'
	},
	marche: {
		title: 'Caminar 5 minutos cada 30 minutos',
		text: 'El consejo que acompaña a las minisesiones, para quien pasa mucho tiempo en una silla.'
	},
	portee: {
		title: 'Prueba de equilibrio en silla',
		text: 'Una prueba fiable, pero descartada: sin nadie al lado, puede hacerte caer de la silla de ruedas.'
	},
	'has-guide': {
		title: 'Actividad física y salud: la guía para médicos',
		text: 'La base del cuestionario: cuándo pedir opinión médica y qué signos obligan a parar.'
	},
	urgence: {
		title: 'Infarto y parada cardíaca: cómo reaccionar',
		text: 'Llamar enseguida a emergencias y qué decirles. Es una página francesa: da los números de Francia.'
	},
	'has-hta': {
		title: 'Hipertensión',
		text: 'Las precauciones con la tensión alta: respiración, intensidad y límites que no hay que superar.'
	},
	'has-asthme': {
		title: 'Asma',
		text: 'El calentamiento, el inhalador de rescate a mano y las condiciones que conviene evitar.'
	},
	'has-diabete': {
		title: 'Diabetes tipo 2',
		text: 'Vigilar la glucosa y los pies, y evitar las hipoglucemias.'
	},
	'has-surpoids': {
		title: 'Sobrepeso y obesidad',
		text: 'Alargar primero la duración y luego subir la intensidad, con poco impacto.'
	},
	'has-lombalgie': {
		title: 'Dolor de espalda',
		text: 'Mantenerse activo ayuda a curarse. La fuente de los signos que exigen una consulta rápida.'
	},
	'has-arthrose': {
		title: 'Artrosis',
		text: 'Moverse protege la articulación, salvo durante un brote, cuando debe descansar.'
	},
	bjsm: {
		title: 'Osteoporosis',
		text: 'El consenso de expertos británicos: sí a la fuerza y al equilibrio, no a la espalda redondeada con peso.'
	},
	'yoga-os': {
		title: 'Yoga y vértebras frágiles',
		text: 'Por qué se descartan algunas posturas con osteoporosis: flexiones, extensiones y torsiones fuertes.'
	},
	'has-grossesse': {
		title: 'Embarazo y posparto',
		text: 'Qué esfuerzos mantener, cuáles evitar y qué signos obligan a parar.'
	},
	csep: {
		title: 'El primer año después del parto',
		text: 'Las recomendaciones canadienses para retomar la actividad poco a poco.'
	},
	'has-ado': {
		title: 'Niños y adolescentes',
		text: 'Por qué la aplicación no propone pesos antes de los 16 años.'
	},
	'has-chutes': {
		title: 'Personas mayores con riesgo de caída',
		text: 'Por qué se trabaja el equilibrio en cada sesión desde los 65 años, con un apoyo cerca.'
	},
	'chiens-chutes': {
		title: 'Caídas paseando a un perro',
		text: 'Fracturas más frecuentes después de los 65 años. De ahí los consejos sobre la correa.'
	},
	moelle: {
		title: 'Lesión medular',
		text: 'Las recomendaciones internacionales: cuánto cardio y cuánta fuerza cada semana.'
	},
	avc: {
		title: 'Actividad física después de un ictus',
		text: 'La guía para médicos: beneficios, precauciones y elección de los ejercicios.'
	},
	'avc-chronique': {
		title: 'Rehabilitación mucho después de un ictus',
		text: 'Por qué seguir trabajando el lado débil, incluso meses después.'
	},
	'avc-epaule': {
		title: 'Dolor de hombro después de un ictus',
		text: 'No tirar nunca del brazo débil ni levantarlo demasiado sin control.'
	},
	ansur: {
		title: 'Medidas del cuerpo humano',
		text: 'Las medidas de unas 6000 personas. Sirvieron para comprobar las proporciones de las siluetas.'
	},
	opensim: {
		title: 'Modelo del esqueleto y de los músculos',
		text: 'Un modelo de investigación. Sirvió para situar las inserciones de los músculos de la cadera.'
	},
	'grand-fessier': {
		title: 'El glúteo mayor',
		text: 'Una descripción del músculo: dónde se inserta y para qué sirve.'
	},
	'moyen-fessier': {
		title: 'El glúteo medio',
		text: 'Una descripción del músculo que mantiene recta la pelvis al caminar.'
	}
};

export const esSources: SourcesMessages = {
	references,
	groups: { exercices: 'Ejercicios', programme: 'Programa', sante: 'Salud y seguridad', silhouettes: 'Siluetas' },
	title: 'Fuentes',
	open: 'Ver las fuentes',
	intro: 'Estudios, guías y recomendaciones en los que se basan los ejercicios y el programa.',
	lead: 'Lo que ha servido para elegir los ejercicios, ajustar el programa y escribir las reglas de salud.',
	online: 'Las páginas se abren en el navegador, en francés o en inglés. Hace falta conexión.',
	limits: {
		title: 'Sin fuente directa',
		text: [
			'Las indicaciones de cada ejercicio se han escrito para la aplicación: no todos tienen su propio estudio.',
			'Cuando ninguna fuente lo aclaraba, se eligió la opción más prudente, sobre todo para las articulaciones frágiles y las ayudas para caminar.',
			'Ningún profesional de la salud o del deporte ha revisado todavía el conjunto.'
		]
	}
};
