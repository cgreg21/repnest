import type { ProfileMessages } from './fr-profile.ts';

export const esProfile: ProfileMessages = {
	phases: { toi: 'Tú', corps: 'Tu cuerpo', objectif: 'Tu objetivo', materiel: 'Tu material', sante: 'Tu salud' },
	sexes: { femme: 'Mujer', homme: 'Hombre', neutre: 'Sin especificar' },
	builds: {
		longiligne: { label: 'Delgada', hint: 'Huesos finos, extremidades largas' },
		intermediaire: { label: 'Intermedia', hint: 'Entre las dos, o no lo sabes' },
		robuste: { label: 'Robusta', hint: 'Huesos anchos, complexión fuerte' }
	},
	proportions: {
		legs: { courtes: 'Cortas', moyennes: 'Medias', longues: 'Largas' },
		arms: { courtes: 'Cortos', moyennes: 'Medios', longues: 'Largos' }
	},
	levels: {
		1: { label: 'Principiante', hint: 'Empiezo o vuelvo después de una pausa larga' },
		2: { label: 'Intermedio', hint: 'Entreno con regularidad desde hace más de 6 meses' },
		3: { label: 'Avanzado', hint: 'Entreno desde hace más de 2 años y domino los movimientos' }
	},
	goals: {
		force: { label: 'Fuerza', hint: 'Cargar, empujar y tirar con más facilidad' },
		muscle: { label: 'Ganar músculo', hint: 'Desarrollar tus músculos' },
		endurance: { label: 'Resistencia', hint: 'Aguantar más sin quedarte sin aliento' },
		forme: { label: 'Volver a estar en forma', hint: 'Un poco de todo, con suavidad' },
		mobilite: { label: 'Flexibilidad y postura', hint: 'Moverte con más libertad y menos rigidez' }
	},
	places: { maison: 'Casa', salle: 'Gimnasio', travail: 'Trabajo', exterieur: 'Exterior' },
	equipment: {
		tapis: 'Esterilla',
		elastiques: 'Gomas elásticas',
		halteres: 'Mancuernas',
		kettlebell: 'Kettlebell',
		'barre-banc': 'Barra y banco',
		'barre-traction': 'Barra de dominadas',
		machines: 'Máquinas de gimnasio',
		velo: 'Bicicleta',
		rameur: 'Máquina de remo',
		elliptique: 'Bicicleta elíptica',
		batons: 'Bastones de marcha',
		chien: 'Un perro',
		partenaire: 'Una persona para entrenar'
	},
	conditions: {
		lombaires: 'Zona lumbar',
		hernie: 'Hernia discal',
		cervicales: 'Cuello (cervicales)',
		epaule: 'Hombro',
		coude: 'Codo',
		poignet: 'Muñeca',
		hanche: 'Cadera',
		genou: 'Rodilla',
		cheville: 'Tobillo',
		hypertension: 'Hipertensión',
		asthme: 'Asma',
		diabete: 'Diabetes',
		surpoids: 'Sobrepeso importante',
		arthrose: 'Artrosis',
		osteoporose: 'Osteoporosis',
		grossesse: 'Embarazo',
		'post-partum': 'Parto hace menos de un año',
		canne: 'Bastón',
		deambulateur: 'Andador',
		bequilles: 'Muletas',
		fauteuil: 'Silla de ruedas',
		'un-bras': 'Un solo brazo hábil',
		'amputation-jambe': 'Amputación de una pierna',
		hemiplegie: 'Un lado débil o paralizado (hemiplejia)'
	},
	sides: { gauche: 'Izquierda', droite: 'Derecha', deux: 'Los dos' },
	sided: (joint: string, side: 'gauche' | 'droite') => `${joint} (${side === 'gauche' ? 'izquierda' : 'derecha'})`,
	manage: {
		cancel: 'Cancelar',
		edit: 'Editar',
		none: 'Ninguno',
		notSaid: 'Sin indicar',
		age: (value) => `${value} años`,
		sessions: (count, minutes) => `${count} sesiones de ${minutes} min por semana`,
		others: 'Perfiles en este dispositivo',
		current: 'Activo',
		use: 'Usar',
		add: 'Añadir un perfil',
		create: 'Crear mi perfil',
		remove: 'Eliminar este perfil',
		removeTitle: (name) => `¿Eliminar el perfil de ${name}?`,
		removeText: 'Sus respuestas, su programa y su historial se borrarán de este dispositivo. Es definitivo.',
		removeConfirm: 'Eliminar',
		healthNone: 'Nada que señalar',
		cleared: 'Visto bueno médico confirmado'
	},
	catalog: { young: 'No antes de la edad prevista para este ejercicio.' },
	display: {
		title: 'Vista',
		names: { simple: 'Sencilla', avance: 'Avanzada' },
		texts: {
			simple: 'Lo esencial para entrenar. Las indicaciones de salud se muestran siempre.',
			avance: 'Todo: las 26 semanas, los filtros, el detalle de las series, las gráficas y las pruebas.'
		},
		change: 'Pasar a la vista avanzada',
		program: 'Las 26 semanas de un vistazo, las fases y el reinicio están en la vista avanzada.',
		exercises: 'Los filtros y los ejercicios para otro material están en la vista avanzada.',
		exercise: 'El mapa de los músculos, las variantes y los ejercicios de sustitución están en la vista avanzada.',
		progress: 'El volumen, la gráfica de cada ejercicio y las pruebas están en la vista avanzada.'
	},
	settings: {
		title: 'Perfil y ajustes',
		heading: 'Ajustes',
		language: 'Idioma',
		languageAuto: 'Auto',
		theme: 'Tema',
		themeAuto: 'Auto',
		themeLight: 'Claro',
		themeDark: 'Oscuro',
		sound: 'Sonidos del temporizador',
		vibration: 'Vibración',
		units: 'Medidas',
		unitNames: { metrique: 'kg y cm', imperial: 'Libras y pulgadas' },
		voice: 'Indicaciones en voz alta',
		voiceText: 'El ejercicio, la serie y el descanso se anuncian durante la sesión, con la voz del teléfono y sin internet.',
		voiceNone: 'No hay ninguna voz en este idioma instalada en este teléfono. Añade una en sus ajustes de síntesis de voz.',
		contrast: 'Contraste alto',
		contrastText: 'Fondo liso, textos y contornos más marcados.',
		large: 'Números grandes',
		largeText: 'El temporizador y las repeticiones se ven muy grandes durante la sesión.',
		data: 'Datos'
	},
	install: {
		title: 'Instalar la aplicación',
		why: 'Se abrirá a pantalla completa y tus datos se conservarán mejor.',
		button: 'Instalar',
		ios: 'En iPhone o iPad: toca Compartir y luego «Añadir a pantalla de inicio».',
		android: 'En Android: abre el menú del navegador y luego «Instalar aplicación».',
		done: 'La aplicación está instalada.'
	},
	medical: {
		title: 'Aviso de salud',
		text: 'Esta aplicación no sustituye la opinión de un médico. Para si notas dolor. Con dolor en el pecho o desmayo, llama al 112, al 911 o al número de emergencias de tu país.'
	}
};
