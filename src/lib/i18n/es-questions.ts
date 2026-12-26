import type { QuestionMessages } from './fr-questions.ts';

export const esQuestions: QuestionMessages = {
	questions: {
		avertissement: { title: 'Antes de empezar' },
		prenom: { title: '¿Cómo te llamas?', help: 'Un nombre o un apodo. Se queda en este dispositivo.' },
		naissance: { title: '¿Cuándo naciste?', help: 'Tu edad sirve para elegir ejercicios seguros para ti.' },
		silhouette: { title: '¿Qué silueta quieres ver?', help: 'Esta elección no limita ningún ejercicio.' },
		taille: { title: '¿Cuánto mides?', help: 'Opcional. Puedes saltarte este paso.' },
		morphologie: { title: '¿Cómo es tu constitución?', help: 'Sirve para ajustar las posiciones, nunca para juzgarte.' },
		proportions: { title: 'Tus proporciones', help: 'Unos muslos largos cambian la forma de hacer una sentadilla, por ejemplo.' },
		niveau: { title: '¿Cuál es tu nivel?' },
		objectif: { title: '¿Cuál es tu objetivo principal?' },
		rythme: { title: '¿Cuánto tiempo tienes?' },
		jours: {
			title: '¿Qué días prefieres?',
			help: 'Opcional. Deja un día de descanso entre dos sesiones cuando sea posible.'
		},
		lieux: { title: '¿Dónde entrenas?', help: 'Puedes elegir varios lugares.' },
		materiel: { title: '¿Qué material tienes?', help: 'No marques nada si no tienes material.' },
		coeur: { title: '¿Te ha hablado alguna vez un médico de un problema de corazón?' },
		poitrine: {
			title: '¿Sientes a veces dolor o peso en el pecho?',
			help: 'En reposo, durante el día o durante un esfuerzo.'
		},
		malaise: { title: '¿Has tenido un desmayo, mareos o una pérdida de conocimiento?', help: 'En los últimos 12 meses.' },
		souffle: {
			title: '¿Te falta el aire de forma anormal?',
			help: 'En reposo, con un esfuerzo pequeño o con el corazón acelerado.'
		},
		operation: {
			title: '¿Has tenido una operación o una hospitalización reciente?',
			help: 'En los últimos 6 meses. Más adelante se pregunta por el parto.'
		},
		avis: {
			title: '¿Te ha desaconsejado el deporte un médico?',
			help: 'O te ha aconsejado hacerlo solo con supervisión médica.'
		},
		aide: {
			title: '¿Usas una ayuda para moverte?',
			help: 'Elige la que más usas. Los ejercicios y los dibujos se adaptan a ella.'
		},
		'appui-jambes': {
			title: '¿Puedes apoyar peso en las dos piernas?',
			help: 'Con el visto bueno de tu médico o de tu fisioterapeuta. Si no lo sabes, responde no.'
		},
		'jambes-actives': {
			title: '¿Puedes mover las piernas?',
			help: 'Estirar una rodilla o levantar un pie desde la silla, aunque sea un poco.'
		},
		'debout-appui': {
			title: '¿Puedes estar de pie con un apoyo sólido?',
			help: 'Al menos 30 segundos, con las manos en una encimera. Si no lo sabes, responde no.'
		},
		moelle: {
			title: '¿Tienes una lesión de la médula espinal por encima de la mitad de la espalda?',
			help: 'A la altura de T6 o más arriba, tetraplejia incluida. Si no lo sabes, responde sí.'
		},
		membres: {
			title: '¿Hay un brazo, una pierna o un lado que no puedas usar?',
			help: 'Puedes marcar varias respuestas. Las dos piernas amputadas: vuelve atrás y elige la silla de ruedas en la pregunta anterior. Nada que señalar: continúa.'
		},
		'prothese-jambe': {
			title: '¿Caminas con una prótesis de pierna?',
			help: 'Sin dolor, y con el visto bueno de tu equipo médico. Si no la llevas para hacer deporte, responde no.'
		},
		'main-active': {
			title: '¿Puede tu mano débil sujetar un objeto y empujar?',
			help: 'Sujetar una botella, por ejemplo, sin que duela el hombro. Si no lo sabes, responde no.'
		},
		articulations: {
			title: '¿Tienes una articulación frágil o dolorida?',
			help: 'Márcala en la lista o toca la silueta. Nada que señalar: continúa.'
		},
		general: { title: '¿Te afecta alguna de estas situaciones?', help: 'Nada que señalar: continúa.' },
		'dos-alerte': {
			title: '¿Tienes alguno de estos signos con tu dolor de espalda o de cuello?',
			help: 'Pérdida de fuerza en un brazo o una pierna, entumecimiento entre las piernas, dificultad nueva para orinar o para aguantarte, fiebre, o dolor nocturno que empeora.'
		},
		'hypertension-stable': {
			title: '¿Tienes la tensión bien controlada?',
			help: 'Por debajo de 140/90 en reposo, con o sin tratamiento. Si no lo sabes, responde no.'
		},
		'asthme-controle': {
			title: '¿Tienes el asma bien controlada?',
			help: 'Pocas molestias durante la semana y ninguna crisis reciente. Si no lo sabes, responde no.'
		},
		'diabete-hypo': {
			title: '¿Puede tu tratamiento provocar hipoglucemias?',
			help: 'Es el caso de la insulina y de algunas pastillas. Si no lo sabes, responde sí.'
		},
		'diabete-complication': {
			title: '¿Tienes alguna complicación de la diabetes?',
			help: 'En los ojos, los riñones o los nervios, o una herida en el pie.'
		},
		'arthrose-poussee': {
			title: '¿Tienes ahora una articulación hinchada o caliente?',
			help: 'Es la señal de un brote de artrosis.'
		},
		'osteoporose-fracture': {
			title: '¿Has tenido alguna fractura por la osteoporosis?',
			help: 'Una vértebra aplastada, o varias fracturas tras un golpe ligero.'
		},
		'grossesse-semaine': {
			title: '¿De cuántas semanas de embarazo estás?',
			help: 'Contadas desde el primer día de la última regla, como en tus informes. La cuenta avanza sola.'
		},
		'accouchement-date': { title: '¿Cuándo diste a luz?' },
		cesarienne: { title: '¿Fue una cesárea?' },
		perinee: {
			title: '¿Has terminado la rehabilitación del suelo pélvico?',
			help: 'Los saltos y la carrera solo vuelven después.'
		},
		chute: { title: '¿Te has caído en los últimos 12 meses?' },
		accord: {
			title: 'Necesitas el visto bueno de un médico',
			help: 'Según tus respuestas, un profesional de la salud debe dar su opinión antes de empezar.'
		},
		bilan: { title: 'Tu perfil está listo' }
	},
	form: {
		title: 'Tu perfil',
		progress: (step, total) => `Paso ${step} de ${total}`,
		start: 'Vamos',
		next: 'Continuar',
		back: 'Atrás',
		save: 'Guardar',
		finish: 'Terminar',
		cancel: 'Cancelar',
		yes: 'Sí',
		no: 'No',
		introLead: 'Creamos tu perfil paso a paso. Son unos 3 minutos.',
		introLocal: 'Tus respuestas se quedan en este dispositivo. Nadie más las ve.',
		introMedical:
			'Esta aplicación no sustituye la opinión de un médico. Para si notas dolor. Con dolor en el pecho o desmayo, llama al 112, al 911 o al número de emergencias de tu país.',
		name: 'Nombre o apodo',
		month: 'Mes',
		year: 'Año',
		height: (unit) => `Altura (${unit})`,
		feet: 'Pies',
		inches: 'Pulgadas',
		weight: (unit) => `Peso (${unit}), opcional`,
		range: (min, max) => `Entre ${min} y ${max}`,
		legs: 'Piernas',
		legsHint: 'Sentándote contra una pared, piernas largas: las rodillas sobresalen claramente.',
		arms: 'Brazos',
		armsHint: 'Con los brazos abiertos, brazos largos: tu envergadura supera tu altura.',
		sessions: 'Sesiones por semana',
		minutes: 'Duración de una sesión',
		minutesValue: (value) => `${value} min`,
		days: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
		dayNames: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
		youngEquipment:
			'Antes de los 16 años se trabaja con el peso del cuerpo y con gomas. Los pesos vendrán más tarde, con un adulto cualificado.',
		weeks: 'Semanas de embarazo',
		birthDate: 'Fecha del parto',
		clearanceFor: 'Respuestas afectadas',
		clearance: 'Tengo el visto bueno de un médico o de una matrona para hacer deporte',
		clearanceLater:
			'¿Todavía no? Puedes terminar sin marcar la casilla. Tu perfil se guardará, y los ejercicios se abrirán en cuanto confirmes ese visto bueno.',
		readyText: 'Esto es lo que la aplicación tiene en cuenta para proponerte ejercicios seguros.',
		missing: 'Responde a esta pregunta para continuar.',
		invalid: 'Comprueba el valor introducido.',
		body: 'Silueta elegida',
		joints: 'Articulaciones marcadas en la silueta, vista por detrás',
		whichSide: '¿de qué lado?',
		sideText: 'Indica de qué lado te duele: los ejercicios que se hacen con el otro lado siguen disponibles.',
		noAid: 'Ninguna ayuda',
		saveError: 'No se ha podido guardar el perfil. Comprueba el espacio libre y vuelve a intentarlo.'
	}
};
