import type { ExerciseText } from '../data/types.ts';

/** Exercices en espagnol. Même ordre et mêmes clés que fr-exercises.ts : un test le vérifie. */
/* Respirations les plus courantes. */
const LOWER = 'Toma aire al bajar, suelta el aire al subir.';
const PULL = 'Suelta el aire al tirar, toma aire al volver.';
const PUSH = 'Suelta el aire al empujar, toma aire al volver.';
const EFFORT = 'Suelta el aire durante el esfuerzo, toma aire al volver.';
const CALM = 'Respira despacio, sin aguantar nunca la respiración.';
const EVEN = 'Mantén una respiración regular: debes poder decir una frase corta.';
const LIFT = 'Suelta el aire al subir, toma aire al bajar.';
const SHORT = 'Respiraciones cortas y regulares.';
const JUMP = 'Suelta el aire en cada salto.';
const OPEN = 'Toma aire al abrir, suelta el aire al volver.';
const LEAN = 'Suelta el aire al inclinarte, toma aire al volver.';
const SQUEEZE = 'Suelta el aire al apretar, toma aire al soltar.';
const STAND = 'Suelta el aire al levantarte, toma aire al sentarte.';
const REACH = 'Suelta el aire al estirar, toma aire al volver.';
const TURN = 'Suelta el aire al girar, toma aire al volver al centro.';
const PUNCH = 'Suelta el aire en cada golpe.';

/* Conseils de placement partagés par plusieurs exercices. */
const TIP_1 = 'Separa un poco más los pies y eleva los talones 2 cm: el tronco quedará más erguido.';
const TIP_2 = 'Puedes dejar los pies al ancho de la cadera y el tronco bien erguido.';
const TIP_3 = 'Gira las puntas de los pies hacia fuera para dejar sitio a la cadera.';
const TIP_4 = 'Da un paso más largo para mantener casi vertical la espinilla delantera.';
const TIP_5 = 'Dobla un poco más las rodillas para mantener la espalda plana hasta abajo.';
const TIP_6 = 'Para por debajo de las rodillas si la espalda empieza a redondearse.';
const TIP_7 = 'Adelanta más el pie delantero para mantener el talón en el suelo.';
const TIP_8 = 'Baja menos: tus brazos largos estiran más los hombros.';

export const exercises: Record<string, ExerciseText> = {
	'squat-goblet': {
		name: 'Sentadilla goblet con mancuerna',
		steps: [
			'Sujeta una mancuerna con las dos manos contra el pecho.',
			'Separa los pies al ancho de los hombros.',
			'Baja llevando la cadera atrás, como para sentarte.',
			'Empuja con todo el pie para subir.'
		],
		breathing: LOWER,
		mistakes: ['Dejar que las rodillas se metan hacia dentro', 'Levantar los talones'],
		tips: { 'jambes-longues': TIP_1, 'jambes-courtes': TIP_2, robuste: TIP_3 }
	},
	'fente-arriere-halteres': {
		name: 'Zancada atrás con mancuernas',
		steps: [
			'De pie, una mancuerna en cada mano, brazos a los lados.',
			'Da un paso largo hacia atrás.',
			'Baja hasta que la rodilla de atrás casi roce el suelo.',
			'Empuja con el pie delantero para volver.'
		],
		breathing: LOWER,
		mistakes: ['Dar un paso demasiado corto', 'Inclinar el tronco hacia un lado'],
		tips: { 'jambes-longues': TIP_4 }
	},
	'souleve-roumain-halteres': {
		name: 'Peso muerto rumano con mancuernas',
		steps: [
			'De pie, mancuernas delante de los muslos, rodillas apenas dobladas.',
			'Lleva la cadera atrás y deja que el tronco se incline.',
			'Baja las mancuernas junto a las piernas, espalda plana.',
			'Aprieta los glúteos para subir.'
		],
		breathing: LOWER,
		mistakes: ['Redondear la espalda', 'Doblar las rodillas como en una sentadilla'],
		tips: { 'jambes-longues': TIP_5, 'bras-courts': TIP_6 }
	},
	'developpe-sol-halteres': {
		name: 'Press en el suelo con mancuernas',
		steps: [
			'Túmbate boca arriba, pies apoyados, mancuernas sobre el pecho.',
			'Baja hasta apoyar suavemente los codos en el suelo.',
			'Mantén los codos a medio camino entre el cuerpo y los hombros.',
			'Empuja las mancuernas hacia el techo.'
		],
		breathing: PUSH,
		mistakes: ['Dejar caer los codos en el suelo', 'Abrir los codos a la altura de los hombros'],
		tips: { 'bras-longs': 'El suelo limita la bajada: esta versión va bien con tus brazos largos.' }
	},
	'developpe-epaules-halteres': {
		name: 'Press de hombros con mancuernas',
		steps: [
			'De pie, mancuernas a la altura de los hombros, palmas al frente.',
			'Aprieta los glúteos y el abdomen.',
			'Empuja las mancuernas por encima de la cabeza.',
			'Baja despacio hasta los hombros.'
		],
		breathing: PUSH,
		mistakes: ['Arquear la zona lumbar', 'Adelantar la cabeza bajo el peso'],
		tips: { 'bras-longs': 'Usa menos peso que en los ejercicios de pecho: la palanca es más larga.' }
	},
	'elevations-laterales': {
		name: 'Elevaciones laterales con mancuernas',
		steps: [
			'De pie, una mancuerna ligera en cada mano.',
			'Sube los brazos a los lados, codos un poco doblados.',
			'Para a la altura de los hombros.',
			'Baja en dos segundos.'
		],
		breathing: LIFT,
		mistakes: ['Tomar impulso con la espalda', 'Subir los hombros hacia las orejas'],
		tips: { 'bras-longs': 'Dobla un poco más los codos para aliviar los hombros.' }
	},
	'rowing-haltere': {
		name: 'Remo a un brazo con mancuerna',
		steps: [
			'Apoya una mano en un banco o una silla estable, espalda plana.',
			'Deja colgar el otro brazo con la mancuerna.',
			'Tira del codo hacia la cadera, cerca del cuerpo.',
			'Baja despacio y luego cambia de lado.'
		],
		breathing: PULL,
		mistakes: ['Girar el tronco para terminar el gesto', 'Tirar hacia el hombro en vez de hacia la cadera']
	},
	'curl-halteres': {
		name: 'Curl de bíceps con mancuernas',
		steps: [
			'De pie, brazos estirados, palmas al frente.',
			'Mantén los codos pegados al cuerpo.',
			'Dobla los brazos hasta el pecho.',
			'Baja en dos segundos.'
		],
		breathing: LIFT,
		mistakes: ['Balancear el tronco', 'Adelantar los codos']
	},
	'extension-triceps-haltere': {
		name: 'Extensión de tríceps tras la cabeza',
		steps: [
			'Sujeta una mancuerna con las dos manos sobre la cabeza.',
			'Dobla los codos para bajarla detrás de la nuca.',
			'Mantén los codos apuntando al techo.',
			'Estira los brazos sin mover los hombros.'
		],
		breathing: 'Toma aire al bajar, suelta el aire al estirar los brazos.',
		mistakes: ['Abrir los codos', 'Arquear la zona lumbar']
	},
	'marche-fermier': {
		name: 'Paseo del granjero',
		steps: [
			'Coge una mancuerna en cada mano, espalda plana.',
			'Mantén el tronco erguido, hombros bajos.',
			'Camina con pasos cortos y regulares.',
			'Deja las mancuernas doblando las rodillas.'
		],
		breathing: EVEN,
		mistakes: ['Dejar caer los hombros hacia delante', 'Caminar demasiado rápido'],
		tips: { 'bras-longs': 'Dobla apenas los codos para que las mancuernas no toquen las rodillas.' }
	},
	'mollets-halteres': {
		name: 'Elevación de talones con mancuernas',
		steps: [
			'De pie, una mancuerna en cada mano.',
			'Sube sobre las puntas de los pies.',
			'Aguanta un segundo arriba.',
			'Baja los talones despacio.'
		],
		breathing: LIFT,
		mistakes: ['Rebotar abajo', 'Dejar que los tobillos se vayan hacia fuera']
	},
	'squat-bulgare-halteres': {
		name: 'Sentadilla búlgara con mancuernas',
		steps: [
			'Apoya el empeine de un pie en un banco detrás de ti.',
			'Sujeta una mancuerna en cada mano.',
			'Baja recto hacia el suelo sobre la pierna delantera.',
			'Sube empujando con el talón delantero.'
		],
		breathing: LOWER,
		mistakes: ['Empujar con la pierna de atrás', 'Colocarte demasiado cerca del banco'],
		tips: { 'jambes-longues': TIP_7 }
	},
	'swing-kettlebell': {
		name: 'Swing con kettlebell',
		steps: [
			'Pies separados, agarra la kettlebell con las dos manos.',
			'Lleva la cadera atrás y pasa el peso entre las piernas.',
			'Estira la cadera de golpe para hacerlo subir.',
			'Deja que baje y repite, brazos relajados.'
		],
		breathing: 'Suelta el aire de golpe cuando se estira la cadera.',
		mistakes: ['Levantar el peso con los brazos', 'Hacer una sentadilla en vez de llevar la cadera atrás'],
		tips: { 'jambes-longues': TIP_5 }
	},
	'souleve-kettlebell': {
		name: 'Peso muerto con kettlebell',
		steps: [
			'Coloca la kettlebell entre los pies.',
			'Lleva la cadera atrás, dobla las rodillas y agarra el asa.',
			'Con la espalda plana, empuja el suelo para subir.',
			'Déjala en el suelo llevando la cadera atrás.'
		],
		breathing: EFFORT,
		mistakes: ['Redondear la espalda', 'Tirar con los brazos'],
		tips: { 'bras-courts': 'Pon la kettlebell sobre un escalón o un libro grande para empezar más alto.' }
	},
	'squat-kettlebell': {
		name: 'Sentadilla goblet con kettlebell',
		steps: [
			'Sujeta la kettlebell por los lados, contra el pecho.',
			'Separa los pies al ancho de los hombros.',
			'Baja entre las rodillas, tronco erguido.',
			'Empuja con todo el pie para subir.'
		],
		breathing: LOWER,
		mistakes: ['Alejar el peso del cuerpo', 'Dejar que las rodillas se metan hacia dentro'],
		tips: { 'jambes-longues': TIP_1, robuste: TIP_3 }
	},
	'rowing-kettlebell': {
		name: 'Remo a un brazo con kettlebell',
		steps: [
			'Un pie delante, apoya el antebrazo libre en el muslo.',
			'Inclínate, espalda plana, kettlebell colgando del brazo.',
			'Tira del codo hacia la cadera.',
			'Baja despacio y luego cambia de lado.'
		],
		breathing: PULL,
		mistakes: ['Redondear la espalda', 'Girar los hombros']
	},
	'porter-valise': {
		name: 'Paseo con un solo peso',
		steps: [
			'Lleva la kettlebell en un solo lado, como una maleta.',
			'Mantén los dos hombros a la misma altura.',
			'Camina despacio, tronco erguido.',
			'Cambia de mano en cada serie.'
		],
		breathing: EVEN,
		mistakes: ['Inclinarte hacia el lado del peso', 'Inclinarte hacia el lado contrario']
	},
	'developpe-couche': {
		name: 'Press de banca con barra',
		steps: [
			'Túmbate, pies en el suelo, omóplatos juntos sobre el banco.',
			'Baja la barra hacia la mitad del pecho.',
			'Mantén las muñecas rectas sobre los codos.',
			'Empuja la barra hacia arriba. Pide a alguien que te vigile.'
		],
		breathing: PUSH,
		mistakes: ['Hacer rebotar la barra', 'Despegar la cadera del banco'],
		tips: { 'bras-longs': TIP_8, robuste: 'Un agarre un poco más abierto puede ser más cómodo.' }
	},
	'developpe-incline-halteres': {
		name: 'Press inclinado con mancuernas',
		steps: [
			'Pon el respaldo a unos 30 grados.',
			'Coloca las mancuernas por encima de los hombros.',
			'Bájalas a cada lado del pecho.',
			'Empújalas hacia el techo.'
		],
		breathing: PUSH,
		mistakes: ['Poner el respaldo demasiado vertical', 'Bajar más de lo que permiten los hombros'],
		tips: { 'bras-longs': TIP_8 }
	},
	'squat-barre': {
		name: 'Sentadilla con barra',
		steps: [
			'Apoya la barra en la espalda alta, nunca en el cuello.',
			'Separa los pies y toma mucho aire.',
			'Baja con la barra sobre la mitad del pie.',
			'Sube empujando el suelo. Coloca los topes de seguridad antes de empezar.'
		],
		breathing: LOWER,
		mistakes: ['Levantar los talones', 'Dejar que el tronco caiga hacia delante', 'Olvidar los topes de seguridad'],
		tips: { 'jambes-longues': 'Empieza por la sentadilla goblet o al cajón, talones elevados, antes de la barra.', 'jambes-courtes': TIP_2, robuste: TIP_3 }
	},
	'squat-box': {
		name: 'Sentadilla al cajón con barra',
		steps: [
			'Coloca un cajón o un banco estable detrás de ti.',
			'Barra en la espalda alta, lleva la cadera atrás.',
			'Siéntate con suavidad, sin aflojar.',
			'Sube empujando con los talones.'
		],
		breathing: LOWER,
		mistakes: ['Dejarte caer en el cajón', 'Balancear el tronco para levantarte'],
		tips: { 'jambes-longues': 'El cajón te marca la profundidad: va bien con tus piernas largas.' }
	},
	'souleve-de-terre': {
		name: 'Peso muerto con barra',
		steps: [
			'Barra sobre la mitad de los pies, contra las espinillas.',
			'Agárrala, espalda plana, hombros justo delante de la barra.',
			'Empuja el suelo y mantén la barra cerca de ti.',
			'Ponte de pie y déjala en el suelo llevando la cadera atrás.'
		],
		breathing: 'Toma aire abajo, suéltalo al llegar arriba.',
		mistakes: ['Redondear la espalda', 'Alejar la barra de las piernas', 'Echarte hacia atrás arriba'],
		tips: { 'bras-courts': 'Eleva la barra unos centímetros para mantener la espalda plana.', 'jambes-longues': 'Empieza con la cadera un poco más alta, sin redondear la espalda.' }
	},
	'souleve-roumain': {
		name: 'Peso muerto rumano con barra',
		steps: [
			'De pie, barra contra los muslos, rodillas apenas dobladas.',
			'Lleva la cadera atrás con la espalda plana.',
			'Baja hasta notar que se estira la parte trasera de los muslos.',
			'Aprieta los glúteos para subir.'
		],
		breathing: LOWER,
		mistakes: ['Redondear la espalda', 'Intentar tocar el suelo'],
		tips: { 'jambes-longues': TIP_5, 'bras-courts': TIP_6 }
	},
	'rowing-barre': {
		name: 'Remo inclinado con barra',
		steps: [
			'Inclina el tronco desde la cadera, espalda plana.',
			'Deja colgar la barra, brazos estirados.',
			'Tira de la barra hacia el ombligo.',
			'Bájala sin mover la espalda.'
		],
		breathing: PULL,
		mistakes: ['Incorporarte en cada repetición', 'Tirar con las muñecas'],
		tips: { 'jambes-longues': 'Dobla más las rodillas para aliviar la zona lumbar.' }
	},
	'developpe-militaire': {
		name: 'Press militar con barra',
		steps: [
			'De pie, barra en lo alto del pecho, manos algo más abiertas que los hombros.',
			'Aprieta el abdomen y los glúteos.',
			'Empuja la barra sobre la cabeza, llevando un poco la barbilla atrás.',
			'Bájala con control.'
		],
		breathing: PUSH,
		mistakes: ['Inclinarte hacia atrás', 'Empujar la barra hacia delante'],
		tips: { 'bras-longs': 'Sube el peso muy poco a poco: tu recorrido es más largo.' }
	},
	'hip-thrust': {
		name: 'Empuje de cadera con barra',
		steps: [
			'Apoya la espalda alta en un banco estable.',
			'Coloca la barra en el pliegue de la cadera, con una protección.',
			'Sube la cadera hasta alinear hombros y rodillas.',
			'Aprieta los glúteos un segundo y luego baja.'
		],
		breathing: EFFORT,
		mistakes: ['Arquear la zona lumbar arriba', 'Empujar con la punta de los pies'],
		tips: { 'jambes-longues': 'Adelanta un poco los pies: las espinillas deben quedar verticales arriba.' }
	},
	traction: {
		name: 'Dominada',
		steps: [
			'Cuélgate con las manos más abiertas que los hombros, palmas al frente.',
			'Baja los hombros, lejos de las orejas.',
			'Tira de los codos hacia abajo hasta pasar la barbilla.',
			'Baja despacio, brazos casi estirados.'
		],
		breathing: PULL,
		mistakes: ['Balancearte', 'Bajar de golpe'],
		tips: { 'bras-longs': 'Haz menos repeticiones por serie: tu recorrido es más largo.' }
	},
	'traction-supination': {
		name: 'Dominada con las palmas hacia ti',
		steps: [
			'Cuélgate con las manos al ancho de los hombros, palmas hacia ti.',
			'Baja los hombros, lejos de las orejas.',
			'Tira hasta llevar la barbilla por encima de la barra.',
			'Baja despacio.'
		],
		breathing: PULL,
		mistakes: ['Balancearte', 'Estirar los codos de golpe abajo']
	},
	'traction-elastique': {
		name: 'Dominada asistida con goma',
		steps: [
			'Engancha una goma gruesa a la barra y mete los pies.',
			'Cuélgate con los brazos estirados.',
			'Tira de los codos hacia las costillas.',
			'Baja despacio, sin dejarte caer.'
		],
		breathing: PULL,
		mistakes: ['Usar una goma gastada o mal enganchada', 'Rebotar abajo']
	},
	'suspension-active': {
		name: 'Suspensión activa',
		steps: [
			'Cuélgate con las manos al ancho de los hombros.',
			'Sin doblar los brazos, baja los hombros lejos de las orejas.',
			'Mantén la posición, abdomen apretado.',
			'Apoya los pies en el suelo para terminar, sin saltar.'
		],
		breathing: CALM,
		mistakes: ['Colgarte sin fuerza, hombros en las orejas', 'Doblar los codos']
	},
	'releve-genoux-suspendu': {
		name: 'Elevación de rodillas colgando',
		steps: [
			'Cuélgate de la barra, hombros bajos.',
			'Sube las rodillas hacia el pecho.',
			'Enrolla un poco la pelvis arriba.',
			'Baja despacio, sin balancearte.'
		],
		breathing: 'Suelta el aire al subir las rodillas, toma aire al bajar.',
		mistakes: ['Tomar impulso', 'Dejar caer las piernas']
	},
	'rowing-australien': {
		name: 'Remo invertido bajo una barra baja',
		steps: [
			'Pon una barra sólida a la altura de la cadera.',
			'Túmbate debajo, cuerpo recto, talones en el suelo.',
			'Tira del pecho hacia la barra.',
			'Baja despacio, brazos estirados.'
		],
		breathing: PULL,
		mistakes: ['Dejar caer la cadera', 'Usar una barra que pueda moverse'],
		tips: { 'jambes-longues': 'Dobla las rodillas, pies apoyados, si cuesta mantener el cuerpo recto.' }
	},
	'tirage-elastique-assis': {
		name: 'Remo con goma en el suelo',
		steps: [
			'Siéntate en el suelo y pasa la goma alrededor de los pies.',
			'Espalda recta, brazos estirados delante de ti.',
			'Tira de los codos hacia atrás, junto al cuerpo.',
			'Junta los omóplatos y luego vuelve despacio.'
		],
		breathing: PULL,
		mistakes: ['Inclinarte hacia atrás', 'Encoger los hombros'],
		tips: { 'jambes-longues': 'Dobla un poco las rodillas o siéntate en un cojín para mantener la espalda recta.' }
	},
	'tirage-vertical-elastique': {
		name: 'Jalón vertical con goma',
		steps: [
			'Engancha la goma en alto, en un punto sólido.',
			'Agarra un extremo en cada mano, brazos arriba.',
			'Tira de los codos hacia las costillas.',
			'Sube despacio, resistiendo.'
		],
		breathing: PULL,
		mistakes: ['Inclinarte hacia atrás', 'Enganchar la goma en un punto frágil']
	},
	'developpe-elastique': {
		name: 'Press de pie con goma',
		steps: [
			'Engancha la goma detrás de ti, a la altura del pecho.',
			'Un pie delante del otro, manos cerca del pecho.',
			'Empuja las manos al frente.',
			'Vuelve despacio, sin dejar que la goma tire de ti.'
		],
		breathing: PUSH,
		mistakes: ['Inclinarte hacia delante', 'Encoger los hombros']
	},
	'ecarte-elastique': {
		name: 'Aperturas con goma',
		steps: [
			'De pie, sujeta la goma delante de ti a la altura de los hombros.',
			'Abre los brazos hasta formar una T.',
			'Junta los omóplatos.',
			'Vuelve despacio.'
		],
		breathing: PULL,
		mistakes: ['Arquear la espalda', 'Encoger los hombros'],
		tips: { 'bras-longs': 'Acerca las manos en la goma para mantener la tensión.' }
	},
	'curl-elastique': {
		name: 'Curl de bíceps con goma',
		steps: [
			'Pisa la goma por la mitad.',
			'Sujeta un extremo en cada mano, codos pegados al cuerpo.',
			'Dobla los brazos hacia los hombros.',
			'Baja despacio.'
		],
		breathing: LIFT,
		mistakes: ['Adelantar los codos', 'Dejar que la goma baje de golpe']
	},
	'extension-triceps-elastique': {
		name: 'Extensión de tríceps con goma',
		steps: [
			'Engancha la goma en alto, delante de ti.',
			'Pega los codos al cuerpo, antebrazos doblados.',
			'Estira los brazos hacia abajo.',
			'Sube despacio hasta el ángulo recto.'
		],
		breathing: EFFORT,
		mistakes: ['Separar los codos', 'Empujar con el peso del cuerpo']
	},
	'squat-elastique': {
		name: 'Sentadilla con goma',
		steps: [
			'Pisa la goma, pies al ancho de los hombros.',
			'Sujeta los extremos a la altura de los hombros.',
			'Baja llevando la cadera atrás.',
			'Sube empujando contra la resistencia.'
		],
		breathing: LOWER,
		mistakes: ['Dejar que la goma resbale bajo los pies', 'Dejar que las rodillas se metan hacia dentro'],
		tips: { 'jambes-longues': TIP_1, robuste: TIP_3 }
	},
	'charniere-elastique': {
		name: 'Bisagra de cadera con goma',
		steps: [
			'Engancha la goma detrás de ti, cerca del suelo.',
			'Pásala entre las piernas y sujétala con las dos manos.',
			'Lleva la cadera atrás, espalda plana.',
			'Empuja la cadera hacia delante para subir.'
		],
		breathing: EFFORT,
		mistakes: ['Tirar con los brazos', 'Redondear la espalda'],
		tips: { 'jambes-longues': TIP_5 }
	},
	'pas-lateral-elastique': {
		name: 'Pasos laterales con goma',
		steps: [
			'Coloca una goma pequeña justo por encima de las rodillas.',
			'Dobla un poco las rodillas.',
			'Da un paso de lado sin aflojar la tensión.',
			'Acerca el otro pie despacio.'
		],
		breathing: EVEN,
		mistakes: ['Dejar que las rodillas se metan hacia dentro', 'Balancear el tronco']
	},
	'rotation-elastique': {
		name: 'Rotación en diagonal con goma',
		steps: [
			'Engancha la goma en alto, a tu lado.',
			'Agárrala con las dos manos, brazos casi estirados.',
			'Tira en diagonal hacia la cadera contraria.',
			'Vuelve despacio y luego cambia de lado.'
		],
		breathing: PULL,
		mistakes: ['Tirar solo con los brazos', 'Ir demasiado rápido']
	},
	'kickback-elastique': {
		name: 'Extensión de cadera con goma',
		steps: [
			'Pasa una goma alrededor de los tobillos.',
			'Agárrate al respaldo de una silla estable.',
			'Estira una pierna hacia atrás.',
			'Vuelve despacio y luego cambia de pierna.'
		],
		breathing: EFFORT,
		mistakes: ['Arquear la zona lumbar', 'Inclinarte cada vez más']
	},
	'rotation-externe-elastique': {
		name: 'Rotación de hombros con goma',
		steps: [
			'Codos doblados contra el cuerpo, sujeta la goma delante de ti.',
			'Separa las manos sin despegar los codos.',
			'Aguanta un segundo.',
			'Vuelve despacio.'
		],
		breathing: EFFORT,
		mistakes: ['Despegar los codos', 'Doblar las muñecas']
	},
	'presse-cuisses': {
		name: 'Prensa de piernas',
		steps: [
			'Siéntate con la espalda y la pelvis pegadas al respaldo.',
			'Coloca los pies al ancho de la cadera en la plataforma.',
			'Dobla las rodillas sin despegar la pelvis.',
			'Empuja la plataforma sin bloquear las rodillas.'
		],
		breathing: LOWER,
		mistakes: ['Despegar la zona lumbar', 'Bloquear las rodillas'],
		tips: { 'jambes-longues': 'Pon los pies un poco más arriba y baja menos.' }
	},
	'extension-jambes-machine': {
		name: 'Extensión de piernas en máquina',
		steps: [
			'Alinea las rodillas con el eje de la máquina.',
			'Coloca el rodillo por encima de los tobillos.',
			'Estira las piernas sin tirones.',
			'Baja en dos segundos.'
		],
		breathing: EFFORT,
		mistakes: ['Lanzar el peso', 'Despegar la cadera del asiento']
	},
	'flexion-jambes-machine': {
		name: 'Curl de piernas en máquina',
		steps: [
			'Alinea las rodillas con el eje de la máquina.',
			'Coloca el rodillo detrás de los tobillos.',
			'Dobla las rodillas hacia atrás.',
			'Vuelve despacio, piernas casi estiradas.'
		],
		breathing: EFFORT,
		mistakes: ['Arquear la espalda', 'Dejar que el peso vuelva de golpe']
	},
	'tirage-vertical-machine': {
		name: 'Jalón al pecho en polea',
		steps: [
			'Siéntate con los muslos sujetos y los brazos arriba.',
			'Primero baja los hombros.',
			'Tira de la barra hacia lo alto del pecho.',
			'Sube despacio, brazos casi estirados.'
		],
		breathing: PULL,
		mistakes: ['Tirar por detrás de la nuca', 'Inclinarte mucho hacia atrás']
	},
	'tirage-horizontal-machine': {
		name: 'Remo en polea baja',
		steps: [
			'Siéntate con los pies apoyados y las rodillas algo dobladas.',
			'Espalda recta, brazos estirados delante de ti.',
			'Tira del agarre hacia el ombligo.',
			'Vuelve despacio sin redondear la espalda.'
		],
		breathing: PULL,
		mistakes: ['Balancearte adelante y atrás', 'Encoger los hombros']
	},
	'developpe-machine': {
		name: 'Press de pecho en máquina',
		steps: [
			'Ajusta el asiento: agarres a la altura del pecho.',
			'Mantén la espalda contra el respaldo.',
			'Empuja los agarres hacia delante.',
			'Vuelve despacio.'
		],
		breathing: PUSH,
		mistakes: ['Bloquear los codos', 'Despegar la espalda'],
		tips: { 'bras-longs': 'Ajusta el inicio un poco más adelante para no estirar demasiado los hombros.' }
	},
	'triceps-poulie': {
		name: 'Extensión de tríceps en polea',
		steps: [
			'De pie frente a la polea alta, codos pegados al cuerpo.',
			'Estira los brazos hacia abajo.',
			'Aguanta un segundo.',
			'Sube hasta el ángulo recto.'
		],
		breathing: EFFORT,
		mistakes: ['Adelantar los hombros', 'Abrir los codos']
	},
	'assis-debout': {
		name: 'Levantarse de una silla',
		steps: [
			'Siéntate en el borde de una silla estable, pies apoyados.',
			'Lleva el tronco por encima de los pies.',
			'Levántate sin ayudarte de las manos si puedes.',
			'Siéntate de nuevo despacio.'
		],
		breathing: STAND,
		mistakes: ['Dejarte caer en la silla', 'Dejar que las rodillas se metan hacia dentro'],
		tips: { 'jambes-longues': 'Usa una silla más alta o añade un cojín firme.' }
	},
	squat: {
		name: 'Sentadilla sin peso',
		steps: [
			'De pie, pies al ancho de los hombros.',
			'Lleva la cadera atrás y dobla las rodillas.',
			'Baja mientras puedas mantener la espalda plana.',
			'Empuja con todo el pie para subir.'
		],
		breathing: LOWER,
		mistakes: ['Levantar los talones', 'Dejar que las rodillas se metan hacia dentro'],
		tips: { 'jambes-longues': TIP_1, 'jambes-courtes': TIP_2, robuste: TIP_3 }
	},
	'squat-sumo': {
		name: 'Sentadilla con piernas abiertas',
		steps: [
			'Separa mucho los pies, puntas hacia fuera.',
			'Mantén el tronco erguido.',
			'Baja abriendo las rodillas.',
			'Sube apretando la parte interna de los muslos.'
		],
		breathing: LOWER,
		mistakes: ['Dejar que las rodillas se metan hacia dentro', 'Inclinar el tronco'],
		tips: { 'jambes-longues': 'Esta posición abierta exige inclinar menos el tronco: te va bien.' }
	},
	'chaise-mur': {
		name: 'Sentadilla en la pared',
		steps: [
			'Pega la espalda a la pared, pies adelantados.',
			'Deslízate hacia abajo hasta doblar las rodillas.',
			'Mantén la posición, espalda contra la pared.',
			'Sube empujando con los talones.'
		],
		breathing: CALM,
		mistakes: ['Apoyar las manos en los muslos', 'Adelantar las rodillas más allá de los dedos'],
		tips: { 'jambes-longues': 'Aleja un poco más los pies de la pared.' }
	},
	pompe: {
		name: 'Flexión de brazos',
		steps: [
			'Manos en el suelo, algo más abiertas que los hombros.',
			'Mantén el cuerpo recto, de la cabeza a los talones.',
			'Baja el pecho cerca del suelo.',
			'Empuja el suelo sin arquear la espalda.'
		],
		breathing: PUSH,
		mistakes: ['Dejar caer la cadera', 'Abrir los codos en ángulo recto'],
		tips: { 'bras-longs': 'Separa un poco más las manos para acortar el recorrido.' }
	},
	'pompe-genoux': {
		name: 'Flexión de rodillas',
		steps: [
			'Manos en el suelo, rodillas en una esterilla.',
			'Alinea la cabeza, la espalda y los muslos.',
			'Baja el pecho cerca del suelo.',
			'Empuja el suelo sin perder la línea.'
		],
		breathing: PUSH,
		mistakes: ['Dejar la cadera en el aire', 'Adelantar la cabeza']
	},
	'pompe-mur': {
		name: 'Flexión en la pared',
		steps: [
			'Frente a la pared, manos a la altura del pecho.',
			'Da un paso atrás, cuerpo recto.',
			'Dobla los codos para acercar la cara a la pared.',
			'Empuja la pared despacio.'
		],
		breathing: PUSH,
		mistakes: ['Doblarte por la cadera', 'Encoger los hombros']
	},
	'pompe-inclinee': {
		name: 'Flexión con las manos elevadas',
		steps: [
			'Apoya las manos en un banco o una silla bien sujeta.',
			'Lleva los pies atrás, cuerpo recto.',
			'Baja el pecho hacia el apoyo.',
			'Empuja con el abdomen apretado.'
		],
		breathing: PUSH,
		mistakes: ['Usar un apoyo que resbala', 'Arquear la espalda']
	},
	'pompe-declinee': {
		name: 'Flexión con los pies elevados',
		steps: [
			'Apoya los pies en un banco estable, manos en el suelo.',
			'Aprieta el abdomen y los glúteos.',
			'Baja el pecho despacio.',
			'Empuja el suelo, cuerpo recto.'
		],
		breathing: PUSH,
		mistakes: ['Arquear la zona lumbar', 'Dejar que la cabeza toque el suelo']
	},
	'pompe-pike': {
		name: 'Flexión con la cadera alta',
		steps: [
			'Manos y pies en el suelo, cadera hacia el techo.',
			'Mira tus pies, cuello largo.',
			'Dobla los codos para acercar la cabeza al suelo.',
			'Empuja el suelo hacia atrás.'
		],
		breathing: PUSH,
		mistakes: ['Bajar la cadera', 'Apoyar la cabeza en el suelo'],
		tips: { 'jambes-longues': 'Dobla un poco las rodillas para mantener la cadera alta.' }
	},
	'dips-chaise': {
		name: 'Fondos en una silla',
		steps: [
			'Manos en el borde de una silla apoyada contra una pared.',
			'Adelanta los pies, cadera justo delante del asiento.',
			'Dobla los codos hacia atrás, sin forzar los hombros.',
			'Estira los brazos para subir.'
		],
		breathing: PUSH,
		mistakes: ['Bajar demasiado', 'Alejar la cadera de la silla'],
		tips: { 'bras-longs': TIP_8 }
	},
	nageur: {
		name: 'Nadador en el suelo',
		steps: [
			'Boca abajo, brazos estirados delante de ti.',
			'Despega un poco el pecho y los brazos.',
			'Lleva las manos hacia la cadera por los lados.',
			'Junta los omóplatos y vuelve a estirar los brazos.'
		],
		breathing: 'Suelta el aire al traer los brazos, toma aire al estirarlos.',
		mistakes: ['Levantar la cabeza', 'Forzar la zona lumbar']
	},
	'tirage-serviette': {
		name: 'Jalón con toalla',
		steps: [
			'Sujeta una toalla tensa por encima de la cabeza.',
			'Tira de las dos manos hacia fuera, sin aflojar.',
			'Baja los codos hacia las costillas con la toalla tensa.',
			'Sube despacio.'
		],
		breathing: PULL,
		mistakes: ['Aflojar la toalla', 'Encoger los hombros']
	},
	'fente-appui': {
		name: 'Zancada corta con apoyo',
		steps: [
			'Agárrate al respaldo de una silla estable.',
			'Coloca un pie delante y el otro detrás, de puntillas.',
			'Baja unos centímetros, tronco erguido.',
			'Sube empujando con el pie delantero.'
		],
		breathing: LOWER,
		mistakes: ['Bajar con dolor', 'Cargar mucho peso en la silla']
	},
	'fente-arriere': {
		name: 'Zancada atrás',
		steps: [
			'De pie, manos en la cadera.',
			'Da un paso largo hacia atrás.',
			'Baja la rodilla de atrás cerca del suelo.',
			'Empuja con el pie delantero para volver.'
		],
		breathing: LOWER,
		mistakes: ['Dar un paso demasiado corto', 'Dejar que la rodilla delantera se meta hacia dentro'],
		tips: { 'jambes-longues': TIP_4 }
	},
	'fente-avant': {
		name: 'Zancada adelante',
		steps: [
			'De pie, manos en la cadera.',
			'Da un paso largo hacia delante.',
			'Baja hasta doblar las dos rodillas en ángulo recto.',
			'Empuja el suelo para volver a la posición de pie.'
		],
		breathing: LOWER,
		mistakes: ['Inclinar el tronco hacia delante', 'Apoyar el pie demasiado cerca'],
		tips: { 'jambes-longues': TIP_4 }
	},
	'fente-laterale': {
		name: 'Zancada lateral',
		steps: [
			'De pie, pies muy separados.',
			'Dobla una rodilla y lleva la cadera atrás por ese lado.',
			'Mantén la otra pierna estirada, pie apoyado.',
			'Empuja el suelo para volver al centro.'
		],
		breathing: LOWER,
		mistakes: ['Levantar el talón', 'Dejar que la rodilla se meta hacia dentro']
	},
	'squat-bulgare': {
		name: 'Sentadilla búlgara',
		steps: [
			'Apoya el empeine de un pie en un apoyo estable detrás de ti.',
			'Adelanta el otro pie un paso largo.',
			'Baja recto hacia el suelo.',
			'Sube empujando con el talón delantero.'
		],
		breathing: LOWER,
		mistakes: ['Empujar con la pierna de atrás', 'Colocarte demasiado cerca del apoyo'],
		tips: { 'jambes-longues': TIP_7 }
	},
	'montee-marche': {
		name: 'Subida a un escalón',
		steps: [
			'Apoya un pie entero en un escalón estable.',
			'Inclínate un poco hacia delante.',
			'Sube empujando con la pierna de arriba.',
			'Baja despacio y con control.'
		],
		breathing: LIFT,
		mistakes: ['Impulsarte con la pierna de abajo', 'Apoyar solo la punta del pie'],
		tips: { 'jambes-courtes': 'Elige un escalón más bajo, para que la rodilla no pase del ángulo recto.' }
	},
	'pont-fessier': {
		name: 'Puente de glúteos',
		steps: [
			'Boca arriba, pies apoyados cerca de la cadera.',
			'Aprieta los glúteos y sube la cadera.',
			'Alinea hombros, cadera y rodillas.',
			'Baja despacio.'
		],
		breathing: EFFORT,
		mistakes: ['Arquear la zona lumbar', 'Empujar con los dedos de los pies']
	},
	'pont-une-jambe': {
		name: 'Puente de glúteos a una pierna',
		steps: [
			'Boca arriba, un pie en el suelo, la otra pierna estirada.',
			'Sube la cadera empujando con el talón.',
			'Mantén la pelvis horizontal.',
			'Baja despacio y luego cambia de pierna.'
		],
		breathing: EFFORT,
		mistakes: ['Dejar caer un lado de la cadera', 'Arquear la espalda']
	},
	'charniere-hanche': {
		name: 'Bisagra de cadera sin peso',
		steps: [
			'De pie, manos en la cadera, rodillas sueltas.',
			'Lleva la cadera atrás como para cerrar una puerta.',
			'Mantén la espalda plana; el tronco se inclina solo.',
			'Aprieta los glúteos para subir.'
		],
		breathing: LOWER,
		mistakes: ['Redondear la espalda', 'Doblar demasiado las rodillas'],
		tips: { 'jambes-longues': TIP_5 }
	},
	'souleve-une-jambe': {
		name: 'Bisagra a una pierna',
		steps: [
			'De pie sobre una pierna, rodilla suelta.',
			'Inclina el tronco mientras la otra pierna va hacia atrás.',
			'Mantén la cadera mirando al suelo.',
			'Vuelve a la posición de pie y luego cambia de pierna.'
		],
		breathing: LOWER,
		mistakes: ['Abrir la cadera hacia un lado', 'Redondear la espalda']
	},
	'extension-hanche-sol': {
		name: 'Extensión de cadera a cuatro patas',
		steps: [
			'A cuatro patas, manos bajo los hombros.',
			'Mantén la rodilla doblada y empuja un talón hacia el techo.',
			'Para cuando el muslo esté alineado con la espalda.',
			'Baja despacio y luego cambia de pierna.'
		],
		breathing: EFFORT,
		mistakes: ['Arquear la zona lumbar', 'Balancear la pierna']
	},
	'mollets-debout': {
		name: 'Elevación de talones de pie',
		steps: [
			'De pie, pies al ancho de la cadera.',
			'Sube sobre las puntas de los pies.',
			'Aguanta un segundo.',
			'Baja despacio. Apóyate en una pared si hace falta.'
		],
		breathing: LIFT,
		mistakes: ['Rebotar', 'Rodar sobre el borde de los pies']
	},
	'abduction-allongee': {
		name: 'Elevación lateral de pierna',
		steps: [
			'De lado en el suelo, piernas estiradas, cabeza sobre el brazo.',
			'Sube la pierna de arriba, pie hacia delante.',
			'Para antes de que la pelvis se incline.',
			'Baja despacio y luego cambia de lado.'
		],
		breathing: 'Suelta el aire al subir la pierna, toma aire al bajar.',
		mistakes: ['Rodar la pelvis hacia atrás', 'Girar el pie hacia el techo']
	},
	'planche-genoux': {
		name: 'Plancha de rodillas',
		steps: [
			'Antebrazos en el suelo, codos bajo los hombros.',
			'Lleva las rodillas atrás y baja la cadera.',
			'Alinea la cabeza, la espalda y los muslos.',
			'Aprieta el abdomen y aguanta.'
		],
		breathing: CALM,
		mistakes: ['Dejar caer el abdomen', 'Subir la cadera']
	},
	planche: {
		name: 'Plancha',
		steps: [
			'Antebrazos en el suelo, codos bajo los hombros.',
			'Estira las piernas, apoyo en los dedos de los pies.',
			'Aprieta el abdomen y los glúteos.',
			'Aguanta sin arquear la espalda.'
		],
		breathing: CALM,
		mistakes: ['Dejar caer la cadera', 'Aguantar la respiración'],
		tips: { 'jambes-longues': 'Separa un poco los pies para tener más estabilidad.' }
	},
	'planche-laterale-genoux': {
		name: 'Plancha lateral de rodillas',
		steps: [
			'De lado, rodillas dobladas, brazo estirado o antebrazo en el suelo.',
			'Sube la cadera.',
			'Alinea la cabeza, la pelvis y las rodillas.',
			'Aguanta y luego cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Dejar que baje la pelvis', 'Hundirte en el hombro']
	},
	'planche-laterale': {
		name: 'Plancha lateral',
		steps: [
			'De lado, piernas estiradas, mano o antebrazo bajo el hombro.',
			'Sube la cadera.',
			'Mantén el cuerpo en línea recta.',
			'Aguanta y luego cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Dejar que baje la pelvis', 'Girar el tronco hacia el suelo'],
		tips: { 'jambes-longues': 'Pon el pie de arriba delante del otro para ganar estabilidad.' }
	},
	'planche-epaules': {
		name: 'Plancha con toque de hombro',
		steps: [
			'En posición alta de flexión, pies separados.',
			'Despega una mano y toca el hombro contrario.',
			'Apóyala con suavidad.',
			'Alterna sin mover la cadera.'
		],
		breathing: EVEN,
		mistakes: ['Balancear la pelvis', 'Ir demasiado rápido']
	},
	'gainage-ours': {
		name: 'Posición del oso',
		steps: [
			'A cuatro patas, dedos de los pies apoyados en el suelo.',
			'Despega las rodillas unos centímetros.',
			'Mantén la espalda plana.',
			'Aguanta y luego apoya las rodillas.'
		],
		breathing: CALM,
		mistakes: ['Subir demasiado la cadera', 'Redondear la espalda']
	},
	'dead-bug': {
		name: 'Bicho muerto',
		steps: [
			'Boca arriba, brazos hacia el techo, rodillas en ángulo recto.',
			'Pega la zona lumbar al suelo.',
			'Estira un brazo y la pierna contraria.',
			'Vuelve despacio y cambia de lado.'
		],
		breathing: REACH,
		mistakes: ['Despegar la zona lumbar', 'Ir demasiado rápido']
	},
	'bird-dog': {
		name: 'Brazo y pierna contrarios a cuatro patas',
		steps: [
			'A cuatro patas, espalda plana.',
			'Estira una pierna detrás y el brazo contrario delante.',
			'Aguanta uno o dos segundos.',
			'Vuelve despacio y cambia de lado.'
		],
		breathing: REACH,
		mistakes: ['Arquear la espalda', 'Subir demasiado la pierna']
	},
	superman: {
		name: 'Superman',
		steps: [
			'Boca abajo, brazos delante de ti.',
			'Despega un poco los brazos y las piernas.',
			'Mantén el cuello largo, mirada al suelo.',
			'Baja despacio.'
		],
		breathing: LIFT,
		mistakes: ['Levantar la cabeza', 'Subir demasiado']
	},
	crunch: {
		name: 'Encogimiento abdominal',
		steps: [
			'Boca arriba, pies apoyados, brazos hacia las rodillas.',
			'Mete un poco la barbilla.',
			'Despega los hombros soltando el aire.',
			'Baja despacio, vértebra a vértebra.'
		],
		breathing: LIFT,
		mistakes: ['Tirar del cuello', 'Tomar impulso']
	},
	'abaisse-jambes': {
		name: 'Descenso de piernas',
		steps: [
			'Boca arriba, piernas hacia el techo.',
			'Pega la zona lumbar al suelo.',
			'Baja las piernas mientras la espalda siga en el suelo.',
			'Sube apretando el abdomen.'
		],
		breathing: 'Suelta el aire al bajar, toma aire al subir.',
		mistakes: ['Dejar que la espalda se arquee', 'Bajar de golpe'],
		tips: { 'jambes-longues': 'Dobla las rodillas: tus piernas largas cargan más la espalda.' }
	},
	'gainage-creux': {
		name: 'Barca abdominal',
		steps: [
			'Boca arriba, pega la zona lumbar al suelo.',
			'Despega los hombros, brazos detrás de la cabeza.',
			'Estira las piernas justo por encima del suelo.',
			'Aguanta sin arquear la espalda.'
		],
		breathing: CALM,
		mistakes: ['Despegar la zona lumbar', 'Aguantar la respiración'],
		tips: { 'jambes-longues': 'Mantén las rodillas dobladas mientras la espalda se arquee.' }
	},
	'rotation-debout': {
		name: 'Rotación de tronco de pie',
		steps: [
			'De pie, pies al ancho de la cadera, brazos delante de ti.',
			'Gira con suavidad el tronco hacia un lado.',
			'Mantén la pelvis al frente.',
			'Vuelve al centro y luego gira hacia el otro lado.'
		],
		breathing: TURN,
		mistakes: ['Girar a tirones', 'Forzar al final del movimiento']
	},
	'velo-au-sol': {
		name: 'Bicicleta en el suelo',
		steps: [
			'Boca arriba, manos cerca de las sienes.',
			'Despega los hombros y dobla una rodilla.',
			'Gira el tronco hacia esa rodilla mientras la otra pierna se estira.',
			'Alterna despacio.'
		],
		breathing: EVEN,
		mistakes: ['Tirar del cuello', 'Pedalear demasiado rápido']
	},
	'porter-sac': {
		name: 'Paseo abrazando una mochila',
		steps: [
			'Llena una mochila con poco peso.',
			'Abrázala contra el pecho con los dos brazos.',
			'Tronco erguido, abdomen apretado.',
			'Camina despacio, en el sitio o avanzando.'
		],
		breathing: EVEN,
		mistakes: ['Inclinarte hacia atrás', 'Recoger la mochila con la espalda redondeada']
	},
	'marche-gainee': {
		name: 'Marcha lenta con abdomen firme',
		steps: [
			'De pie, puños cerrados a los lados del cuerpo.',
			'Tronco erguido, abdomen apretado.',
			'Sube despacio una rodilla a la altura de la cadera.',
			'Aguanta un segundo y cambia. Quédate cerca de un apoyo si hace falta.'
		],
		breathing: EVEN,
		mistakes: ['Inclinarte hacia atrás', 'Ir demasiado rápido']
	},
	'marche-sur-place': {
		name: 'Marcha en el sitio',
		steps: [
			'De pie, brazos doblados.',
			'Levanta las rodillas una tras otra.',
			'Balancea los brazos al contrario que las piernas.'
		],
		breathing: EVEN,
		mistakes: ['Pisar muy fuerte', 'Mirar al suelo']
	},
	'marche-rapide': {
		name: 'Marcha rápida',
		steps: [
			'Camina al aire libre o en una cinta.',
			'Apoya primero el talón y rueda el pie.',
			'Acelera hasta respirar un poco más rápido.'
		],
		breathing: EVEN,
		mistakes: ['Dar pasos demasiado largos', 'Inclinar el tronco hacia delante']
	},
	course: {
		name: 'Carrera a pie',
		steps: [
			'Corre al aire libre o en una cinta.',
			'Da zancadas cortas, con el pie bajo el cuerpo.',
			'Mantén los hombros relajados.',
			'Alterna con caminar si te falta el aire.'
		],
		breathing: EVEN,
		mistakes: ['Empezar demasiado rápido', 'Apoyar el pie muy por delante de ti'],
		tips: { 'jambes-longues': 'Acorta la zancada y aumenta la cadencia para cuidar las rodillas.' }
	},
	'montees-genoux': {
		name: 'Rodillas arriba',
		steps: [
			'Corre en el sitio subiendo las rodillas.',
			'Quédate sobre la parte delantera del pie.',
			'Mantén el tronco erguido y el abdomen apretado.'
		],
		breathing: SHORT,
		mistakes: ['Inclinarte hacia atrás', 'Caer sobre los talones']
	},
	'talons-fesses': {
		name: 'Talones a los glúteos',
		steps: [
			'Corre en el sitio.',
			'Lleva los talones hacia los glúteos.',
			'Mantén los muslos casi verticales.'
		],
		breathing: EVEN,
		mistakes: ['Arquear la espalda', 'Golpear fuerte el suelo']
	},
	'jumping-jack': {
		name: 'Jumping jack',
		steps: [
			'De pie, pies juntos, brazos a los lados.',
			'Salta separando los pies y subiendo los brazos.',
			'Salta otra vez para volver.',
			'Amortigua doblando un poco las rodillas.'
		],
		breathing: SHORT,
		mistakes: ['Caer con las piernas rígidas', 'Dejar que las rodillas se metan hacia dentro']
	},
	'pas-lateral': {
		name: 'Paso lateral sin salto',
		steps: [
			'Da un paso de lado abriendo los brazos.',
			'Acerca el otro pie.',
			'Vuelve en el otro sentido, sin saltar.'
		],
		breathing: EVEN,
		mistakes: ['Cruzar los pies', 'Arrastrar los pies']
	},
	patineur: {
		name: 'Saltos del patinador',
		steps: [
			'Salta de lado y cae sobre una pierna.',
			'Amortigua doblando la rodilla y la cadera.',
			'Deja que la otra pierna pase por detrás.',
			'Vuelve hacia el otro lado.'
		],
		breathing: JUMP,
		mistakes: ['Dejar que la rodilla se meta hacia dentro', 'Saltar demasiado lejos y perder estabilidad']
	},
	'corde-imaginaire': {
		name: 'Comba imaginaria',
		steps: [
			'Codos pegados al cuerpo, gira las muñecas.',
			'Salta a unos centímetros del suelo.',
			'Quédate sobre la parte delantera del pie, rodillas sueltas.'
		],
		breathing: EVEN,
		mistakes: ['Saltar demasiado alto', 'Caer sobre los talones']
	},
	boxe: {
		name: 'Boxeo al aire',
		steps: [
			'Un pie delante, puños delante de la cara.',
			'Lanza un puño recto hacia delante.',
			'Tráelo rápido para protegerte.',
			'Alterna los brazos sin bloquear los codos.'
		],
		breathing: PUNCH,
		mistakes: ['Bloquear los codos', 'Bajar el otro puño']
	},
	step: {
		name: 'Subidas al escalón con ritmo',
		steps: [
			'Frente a un escalón bajo y estable, sube un pie entero.',
			'Sube el otro pie.',
			'Baja un pie después del otro.',
			'Cambia de pierna inicial a mitad de tiempo.'
		],
		breathing: EVEN,
		mistakes: ['Apoyar solo la punta del pie', 'Mirar a otro lado que no sea el escalón']
	},
	'squat-saute': {
		name: 'Sentadilla con salto',
		steps: [
			'Baja en sentadilla, brazos atrás.',
			'Salta lanzando los brazos hacia delante.',
			'Cae con suavidad, rodillas dobladas.',
			'Recupera el equilibrio antes de repetir.'
		],
		breathing: 'Toma aire al bajar, suelta el aire al saltar.',
		mistakes: ['Caer con las piernas rígidas', 'Dejar que las rodillas se metan hacia dentro']
	},
	grimpeur: {
		name: 'Escalador',
		steps: [
			'En posición alta de flexión, abdomen apretado.',
			'Lleva una rodilla hacia el pecho.',
			'Cambia de pierna con un pequeño salto.',
			'Mantén los hombros por encima de las manos.'
		],
		breathing: SHORT,
		mistakes: ['Subir la cadera', 'Dejar que la espalda se hunda']
	},
	burpee: {
		name: 'Burpee',
		steps: [
			'Agáchate y apoya las manos en el suelo.',
			'Lanza los pies hacia atrás, cuerpo recto.',
			'Trae los pies cerca de las manos.',
			'Levántate y salta, brazos arriba.'
		],
		breathing: 'Suelta el aire al saltar, toma aire al bajar.',
		mistakes: ['Dejar caer la cadera', 'Caer con las piernas rígidas']
	},
	velo: {
		name: 'Bicicleta',
		steps: [
			'Ajusta el sillín: pierna casi estirada abajo.',
			'Pedalea con una resistencia ligera o media.',
			'Mantén los hombros y las manos relajados.'
		],
		breathing: EVEN,
		mistakes: ['Poner el sillín demasiado bajo', 'Agarrar con tensión el manillar'],
		tips: { 'jambes-longues': 'Sube y retrasa el sillín: con el pedal en horizontal, la rodilla no debe pasarlo.' }
	},
	'velo-danseuse': {
		name: 'Bicicleta de pie sobre los pedales',
		steps: [
			'Aumenta la resistencia antes de levantarte.',
			'Levántate, cadera por encima de los pedales.',
			'Pedalea a un ritmo regular.',
			'Siéntate para recuperar.'
		],
		breathing: 'Suelta el aire con fuerza y con ritmo regular.',
		mistakes: ['Levantarte sin resistencia', 'Cargar mucho peso en el manillar']
	},
	rameur: {
		name: 'Remo en máquina',
		steps: [
			'Empieza con las rodillas dobladas, brazos estirados, espalda recta.',
			'Empuja primero con las piernas.',
			'Inclina un poco el tronco atrás y tira del agarre hacia el abdomen.',
			'Vuelve en orden inverso: brazos, tronco, piernas.'
		],
		breathing: PULL,
		mistakes: ['Tirar con los brazos antes de empujar', 'Redondear la espalda'],
		tips: { 'jambes-longues': 'Para la vuelta cuando las espinillas estén verticales.' }
	},
	'chat-vache': {
		name: 'Gato y vaca',
		steps: [
			'A cuatro patas, manos bajo los hombros.',
			'Redondea la espalda mirando tu abdomen.',
			'Arquea la espalda con suavidad abriendo el pecho.',
			'Encadena despacio.'
		],
		breathing: 'Suelta el aire al redondear, toma aire al arquear.',
		mistakes: ['Ir demasiado rápido', 'Forzar el cuello']
	},
	'posture-enfant': {
		name: 'Postura del niño',
		steps: [
			'A cuatro patas, lleva la cadera hacia los talones.',
			'Estira los brazos delante de ti.',
			'Relaja la cabeza y los hombros.',
			'Respira profundamente.'
		],
		breathing: CALM,
		mistakes: ['Forzar las rodillas', 'Mantener los hombros tensos'],
		tips: { robuste: 'Separa las rodillas para dejar sitio al tronco.' }
	},
	cobra: {
		name: 'Postura de la cobra',
		steps: [
			'Boca abajo, manos bajo los hombros.',
			'Empuja con suavidad para levantar el pecho.',
			'Mantén la pelvis en el suelo y los hombros bajos.',
			'Baja despacio.'
		],
		breathing: CALM,
		mistakes: ['Encoger los hombros', 'Subir más allá de lo cómodo']
	},
	'chien-tete-en-bas': {
		name: 'Perro boca abajo',
		steps: [
			'Manos y pies en el suelo, rodillas dobladas.',
			'Empuja la cadera hacia el techo.',
			'Estira las piernas con suavidad, talones hacia el suelo.',
			'Mantén la espalda larga y la cabeza relajada.'
		],
		breathing: CALM,
		mistakes: ['Redondear la espalda para estirar las piernas', 'Forzar para apoyar los talones'],
		tips: { 'jambes-longues': 'Mantén las rodillas dobladas: una espalda larga importa más que unas piernas estiradas.' }
	},
	'rotation-thoracique': {
		name: 'Apertura de pecho a cuatro patas',
		steps: [
			'A cuatro patas, espalda plana.',
			'Sube un brazo hacia el techo abriendo el pecho.',
			'Sigue la mano con la mirada.',
			'Vuelve despacio y luego cambia de lado.'
		],
		breathing: OPEN,
		mistakes: ['Girar la pelvis', 'Forzar el hombro']
	},
	'genou-poitrine': {
		name: 'Rodilla al pecho',
		steps: [
			'Boca arriba, pies apoyados.',
			'Agarra una rodilla con las dos manos.',
			'Llévala con suavidad hacia ti.',
			'Aguanta y luego cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Dar tirones', 'Despegar la cabeza']
	},
	'bascule-bassin': {
		name: 'Báscula de pelvis',
		steps: [
			'Boca arriba, pies apoyados.',
			'Pega con suavidad la zona lumbar al suelo.',
			'Relaja para volver a la curva natural.',
			'Repite despacio.'
		],
		breathing: 'Suelta el aire al pegar la espalda, toma aire al relajar.',
		mistakes: ['Empujar con las piernas', 'Aguantar la respiración']
	},
	'etirement-ischios-sol': {
		name: 'Estiramiento posterior del muslo, en el suelo',
		steps: [
			'Siéntate en el suelo, piernas estiradas.',
			'Crece hacia arriba y luego inclínate desde la cadera.',
			'Adelanta las manos hacia los pies, sin forzar.',
			'Aguanta y respira.'
		],
		breathing: CALM,
		mistakes: ['Dar tirones', 'Redondear la espalda alta para llegar más lejos'],
		tips: { 'jambes-longues': 'Siéntate en un cojín y dobla un poco las rodillas.' }
	},
	'etirement-hanche': {
		name: 'Estiramiento de la parte delantera de la cadera',
		steps: [
			'Una rodilla en una esterilla, el otro pie delante.',
			'Aprieta el glúteo del lado de la rodilla apoyada.',
			'Adelanta la pelvis con suavidad.',
			'Aguanta y luego cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Arquear la zona lumbar', 'Inclinar el tronco hacia delante']
	},
	'etirement-adducteurs': {
		name: 'Estiramiento de la parte interna del muslo',
		steps: [
			'De pie, pies muy separados, manos en la cadera.',
			'Dobla una rodilla y lleva la pelvis hacia ese lado.',
			'Mantén la otra pierna estirada.',
			'Aguanta y luego cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Dar tirones', 'Despegar el pie de la pierna estirada']
	},
	'etirement-ischios-debout': {
		name: 'Estiramiento posterior del muslo, de pie',
		steps: [
			'Apoya un talón en un escalón o una silla baja.',
			'Mantén la pierna casi estirada.',
			'Inclínate desde la cadera, espalda plana.',
			'Aguanta y luego cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Redondear la espalda', 'Bloquear la rodilla']
	},
	'etirement-quadriceps': {
		name: 'Estiramiento delantero del muslo',
		steps: [
			'Agárrate a una silla con una mano.',
			'Coge el tobillo por detrás de ti.',
			'Mantén las rodillas juntas y la pelvis recta.',
			'Aguanta y luego cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Arquear la espalda', 'Tirar fuerte del pie'],
		tips: { 'bras-courts': 'Pasa una toalla alrededor del tobillo si no llegas.' }
	},
	'etirement-mollets': {
		name: 'Estiramiento de gemelos en la pared',
		steps: [
			'Manos en la pared, un pie muy atrás.',
			'Mantén el talón de atrás en el suelo, pierna estirada.',
			'Adelanta la pelvis hacia la pared.',
			'Aguanta y luego cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Levantar el talón', 'Girar el pie de atrás hacia fuera']
	},
	'mobilite-cheville': {
		name: 'Rodilla a la pared',
		steps: [
			'Un pie delante, a un palmo de la pared.',
			'Lleva la rodilla hacia la pared.',
			'Mantén el talón bien apoyado.',
			'Vuelve, y cambia de pie después de la serie.'
		],
		breathing: CALM,
		mistakes: ['Levantar el talón', 'Dejar que la rodilla se meta hacia dentro']
	},
	'squat-profond-tenu': {
		name: 'Sentadilla profunda mantenida',
		steps: [
			'Pies algo más abiertos que los hombros.',
			'Baja todo lo que puedas, talones en el suelo.',
			'Separa las rodillas con los codos.',
			'Aguanta y respira. Usa un apoyo si hace falta.'
		],
		breathing: CALM,
		mistakes: ['Levantar los talones', 'Forzar con dolor en la rodilla'],
		tips: { 'jambes-longues': 'Pon una cuña pequeña bajo los talones.' }
	},
	'balancement-jambe': {
		name: 'Balanceo de pierna',
		steps: [
			'Agárrate a una silla estable con una mano.',
			'Balancea una pierna adelante y atrás.',
			'Aumenta poco a poco el recorrido, sin forzar.',
			'Cambia de pierna.'
		],
		breathing: EVEN,
		mistakes: ['Lanzar la pierna demasiado fuerte', 'Balancear el tronco']
	},
	'ouverture-poitrine': {
		name: 'Apertura de pecho',
		steps: [
			'De pie, junta las manos detrás de la espalda.',
			'Baja los hombros.',
			'Aleja las manos del cuerpo abriendo el pecho.',
			'Aguanta y respira.'
		],
		breathing: CALM,
		mistakes: ['Arquear la zona lumbar', 'Adelantar la cabeza'],
		tips: { 'bras-courts': 'Sujeta una toalla entre las manos si no puedes juntarlas.' }
	},
	'cercles-bras': {
		name: 'Círculos grandes de brazos',
		steps: [
			'De pie, brazos a los lados.',
			'Haz círculos grandes hacia atrás.',
			'Pasa los brazos cerca de las orejas.',
			'Cambia de sentido a mitad de la serie.'
		],
		breathing: 'Toma aire con los brazos arriba, suelta el aire al bajar.',
		mistakes: ['Arquear la espalda', 'Ir demasiado rápido']
	},
	'inclinaison-laterale': {
		name: 'Inclinación lateral de pie',
		steps: [
			'De pie, pies separados.',
			'Sube un brazo por encima de la cabeza.',
			'Inclínate hacia el lado contrario.',
			'Vuelve despacio y luego cambia de lado.'
		],
		breathing: LEAN,
		mistakes: ['Inclinar el tronco hacia delante', 'Bloquear la cadera']
	},
	'etirement-triceps': {
		name: 'Estiramiento posterior del brazo',
		steps: [
			'Sube un brazo y dobla el codo, mano en la espalda.',
			'Con la otra mano, tira del codo con suavidad.',
			'Mantén la cabeza recta.',
			'Aguanta y luego cambia de brazo.'
		],
		breathing: CALM,
		mistakes: ['Empujar la cabeza hacia delante', 'Tirar fuerte del codo']
	},
	'extension-dos-debout': {
		name: 'Extensión de espalda de pie',
		steps: [
			'De pie, manos en la zona lumbar.',
			'Aprieta un poco los glúteos.',
			'Inclínate con suavidad hacia atrás.',
			'Vuelve a la vertical y repite.'
		],
		breathing: LEAN,
		mistakes: ['Dejar caer la cabeza hacia atrás', 'Llegar hasta el dolor']
	},
	'extension-genou-bureau': {
		name: 'Extensión de pierna en el escritorio',
		steps: [
			'Siéntate con la espalda recta, pies apoyados.',
			'Estira una pierna bajo el escritorio.',
			'Aguanta uno o dos segundos, punta hacia ti.',
			'Baja despacio y luego cambia de pierna.'
		],
		breathing: EFFORT,
		mistakes: ['Hundirte en el asiento', 'Lanzar la pierna']
	},
	'mollets-assis': {
		name: 'Elevación de talones en silla',
		steps: [
			'Siéntate con los pies apoyados bajo las rodillas.',
			'Despega los dos talones.',
			'Aguanta un segundo.',
			'Baja despacio.'
		],
		breathing: EVEN,
		mistakes: ['Rebotar', 'Adelantar demasiado los pies']
	},
	'marche-assise': {
		name: 'Marcha en silla',
		steps: [
			'Siéntate en el borde del asiento, espalda recta.',
			'Sube una rodilla unos centímetros.',
			'Apoya el pie con suavidad.',
			'Alterna sin inclinarte hacia atrás.'
		],
		breathing: EVEN,
		mistakes: ['Apoyarte en el respaldo', 'Redondear la espalda']
	},
	'serrage-omoplates': {
		name: 'Juntar los omóplatos',
		steps: [
			'En la silla o de pie, codos doblados a los lados.',
			'Lleva los codos hacia atrás y hacia abajo.',
			'Junta los omóplatos durante tres segundos.',
			'Suelta.'
		],
		breathing: SQUEEZE,
		mistakes: ['Encoger los hombros', 'Arquear la espalda']
	},
	'pompe-bureau': {
		name: 'Flexión en el escritorio',
		steps: [
			'Manos en el borde de un escritorio pesado y estable.',
			'Lleva los pies atrás, cuerpo recto.',
			'Baja el pecho hacia el escritorio.',
			'Empuja despacio.'
		],
		breathing: PUSH,
		mistakes: ['Usar un escritorio con ruedas', 'Arquear la espalda']
	},
	'extension-hanche-bureau': {
		name: 'Extensión de cadera en el escritorio',
		steps: [
			'De pie, manos en un escritorio estable.',
			'Inclínate un poco, espalda plana.',
			'Estira una pierna hacia atrás.',
			'Vuelve despacio y luego cambia de pierna.'
		],
		breathing: EFFORT,
		mistakes: ['Arquear la zona lumbar', 'Subir demasiado la pierna']
	},
	'abduction-bureau': {
		name: 'Elevación lateral de pierna en el escritorio',
		steps: [
			'De pie frente al escritorio, manos apoyadas.',
			'Separa una pierna hacia un lado.',
			'Mantén el tronco erguido y el pie hacia delante.',
			'Vuelve despacio y luego cambia de pierna.'
		],
		breathing: EFFORT,
		mistakes: ['Inclinar el tronco', 'Girar el pie hacia el techo']
	},
	'pression-paumes': {
		name: 'Presión de palmas',
		steps: [
			'En la silla o de pie, palmas juntas delante del pecho, codos abiertos.',
			'Empuja una mano contra la otra.',
			'Mantén sin aguantar la respiración.',
			'Suelta con suavidad.'
		],
		breathing: CALM,
		mistakes: ['Encoger los hombros', 'Aguantar la respiración']
	},
	'inclinaison-cou': {
		name: 'Inclinación del cuello',
		steps: [
			'En la silla o de pie, hombros relajados.',
			'Inclina con suavidad la oreja hacia el hombro.',
			'Mantén sin tirar con la mano.',
			'Vuelve al centro y luego cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Subir el hombro hacia la oreja', 'Hacer círculos rápidos']
	},
	'chat-vache-assis': {
		name: 'Gato y vaca en silla',
		steps: [
			'Siéntate en el borde del asiento, manos en las rodillas.',
			'Abre el pecho y mira al frente.',
			'Redondea la espalda con suavidad mirando tu abdomen.',
			'Encadena despacio.'
		],
		breathing: 'Toma aire al abrir, suelta el aire al redondear.',
		mistakes: ['Mover solo la cabeza', 'Ir demasiado rápido']
	},
	'inclinaison-assise': {
		name: 'Relajación de espalda en silla',
		steps: [
			'Siéntate con los pies apoyados y separados.',
			'Inclínate hacia delante y deja colgar los brazos.',
			'Relaja el cuello.',
			'Sube despacio, ayudándote con las manos en los muslos.'
		],
		breathing: CALM,
		mistakes: ['Subir demasiado rápido', 'Usar una silla con ruedas sin bloquear']
	},
	'etirement-poignets': {
		name: 'Estiramiento de muñecas',
		steps: [
			'En la silla o de pie, estira un brazo delante de ti.',
			'Levanta la mano, dedos hacia el techo, y aguanta.',
			'Baja la mano, dedos hacia el suelo, y aguanta.',
			'Cambia de brazo.'
		],
		breathing: CALM,
		mistakes: ['Tirar fuerte con la otra mano', 'Encoger el hombro']
	},
	'pieds-decales': {
		name: 'Equilibrio con pies escalonados',
		steps: [
			'Apoya una mano en una encimera o una pared.',
			'Adelanta un pie medio paso: su talón queda junto a la punta del otro pie.',
			'Tronco erguido, mirada lejos al frente.',
			'Mantén la posición y luego cambia de pie.'
		],
		breathing: CALM,
		mistakes: ['Mirarte los pies', 'Cargar todo el peso en la mano']
	},
	'pieds-ligne-appui': {
		name: 'Equilibrio con pies en línea y apoyo',
		steps: [
			'Apoya una mano en una encimera o una pared.',
			'Coloca un pie justo delante del otro, talón contra dedos.',
			'Tronco erguido, mirada lejos al frente.',
			'Aligera la mano poco a poco y luego cambia de pie.'
		],
		breathing: CALM,
		mistakes: ['Mirarte los pies', 'Bloquear las rodillas']
	},
	'pieds-ligne': {
		name: 'Equilibrio con pies en línea sin apoyo',
		steps: [
			'Empieza con una mano en el apoyo, un pie justo delante del otro.',
			'Suelta el apoyo y deja la mano justo encima.',
			'Aguanta sin mover los pies.',
			'¿Menos de 10 s? Vuelve a la versión con apoyo.'
		],
		breathing: CALM,
		mistakes: ['Alejarte del apoyo', 'Mirarte los pies']
	},
	'une-jambe-appui': {
		name: 'Equilibrio a una pierna con apoyo',
		steps: [
			'Apoya una mano en una encimera o una pared.',
			'Despega un pie del suelo, rodilla delante de ti.',
			'Mantén la pelvis recta y la mirada lejos al frente.',
			'Apoya el pie con suavidad y luego cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Inclinar el tronco hacia un lado', 'Pegar la pierna levantada a la otra']
	},
	'une-jambe': {
		name: 'Equilibrio a una pierna sin apoyo',
		steps: [
			'Empieza con una mano en el apoyo y un pie en el aire.',
			'Suelta el apoyo y deja la mano justo encima.',
			'Aguanta, luego apoya el pie y cambia de pierna.',
			'¿Menos de 10 s? Vuelve a la versión con apoyo.'
		],
		breathing: CALM,
		mistakes: ['Alejarte del apoyo', 'Dar saltitos para no caerte']
	},
	'transfert-poids': {
		name: 'Cambio de peso',
		steps: [
			'Frente a una encimera, apoya las dos manos y separa los pies.',
			'Pasa despacio el peso a un pie.',
			'Aligera el otro pie sin despegarlo.',
			'Vuelve al centro y pasa al otro lado.'
		],
		breathing: EVEN,
		mistakes: ['Inclinar el tronco en vez de mover la pelvis', 'Ir demasiado rápido']
	},
	'pointes-talons': {
		name: 'Puntas y talones',
		steps: [
			'Apoya las dos manos en una encimera.',
			'Sube sobre las puntas de los pies y haz una pausa.',
			'Apoya los talones.',
			'Levanta los dedos con los talones en el suelo y luego apóyalos.'
		],
		breathing: EVEN,
		mistakes: ['Balancearte adelante y atrás', 'Llevar la cadera atrás al levantar los dedos']
	},
	'pas-cotes': {
		name: 'Pasos laterales lentos',
		steps: [
			'Frente a una encimera o una pared, deja las manos apoyadas.',
			'Da un paso de lado y luego acerca el otro pie.',
			'Da unos diez pasos en un sentido.',
			'Vuelve en el otro sentido.'
		],
		breathing: EVEN,
		mistakes: ['Cruzar los pies', 'Arrastrar los pies por el suelo']
	},
	'marche-ligne': {
		name: 'Caminar en línea',
		steps: [
			'Camina junto a una encimera o una pared, una mano apoyada.',
			'En cada paso, pon el talón justo delante de los dedos del otro pie.',
			'Mira lejos al frente y da unos diez pasos.',
			'Date la vuelta despacio y vuelve.'
		],
		breathing: EVEN,
		mistakes: ['Mirarte los pies', 'Darte la vuelta de golpe']
	},
	'marche-arriere': {
		name: 'Marcha atrás lenta',
		steps: [
			'Comprueba que el suelo está libre detrás de ti.',
			'Camina junto a una encimera o una pared, una mano apoyada.',
			'Lleva un pie atrás, apoya la punta y luego el talón.',
			'Da unos diez pasos cortos y luego vuelve hacia delante.'
		],
		breathing: EVEN,
		mistakes: ['Dar pasos grandes', 'Inclinar el tronco hacia atrás']
	},
	elliptique: {
		name: 'Bicicleta elíptica',
		steps: [
			'Agarra las palancas móviles y apoya todo el pie en el pedal.',
			'Empuja y tira con los brazos a la vez que las piernas.',
			'Mantén el tronco erguido y los hombros bajos.',
			'Ajusta la resistencia para poder seguir hablando.'
		],
		breathing: EVEN,
		mistakes: ['Colgarte de las palancas', 'Levantar los talones', 'Inclinarte hacia delante']
	},
	'elliptique-arriere': {
		name: 'Elíptica hacia atrás',
		steps: [
			'Empieza hacia delante y luego frena hasta parar.',
			'Pedalea hacia atrás, despacio, con poca resistencia.',
			'Mantén las rodillas sueltas y las manos en las palancas.'
		],
		breathing: EVEN,
		mistakes: ['Cambiar de sentido de golpe', 'Estirar del todo las rodillas']
	},
	'elliptique-intervalles': {
		name: 'Elíptica por intervalos',
		steps: [
			'Calienta a un ritmo fácil.',
			'Acelera de verdad durante el esfuerzo, sin perder el control.',
			'Pedalea suave durante el descanso, sin bajarte.',
			'Termina con unos minutos tranquilos.'
		],
		breathing: EVEN,
		mistakes: ['Ir demasiado rápido desde la primera serie', 'Parar en seco después del esfuerzo']
	},
	'marche-nordique': {
		name: 'Marcha nórdica',
		steps: [
			'Camina a buen paso, con el brazo contrario a la pierna.',
			'Clava el bastón detrás de ti, en diagonal.',
			'Empuja hasta que la mano pase la cadera.',
			'Abre la mano al final del empuje.'
		],
		breathing: EVEN,
		mistakes: ['Clavar los bastones delante de ti', 'Adelantar el brazo y la pierna del mismo lado']
	},
	'marche-cote': {
		name: 'Marcha en subida',
		steps: [
			'Elige un camino que suba o un terreno con cuestas.',
			'Acorta los pasos e inclínate muy poco, desde los tobillos.',
			'Empuja el suelo con todo el pie.',
			'Baja despacio, rodillas sueltas.'
		],
		breathing: EVEN,
		mistakes: ['Doblarte por la mitad al subir', 'Bajar la cuesta a toda velocidad']
	},
	'course-fractionnee': {
		name: 'Carrera por intervalos',
		steps: [
			'Trota 10 minutos para calentar.',
			'Corre rápido pero sin tensión durante el esfuerzo.',
			'Camina o trota durante el descanso.',
			'Mantén la misma velocidad de la primera a la última serie.'
		],
		breathing: EVEN,
		mistakes: ['Esprintar desde el principio', 'Hacerlo dos días seguidos']
	},
	'course-cote': {
		name: 'Carrera en cuesta',
		steps: [
			'Elige una subida regular, con suelo estable.',
			'Sube con zancadas cortas, rodillas altas y brazos activos.',
			'Mira unos metros por delante de ti.',
			'Baja caminando: ese es tu descanso.'
		],
		breathing: EVEN,
		mistakes: ['Bajar corriendo', 'Doblarte por la mitad']
	},
	'foulees-bondissantes': {
		name: 'Zancadas con rebote',
		steps: [
			'Ve a un suelo blando: hierba, tierra o pista.',
			'Empuja fuerte el suelo y sube la rodilla contraria.',
			'Quédate un instante en el aire en cada zancada.',
			'Cae con suavidad, el pie bajo el cuerpo.'
		],
		breathing: EVEN,
		mistakes: ['Caer con la pierna estirada', 'Hacerlo sobre cemento', 'Seguir cuando los apoyos se vuelven pesados']
	},
	'pas-chasses': {
		name: 'Desplazamiento lateral',
		steps: [
			'Dobla un poco las rodillas, pies separados.',
			'Muévete de lado, un pie persiguiendo al otro.',
			'Mantén el cuerpo bajo, sobre la parte delantera de los pies.',
			'Después de unos diez pasos, vuelve en el otro sentido.'
		],
		breathing: EVEN,
		mistakes: ['Cruzar los pies', 'Incorporarte en cada paso']
	},
	'marche-chien': {
		name: 'Paseo con tu perro',
		steps: [
			'Lleva la correa en la mano, sin enrollarla en la muñeca.',
			'Déjalo olfatear primero y luego camina a buen paso.',
			'Mantenlo a tu lado o justo delante.',
			'Lleva agua para los dos y evita las horas de calor.'
		],
		breathing: EVEN,
		mistakes: ['Mirar el teléfono', 'Enrollar la correa en la mano']
	},
	'marche-chien-rythmee': {
		name: 'Paseo con ritmo con tu perro',
		steps: [
			'Camina con calma unos minutos.',
			'Acelera durante el esfuerzo, hasta respirar más rápido.',
			'Afloja durante el descanso y déjalo olfatear.',
			'Adáptate a él: si se queda atrás, afloja.'
		],
		breathing: EVEN,
		mistakes: ['Tirar de la correa para que te siga', 'Acelerar en un suelo resbaladizo']
	},
	'course-chien': {
		name: 'Correr con tu perro',
		steps: [
			'Consulta con tu veterinario si puede correr y ha terminado de crecer.',
			'Ponle un arnés, unido a tu cinturón con una línea elástica.',
			'Empieza con salidas cortas, a su ritmo.',
			'Evita el calor y para si jadea mucho o se queda atrás.'
		],
		breathing: EVEN,
		mistakes: ['Enganchar la línea a un collar', 'Correr justo después de su comida', 'Alargar las salidas demasiado rápido']
	},
	'poussee-haute-assise': {
		name: 'Empuje hacia arriba en silla',
		steps: [
			'Siéntate con la espalda recta, puños a la altura de los hombros.',
			'Empuja los brazos hacia el techo, sin arquear la espalda.',
			'Aprieta los hombros un segundo arriba.',
			'Baja despacio.'
		],
		breathing: PUSH,
		mistakes: ['Arquear la zona lumbar', 'Subir los hombros hacia las orejas']
	},
	'rameur-assis': {
		name: 'Remo imaginario en silla',
		steps: [
			'Siéntate con la espalda recta, brazos estirados delante, puños cerrados.',
			'Lleva los codos muy atrás, cerca del cuerpo.',
			'Junta fuerte los omóplatos dos segundos.',
			'Estira de nuevo los brazos, despacio.'
		],
		breathing: PULL,
		mistakes: ['Encoger los hombros', 'Balancearte para tomar impulso']
	},
	'recul-assis': {
		name: 'Inclinación atrás en silla',
		steps: [
			'Siéntate en la parte delantera del asiento, manos delante del pecho.',
			'Aprieta el abdomen y crece hacia arriba.',
			'Lleva despacio el tronco atrás, espalda recta, sin tocar el respaldo.',
			'Vuelve a la vertical.'
		],
		breathing: 'Toma aire al ir hacia atrás, suelta el aire al volver.',
		mistakes: ['Redondear la espalda', 'Ir demasiado atrás', 'Aguantar la respiración']
	},
	'rotation-assise': {
		name: 'Rotación de tronco en silla',
		steps: [
			'Siéntate con la espalda recta, brazos delante de ti.',
			'Gira con suavidad el tronco hacia un lado.',
			'Mantén la pelvis quieta en el asiento.',
			'Vuelve al centro y luego gira hacia el otro lado.'
		],
		breathing: TURN,
		mistakes: ['Girar a tirones', 'Despegar un lado de la cadera del asiento']
	},
	'poussee-accoudoirs': {
		name: 'Empuje en los reposabrazos',
		steps: [
			'Pon los frenos y apoya las manos en los reposabrazos.',
			'Baja los hombros, lejos de las orejas.',
			'Estira los brazos para despegar la cadera del cojín.',
			'Baja despacio, sin dejarte caer.'
		],
		breathing: PUSH,
		mistakes: ['Encoger los hombros', 'Olvidar los frenos', 'Seguir con molestias en el hombro']
	},
	'developpe-epaules-assis': {
		name: 'Press de hombros en silla con mancuernas',
		steps: [
			'Siéntate con la espalda recta, una mancuerna en cada mano a la altura de los hombros.',
			'Aprieta el abdomen.',
			'Empuja las mancuernas hacia el techo.',
			'Baja despacio hasta los hombros.'
		],
		breathing: PUSH,
		mistakes: ['Arquear la espalda', 'Usar demasiado peso', 'Dejar caer los brazos']
	},
	'elevations-assises': {
		name: 'Elevaciones laterales en silla',
		steps: [
			'Siéntate con una mancuerna ligera en cada mano, brazos a los lados.',
			'Sube los brazos a los lados, codos un poco doblados.',
			'Para a la altura de los hombros.',
			'Baja despacio.'
		],
		breathing: EFFORT,
		mistakes: ['Subir más que los hombros', 'Encoger los hombros']
	},
	'curl-assis': {
		name: 'Curl en silla con mancuernas',
		steps: [
			'Siéntate en el borde del asiento, una mancuerna en cada mano.',
			'Mantén los codos cerca del cuerpo.',
			'Dobla los codos para subir las mancuernas.',
			'Baja despacio, sin tocar los muslos ni las ruedas.'
		],
		breathing: EFFORT,
		mistakes: ['Balancearte', 'Adelantar los codos']
	},
	'triceps-assis': {
		name: 'Extensión de tríceps en silla',
		steps: [
			'Siéntate y sujeta una mancuerna ligera con las dos manos sobre la cabeza.',
			'Mantén los codos cerca de las orejas.',
			'Dobla los codos para bajar la mancuerna detrás de la cabeza.',
			'Estira los brazos para subir.'
		],
		breathing: 'Toma aire al doblar, suelta el aire al estirar los brazos.',
		mistakes: ['Abrir los codos', 'Arquear la espalda']
	},
	'tirage-assis': {
		name: 'Remo con goma en silla',
		steps: [
			'Engancha la goma delante de ti, a la altura del pecho.',
			'Siéntate con la espalda recta y sujétala con los brazos estirados.',
			'Tira de los codos hacia atrás juntando los omóplatos.',
			'Vuelve despacio.'
		],
		breathing: PULL,
		mistakes: ['Encoger los hombros', 'Echar el tronco hacia atrás']
	},
	'developpe-assis': {
		name: 'Press en silla con goma',
		steps: [
			'Engancha la goma detrás de ti, a la altura del pecho.',
			'Siéntate con la espalda recta, manos cerca del pecho.',
			'Empuja las manos al frente.',
			'Vuelve despacio, sin dejar que la goma tire de ti.'
		],
		breathing: PUSH,
		mistakes: ['Inclinarte hacia delante', 'Encoger los hombros']
	},
	'tirage-haut-assis': {
		name: 'Jalón en silla con goma',
		steps: [
			'Engancha bien la goma por encima de ti.',
			'Siéntate con la espalda recta y sujétala con los brazos arriba.',
			'Tira de los codos hacia las costillas.',
			'Sube los brazos despacio.'
		],
		breathing: PULL,
		mistakes: ['Tirar por detrás de la nuca', 'Inclinarte hacia atrás']
	},
	'ecarte-assis': {
		name: 'Aperturas en silla con goma',
		steps: [
			'Siéntate y sujeta la goma delante de ti a la altura de los hombros.',
			'Abre los brazos hasta formar una T.',
			'Junta los omóplatos.',
			'Vuelve despacio.'
		],
		breathing: PULL,
		mistakes: ['Encoger los hombros', 'Doblar las muñecas']
	},
	'rotation-epaule-assise': {
		name: 'Rotación de hombros en silla con goma',
		steps: [
			'Siéntate con los codos doblados contra el cuerpo, goma entre las manos.',
			'Separa las manos sin despegar los codos.',
			'Junta los omóplatos un segundo.',
			'Vuelve despacio.'
		],
		breathing: EFFORT,
		mistakes: ['Despegar los codos', 'Usar una goma demasiado dura']
	},
	'moulinets-assis': {
		name: 'Pedaleo de brazos en silla',
		steps: [
			'Siéntate con la espalda recta, puños delante del pecho.',
			'Gira las manos como si pedalearas.',
			'Mantén los hombros bajos.',
			'Cambia de sentido a mitad de tiempo.'
		],
		breathing: EVEN,
		mistakes: ['Encoger los hombros', 'Ir demasiado rápido desde el principio']
	},
	'boxe-assise': {
		name: 'Boxeo en silla',
		steps: [
			'Siéntate con la espalda recta, puños delante de la cara.',
			'Lanza un puño recto hacia delante.',
			'Tráelo rápido para protegerte.',
			'Alterna los brazos sin bloquear los codos.'
		],
		breathing: PUNCH,
		mistakes: ['Bloquear los codos', 'Redondear la espalda']
	},
	'talons-pointes-assis': {
		name: 'Talones delante en silla',
		steps: [
			'Siéntate en el borde del asiento, pies apoyados.',
			'Lleva un talón delante de ti, punta arriba.',
			'Vuelve a apoyar todo el pie.',
			'Alterna las piernas con ritmo.'
		],
		breathing: EVEN,
		mistakes: ['Hundirte contra el respaldo', 'Golpear fuerte con el talón']
	},
	'pantin-assis': {
		name: 'Jumping jack en silla',
		steps: [
			'Siéntate en el borde del asiento, espalda recta, pies juntos.',
			'Separa los pies subiendo los brazos a los lados.',
			'Junta los pies y los brazos a la vez.',
			'Encuentra un ritmo regular.'
		],
		breathing: EVEN,
		mistakes: ['Arquear la espalda al subir los brazos', 'Apoyar los pies con fuerza']
	},
	'propulsion-fauteuil': {
		name: 'Salida en silla de ruedas',
		steps: [
			'Elige un suelo plano, despejado y sin peligro.',
			'Pon las manos en la parte de atrás de los aros.',
			'Empuja largo hacia delante y luego suelta.',
			'Deja que las manos vuelvan abajo, sin tirones.',
			'Mantén un ritmo en el que puedas hablar.'
		],
		breathing: EVEN,
		mistakes: ['Dar muchos empujones cortos y secos', 'Encoger los hombros', 'Olvidarte de beber']
	},
	'propulsion-intervalles': {
		name: 'Aceleraciones en silla de ruedas',
		steps: [
			'Calienta 5 minutos a ritmo tranquilo.',
			'Acelera en un suelo plano y despejado.',
			'Empuja largo, sin acortar el gesto.',
			'Recupera rodando con suavidad.'
		],
		breathing: 'Suelta el aire en cada empuje.',
		mistakes: ['Empezar demasiado fuerte', 'Acelerar en una cuesta o cerca del tráfico']
	},
	'atteinte-assise': {
		name: 'Alcance lejano en silla',
		steps: [
			'Siéntate con la espalda recta, una mano en el muslo.',
			'Estira el otro brazo delante de ti.',
			'Adelanta el tronco para tocar un punto imaginario, más lejos.',
			'Aguanta y luego vuelve con control.'
		],
		breathing: CALM,
		mistakes: ['Ir más lejos de lo que controlas', 'Aguantar la respiración']
	},
	'inclinaison-equilibre-assise': {
		name: 'Balanceo en silla',
		steps: [
			'Siéntate con la espalda recta, brazos un poco abiertos.',
			'Pasa despacio el peso a un lado de la cadera.',
			'Mantén el equilibrio un instante.',
			'Vuelve al centro y luego pasa al otro lado.'
		],
		breathing: CALM,
		mistakes: ['Ir demasiado rápido', 'Alejarte de un apoyo si tu tronco es débil']
	},
	'torsion-assise': {
		name: 'Torsión en silla',
		steps: [
			'Siéntate con la espalda bien recta, manos en los muslos.',
			'Pon una mano en la rodilla contraria y la otra detrás de ti.',
			'Crece hacia arriba y luego gira el tronco con suavidad.',
			'Aguanta y respira, luego cambia de lado.'
		],
		breathing: 'Toma aire para crecer, suelta el aire para girar un poco más.',
		mistakes: ['Tirar fuerte con los brazos', 'Redondear la espalda']
	},
	'inclinaison-cote-assise': {
		name: 'Inclinación lateral en silla',
		steps: [
			'Siéntate con una mano en el asiento o en la rueda.',
			'Sube el otro brazo por encima de la cabeza.',
			'Inclínate con suavidad hacia el lado de la mano apoyada.',
			'Vuelve despacio y luego cambia de lado.'
		],
		breathing: LEAN,
		mistakes: ['Despegar un lado de la cadera', 'Inclinar el tronco hacia delante']
	},
	'epaule-croisee': {
		name: 'Estiramiento de hombro con brazo cruzado',
		steps: [
			'Siéntate y lleva un brazo estirado delante del pecho.',
			'Con el otro brazo, acércalo con suavidad hacia ti.',
			'Mantén el hombro bajo.',
			'Aguanta y luego cambia de brazo.'
		],
		breathing: CALM,
		mistakes: ['Encoger el hombro', 'Apretar sobre el codo']
	},
	'poitrine-assise': {
		name: 'Apertura de pecho en silla',
		steps: [
			'Siéntate en la parte delantera del asiento, espalda recta.',
			'Lleva los brazos detrás de ti, palmas al frente.',
			'Lleva las manos atrás abriendo el pecho.',
			'Aguanta y respira.'
		],
		breathing: CALM,
		mistakes: ['Arquear la zona lumbar', 'Adelantar la cabeza']
	},
	'cercles-epaules': {
		name: 'Círculos de codos',
		steps: [
			'Siéntate con los dedos sobre los hombros.',
			'Dibuja círculos grandes con los codos.',
			'Ve más despacio donde notes rigidez.',
			'Cambia de sentido a mitad de la serie.'
		],
		breathing: 'Toma aire al subir los codos, suelta el aire al bajarlos.',
		mistakes: ['Ir demasiado rápido', 'Forzar si el hombro pinza']
	},
	'etreinte-dos': {
		name: 'Estiramiento de la espalda alta',
		steps: [
			'Siéntate y estira los brazos delante de ti, manos juntas.',
			'Empuja las manos lejos hacia delante.',
			'Redondea la espalda alta y baja la cabeza.',
			'Aguanta y luego incorpórate despacio.'
		],
		breathing: CALM,
		mistakes: ['Encoger los hombros', 'Forzar el cuello']
	},
	'fessier-assis': {
		name: 'Estiramiento de glúteo en silla',
		steps: [
			'Siéntate y pon un tobillo sobre la rodilla contraria.',
			'Deja que la rodilla se abra hacia el lado.',
			'Inclina el tronco hacia delante, espalda recta.',
			'Aguanta y luego cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Apretar fuerte sobre la rodilla', 'Redondear la espalda']
	},
	'ischios-assis': {
		name: 'Estiramiento posterior del muslo, en silla',
		steps: [
			'Siéntate en el borde del asiento y estira una pierna, talón en el suelo.',
			'Mantén el otro pie apoyado.',
			'Inclina el tronco hacia delante desde la cadera.',
			'Aguanta en cuanto tire y luego cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Redondear la espalda', 'Dar tirones']
	},
	'respiration-ventre': {
		name: 'Respiración abdominal',
		steps: [
			'Siéntate cómodamente, una mano en el abdomen.',
			'Toma aire por la nariz cuatro segundos: el abdomen se hincha.',
			'Suelta el aire suave por la boca seis segundos.',
			'Relaja los hombros y la mandíbula.'
		],
		breathing: 'Cuatro segundos para tomar aire, seis para soltarlo.',
		mistakes: ['Levantar los hombros', 'Seguir si te mareas']
	},
	montagne: {
		name: 'Postura de la montaña',
		steps: [
			'De pie, pies paralelos, peso repartido en todo el pie.',
			'Crece hacia arriba, hombros bajos.',
			'Sube los brazos hacia el cielo.',
			'Aguanta y respira con calma.'
		],
		breathing: 'Toma aire al subir los brazos y luego respira despacio.',
		mistakes: ['Arquear la zona lumbar', 'Bloquear las rodillas']
	},
	'chaise-yoga': {
		name: 'Postura de la silla',
		steps: [
			'De pie, pies al ancho de la cadera, brazos arriba.',
			'Lleva la cadera atrás como para sentarte.',
			'Mantén los talones en el suelo y el pecho abierto.',
			'Aguanta y luego sube empujando con los pies.'
		],
		breathing: CALM,
		mistakes: ['Dejar que las rodillas se metan hacia dentro', 'Levantar los talones', 'Aguantar la respiración']
	},
	'guerrier-un': {
		name: 'Guerrero 1',
		steps: [
			'Da un paso largo hacia delante.',
			'Dobla la rodilla delantera, pierna de atrás estirada.',
			'Sube los brazos hacia el cielo, pelvis al frente.',
			'Aguanta y luego cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Dejar que la rodilla se meta hacia dentro', 'Arquear la zona lumbar']
	},
	'guerrier-deux': {
		name: 'Guerrero 2',
		steps: [
			'Separa mucho los pies, uno girado hacia fuera.',
			'Dobla esa rodilla, por encima del tobillo.',
			'Estira los brazos a los lados, a la altura de los hombros.',
			'Mira por encima de la mano delantera y aguanta.',
			'Cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Inclinar el tronco hacia la rodilla', 'Dejar que la rodilla se meta hacia dentro']
	},
	triangle: {
		name: 'Postura del triángulo',
		steps: [
			'Pies muy separados, brazos estirados a los lados.',
			'Alarga el tronco hacia un lado, desde la cadera.',
			'Apoya la mano en la espinilla, el otro brazo hacia el cielo.',
			'Aguanta, sube con suavidad y luego cambia de lado.'
		],
		breathing: 'Suelta el aire al inclinarte y luego respira despacio.',
		mistakes: ['Apretar sobre la rodilla', 'Dejar caer el tronco hacia delante']
	},
	arbre: {
		name: 'Postura del árbol',
		steps: [
			'De pie cerca de una pared, peso en una pierna.',
			'Apoya el otro pie en el gemelo o el muslo, nunca en la rodilla.',
			'Junta las manos delante del pecho.',
			'Fija la mirada en un punto, aguanta y luego cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Apoyar el pie en la rodilla', 'Sacar la cadera hacia un lado']
	},
	'guerrier-trois': {
		name: 'Guerrero 3',
		steps: [
			'De pie cerca de una pared, peso en una pierna.',
			'Inclina el tronco levantando la otra pierna detrás.',
			'Estira los brazos delante de ti, espalda plana.',
			'Aguanta, vuelve despacio y luego cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Abrir la cadera', 'Redondear la espalda', 'Bloquear la rodilla de apoyo']
	},
	'pince-debout': {
		name: 'Flexión hacia delante de pie',
		steps: [
			'De pie, pies al ancho de la cadera, rodillas sueltas.',
			'Inclínate desde la cadera.',
			'Deja colgar la cabeza y los brazos.',
			'Aguanta y luego sube despacio, la cabeza al final.'
		],
		breathing: 'Suelta el aire al bajar y luego respira despacio.',
		mistakes: ['Estirar las rodillas a la fuerza', 'Subir de golpe'],
		tips: { 'jambes-longues': 'Dobla más las rodillas: la espalda se relajará mejor.' }
	},
	'salutation-soleil': {
		name: 'Saludo al sol',
		steps: [
			'De pie, sube los brazos y luego inclínate hacia delante.',
			'Apoya las manos y lleva los pies atrás en plancha.',
			'Baja la pelvis y abre el pecho.',
			'Empuja la cadera hacia el cielo y aguanta tres respiraciones.',
			'Adelanta los pies y desenrolla la espalda para subir.'
		],
		breathing: 'Un movimiento por respiración: toma aire al abrir, suéltalo al plegarte.',
		mistakes: ['Ir demasiado rápido', 'Dejar caer la pelvis en la plancha']
	},
	sphinx: {
		name: 'Postura de la esfinge',
		steps: [
			'Túmbate boca abajo, codos bajo los hombros.',
			'Apoya los antebrazos en el suelo.',
			'Levanta el pecho con suavidad, pelvis en el suelo.',
			'Aguanta y respira con el abdomen.'
		],
		breathing: CALM,
		mistakes: ['Hundir la cabeza entre los hombros', 'Forzar si la zona lumbar pinza']
	},
	papillon: {
		name: 'Mariposa',
		steps: [
			'Siéntate en el suelo, plantas de los pies juntas.',
			'Agárrate los tobillos y crece hacia arriba.',
			'Deja bajar las rodillas a los lados.',
			'Aguanta sin apretar.'
		],
		breathing: CALM,
		mistakes: ['Rebotar con las rodillas', 'Redondear la espalda']
	},
	bateau: {
		name: 'Postura del barco',
		steps: [
			'Siéntate en el suelo, rodillas dobladas, espalda recta.',
			'Lleva un poco el tronco atrás apretando el abdomen.',
			'Despega los pies, espinillas paralelas al suelo.',
			'Estira los brazos delante de ti y aguanta.'
		],
		breathing: 'Respira con tomas de aire cortas y regulares, sin retenerlo.',
		mistakes: ['Redondear la zona lumbar', 'Aguantar la respiración']
	},
	'ischios-allonge': {
		name: 'Estiramiento posterior del muslo, boca arriba',
		steps: [
			'Boca arriba, un pie apoyado en el suelo.',
			'Levanta la otra pierna y sujeta la parte trasera del muslo.',
			'Estira la rodilla con suavidad hacia el techo.',
			'Aguanta y luego cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Despegar la cabeza', 'Tirar por detrás de la rodilla'],
		tips: { 'bras-courts': 'Pasa una toalla por detrás del muslo para sujetarlo sin despegar la cabeza.' }
	},
	'fente-ouverture': {
		name: 'Zancada con apertura de brazo',
		steps: [
			'En zancada larga, una mano en el suelo junto al pie delantero.',
			'Mantén larga la pierna de atrás.',
			'Abre el otro brazo hacia el cielo y síguelo con la mirada.',
			'Apoya la mano y cambia de lado al final.'
		],
		breathing: 'Toma aire al abrir el brazo, suelta el aire al volver.',
		mistakes: ['Dejar caer la pelvis', 'Girar a tirones']
	},
	savasana: {
		name: 'Relajación en el suelo',
		steps: [
			'Túmbate boca arriba, piernas estiradas.',
			'Separa un poco los brazos, palmas hacia el cielo.',
			'Relaja cada parte del cuerpo, de los pies a la cabeza.',
			'No te muevas y observa tu respiración.',
			'Para levantarte, ponte primero de lado.'
		],
		breathing: 'Deja que la respiración venga sola.',
		mistakes: ['Levantarte de golpe', 'Pasar frío: tápate']
	},
	'pectoraux-mur': {
		name: 'Estiramiento de pecho en la pared',
		steps: [
			'De pie, de espaldas a la pared, un brazo atrás con la mano apoyada.',
			'Mantén el hombro bajo.',
			'Adelanta el pecho con suavidad.',
			'Aguanta y luego cambia de brazo.'
		],
		breathing: CALM,
		mistakes: ['Encoger el hombro', 'Arquear la zona lumbar']
	},
	'dos-appui': {
		name: 'Estiramiento de espalda con apoyo',
		steps: [
			'Apoya las manos en una encimera sólida.',
			'Lleva los pies y la cadera hacia atrás.',
			'Baja el pecho entre los brazos, espalda larga.',
			'Aguanta y luego avanza para incorporarte.'
		],
		breathing: CALM,
		mistakes: ['Redondear la espalda', 'Apoyarte en un mueble inestable']
	},
	'assis-debout-appui': {
		name: 'Levantarse de una silla con apoyo',
		steps: [
			'Siéntate y pon las manos en una encimera sólida.',
			'Adelanta el tronco, pies bien apoyados.',
			'Empuja con las piernas para levantarte.',
			'Siéntate de nuevo despacio, sin dejarte caer.'
		],
		breathing: STAND,
		mistakes: ['Tirar fuerte con los brazos', 'Dejarte caer en la silla']
	},
	'mini-squat-appui': {
		name: 'Minisentadilla con apoyo',
		steps: [
			'De pie, manos en una encimera sólida.',
			'Pies al ancho de la cadera.',
			'Lleva un poco la cadera atrás doblando las rodillas.',
			'Sube apretando los glúteos.'
		],
		breathing: LOWER,
		mistakes: ['Dejar que las rodillas se metan hacia dentro', 'Levantar los talones']
	},
	'mollets-appui': {
		name: 'Elevación de talones con apoyo',
		steps: [
			'De pie, manos en una encimera sólida.',
			'Sube despacio sobre las puntas de los pies.',
			'Aguanta un segundo.',
			'Baja los talones despacio.'
		],
		breathing: EFFORT,
		mistakes: ['Dejarte caer sobre los talones', 'Irte hacia delante']
	},
	'hanche-appui': {
		name: 'Pierna atrás con apoyo',
		steps: [
			'De pie, manos en una encimera sólida.',
			'Aprieta el abdomen y mantén la espalda recta.',
			'Lleva una pierna atrás apretando el glúteo.',
			'Vuelve despacio y cambia de pierna al final.'
		],
		breathing: EFFORT,
		mistakes: ['Arquear la zona lumbar', 'Lanzar la pierna']
	},
	'marche-appui': {
		name: 'Marcha en el sitio con apoyo',
		steps: [
			'De pie, manos en una encimera sólida.',
			'Sube una rodilla y luego apoya el pie sin ruido.',
			'Alterna las piernas.',
			'Mantén la espalda recta y mira al frente.'
		],
		breathing: EVEN,
		mistakes: ['Inclinarte sobre el apoyo', 'Pisar muy fuerte']
	},
	'marche-canne': {
		name: 'Caminar con bastón',
		steps: [
			'Lleva el bastón en el lado contrario a la pierna más débil.',
			'Adelanta el bastón y la pierna débil a la vez.',
			'Después lleva la otra pierna.',
			'Mira al frente, en un suelo plano y despejado.'
		],
		breathing: EVEN,
		mistakes: ['Llevar el bastón en el lado equivocado', 'Dar pasos demasiado grandes', 'Seguir con una contera gastada']
	},
	'marche-deambulateur': {
		name: 'Caminar con andador',
		steps: [
			'Pon los puños a la altura de las muñecas, brazos a los lados.',
			'Adelanta un poco el andador.',
			'Camina entre los puños, sin quedarte muy atrás.',
			'Mantén el tronco erguido y mira al frente.'
		],
		breathing: EVEN,
		mistakes: ['Empujar el andador demasiado lejos', 'Inclinarte hacia delante', 'Pararte sin poner los frenos']
	},
	'marche-bequilles': {
		name: 'Caminar con dos muletas',
		steps: [
			'Apóyate en las manos, codos un poco doblados.',
			'Adelanta una muleta y la pierna contraria.',
			'Sigue con la otra muleta y la otra pierna.',
			'Da pasos cortos, en un suelo seco y despejado.'
		],
		breathing: EVEN,
		mistakes: ['Cargar el peso en las axilas', 'Dar pasos grandes', 'Seguir si duele un hombro o una muñeca']
	},
	'coude-genou': {
		name: 'Codo a la rodilla contraria, de pie',
		steps: [
			'De pie, manos cerca de las sienes, codos abiertos.',
			'Sube una rodilla y acerca el codo contrario.',
			'Vuelve a incorporarte del todo.',
			'Alterna con ritmo.'
		],
		breathing: 'Suelta el aire cuando el codo se acerca a la rodilla.',
		mistakes: ['Tirar del cuello', 'Inclinarte en vez de subir la rodilla']
	},
	'squat-bras-leves': {
		name: 'Minisentadilla con brazos al cielo',
		steps: [
			'De pie, pies al ancho de los hombros.',
			'Baja un poco la cadera hacia atrás, brazos al frente.',
			'Sube levantando los brazos hacia el cielo.',
			'Encadena a un ritmo regular.'
		],
		breathing: LOWER,
		mistakes: ['Dejar que las rodillas se metan hacia dentro', 'Arquear la espalda con los brazos arriba']
	},
	'ecarte-bras-assis': {
		name: 'Brazos en T en silla',
		steps: [
			'Siéntate con los brazos estirados delante, palmas enfrentadas.',
			'Abre los brazos a los lados, a la altura de los hombros.',
			'Junta los omóplatos un segundo.',
			'Vuelve despacio al frente.'
		],
		breathing: PULL,
		mistakes: ['Encoger los hombros', 'Arquear la espalda']
	},
	'bras-en-y-assis': {
		name: 'Brazos en Y en silla',
		steps: [
			'Siéntate con los brazos a los lados, pulgares hacia arriba.',
			'Sube los brazos en diagonal para formar una Y.',
			'Mantén los hombros lejos de las orejas.',
			'Baja despacio.'
		],
		breathing: EFFORT,
		mistakes: ['Encoger los hombros', 'Seguir si el hombro pinza']
	},
	'mains-crochetees-assis': {
		name: 'Manos enganchadas en silla',
		steps: [
			'Siéntate y engancha los dedos de una mano con los de la otra, ante el pecho.',
			'Tira de los codos hacia fuera, sin soltar.',
			'Nota cómo trabaja la espalda alta.',
			'Suelta con suavidad.'
		],
		breathing: CALM,
		mistakes: ['Aguantar la respiración', 'Encoger los hombros']
	},
	'rotation-externe-assise': {
		name: 'Rotación de hombros en silla',
		steps: [
			'Siéntate con los codos doblados, pegados al cuerpo.',
			'Separa las manos sin despegar los codos.',
			'Junta los omóplatos un segundo.',
			'Vuelve despacio.'
		],
		breathing: PULL,
		mistakes: ['Despegar los codos', 'Girar las muñecas en vez de los hombros']
	},
	'flexion-contre-main': {
		name: 'Curl de brazo contra tu mano',
		steps: [
			'Siéntate con un codo doblado, palma hacia arriba.',
			'Pon la otra mano encima y aprieta hacia abajo.',
			'Sube el brazo a pesar de esa resistencia.',
			'Baja frenando y luego cambia de brazo.'
		],
		breathing: EFFORT,
		mistakes: ['Apretar demasiado', 'Separar el codo del cuerpo']
	},
	'mains-contre-cuisses': {
		name: 'Manos contra los muslos en silla',
		steps: [
			'Siéntate con la espalda recta, manos sobre los muslos.',
			'Aprieta las manos hacia abajo.',
			'Mete el abdomen y redondea un poco la zona lumbar.',
			'Mantén sin aguantar la respiración y luego suelta.'
		],
		breathing: CALM,
		mistakes: ['Aguantar la respiración', 'Encoger los hombros']
	},
	'buste-avant-assis': {
		name: 'Tronco adelante en silla',
		steps: [
			'Siéntate con la espalda recta, manos en los muslos.',
			'Inclina el tronco desde la cadera, sin redondear la espalda.',
			'Desliza las manos: ellas te sujetan.',
			'Vuelve a la vertical con los músculos de la espalda.'
		],
		breathing: LEAN,
		mistakes: ['Inclinarte más de lo que controlas', 'Soltar el apoyo de las manos']
	},
	'flexion-cote-assise': {
		name: 'Tronco de lado a lado en silla',
		steps: [
			'Siéntate con la espalda recta, brazos a los lados.',
			'Baja una mano hacia el suelo, por un lado.',
			'Sube con los músculos de la cintura.',
			'Cambia de lado.'
		],
		breathing: 'Suelta el aire al subir, toma aire al bajar.',
		mistakes: ['Inclinar el tronco hacia delante', 'Bajar más de lo que controlas']
	},
	'bucheron-assis': {
		name: 'Diagonal del leñador en silla',
		steps: [
			'Siéntate con las manos juntas cerca de un lado de la cadera.',
			'Sube las manos en diagonal, hacia el hombro contrario.',
			'Síguelas con la mirada; el tronco gira un poco.',
			'Baja frenando y luego cambia de lado.'
		],
		breathing: LIFT,
		mistakes: ['Tomar impulso', 'Forzar el giro de la espalda']
	},
	'pantin-bras-assis': {
		name: 'Jumping jack de brazos en silla',
		steps: [
			'Siéntate con la espalda recta, brazos a los lados.',
			'Sube los brazos por los lados, por encima de la cabeza.',
			'Bájalos enseguida.',
			'Mantén un ritmo regular.'
		],
		breathing: EVEN,
		mistakes: ['Encoger los hombros', 'Arquear la espalda']
	},
	'crawl-assis': {
		name: 'Crol en silla',
		steps: [
			'Siéntate con el tronco un poco inclinado hacia delante.',
			'Estira un brazo lejos delante de ti.',
			'Llévalo hacia la cadera, como en el agua.',
			'Alterna los brazos, sin parar.'
		],
		breathing: EVEN,
		mistakes: ['Encoger los hombros', 'Balancear todo el tronco']
	},
	'uppercuts-assis': {
		name: 'Ganchos hacia arriba en silla',
		steps: [
			'Siéntate con la espalda recta, puños delante, codos doblados.',
			'Sube un puño a la altura de la barbilla.',
			'Bájalo mientras sube el otro.',
			'Mantén los codos doblados.'
		],
		breathing: PUNCH,
		mistakes: ['Arquear la espalda', 'Estirar el brazo de golpe']
	},
	'buste-sans-dossier': {
		name: 'Tronco recto sin respaldo',
		steps: [
			'Siéntate sin tocar el respaldo, manos en los muslos.',
			'Crece hacia arriba, mirada lejos al frente.',
			'Sube los brazos delante de ti, si te mantienes estable.',
			'Aguanta y luego apoya las manos.'
		],
		breathing: CALM,
		mistakes: ['Alejarte demasiado del respaldo', 'Aguantar la respiración']
	},
	'triceps-etire-assis': {
		name: 'Estiramiento posterior del brazo, en silla',
		steps: [
			'Siéntate, sube un brazo y dobla el codo, mano en la espalda.',
			'Con la otra mano, lleva el codo con suavidad hacia ti.',
			'Aguanta sin tirones.',
			'Cambia de brazo.'
		],
		breathing: CALM,
		mistakes: ['Empujar la cabeza hacia delante', 'Tirar fuerte del codo']
	},
	'bras-au-ciel-assis': {
		name: 'Brazos al cielo en silla',
		steps: [
			'Siéntate y entrelaza los dedos delante de ti.',
			'Gira las palmas y sube los brazos por encima de la cabeza.',
			'Crece hacia arriba, como para tocar el techo.',
			'Aguanta y luego baja.'
		],
		breathing: CALM,
		mistakes: ['Encoger los hombros', 'Arquear la espalda']
	},
	'cercles-poignets': {
		name: 'Círculos de muñecas',
		steps: [
			'En la silla o de pie, antebrazos delante de ti, puños sueltos.',
			'Dibuja círculos grandes con las manos.',
			'Cambia de sentido a la mitad.',
			'Abre y cierra los dedos para terminar.'
		],
		breathing: CALM,
		mistakes: ['Ir demasiado rápido', 'Mover los codos']
	},
	'demi-tour-bras-assis': {
		name: 'Apertura de brazos en silla',
		steps: [
			'Siéntate con las manos en los muslos, palmas hacia abajo.',
			'Abre los brazos a los lados, por abajo.',
			'Gira las palmas hacia arriba.',
			'Vuelve despacio, palmas hacia abajo.'
		],
		breathing: OPEN,
		mistakes: ['Encoger los hombros', 'Forzar al final del movimiento']
	},
	'curl-marteau': {
		name: 'Curl martillo',
		steps: [
			'De pie, una mancuerna en cada mano, palmas hacia los muslos.',
			'Pega los codos al cuerpo.',
			'Dobla los brazos sin girar las muñecas.',
			'Baja despacio.'
		],
		breathing: EFFORT,
		mistakes: ['Balancear el tronco', 'Adelantar los codos'],
		tips: { 'bras-longs': 'Usa un poco menos de peso: tu palanca es más larga.' }
	},
	'developpe-couche-halteres': {
		name: 'Press de banca con mancuernas',
		steps: [
			'Túmbate en un banco, pies en el suelo, mancuernas sobre el pecho.',
			'Aprieta los omóplatos contra el banco.',
			'Baja las mancuernas a cada lado del pecho.',
			'Empuja hacia arriba sin que choquen.'
		],
		breathing: PUSH,
		mistakes: ['Abrir los codos en ángulo recto', 'Despegar la cadera del banco'],
		tips: { 'bras-longs': TIP_8 }
	},
	'pullover-haltere': {
		name: 'Pullover con mancuerna',
		steps: [
			'Túmbate en un banco, una mancuerna en las dos manos sobre el pecho.',
			'Mantén los codos apenas doblados.',
			'Lleva los brazos detrás de la cabeza, sin arquear la espalda.',
			'Trae la mancuerna de nuevo sobre el pecho.'
		],
		breathing: 'Toma aire al llevar los brazos atrás, suelta el aire al volver.',
		mistakes: ['Arquear la zona lumbar', 'Bajar más de lo que permite el hombro'],
		tips: { 'bras-longs': TIP_8 }
	},
	'fente-marchee-halteres': {
		name: 'Zancadas caminando con mancuernas',
		steps: [
			'De pie, una mancuerna en cada mano.',
			'Da un paso largo hacia delante y baja recto.',
			'Empuja con el pie delantero para subir.',
			'Sigue con la otra pierna, avanzando.'
		],
		breathing: LOWER,
		mistakes: ['Dar pasos demasiado cortos', 'Dejar que la rodilla delantera se meta hacia dentro'],
		tips: { 'jambes-longues': TIP_4 }
	},
	'montee-marche-halteres': {
		name: 'Subida al escalón con mancuernas',
		steps: [
			'Frente a un escalón o cajón estable, una mancuerna en cada mano.',
			'Apoya todo el pie en el escalón.',
			'Sube empujando con esa pierna.',
			'Baja despacio y cambia de lado después de la serie.'
		],
		breathing: LIFT,
		mistakes: ['Empujar con la pierna de abajo', 'Dejarte caer al bajar']
	},
	'souleve-une-jambe-haltere': {
		name: 'Peso muerto a una pierna con mancuernas',
		steps: [
			'De pie sobre una pierna, rodilla apenas doblada, mancuernas delante.',
			'Inclina el tronco estirando la otra pierna detrás.',
			'Mantén la espalda plana y la pelvis de frente.',
			'Aprieta el glúteo para subir.'
		],
		breathing: LOWER,
		mistakes: ['Abrir la pelvis hacia un lado', 'Redondear la espalda'],
		tips: { 'jambes-longues': TIP_5, 'bras-courts': TIP_6 }
	},
	'squat-presse-halteres': {
		name: 'Sentadilla y empuje con mancuernas',
		steps: [
			'De pie, mancuernas a la altura de los hombros.',
			'Baja en sentadilla, tronco erguido.',
			'Sube de una vez y empuja las mancuernas hacia el techo.',
			'Llévalas a los hombros antes de volver a bajar.'
		],
		breathing: 'Toma aire al bajar, suelta el aire al empujar.',
		mistakes: ['Arquear la espalda con los brazos arriba', 'Empezar con demasiado peso'],
		tips: { 'jambes-longues': TIP_1, 'jambes-courtes': TIP_2 }
	},
	'fente-kettlebell': {
		name: 'Zancada atrás con kettlebell',
		steps: [
			'De pie, sujeta la kettlebell con las dos manos contra el pecho.',
			'Da un paso largo hacia atrás.',
			'Baja hasta que la rodilla de atrás casi roce el suelo.',
			'Empuja con el pie delantero para volver.'
		],
		breathing: LOWER,
		mistakes: ['Inclinar el tronco hacia delante', 'Alejar el peso del cuerpo'],
		tips: { 'jambes-longues': TIP_4 }
	},
	'developpe-kettlebell': {
		name: 'Press a un brazo con kettlebell',
		steps: [
			'De pie, kettlebell en el hombro, apoyada en el antebrazo.',
			'Aprieta el abdomen y los glúteos.',
			'Empuja el peso por encima del hombro.',
			'Baja despacio y cambia de brazo después de la serie.'
		],
		breathing: PUSH,
		mistakes: ['Inclinar el tronco hacia un lado', 'Doblar la muñeca hacia atrás']
	},
	'epaule-kettlebell': {
		name: 'Cargada con kettlebell',
		steps: [
			'Piernas separadas, una mano en la kettlebell, espalda plana.',
			'Estira la cadera de golpe para hacer subir el peso.',
			'Mantenlo cerca del cuerpo y llévalo al hombro.',
			'Déjalo bajar entre las piernas llevando la cadera atrás.'
		],
		breathing: LIFT,
		mistakes: ['Tirar con el brazo en vez de con la cadera', 'Dejar que el peso golpee el antebrazo']
	},
	'squat-avant': {
		name: 'Sentadilla frontal con barra',
		steps: [
			'Apoya la barra en la parte delantera de los hombros, codos altos.',
			'Separa los pies al ancho de los hombros.',
			'Baja recto, tronco vertical.',
			'Sube manteniendo los codos altos.'
		],
		breathing: LOWER,
		mistakes: ['Dejar caer los codos', 'Levantar los talones'],
		tips: { 'jambes-longues': TIP_1, 'jambes-courtes': TIP_2, robuste: TIP_3 }
	},
	'curl-barre': {
		name: 'Curl con barra',
		steps: [
			'De pie, barra en las manos, palmas al frente.',
			'Pega los codos al cuerpo.',
			'Dobla los brazos hasta el pecho.',
			'Baja despacio, brazos casi estirados.'
		],
		breathing: EFFORT,
		mistakes: ['Inclinarte hacia atrás', 'Dejar caer la barra al bajar']
	},
	'developpe-serre': {
		name: 'Press de banca con agarre cerrado',
		steps: [
			'Túmbate en un banco y agarra la barra al ancho de los hombros.',
			'Mantén los codos cerca del cuerpo.',
			'Baja la barra hacia la parte baja del pecho.',
			'Empuja hasta estirar los brazos.'
		],
		breathing: PUSH,
		mistakes: ['Agarrar la barra demasiado cerrado: sufren las muñecas', 'Abrir los codos'],
		tips: { 'bras-longs': TIP_8 }
	},
	'flexion-buste-barre': {
		name: 'Buenos días con barra',
		steps: [
			'Barra en la espalda alta, rodillas apenas dobladas.',
			'Lleva la cadera atrás e inclina el tronco, espalda plana.',
			'Para en cuanto tire la parte trasera de los muslos.',
			'Aprieta los glúteos para subir.'
		],
		breathing: LOWER,
		mistakes: ['Redondear la espalda', 'Cargar mucho antes de dominar el gesto'],
		tips: { 'jambes-longues': TIP_5 }
	},
	'tirage-visage-poulie': {
		name: 'Tirón a la cara en polea',
		steps: [
			'Frente a la polea, a la altura de la cara, una cuerda en las manos.',
			'Da un paso atrás, brazos estirados delante de ti.',
			'Tira de la cuerda hacia la cara, codos altos y abiertos.',
			'Junta los omóplatos y luego vuelve despacio.'
		],
		breathing: PULL,
		mistakes: ['Inclinarte hacia atrás', 'Dejar caer los codos']
	},
	'tirage-bras-tendus-poulie': {
		name: 'Jalón con brazos estirados en polea',
		steps: [
			'Frente a la polea alta, barra en las manos, tronco algo inclinado.',
			'Mantén los brazos casi estirados.',
			'Baja la barra hasta los muslos.',
			'Sube despacio hasta la altura de la cara.'
		],
		breathing: PULL,
		mistakes: ['Doblar los codos para hacer trampa', 'Balancear el tronco']
	},
	'developpe-epaules-machine': {
		name: 'Press de hombros en máquina',
		steps: [
			'Siéntate con la espalda contra el respaldo, agarres a la altura de los hombros.',
			'Empuja hacia arriba sin encoger los hombros.',
			'Para justo antes de bloquear los codos.',
			'Baja despacio.'
		],
		breathing: PUSH,
		mistakes: ['Despegar la espalda del respaldo', 'Poner el asiento demasiado bajo']
	},
	'enroulement-poulie': {
		name: 'Encogimiento de rodillas en polea',
		steps: [
			'De rodillas frente a la polea alta, cuerda cerca de la cabeza.',
			'Mantén la cadera quieta.',
			'Enrolla el tronco hacia los muslos.',
			'Sube despacio, sin arquear la espalda.'
		],
		breathing: 'Suelta el aire al enrollar, toma aire al subir.',
		mistakes: ['Tirar con los brazos', 'Sentarte sobre los talones']
	},
	'tirage-visage-elastique': {
		name: 'Tirón a la cara con goma',
		steps: [
			'Ata la goma a la altura de la cara, en un punto sólido.',
			'Coge un extremo en cada mano, brazos estirados.',
			'Tira hacia la cara, codos altos y abiertos.',
			'Vuelve despacio, sin aflojar la tensión.'
		],
		breathing: PULL,
		mistakes: ['Inclinarte hacia atrás', 'Encoger los hombros']
	},
	'developpe-epaules-elastique': {
		name: 'Press de hombros con goma',
		steps: [
			'De pie, los dos pies sobre la goma, manos a la altura de los hombros.',
			'Aprieta el abdomen.',
			'Empuja las manos hacia el techo.',
			'Baja despacio hasta los hombros.'
		],
		breathing: PUSH,
		mistakes: ['Arquear la espalda', 'Dejar que la goma baje los brazos de golpe']
	},
	'diagonale-elastique': {
		name: 'Diagonal hacia arriba con goma',
		steps: [
			'Ata la goma a ras de suelo, a tu lado.',
			'Cógela con las dos manos, cerca de la cadera.',
			'Sube las manos en diagonal por encima del hombro contrario.',
			'Vuelve despacio y cambia de lado después de la serie.'
		],
		breathing: EFFORT,
		mistakes: ['Girar solo con los brazos', 'Bloquear la cadera y torcer la zona lumbar']
	},
	'pompe-serree': {
		name: 'Flexión con manos juntas',
		steps: [
			'Apóyate en las manos, justo bajo el pecho.',
			'Mantén el cuerpo recto, abdomen apretado.',
			'Baja con los codos junto al cuerpo.',
			'Empuja para subir.'
		],
		breathing: PUSH,
		mistakes: ['Dejar caer la pelvis', 'Abrir los codos'],
		tips: { 'bras-longs': 'Separa un poco más las manos si te tiran las muñecas.' }
	},
	'rotation-russe': {
		name: 'Giro ruso',
		steps: [
			'Siéntate en el suelo, rodillas dobladas, talones apoyados.',
			'Lleva un poco el tronco atrás, espalda larga.',
			'Junta las manos y gira el tronco hacia un lado.',
			'Pasa al otro lado, sin impulso.'
		],
		breathing: TURN,
		mistakes: ['Redondear la espalda', 'Mover solo los brazos']
	},
	'planche-dynamique': {
		name: 'Plancha que sube y baja',
		steps: [
			'En plancha sobre los antebrazos.',
			'Apoya una mano y luego la otra, y estira los brazos.',
			'Baja un antebrazo después del otro.',
			'Cambia cada vez la mano que empieza.'
		],
		breathing: CALM,
		mistakes: ['Balancear la pelvis de un lado a otro', 'Arquear la espalda']
	},
	coquille: {
		name: 'Almeja',
		steps: [
			'De lado en el suelo, rodillas dobladas, cabeza sobre el brazo.',
			'Mantén los talones juntos.',
			'Abre la rodilla de arriba, sin girar la pelvis.',
			'Cierra despacio y cambia de lado después de la serie.'
		],
		breathing: EFFORT,
		mistakes: ['Inclinar la pelvis hacia atrás', 'Ir demasiado rápido']
	},
	'marche-crabe': {
		name: 'Marcha del cangrejo',
		steps: [
			'Siéntate con las manos detrás de ti, pies apoyados.',
			'Levanta la cadera, pecho abierto.',
			'Adelanta una mano y el pie contrario.',
			'Sigue con pasos cortos, sin apoyar la cadera.'
		],
		breathing: EVEN,
		mistakes: ['Dejar caer la cadera', 'Hundir la cabeza entre los hombros']
	},
	chenille: {
		name: 'Oruga',
		steps: [
			'De pie, inclínate y apoya las manos delante de los pies.',
			'Avanza con las manos en pasos cortos hasta la plancha.',
			'Aguanta un segundo, cuerpo recto.',
			'Vuelve caminando con las manos y luego incorpórate.'
		],
		breathing: CALM,
		mistakes: ['Dejar caer la pelvis en la plancha', 'Levantarte de golpe'],
		tips: { 'jambes-longues': 'Dobla las rodillas para apoyar las manos sin forzar la espalda.' }
	},
	portefeuille: {
		name: 'Abdominal en V',
		steps: [
			'Túmbate boca arriba, brazos detrás de la cabeza, piernas estiradas.',
			'Sube a la vez los brazos y las piernas.',
			'Toca las espinillas, abdomen apretado.',
			'Baja despacio, sin arquear la espalda.'
		],
		breathing: LIFT,
		mistakes: ['Tomar impulso', 'Tirar del cuello'],
		tips: { 'jambes-longues': 'Dobla un poco las rodillas: el ejercicio sigue siendo eficaz.' }
	},
	'fente-sautee': {
		name: 'Zancadas con salto',
		steps: [
			'Empieza en zancada, tronco erguido.',
			'Salta y cambia de pierna en el aire.',
			'Cae con suavidad, rodillas sueltas.',
			'Encadena sin prisa.'
		],
		breathing: JUMP,
		mistakes: ['Caer con las piernas rígidas', 'Dejar que la rodilla delantera se meta hacia dentro']
	},
	'saut-groupe': {
		name: 'Salto con rodillas al pecho',
		steps: [
			'De pie, dobla un poco las piernas, brazos atrás.',
			'Salta lanzando los brazos.',
			'Lleva las rodillas hacia el pecho.',
			'Cae con suavidad y recupera el equilibrio.'
		],
		breathing: 'Suelta el aire al saltar.',
		mistakes: ['Caer con las piernas rígidas', 'Inclinar el tronco hacia las rodillas']
	},
	'pas-croises': {
		name: 'Pasos cruzados',
		steps: [
			'De pie, pies separados, manos en la cadera.',
			'Da un paso de lado.',
			'Cruza el otro pie y luego da otro paso de lado.',
			'Vuelve en el otro sentido.'
		],
		breathing: EVEN,
		mistakes: ['Mirarte los pies todo el rato', 'Cruzar demasiado']
	},
	'pas-obstacle': {
		name: 'Paso por encima de un obstáculo',
		steps: [
			'Una mano en un apoyo sólido, pon un libro grueso delante de ti.',
			'Sube la rodilla y pasa el pie por encima.',
			'Apoya el talón al otro lado.',
			'Vuelve igual y cambia de pie después de la serie.'
		],
		breathing: CALM,
		mistakes: ['Rozar el obstáculo', 'Inclinarte hacia atrás']
	},
	'etoile-equilibre': {
		name: 'Estrella sobre una pierna',
		steps: [
			'De pie sobre una pierna, un apoyo al alcance de la mano.',
			'Estira el otro pie lejos delante, sin apoyarlo.',
			'Vuelve al centro y luego estíralo lejos detrás.',
			'Cambia de pierna después de la serie.'
		],
		breathing: CALM,
		mistakes: ['Cargar el peso en el pie que se mueve', 'Dejar que la rodilla de apoyo se meta hacia dentro']
	},
	'fente-genou-leve': {
		name: 'Zancada y rodilla arriba',
		steps: [
			'Una mano en un apoyo sólido, lleva un pie atrás y flexiona un poco.',
			'Empuja con la pierna delantera para subir.',
			'Sube la rodilla delante de ti y aguanta un segundo.',
			'Lleva el pie atrás y repite.'
		],
		breathing: 'Suelta el aire al subir, toma aire al ir hacia atrás.',
		mistakes: ['Tirar del apoyo con la mano', 'Ir demasiado rápido']
	},
	'crunch-mains-dos': {
		name: 'Encogimiento corto, manos bajo la espalda',
		steps: [
			'Boca arriba, una rodilla doblada, la otra pierna estirada.',
			'Mete las manos bajo el hueco de la espalda para mantener su forma.',
			'Despega apenas la cabeza y los hombros, en un solo bloque.',
			'Aguanta dos segundos, baja y cambia de pierna después de la serie.'
		],
		breathing: LIFT,
		mistakes: ['Aplastar las manos con la espalda', 'Subir demasiado']
	},
	'crunch-jambes-levees': {
		name: 'Encogimiento con piernas levantadas',
		steps: [
			'Boca arriba, cadera y rodillas dobladas en ángulo recto.',
			'Pon la punta de los dedos cerca de las sienes.',
			'Despega los hombros soltando el aire, sin mover las piernas.',
			'Baja despacio.'
		],
		breathing: LIFT,
		mistakes: ['Tirar del cuello', 'Dejar que las piernas se vayan hacia delante']
	},
	'crunch-croise': {
		name: 'Encogimiento cruzado',
		steps: [
			'Boca arriba, pies apoyados, manos cerca de las sienes.',
			'Despega los hombros subiendo una rodilla.',
			'Gira el tronco para acercar el hombro a la rodilla contraria.',
			'Baja despacio y cambia de lado después de la serie.'
		],
		breathing: LIFT,
		mistakes: ['Mover solo el codo', 'Tirar del cuello']
	},
	'toucher-talons': {
		name: 'Toque de talones',
		steps: [
			'Boca arriba, pies apoyados, brazos a los lados.',
			'Despega un poco los hombros y mantenlos así.',
			'Inclínate hacia un lado para tocar el talón.',
			'Pasa al otro lado sin apoyar los hombros.'
		],
		breathing: EVEN,
		mistakes: ['Doblar el cuello hacia un lado', 'Ir demasiado rápido'],
		tips: { 'bras-courts': 'Acerca los talones a la cadera para poder tocarlos.' }
	},
	'crunch-inverse': {
		name: 'Encogimiento inverso',
		steps: [
			'Boca arriba, brazos en el suelo, rodillas dobladas sobre la cadera.',
			'Enrolla la pelvis para llevar las rodillas hacia el pecho.',
			'Despega la cadera del suelo, sin impulso.',
			'Desenrolla la espalda despacio.'
		],
		breathing: 'Suelta el aire al enrollar la pelvis, toma aire al desenrollar.',
		mistakes: ['Lanzar las piernas', 'Dejar que la espalda se arquee al volver']
	},
	'crunch-toucher-pieds': {
		name: 'Encogimiento hacia los pies',
		steps: [
			'Boca arriba, piernas levantadas, casi estiradas.',
			'Estira los brazos hacia el techo.',
			'Despega los hombros para acercar las manos a los pies.',
			'Baja despacio, piernas siempre levantadas.'
		],
		breathing: LIFT,
		mistakes: ['Balancear las piernas', 'Meter mucho la barbilla'],
		tips: { 'jambes-longues': 'Dobla un poco las rodillas y apunta a las espinillas.' }
	},
	'crunch-bras-tendus': {
		name: 'Encogimiento con brazos estirados',
		steps: [
			'Boca arriba, pies apoyados, brazos estirados detrás de la cabeza.',
			'Mantén los brazos cerca de las orejas.',
			'Despega los hombros soltando el aire, brazos y tronco juntos.',
			'Baja despacio.'
		],
		breathing: LIFT,
		mistakes: ['Lanzar los brazos para tomar impulso', 'Arquear la zona lumbar'],
		tips: { 'bras-longs': 'Cruza los brazos sobre el pecho si es demasiado duro.' }
	},
	'double-crunch': {
		name: 'Encogimiento doble',
		steps: [
			'Boca arriba, manos cerca de las sienes, pies en el aire.',
			'Enrolla a la vez el tronco y la pelvis.',
			'Acerca las rodillas y el pecho.',
			'Vuelve despacio, sin apoyar los pies.'
		],
		breathing: 'Suelta el aire al plegarte, toma aire al volver.',
		mistakes: ['Tirar del cuello', 'Dejar que la espalda se arquee']
	},
	'releve-buste': {
		name: 'Abdominal completo',
		steps: [
			'Boca arriba, pies apoyados, brazos hacia las rodillas.',
			'Mete la barbilla y enrolla la espalda, vértebra a vértebra.',
			'Sube hasta quedarte con el tronco vertical.',
			'Baja despacio, desenrollando la espalda.'
		],
		breathing: LIFT,
		mistakes: ['Lanzar los brazos', 'Dejarte caer hacia atrás'],
		tips: { 'jambes-courtes': 'Sujeta los pies bajo un mueble pesado y estable si pierdes el equilibrio.' }
	},
	'battements-jambes': {
		name: 'Batido de piernas',
		steps: [
			'Boca arriba, brazos a los lados, zona lumbar pegada al suelo.',
			'Levanta las dos piernas, casi estiradas.',
			'Haz batidos cortos, una pierna y luego la otra.',
			'Sube más las piernas si la espalda se arquea.'
		],
		breathing: CALM,
		mistakes: ['Arquear la zona lumbar', 'Bajar demasiado las piernas'],
		tips: { 'jambes-longues': 'Mantén las piernas más altas: su peso tira más de tu espalda.' }
	},
	'rentre-genoux': {
		name: 'Rodillas al pecho en el suelo',
		steps: [
			'Siéntate en el suelo, manos detrás de ti, tronco algo inclinado.',
			'Despega los pies y estira las piernas delante de ti.',
			'Lleva las rodillas hacia el pecho.',
			'Estira otra vez las piernas, sin apoyar los pies.'
		],
		breathing: 'Suelta el aire al traer las rodillas, toma aire al estirar.',
		mistakes: ['Hundirte sobre los brazos', 'Balancear el tronco']
	},
	'crunch-haltere': {
		name: 'Encogimiento con mancuerna',
		steps: [
			'Boca arriba, pies apoyados, una mancuerna contra el pecho.',
			'Mete un poco la barbilla.',
			'Despega los hombros soltando el aire.',
			'Baja despacio, sin aflojar el abdomen.'
		],
		breathing: LIFT,
		mistakes: ['Usar demasiado peso', 'Empujar la mancuerna con los brazos']
	},
	'crunch-assis': {
		name: 'Encogimiento en silla',
		steps: [
			'Siéntate con la espalda recta, manos cerca de las sienes, pies en el suelo.',
			'Suelta el aire y acerca las costillas a la pelvis.',
			'Redondea la espalda alta apretando el abdomen.',
			'Incorpórate despacio.'
		],
		breathing: 'Suelta el aire al enrollarte, toma aire al incorporarte.',
		mistakes: ['Inclinarte desde la cadera', 'Tirar del cuello']
	},
	'developpe-crush': {
		name: 'Press apretado con mancuernas (crush press)',
		steps: [
			'Túmbate en el suelo, pies apoyados, una mancuerna en cada mano.',
			'Junta las mancuernas una contra otra sobre el pecho.',
			'Apriétalas fuerte una contra otra durante todo el movimiento.',
			'Baja hacia el pecho y luego empuja hacia arriba.'
		],
		breathing: PUSH,
		mistakes: ['Aflojar la presión entre las mancuernas', 'Abrir los codos']
	},
	'barre-front-halteres': {
		name: 'Extensión de tríceps en el suelo',
		steps: [
			'Túmbate en el suelo, mancuernas sobre los hombros, brazos estirados.',
			'Mantén los brazos quietos, codos hacia el techo.',
			'Dobla los codos para bajar las mancuernas a cada lado de la cabeza.',
			'Estira los brazos sin mover los hombros.'
		],
		breathing: EFFORT,
		mistakes: ['Abrir los codos', 'Bajar demasiado rápido hacia la cara']
	},
	'oiseau-halteres': {
		name: 'Pájaros con mancuernas',
		steps: [
			'De pie, tronco inclinado, espalda plana, rodillas un poco dobladas.',
			'Deja colgar las mancuernas bajo los hombros.',
			'Abre los brazos a los lados, codos un poco doblados.',
			'Baja despacio.'
		],
		breathing: EFFORT,
		mistakes: ['Tomar impulso con la espalda', 'Encoger los hombros']
	},
	'elevations-frontales': {
		name: 'Elevaciones frontales',
		steps: [
			'De pie, una mancuerna en cada mano, delante de los muslos.',
			'Aprieta el abdomen, hombros bajos.',
			'Sube los brazos delante de ti hasta la altura de los hombros.',
			'Baja despacio.'
		],
		breathing: EFFORT,
		mistakes: ['Inclinarte hacia atrás', 'Subir por encima de los hombros'],
		tips: { 'bras-longs': 'Usa menos peso: tu palanca es más larga.' }
	},
	'rowing-penche-halteres': {
		name: 'Remo inclinado con mancuernas',
		steps: [
			'De pie, una mancuerna en cada mano, rodillas un poco dobladas.',
			'Inclina el tronco, espalda plana, brazos colgando.',
			'Tira de los codos hacia atrás, junto al cuerpo.',
			'Baja sin redondear la espalda.'
		],
		breathing: PULL,
		mistakes: ['Redondear la espalda', 'Incorporarte en cada tirón'],
		tips: { 'jambes-longues': TIP_5 }
	},
	'squat-sumo-haltere': {
		name: 'Sentadilla sumo con mancuerna',
		steps: [
			'De pie, pies muy separados, puntas hacia fuera.',
			'Sujeta una mancuerna con las dos manos entre las piernas.',
			'Baja recto, rodillas en la línea de los pies.',
			'Empuja con los talones para subir.'
		],
		breathing: LOWER,
		mistakes: ['Dejar que las rodillas se metan hacia dentro', 'Inclinar el tronco hacia delante']
	},
	'pont-fessier-haltere': {
		name: 'Puente de glúteos con mancuerna',
		steps: [
			'Boca arriba, pies apoyados, una mancuerna en la parte baja del abdomen.',
			'Sujeta la mancuerna con las dos manos.',
			'Sube la cadera apretando los glúteos.',
			'Baja despacio.'
		],
		breathing: EFFORT,
		mistakes: ['Arquear la zona lumbar', 'Empujar con la punta de los pies']
	},
	'curl-concentre': {
		name: 'Curl concentrado',
		steps: [
			'Siéntate con los pies separados, una mancuerna en una mano.',
			'Apoya la parte trasera del brazo en la cara interna del muslo.',
			'Dobla el brazo sin despegar el codo.',
			'Baja despacio y cambia de brazo después de la serie.'
		],
		breathing: EFFORT,
		mistakes: ['Levantar el codo del muslo', 'Tirar con la espalda']
	},
	'traction-negative': {
		name: 'Dominada negativa',
		steps: [
			'Sube a un escalón estable para llevar la barbilla por encima de la barra.',
			'Agarra fuerte la barra y luego deja el escalón.',
			'Baja lo más despacio posible, hasta estirar los brazos.',
			'Apoya los pies en el escalón y repite.'
		],
		breathing: 'Suelta el aire despacio durante la bajada.',
		mistakes: ['Dejarte caer', 'Subir a pulso con los brazos ya cansados']
	},
	'mollets-une-jambe': {
		name: 'Elevación de talón a una pierna',
		steps: [
			'De pie, agárrate a un apoyo sólido con una mano.',
			'Despega un pie del suelo.',
			'Sube sobre la punta del otro pie.',
			'Baja despacio y cambia de lado después de la serie.'
		],
		breathing: LIFT,
		mistakes: ['Tirar del apoyo', 'Dejar que el tobillo gire hacia fuera']
	},
	'squat-cosaque': {
		name: 'Sentadilla cosaca',
		steps: [
			'De pie, pies muy separados.',
			'Baja sobre una pierna, la otra queda estirada.',
			'Mantén en el suelo el talón de la pierna doblada.',
			'Empuja para volver al centro y cambia de lado después de la serie.'
		],
		breathing: LOWER,
		mistakes: ['Levantar el talón', 'Dejar que la rodilla se meta hacia dentro'],
		tips: { 'jambes-longues': 'Agárrate a un apoyo delante de ti o baja menos.' }
	},
	'fente-croisee': {
		name: 'Zancada cruzada',
		steps: [
			'De pie, manos en la cadera.',
			'Lleva un pie atrás cruzándolo por detrás de la otra pierna.',
			'Baja recto, peso en la pierna delantera.',
			'Empuja para volver y cambia de lado después de la serie.'
		],
		breathing: LOWER,
		mistakes: ['Girar la pelvis', 'Dejar que la rodilla delantera se meta hacia dentro']
	},
	'pont-marche': {
		name: 'Puente de glúteos con marcha',
		steps: [
			'Boca arriba, pies apoyados, sube la cadera.',
			'Levanta un pie sin dejar caer la pelvis.',
			'Apóyalo y luego levanta el otro.',
			'Mantén la cadera a la misma altura.'
		],
		breathing: EVEN,
		mistakes: ['Dejar que la pelvis se incline', 'Arquear la zona lumbar']
	},
	'adduction-allongee': {
		name: 'Elevación de la pierna de abajo',
		steps: [
			'De lado en el suelo, pierna de abajo estirada.',
			'Apoya el pie de arriba en el suelo, delante de ti.',
			'Sube la pierna de abajo, pie en horizontal.',
			'Baja despacio y cambia de lado después de la serie.'
		],
		breathing: EFFORT,
		mistakes: ['Girar la pelvis hacia atrás', 'Tomar impulso']
	},
	'ischios-nordique': {
		name: 'Descenso nórdico',
		steps: [
			'De rodillas en una esterilla, tobillos sujetos bajo un mueble pesado y estable.',
			'Mantén el cuerpo recto de las rodillas a la cabeza.',
			'Baja hacia delante lo más despacio posible.',
			'Frena con las manos y luego empuja para volver.'
		],
		breathing: 'Suelta el aire al bajar, toma aire al volver.',
		mistakes: ['Doblar la cadera', 'Elegir un apoyo que pueda resbalar o volcar']
	},
	'marche-ours': {
		name: 'Marcha del oso',
		steps: [
			'A cuatro patas, manos bajo los hombros.',
			'Despega las rodillas unos centímetros.',
			'Adelanta una mano y el pie contrario.',
			'Sigue con pasos cortos, espalda plana.'
		],
		breathing: EVEN,
		mistakes: ['Subir la cadera', 'Dar pasos demasiado grandes']
	},
	'talons-avant': {
		name: 'Talones delante',
		steps: [
			'De pie, brazos a los lados.',
			'Apoya un talón delante de ti doblando los brazos.',
			'Vuelve al centro.',
			'Alterna con ritmo, sin saltar.'
		],
		breathing: EVEN,
		mistakes: ['Inclinarte hacia atrás', 'Golpear demasiado fuerte con el talón']
	},
	'jack-sans-saut': {
		name: 'Jumping jack sin salto',
		steps: [
			'De pie, pies juntos, brazos a los lados.',
			'Da un paso de lado subiendo los brazos.',
			'Vuelve al centro bajándolos.',
			'Alterna los lados, a buen ritmo.'
		],
		breathing: EVEN,
		mistakes: ['Encoger los hombros', 'Mantener las rodillas rígidas']
	},
	'coups-de-pied': {
		name: 'Patadas al frente',
		steps: [
			'De pie, puños delante de la cara.',
			'Sube una rodilla delante de ti.',
			'Estira la pierna y luego dóblala.',
			'Apoya el pie y cambia de pierna.'
		],
		breathing: 'Suelta el aire en cada patada.',
		mistakes: ['Estirar la rodilla de golpe', 'Hundirte en la pierna de apoyo']
	},
	'burpee-marche': {
		name: 'Burpee sin salto',
		steps: [
			'De pie, agáchate y apoya las manos en el suelo.',
			'Lleva un pie atrás y luego el otro, hasta la plancha.',
			'Trae un pie y luego el otro, cerca de las manos.',
			'Levántate empujando con las piernas.'
		],
		breathing: EVEN,
		mistakes: ['Arquear la espalda en la plancha', 'Levantarte con la espalda redondeada']
	},
	'saut-etoile': {
		name: 'Salto en estrella',
		steps: [
			'De pie, dobla las rodillas, brazos a los lados.',
			'Salta abriendo los brazos y las piernas.',
			'Junta las piernas antes de tocar el suelo.',
			'Amortigua doblando las rodillas.'
		],
		breathing: 'Suelta el aire al saltar, toma aire al colocarte.',
		mistakes: ['Caer con las piernas rígidas', 'Dejar que las rodillas se metan hacia dentro']
	},
	'angle-cote': {
		name: 'Postura del ángulo lateral',
		steps: [
			'Pies muy separados, una punta de pie hacia fuera.',
			'Dobla esa rodilla por encima del tobillo.',
			'Apoya el antebrazo en el muslo.',
			'Estira el otro brazo en línea con el cuerpo y luego cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Hundirte sobre el muslo', 'Dejar que la rodilla se meta hacia dentro']
	},
	'demi-lune': {
		name: 'Postura de la media luna',
		steps: [
			'De pie, pon un soporte estable y bajo delante de un pie.',
			'Inclínate de lado y apoya la mano en el soporte.',
			'Sube la otra pierna a la altura de la cadera.',
			'Abre el brazo hacia el cielo, aguanta y luego cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Bloquear la rodilla de apoyo', 'Dejar que la cadera caiga hacia delante']
	},
	'croissant-lune': {
		name: 'Zancada baja con brazos arriba',
		steps: [
			'De rodillas, adelanta un pie.',
			'Adelanta la pelvis hasta notar la parte delantera del muslo de atrás.',
			'Sube los brazos y crece hacia arriba.',
			'Aguanta y luego cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Arquear la zona lumbar', 'Adelantar mucho la rodilla más allá de los dedos']
	},
	'demi-pont': {
		name: 'Postura del medio puente',
		steps: [
			'Boca arriba, pies apoyados, separados al ancho de la cadera.',
			'Aprieta los pies contra el suelo y sube la pelvis.',
			'Mantén las rodillas paralelas, cuello largo.',
			'Aguanta y luego desenrolla la espalda despacio.'
		],
		breathing: CALM,
		mistakes: ['Girar la cabeza durante la postura', 'Dejar que las rodillas se abran']
	},
	'chien-trois-pattes': {
		name: 'Perro boca abajo con pierna levantada',
		steps: [
			'Manos y pies en el suelo, sube la cadera hacia el techo.',
			'Reparte el peso en las dos manos.',
			'Levanta una pierna en línea con la espalda.',
			'Aguanta y luego cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Abrir mucho la cadera', 'Cargar el peso en un solo brazo']
	},
	sauterelle: {
		name: 'Postura del saltamontes',
		steps: [
			'Boca abajo, brazos a los lados.',
			'Alarga las piernas y aprieta los glúteos.',
			'Despega el pecho, los brazos y las piernas.',
			'Aguanta y luego descansa con suavidad.'
		],
		breathing: CALM,
		mistakes: ['Doblar el cuello hacia atrás', 'Buscar altura en vez de longitud']
	},
	arc: {
		name: 'Postura del arco',
		steps: [
			'Boca abajo, dobla las rodillas y agárrate los tobillos.',
			'Mantén las rodillas al ancho de la cadera.',
			'Empuja los pies contra las manos para despegar el pecho y los muslos.',
			'Aguanta y luego baja con suavidad.'
		],
		breathing: CALM,
		mistakes: ['Tirar con los brazos', 'Forzar si la zona lumbar pinza'],
		tips: { 'bras-courts': 'Pasa una toalla alrededor de los tobillos para agarrarlos.' }
	},
	chameau: {
		name: 'Media postura del camello',
		steps: [
			'De rodillas, muslos verticales, manos en la zona lumbar.',
			'Aprieta los glúteos y empuja la cadera hacia delante.',
			'Abre el pecho hacia arriba, mirada al frente.',
			'Aguanta y luego vuelve despacio.'
		],
		breathing: CALM,
		mistakes: ['Echar la cabeza hacia atrás', 'Doblar solo la zona lumbar']
	},
	pigeon: {
		name: 'Postura de la paloma',
		steps: [
			'En el suelo, una pierna doblada delante de ti, la otra estirada detrás.',
			'Mantén la pelvis de frente.',
			'Inclina el tronco hacia delante, brazos estirados.',
			'Aguanta y luego cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Forzar la rodilla delantera', 'Caer hacia un lado de la cadera'],
		tips: { robuste: 'Mete un cojín bajo la cadera de la pierna doblada.' }
	},
	'tete-genou': {
		name: 'Pinza sobre una pierna',
		steps: [
			'Siéntate con una pierna estirada y el otro pie contra el muslo.',
			'Crece hacia arriba, espalda larga.',
			'Inclínate hacia la pierna estirada.',
			'Aguanta y luego cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Tirar del pie a tirones', 'Redondear la espalda para llegar más lejos'],
		tips: { 'jambes-longues': 'Apoya las manos en la espinilla o dobla un poco la rodilla.' }
	},
	'planche-inversee': {
		name: 'Plancha invertida',
		steps: [
			'Siéntate con las piernas estiradas, manos en el suelo detrás de ti.',
			'Aprieta las manos y los talones contra el suelo.',
			'Sube la pelvis hasta alinear el cuerpo.',
			'Aguanta y luego baja con suavidad.'
		],
		breathing: CALM,
		mistakes: ['Dejar caer la pelvis', 'Echar la cabeza hacia atrás']
	},
	'bebe-heureux': {
		name: 'Postura del bebé feliz',
		steps: [
			'Boca arriba, lleva las rodillas hacia el pecho.',
			'Agárrate la parte externa de los pies, o los tobillos.',
			'Abre las rodillas a cada lado del tronco.',
			'Aguanta con la espalda apoyada en el suelo.'
		],
		breathing: CALM,
		mistakes: ['Despegar la cabeza', 'Tirar fuerte de los pies'],
		tips: { 'jambes-longues': 'Agárrate por detrás de los muslos si los pies quedan demasiado lejos.' }
	},
	'jambes-au-mur': {
		name: 'Piernas contra la pared',
		steps: [
			'Siéntate de lado contra una pared y gira para tumbarte.',
			'Sube las piernas por la pared.',
			'Acerca la cadera a la pared, sin forzar.',
			'Relaja los brazos y quédate así unos minutos.'
		],
		breathing: CALM,
		mistakes: ['Estirar las rodillas a la fuerza', 'Levantarte demasiado rápido'],
		tips: { 'jambes-longues': 'Aleja un poco la cadera de la pared si tira la parte trasera de los muslos.' }
	},
	'fessier-allonge': {
		name: 'Estiramiento de glúteos boca arriba',
		steps: [
			'Boca arriba, pon un tobillo sobre la rodilla contraria.',
			'Agarra por detrás el muslo de abajo.',
			'Llévalo con suavidad hacia ti.',
			'Aguanta y luego cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Despegar la cabeza', 'Apretar sobre la rodilla doblada']
	},
	'quadriceps-ventre': {
		name: 'Estiramiento de cuádriceps boca abajo',
		steps: [
			'Boca abajo, frente apoyada en una mano.',
			'Dobla una rodilla y agárrate el tobillo.',
			'Acerca el talón al glúteo.',
			'Aguanta con la pelvis en el suelo y luego cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Despegar la cadera', 'Arquear la zona lumbar'],
		tips: { 'bras-courts': 'Pasa una toalla alrededor del tobillo.' }
	},
	'demi-grand-ecart': {
		name: 'Medio espagat',
		steps: [
			'De rodillas, estira una pierna delante de ti, talón en el suelo.',
			'Lleva la cadera atrás, sobre la rodilla de detrás.',
			'Inclina el tronco, espalda larga, manos en la pierna.',
			'Aguanta y luego cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Redondear la espalda', 'Bloquear la rodilla estirada']
	},
	'ecart-assis': {
		name: 'Inclinación con piernas abiertas',
		steps: [
			'Siéntate con las piernas abiertas, rodillas hacia el techo.',
			'Sube un brazo y crece hacia arriba.',
			'Inclínate hacia la pierna contraria.',
			'Aguanta y luego cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Abrir demasiado las piernas', 'Despegar un lado de la cadera'],
		tips: { robuste: 'Siéntate en un cojín para enderezar la pelvis.' }
	},
	'inclinaison-tailleur': {
		name: 'Inclinación con piernas cruzadas',
		steps: [
			'Siéntate con las piernas cruzadas, espalda larga.',
			'Apoya una mano en el suelo, a tu lado.',
			'Sube el otro brazo e inclínate hacia un lado.',
			'Aguanta y luego cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Despegar la cadera', 'Caer hacia delante']
	},
	'torsion-allongee': {
		name: 'Torsión boca arriba',
		steps: [
			'Boca arriba, rodillas dobladas sobre la cadera.',
			'Apoya los brazos en el suelo, un poco separados.',
			'Deja bajar las rodillas hacia un lado.',
			'Aguanta con los hombros en el suelo y luego cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Empujar las rodillas', 'Dejar que el hombro se despegue']
	},
	'passage-serviette': {
		name: 'Paso de toalla',
		steps: [
			'De pie, sujeta una toalla con las manos muy separadas.',
			'Mantén los brazos estirados y la toalla tensa.',
			'Sube los brazos delante de ti, hasta encima de la cabeza.',
			'Baja despacio.'
		],
		breathing: 'Toma aire al subir, suelta el aire al bajar.',
		mistakes: ['Arquear la espalda', 'Encoger los hombros'],
		tips: { robuste: 'Separa aún más las manos para pasar sin forzar.' }
	},
	'tirage-un-bras-assis': {
		name: 'Remo a un brazo en silla con goma',
		steps: [
			'Ata la goma delante de ti, a la altura del pecho, en un punto sólido.',
			'Siéntate con la espalda recta y cógela con una mano, brazo estirado.',
			'Lleva el codo hacia atrás, cerca de las costillas.',
			'Vuelve despacio, sin dejar que el hombro se vaya hacia delante.'
		],
		breathing: PULL,
		mistakes: ['Girar el tronco para tirar', 'Encoger el hombro']
	},
	'developpe-un-bras-assis': {
		name: 'Press a un brazo en silla con goma',
		steps: [
			'Ata la goma detrás de ti, a la altura del pecho, en un punto sólido.',
			'Siéntate con la espalda recta y lleva la mano delante del pecho.',
			'Empuja al frente, sin bloquear el codo.',
			'Vuelve despacio, abdomen apretado.'
		],
		breathing: PUSH,
		mistakes: ['Dejar que gire el tronco', 'Dejar que la goma traiga la mano de golpe']
	},
	'rotation-un-bras-assis': {
		name: 'Rotación de un hombro en silla con goma',
		steps: [
			'Ata la goma en el lado contrario, a la altura del codo.',
			'Siéntate con el codo doblado contra las costillas, mano ante el abdomen.',
			'Lleva la mano hacia fuera sin despegar el codo.',
			'Vuelve despacio.'
		],
		breathing: EFFORT,
		mistakes: ['Despegar el codo', 'Usar una goma demasiado dura']
	},
	'epaule-un-bras-assis': {
		name: 'Press de un hombro en silla',
		steps: [
			'Siéntate con la espalda recta, una mancuerna ligera a la altura del hombro.',
			'Aprieta el abdomen para quedarte en el centro del asiento.',
			'Empuja la mancuerna hacia arriba, sin bloquear el codo.',
			'Baja despacio hasta el hombro.'
		],
		breathing: PUSH,
		mistakes: ['Inclinarte hacia el otro lado', 'Arquear la zona lumbar']
	},
	'rowing-un-bras-assis': {
		name: 'Remo a un brazo en silla con mancuerna',
		steps: [
			'Siéntate en el borde del asiento, tronco inclinado hacia delante, espalda plana.',
			'Deja colgar una mancuerna junto a la pierna.',
			'Lleva el codo hacia el techo, cerca de las costillas.',
			'Baja despacio, sin redondear la espalda.'
		],
		breathing: PULL,
		mistakes: ['Redondear la espalda', 'Balancear el tronco para subir el peso']
	},
	'pompe-mur-un-bras': {
		name: 'Flexión a un brazo en la pared',
		steps: [
			'Frente a la pared, una mano apoyada a la altura del pecho.',
			'Da un paso atrás, pies separados, cuerpo recto.',
			'Dobla el codo para acercar el tronco a la pared.',
			'Empuja la pared despacio, sin girar los hombros.'
		],
		breathing: PUSH,
		mistakes: ['Girar el tronco hacia la mano', 'Llevar los pies demasiado atrás']
	},
	'extension-hanche-ventre': {
		name: 'Elevación del muslo boca abajo',
		steps: [
			'Túmbate boca abajo, frente apoyada en las manos.',
			'Aprieta el glúteo y luego despega el muslo del suelo.',
			'Mantén la pelvis pegada al suelo y aguanta un segundo.',
			'Baja despacio.'
		],
		breathing: EFFORT,
		mistakes: ['Arquear la zona lumbar', 'Inclinar la pelvis hacia un lado']
	},
	'bassin-coussin': {
		name: 'Pelvis arriba, muslos en un cojín',
		steps: [
			'Túmbate boca arriba, un cojín firme bajo los muslos.',
			'Pon los brazos a los lados.',
			'Aprieta los muslos contra el cojín para despegar la pelvis.',
			'Aguanta un segundo y luego baja despacio.'
		],
		breathing: EFFORT,
		mistakes: ['Empujar con el cuello', 'Usar un cojín demasiado blando']
	},
	'serrage-coussin': {
		name: 'Apretar un cojín en silla',
		steps: [
			'Siéntate con la espalda recta y pon un cojín entre los muslos.',
			'Aprieta el cojín sin aguantar la respiración.',
			'Mantén dos segundos.',
			'Suelta con suavidad, sin que se caiga.'
		],
		breathing: SQUEEZE,
		mistakes: ['Aguantar la respiración', 'Hundirte contra el respaldo']
	},
	'repos-ventre': {
		name: 'Descanso boca abajo',
		steps: [
			'Túmbate boca abajo ayudándote con los antebrazos.',
			'Apoya la frente o la mejilla en las manos.',
			'Deja las dos caderas bien apoyadas, piernas juntas.',
			'Respira y deja que se alargue la parte delantera de la cadera.'
		],
		breathing: CALM,
		mistakes: ['Meter un cojín bajo la cadera', 'Quedarte así si duele la zona lumbar']
	},
	'glisse-table': {
		name: 'Deslizamiento sobre una mesa',
		steps: [
			'Siéntate frente a una mesa y pon las manos sobre una toalla.',
			'Si un brazo es débil, pon la otra mano encima para guiarlo.',
			'Desliza la toalla lejos delante de ti; el tronco acompaña.',
			'Vuelve despacio, sin tirar del hombro.'
		],
		breathing: 'Suelta el aire al avanzar, toma aire al volver.',
		mistakes: ['Encoger los hombros', 'Llegar hasta el dolor']
	},
	'bras-joints-leves': {
		name: 'Brazos juntos arriba en silla',
		steps: [
			'Siéntate con la espalda recta; la mano hábil sujeta la muñeca débil.',
			'Estira los brazos todo lo posible, sin forzar.',
			'Súbelos juntos delante de ti, como mucho hasta el hombro.',
			'Baja despacio, sujetando siempre la muñeca.'
		],
		breathing: EFFORT,
		mistakes: ['Subir más que el hombro', 'Tirar de los dedos de la mano débil']
	},
	'squat-duo': {
		name: 'Sentadilla cara a cara',
		steps: [
			'Cara a cara, agarraos de las muñecas con los brazos estirados.',
			'Separad los pies al ancho de los hombros.',
			'Bajad a la vez, como para sentaros. Cada uno sujeta al otro.',
			'Empujad con los talones para subir al mismo tiempo.'
		],
		breathing: LOWER,
		mistakes: ['Tirar de golpe de los brazos', 'Dejar que las rodillas se metan hacia dentro']
	},
	'dos-a-dos': {
		name: 'Silla espalda con espalda',
		steps: [
			'Espalda con espalda, adelantad los pies un paso largo.',
			'Apoyaos el uno en el otro y bajad a la vez, despacio.',
			'Aguantad con los muslos casi horizontales y los brazos a los lados.',
			'Para terminar, empujad con los pies y subid al mismo tiempo.'
		],
		breathing: CALM,
		mistakes: ['Levantarse sin avisar a la otra persona', 'Adelantar las rodillas más que los dedos de los pies']
	},
	'fente-duo': {
		name: 'Zancada atrás cara a cara',
		steps: [
			'Cara a cara, daos las manos para mantener el equilibrio.',
			'Llevad los dos un pie atrás, con un paso largo.',
			'Bajad hasta que la rodilla de atrás casi roce el suelo.',
			'Empujad con el pie delantero para volver a la vez.'
		],
		breathing: LOWER,
		mistakes: ['Colgarse de las manos del otro para subir', 'Dar un paso demasiado corto']
	},
	'poussee-duo': {
		name: 'Empuje palma con palma',
		steps: [
			'Cara a cara, un pie delante, palmas contra palmas.',
			'Uno empuja mientras el otro resiste un poco y deja ir las manos atrás.',
			'Con los brazos casi estirados, cambiad: empuja la otra persona.',
			'Mantened un esfuerzo igual y lento, sin intentar ganar.'
		],
		breathing: PUSH,
		mistakes: ['Empujar de golpe', 'Arquear la zona lumbar']
	},
	'equilibre-duo': {
		name: 'Equilibrio a una pierna en pareja',
		steps: [
			'Cara a cara, brazos estirados delante, tocaos la punta de los dedos.',
			'Dobla una rodilla para levantar el pie del suelo.',
			'Mira un punto fijo, detrás del hombro de la otra persona.',
			'Aguantad y cambiad de pierna.'
		],
		breathing: CALM,
		mistakes: ['Apoyarse con fuerza en la otra persona', 'Bloquear la rodilla de la pierna de apoyo']
	},
	'tirage-duo': {
		name: 'Remo sentados pie con pie',
		steps: [
			'En el suelo, pies contra pies y rodillas un poco dobladas.',
			'Agarraos de las muñecas, con la espalda larga.',
			'Uno lleva los codos atrás; el otro resiste y se adelanta un poco.',
			'Cambiad despacio, como dos remeros.'
		],
		breathing: PULL,
		mistakes: ['Redondear la espalda', 'Tirar a sacudidas']
	},
	'pompe-duo': {
		name: 'Flexión y choque de manos',
		steps: [
			'En plancha, cara a cara, a un brazo de distancia.',
			'Bajad a la vez en flexión, con el cuerpo recto.',
			'Subid y chocad la mano de enfrente.',
			'Haced otra flexión y cambiad de mano.'
		],
		breathing: 'Toma aire al bajar, suelta el aire al empujar.',
		mistakes: ['Dejar que la cadera gire al levantar la mano', 'Empezar sin esperar a la otra persona']
	},
	'planche-duo': {
		name: 'Plancha y choque de manos',
		steps: [
			'En plancha, cara a cara, con las manos bajo los hombros.',
			'Separa un poco los pies para mantenerte estable.',
			'Chocad a la vez la mano de enfrente y volved a apoyarla.',
			'Cambiad de mano cada vez.'
		],
		breathing: CALM,
		mistakes: ['Dejar que la cadera gire', 'Dejar caer el abdomen']
	},
	'releve-duo': {
		name: 'Abdominales en pareja',
		steps: [
			'Boca arriba, frente a frente, rodillas dobladas y pies planos.',
			'Suelta el aire y enrolla la espalda para incorporarte.',
			'Arriba, chocad las manos.',
			'Bajad a la vez, despacio, vértebra a vértebra.'
		],
		breathing: EFFORT,
		mistakes: ['Tirar del cuello', 'Dejarse caer']
	},
	'bateau-duo': {
		name: 'Postura del barco en pareja',
		steps: [
			'En el suelo, cara a cara, daos las manos y juntad las plantas de los pies.',
			'Con la espalda larga, subid las dos piernas a la vez.',
			'Estirad las rodillas solo si la espalda sigue recta.',
			'Aguantad respirando y bajad con suavidad.'
		],
		breathing: CALM,
		mistakes: ['Redondear la espalda para estirar las piernas', 'Tirar de los brazos de la otra persona']
	},
	'jambes-duo': {
		name: 'Elevación de piernas agarrando tobillos',
		steps: [
			'Túmbate boca arriba y agarra los tobillos de la otra persona, de pie detrás de ti.',
			'Sube las dos piernas hasta la vertical, con las rodillas sueltas.',
			'Baja despacio, sin tocar el suelo.',
			'Mantén la zona lumbar pegada a la esterilla. Luego cambiad de sitio.'
		],
		breathing: EFFORT,
		mistakes: ['Arquear la zona lumbar', 'Bajar las piernas demasiado o muy rápido']
	},
	'nordique-duo': {
		name: 'Curl nórdico',
		steps: [
			'De rodillas en una esterilla, la otra persona sujeta tus tobillos contra el suelo.',
			'Aprieta los glúteos y mantén el cuerpo recto, de las rodillas a la cabeza.',
			'Inclínate hacia delante lo más despacio posible.',
			'Frena con la parte trasera de los muslos y vuelve. Ayúdate con las manos.'
		],
		breathing: 'Toma aire al bajar, suelta el aire al volver.',
		mistakes: ['Doblar la cadera', 'Bajar más de lo que puedes frenar']
	},
	brouette: {
		name: 'Carretilla',
		steps: [
			'Con las manos en el suelo, la otra persona levanta tus piernas por los tobillos.',
			'Aprieta el abdomen: el cuerpo queda recto.',
			'Avanza una mano tras otra, a pasos cortos. La otra persona te sigue.',
			'Avisa antes de parar, apoya los pies y cambiad.'
		],
		breathing: EVEN,
		mistakes: ['Dejar caer el abdomen', 'Empujar a quien camina con las manos']
	},
	'genoux-duo': {
		name: 'Rodillas arriba cara a cara',
		steps: [
			'Cara a cara, brazos delante, palmas contra palmas.',
			'Corre en el sitio subiendo las rodillas a la altura de la cadera.',
			'Mantened el mismo ritmo, como en un espejo.',
			'Cae sobre la parte delantera del pie, sin ruido.'
		],
		breathing: EVEN,
		mistakes: ['Inclinarse hacia atrás', 'Apoyarse en las manos de la otra persona']
	},
	'mains-duo': {
		name: 'Choque de manos en silla',
		steps: [
			'En sillas, cara a cara, espalda recta y pies planos.',
			'Estira un brazo y choca la mano de enfrente.',
			'Recoge la mano y cambia de brazo.',
			'Acelerad a la vez, sin perder el ritmo.'
		],
		breathing: EVEN,
		mistakes: ['Hundirse en el respaldo', 'Estirar el codo de golpe']
	},
	'epaules-duo': {
		name: 'Estiramiento de espalda cara a cara',
		steps: [
			'Cara a cara, poned las manos en los hombros de la otra persona.',
			'Llevad los pies atrás e inclinad el tronco, con las rodillas sueltas.',
			'Dejad bajar el pecho entre los brazos, con la espalda larga.',
			'Para volver, dad un paso adelante y subid despacio.'
		],
		breathing: CALM,
		mistakes: ['Presionar los hombros de la otra persona', 'Forzar los hombros']
	},
	'ischios-duo': {
		name: 'Estiramiento de isquios en pareja',
		steps: [
			'Túmbate boca arriba con una pierna en alto. La otra persona, de rodillas, sujeta tu tobillo.',
			'Deja que la pierna suba con suavidad, con la rodilla casi estirada.',
			'Di «para» en cuanto tire un poco: la otra persona se detiene ahí.',
			'Aguanta, suelta despacio y cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Empujar sin preguntar a la otra persona', 'Llegar hasta el dolor']
	},
	'haussement-epaules-halteres': {
		name: 'Encogimientos de hombros con mancuernas',
		steps: [
			'De pie, una mancuerna en cada mano, brazos a los lados.',
			'Sube los hombros hacia las orejas, con los brazos estirados.',
			'Haz una pausa arriba.',
			'Baja despacio, hasta el final.'
		],
		breathing: PULL,
		mistakes: ['Hacer girar los hombros', 'Doblar los codos para ayudarte']
	},
	'curl-inverse-halteres': {
		name: 'Curl inverso con mancuernas',
		steps: [
			'Agarra las mancuernas con las palmas hacia atrás, brazos estirados.',
			'Mantén los codos cerca del cuerpo y las muñecas rectas.',
			'Dobla los codos para subir las mancuernas.',
			'Baja frenando.'
		],
		breathing: PULL,
		mistakes: ['Doblar las muñecas', 'Balancear el tronco']
	},
	'curl-poignets-halteres': {
		name: 'Curl de muñecas sentado',
		steps: [
			'En la silla, apoya los antebrazos en los muslos, con las muñecas fuera.',
			'Deja bajar las manos, con las palmas hacia arriba.',
			'Enrolla las muñecas para subir las mancuernas.',
			'Baja despacio.'
		],
		breathing: PULL,
		mistakes: ['Levantar los antebrazos de los muslos', 'Usar demasiado peso']
	},
	'developpe-arnold': {
		name: 'Press Arnold',
		steps: [
			'Mancuernas delante de la cara, palmas hacia ti.',
			'Abre los codos girando las palmas hacia delante.',
			'Empuja las mancuernas por encima de la cabeza.',
			'Vuelve por el mismo camino, despacio.'
		],
		breathing: PUSH,
		mistakes: ['Arquear la zona lumbar', 'Girar las muñecas demasiado rápido']
	},
	'kickback-halteres': {
		name: 'Extensión de tríceps inclinada',
		steps: [
			'Inclina el tronco, espalda plana, rodillas sueltas.',
			'Pega los brazos al cuerpo, con los codos doblados.',
			'Estira los codos hacia atrás sin mover los brazos.',
			'Vuelve despacio.'
		],
		breathing: PUSH,
		mistakes: ['Dejar caer los codos', 'Usar impulso']
	},
	'fente-laterale-halteres': {
		name: 'Zancada lateral con mancuernas',
		steps: [
			'Pies muy separados, una mancuerna en cada mano.',
			'Dobla una rodilla y lleva la cadera atrás.',
			'Mantén la otra pierna estirada y los pies planos.',
			'Empuja con el pie para volver.'
		],
		breathing: LOWER,
		mistakes: ['Dejar que la rodilla se meta hacia dentro', 'Redondear la espalda']
	},
	'rowing-planche-halteres': {
		name: 'Remo en plancha con mancuernas',
		steps: [
			'En plancha, manos sobre las mancuernas, pies separados.',
			'Aprieta el abdomen y los glúteos.',
			'Lleva una mancuerna hacia la cadera, codo cerca del cuerpo.',
			'Apóyala sin ruido y cambia de brazo.'
		],
		breathing: PULL,
		mistakes: ['Dejar que la cadera gire', 'Usar mancuernas redondas que ruedan']
	},
	'mollets-barre': {
		name: 'Elevación de talones con barra',
		steps: [
			'Barra sobre la parte alta de la espalda, pies al ancho de la cadera.',
			'Sube lo más alto posible de puntillas.',
			'Aguanta un segundo arriba.',
			'Baja despacio, hasta apoyar los talones.'
		],
		breathing: LOWER,
		mistakes: ['Apoyar la barra en el cuello', 'Rebotar abajo']
	},
	'fente-arriere-barre': {
		name: 'Zancada atrás con barra',
		steps: [
			'Barra sobre la parte alta de la espalda, abdomen firme.',
			'Lleva un pie atrás, con un paso largo.',
			'Baja hasta que la rodilla de atrás casi roce el suelo.',
			'Empuja con el pie delantero para volver.'
		],
		breathing: LOWER,
		mistakes: ['Inclinar el tronco hacia delante', 'Dar un paso demasiado corto']
	},
	'souleve-une-jambe-kettlebell': {
		name: 'Peso muerto a una pierna con kettlebell',
		steps: [
			'Lleva la kettlebell en el lado de la pierna que sube.',
			'Inclina el tronco mientras la pierna va atrás.',
			'Mantén la espalda plana y la cadera de frente.',
			'Aprieta el glúteo para subir.'
		],
		breathing: LOWER,
		mistakes: ['Abrir la cadera hacia un lado', 'Redondear la espalda']
	},
	'swing-un-bras-kettlebell': {
		name: 'Swing a un brazo',
		steps: [
			'Agarra la kettlebell con una mano, espalda plana, cadera atrás.',
			'Pásala entre las piernas.',
			'Estira la cadera de golpe: el peso sube solo.',
			'Déjala bajar y repite.'
		],
		breathing: EFFORT,
		mistakes: ['Levantar el peso con el brazo', 'Dejar que el hombro se vaya hacia delante']
	},
	'marche-rack-kettlebell': {
		name: 'Marcha con kettlebell al hombro',
		steps: [
			'Apoya la kettlebell en el hombro, codo cerca del cuerpo.',
			'Mantente erguido, con el abdomen firme.',
			'Camina a pasos cortos, sin inclinarte.',
			'Cambia de lado a mitad de tiempo.'
		],
		breathing: EVEN,
		mistakes: ['Inclinarse hacia un lado', 'Arquear la zona lumbar']
	},
	'releve-jambes-suspendu': {
		name: 'Elevación de piernas colgado',
		steps: [
			'Cuélgate de la barra, brazos estirados.',
			'Sube las piernas casi rectas, hasta la horizontal.',
			'Enrolla un poco la pelvis arriba.',
			'Baja despacio, sin balancearte.'
		],
		breathing: EFFORT,
		mistakes: ['Tomar impulso', 'Dejar caer las piernas']
	},
	'rowing-australien-supination': {
		name: 'Remo invertido, palmas hacia ti',
		steps: [
			'Bajo una barra baja y firme, agárrala con las palmas hacia ti.',
			'Mantén el cuerpo recto, talones en el suelo.',
			'Lleva el pecho hacia la barra.',
			'Baja frenando, hasta estirar los brazos.'
		],
		breathing: PULL,
		mistakes: ['Dejar caer la cadera', 'Encoger los hombros']
	},
	'curl-poulie': {
		name: 'Curl en polea baja',
		steps: [
			'De pie frente a la polea baja, brazos estirados.',
			'Pega los codos al cuerpo.',
			'Dobla los codos para subir el agarre.',
			'Baja sin dejar que el peso se apoye.'
		],
		breathing: PULL,
		mistakes: ['Adelantar los codos', 'Inclinarse hacia atrás']
	},
	'rowing-poulie-debout': {
		name: 'Remo de pie en polea',
		steps: [
			'De pie frente a la polea, rodillas sueltas, un pie delante.',
			'Lleva el agarre hacia el abdomen, codos atrás.',
			'Junta los omóplatos un instante.',
			'Vuelve con los brazos estirados y la espalda larga.'
		],
		breathing: PULL,
		mistakes: ['Tirar con el tronco', 'Encoger los hombros']
	},
	'mollets-presse': {
		name: 'Gemelos en la prensa',
		steps: [
			'En la prensa, apoya la parte delantera de los pies abajo en la placa.',
			'Estira las piernas sin bloquear las rodillas.',
			'Empuja con la punta de los pies.',
			'Vuelve despacio, con los talones hacia ti.'
		],
		breathing: PUSH,
		mistakes: ['Bloquear las rodillas', 'Olvidar los topes de seguridad']
	},
	'abduction-elastique': {
		name: 'Apertura de pierna con banda',
		steps: [
			'Pasa la banda alrededor de los tobillos.',
			'Manos en la cadera, mantente erguido sobre una pierna.',
			'Separa la otra pierna hacia un lado, sin inclinarte.',
			'Vuelve frenando la banda.'
		],
		breathing: EFFORT,
		mistakes: ['Inclinar el tronco', 'Dejar que la banda devuelva la pierna']
	},
	'adduction-elastique': {
		name: 'Cierre de pierna con banda',
		steps: [
			'Fija la banda abajo, a un lado, y pásala por el tobillo más cercano.',
			'Aléjate hasta que esté tensa.',
			'Lleva la pierna hacia la otra, sin inclinarte.',
			'Vuelve despacio hacia fuera.'
		],
		breathing: EFFORT,
		mistakes: ['Girar la cadera', 'Fijar la banda a algo que se mueve']
	},
	'flexion-jambe-elastique': {
		name: 'Curl femoral de pie con banda',
		steps: [
			'Banda en los tobillos, manos en el respaldo de una silla.',
			'Mantén las rodillas juntas.',
			'Dobla una rodilla para subir el talón hacia el glúteo.',
			'Baja frenando.'
		],
		breathing: EFFORT,
		mistakes: ['Arquear la zona lumbar', 'Adelantar la rodilla']
	},
	'rowing-penche-elastique': {
		name: 'Remo inclinado con banda',
		steps: [
			'Pisa la banda, con un extremo en cada mano.',
			'Inclina el tronco, espalda plana, rodillas sueltas.',
			'Lleva los codos hacia atrás.',
			'Baja despacio, hasta estirar los brazos.'
		],
		breathing: PULL,
		mistakes: ['Redondear la espalda', 'Incorporarse al tirar']
	},
	'squat-pulse': {
		name: 'Sentadilla con pulso',
		steps: [
			'Pies al ancho de los hombros, baja en sentadilla.',
			'Sube solo unos diez centímetros.',
			'Vuelve a bajar enseguida.',
			'Después sube del todo.'
		],
		breathing: LOWER,
		mistakes: ['Rebotar con brusquedad', 'Dejar que las rodillas se metan hacia dentro']
	},
	'squat-mollets': {
		name: 'Sentadilla y puntillas',
		steps: [
			'Baja en sentadilla, con los brazos delante.',
			'Sube empujando con todo el pie.',
			'Sigue hasta ponerte de puntillas.',
			'Apoya los talones y repite.'
		],
		breathing: LOWER,
		mistakes: ['Irse hacia delante de puntillas', 'Levantar los talones en la sentadilla']
	},
	'fente-statique': {
		name: 'Zancada en el sitio',
		steps: [
			'Un pie muy adelantado, el otro detrás con el talón levantado.',
			'Baja recto, sin mover los pies.',
			'Para cuando la rodilla de atrás casi roce el suelo.',
			'Sube y repite del mismo lado.'
		],
		breathing: LOWER,
		mistakes: ['Poner los pies en una misma línea', 'Inclinar el tronco hacia delante']
	},
	'squat-une-jambe-chaise': {
		name: 'Levantarse de la silla a una pierna',
		steps: [
			'En el borde de una silla estable, estira una pierna delante.',
			'Inclina el tronco y estira los brazos.',
			'Levántate con una sola pierna.',
			'Vuelve a la silla frenando hasta el final.'
		],
		breathing: LOWER,
		mistakes: ['Dejarse caer en la silla', 'Dejar que la rodilla se meta hacia dentro']
	},
	'descente-marche': {
		name: 'Bajada de escalón controlada',
		steps: [
			'De pie en un escalón, con un pie cerca del borde.',
			'Dobla la rodilla para bajar el otro pie delante.',
			'Roza el suelo con el talón, sin apoyarte.',
			'Sube empujando con el pie del escalón.'
		],
		breathing: LOWER,
		mistakes: ['Dejarse caer', 'Dejar que la rodilla se meta hacia dentro']
	},
	'chaise-une-jambe': {
		name: 'Silla en la pared a una pierna',
		steps: [
			'Espalda en la pared, baja hasta tener los muslos horizontales.',
			'Estira una pierna delante de ti.',
			'Mantén la espalda pegada a la pared.',
			'Aguanta, apoya el pie y cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Apoyar las manos en el muslo', 'Dejar que la cadera se vaya a un lado']
	},
	'pompe-large': {
		name: 'Flexión con manos separadas',
		steps: [
			'En plancha, manos más separadas que los hombros.',
			'Mantén el cuerpo recto, de los talones a la cabeza.',
			'Baja el pecho entre las manos.',
			'Empuja para subir.'
		],
		breathing: LOWER,
		mistakes: ['Separar demasiado las manos', 'Dejar caer el abdomen']
	},
	'planche-jambe-levee': {
		name: 'Plancha con pierna levantada',
		steps: [
			'En plancha sobre los antebrazos, cuerpo recto.',
			'Levanta un pie unos centímetros, con la pierna estirada.',
			'Aguanta un instante y apóyalo.',
			'Cambia de pierna sin mover la cadera.'
		],
		breathing: CALM,
		mistakes: ['Levantar demasiado la pierna', 'Dejar caer el abdomen']
	},
	'planche-laterale-dynamique': {
		name: 'Plancha lateral con subidas de cadera',
		steps: [
			'De lado, apóyate en el antebrazo.',
			'Sube la cadera hasta tener el cuerpo recto.',
			'Haz una pausa arriba.',
			'Baja sin apoyarte y repite.'
		],
		breathing: EFFORT,
		mistakes: ['Hundirse en el hombro', 'Echar la cadera hacia atrás']
	},
	'extension-dos-sol': {
		name: 'Extensión de espalda en el suelo',
		steps: [
			'Túmbate boca abajo, con las manos cerca de las sienes.',
			'Mantén los pies en el suelo y mira la esterilla.',
			'Levanta el pecho con suavidad.',
			'Aguanta un instante y baja.'
		],
		breathing: EFFORT,
		mistakes: ['Mirar hacia el techo', 'Subir demasiado']
	},
	'glisse-ischios': {
		name: 'Deslizamiento de talones',
		steps: [
			'Boca arriba, talones sobre una toalla en un suelo liso.',
			'Sube la cadera.',
			'Desliza los talones lejos de ti, con la cadera en alto.',
			'Tráelos de vuelta hacia los glúteos.'
		],
		breathing: EFFORT,
		mistakes: ['Dejar caer la cadera', 'Ir demasiado lejos al principio']
	},
	'pont-banc': {
		name: 'Puente con espalda en un banco',
		steps: [
			'Apoya la parte alta de la espalda en un banco o un sofá contra la pared.',
			'Con los pies planos, baja la cadera.',
			'Empuja con los talones para subir la cadera.',
			'Aprieta los glúteos arriba y baja.'
		],
		breathing: EFFORT,
		mistakes: ['Arquear la zona lumbar', 'Usar un apoyo que resbala']
	},
	'pont-coussin': {
		name: 'Puente con cojín entre las rodillas',
		steps: [
			'Boca arriba, pies planos, un cojín entre las rodillas.',
			'Aprieta el cojín.',
			'Sube la cadera sin perder la presión.',
			'Baja despacio y suelta.'
		],
		breathing: EFFORT,
		mistakes: ['Soltar el cojín al subir', 'Arquear la zona lumbar']
	},
	'cercles-jambe-sol': {
		name: 'Círculos de pierna en el suelo',
		steps: [
			'Boca arriba, un pie plano, la otra pierna hacia el techo.',
			'Dibuja un círculo pequeño con la pierna levantada.',
			'Mantén la cadera quieta.',
			'Cambia de sentido y luego de pierna.'
		],
		breathing: CALM,
		mistakes: ['Hacer círculos demasiado grandes', 'Dejar que la cadera ruede']
	},
	'tirage-serviette-assis': {
		name: 'Jalón con toalla en silla',
		steps: [
			'En la silla, con una toalla tensa sobre la cabeza.',
			'Separa las manos como para estirarla.',
			'Baja los codos a los lados, con la toalla tensa.',
			'Sube sin perder la tensión.'
		],
		breathing: PULL,
		mistakes: ['Adelantar la cabeza', 'Encoger los hombros']
	},
	'essorage-serviette': {
		name: 'Escurrir la toalla',
		steps: [
			'En la silla, sujeta una toalla enrollada delante de ti.',
			'Gira las manos en sentidos opuestos, como para escurrirla.',
			'Mantén la presión dos segundos.',
			'Suelta y gira hacia el otro lado.'
		],
		breathing: CALM,
		mistakes: ['Encoger los hombros', 'Forzar si duele la muñeca']
	},
	'squat-boxe': {
		name: 'Sentadilla y puñetazos',
		steps: [
			'Baja en sentadilla, puños cerca de la cara.',
			'Sube y da un puñetazo delante de ti.',
			'Vuelve a bajar enseguida.',
			'Sube y cambia de brazo.'
		],
		breathing: EVEN,
		mistakes: ['Estirar el codo de golpe', 'Redondear la espalda abajo']
	},
	'talons-fesses-marches': {
		name: 'Talones al glúteo sin salto',
		steps: [
			'De pie, dobla una rodilla y sube el talón hacia el glúteo.',
			'Apoya el pie y cambia de pierna.',
			'Mueve los brazos al mismo ritmo.',
			'Mantén las rodillas juntas.'
		],
		breathing: EVEN,
		mistakes: ['Inclinar el tronco hacia delante', 'Apoyar el pie con ruido']
	},
	'genoux-marches': {
		name: 'Rodillas arriba sin salto',
		steps: [
			'Sube una rodilla a la altura de la cadera.',
			'Apoya el pie con suavidad y cambia de pierna.',
			'Mueve el brazo contrario.',
			'Acelera sin levantar nunca los dos pies a la vez.'
		],
		breathing: EVEN,
		mistakes: ['Inclinarse hacia atrás', 'Redondear la espalda']
	},
	'grimpeur-croise': {
		name: 'Escalador cruzado',
		steps: [
			'En plancha, brazos estirados, manos bajo los hombros.',
			'Lleva una rodilla hacia el codo contrario.',
			'Devuelve el pie y cambia de pierna.',
			'Mantén los hombros encima de las manos.'
		],
		breathing: EVEN,
		mistakes: ['Subir los glúteos', 'Ir demasiado rápido y perder la alineación']
	},
	'montee-escalier': {
		name: 'Subir escaleras',
		steps: [
			'Apoya todo el pie en el escalón.',
			'Empuja con la pierna delantera para subir.',
			'Sigue subiendo, con el tronco recto.',
			'Baja con calma, con la barandilla al alcance de la mano.'
		],
		breathing: EVEN,
		mistakes: ['Mirarse los pies todo el tiempo', 'Bajar corriendo']
	},
	fartlek: {
		name: 'Carrera con cambios de ritmo',
		steps: [
			'Corre tranquilo cinco minutos.',
			'Acelera hasta un punto: un árbol, un banco.',
			'Frena hasta recuperar el aliento.',
			'Elige otro punto y repite.'
		],
		breathing: EVEN,
		mistakes: ['Salir demasiado rápido', 'Olvidar frenar entre dos aceleraciones']
	},
	'marche-nordique-cote': {
		name: 'Marcha nórdica en cuesta',
		steps: [
			'Elige una pendiente regular.',
			'Inclínate un poco, desde los tobillos.',
			'Empuja con los bastones, detrás de ti.',
			'Baja a pasos cortos, con las rodillas sueltas.'
		],
		breathing: EVEN,
		mistakes: ['Clavar los bastones delante de ti', 'Doblar la espalda en vez de los tobillos']
	},
	'velo-intervalles': {
		name: 'Bicicleta por intervalos',
		steps: [
			'Pedalea suave para calentar.',
			'Aumenta la resistencia y pedalea fuerte.',
			'Afloja y pedalea suave para recuperar.',
			'Mantén la espalda larga y los hombros bajos.'
		],
		breathing: EVEN,
		mistakes: ['Rebotar en el sillín', 'Seguir a tope sin recuperar']
	},
	'rameur-intervalles': {
		name: 'Remo por intervalos',
		steps: [
			'Empieza con unos minutos tranquilos.',
			'Empuja fuerte con las piernas y luego tira con los brazos.',
			'Vuelve al revés: brazos, tronco, piernas.',
			'Entre dos esfuerzos, rema suave.'
		],
		breathing: EVEN,
		mistakes: ['Tirar antes de empujar', 'Redondear la espalda al cansarte']
	},
	'corde-assise': {
		name: 'Comba en silla',
		steps: [
			'En la silla, espalda recta, codos cerca del cuerpo.',
			'Dibuja círculos pequeños con las muñecas.',
			'Levanta los talones en cada vuelta, si puedes.',
			'Acelera con los hombros bajos.'
		],
		breathing: EVEN,
		mistakes: ['Hacer círculos grandes con los brazos', 'Encoger los hombros']
	},
	'ski-assis': {
		name: 'Esquí en silla',
		steps: [
			'En el centro del asiento, brazos levantados delante.',
			'Lleva los dos brazos hacia abajo y atrás.',
			'Inclina un poco el tronco, espalda larga.',
			'Sube los brazos y repite.'
		],
		breathing: EVEN,
		mistakes: ['Redondear la espalda', 'Forzar los hombros al subir']
	},
	'boxe-duo': {
		name: 'Boxeo contra las palmas',
		steps: [
			'La otra persona se pone enfrente, palmas abiertas a la altura de los hombros.',
			'Da un puñetazo suave en una palma.',
			'Lleva el puño a la barbilla y cambia de brazo.',
			'Cambiad los papeles a mitad de tiempo.'
		],
		breathing: EVEN,
		mistakes: ['Golpear fuerte sin guantes', 'Estirar el codo de golpe']
	},
	'marche-pointes': {
		name: 'Caminar de puntillas',
		steps: [
			'Con una mano sobre un apoyo, ponte de puntillas.',
			'Avanza a pasos cortos, sin apoyar los talones.',
			'Mira lejos, hacia delante.',
			'Al final, apoya los talones y da la vuelta.'
		],
		breathing: CALM,
		mistakes: ['Mirarse los pies', 'Alejarse del apoyo']
	},
	'marche-talons': {
		name: 'Caminar sobre los talones',
		steps: [
			'Con una mano sobre un apoyo, levanta la punta de los pies.',
			'Avanza a pasos cortos sobre los talones.',
			'Mantén el tronco recto y las rodillas sueltas.',
			'Al final, apoya los pies y da la vuelta.'
		],
		breathing: CALM,
		mistakes: ['Llevar los glúteos hacia atrás', 'Caminar demasiado rápido']
	},
	'genou-leve-appui': {
		name: 'Rodilla en alto con apoyo',
		steps: [
			'Con una mano en un apoyo firme, mantente erguido.',
			'Sube una rodilla a la altura de la cadera.',
			'Aguanta sin inclinar la cadera.',
			'Apoya el pie y cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Hundirse en la pierna de apoyo', 'Inclinarse hacia atrás']
	},
	'pas-avant-arriere': {
		name: 'Paso adelante, paso atrás',
		steps: [
			'Una mano en un apoyo, los dos pies planos.',
			'Da un paso adelante y pasa el peso.',
			'Vuelve al centro.',
			'Da un paso atrás con el mismo pie y vuelve.'
		],
		breathing: CALM,
		mistakes: ['Dejar el peso en la pierna de atrás', 'Mirarse los pies']
	},
	'ramasse-une-jambe': {
		name: 'Recoger a una pierna',
		steps: [
			'Cerca de un apoyo, ponte sobre una pierna, rodilla suelta.',
			'Inclina el tronco, espalda plana, y lleva la mano hacia abajo.',
			'La otra pierna va atrás para darte equilibrio.',
			'Sube apretando el glúteo.'
		],
		breathing: LOWER,
		mistakes: ['Redondear la espalda', 'Girar la cadera']
	},
	'genou-leve-assis': {
		name: 'Rodilla en alto sin respaldo',
		steps: [
			'En el borde de la silla, espalda recta, sin el respaldo.',
			'Levanta un pie unos centímetros.',
			'Aguanta sin inclinar el tronco.',
			'Apóyalo y cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Apoyarse en el respaldo', 'Irse hacia atrás']
	},
	'guerrier-inverse': {
		name: 'Guerrero invertido',
		steps: [
			'Desde el guerrero 2, con la rodilla delantera doblada.',
			'Apoya la mano de atrás en la pierna de atrás, sin presionar.',
			'Sube el otro brazo hacia el techo e inclínate hacia atrás.',
			'Mantén la rodilla doblada y vuelve.'
		],
		breathing: CALM,
		mistakes: ['Estirar la rodilla delantera', 'Apoyarse en la pierna de atrás']
	},
	'fente-haute': {
		name: 'Zancada alta',
		steps: [
			'Un paso largo adelante, con el talón de atrás levantado.',
			'Dobla la rodilla delantera, encima del tobillo.',
			'Sube los brazos, con los hombros bajos.',
			'Aguanta y cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Arquear la zona lumbar', 'Dejar que la rodilla se meta hacia dentro']
	},
	deesse: {
		name: 'Postura de la diosa',
		steps: [
			'Separa mucho los pies, con las puntas hacia fuera.',
			'Dobla las rodillas en la línea de los pies.',
			'Abre los brazos, codos a la altura de los hombros.',
			'Aguanta con la espalda recta y sube.'
		],
		breathing: CALM,
		mistakes: ['Dejar que las rodillas se metan hacia dentro', 'Inclinar el tronco hacia delante']
	},
	'demi-pince-debout': {
		name: 'Media pinza de pie',
		steps: [
			'De pie, rodillas sueltas, inclínate desde la cadera.',
			'Apoya las manos en las espinillas.',
			'Alarga la espalda y mira al suelo.',
			'Aguanta y sube con la espalda plana.'
		],
		breathing: CALM,
		mistakes: ['Redondear la espalda', 'Presionar las rodillas']
	},
	danseur: {
		name: 'Postura del bailarín',
		steps: [
			'Sobre una pierna, agarra el otro pie por detrás.',
			'Estira el brazo libre hacia delante.',
			'Empuja el pie contra la mano: la pierna se abre.',
			'Aguanta, vuelve con suavidad y cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Abrir la cadera hacia un lado', 'Bloquear la rodilla de apoyo']
	},
	dauphin: {
		name: 'Postura del delfín',
		steps: [
			'A cuatro patas, apoya los antebrazos en el suelo.',
			'Sube la cadera hacia el techo.',
			'Presiona con los antebrazos, con el cuello suelto.',
			'Dobla las rodillas si la espalda se redondea.'
		],
		breathing: CALM,
		mistakes: ['Hundirse en los hombros', 'Apoyar la cabeza en el suelo']
	},
	chiot: {
		name: 'Postura del cachorro',
		steps: [
			'A cuatro patas, lleva las manos lejos hacia delante.',
			'Mantén la cadera encima de las rodillas.',
			'Deja bajar el pecho hacia el suelo.',
			'Aguanta respirando y vuelve.'
		],
		breathing: CALM,
		mistakes: ['Llevar los glúteos a los talones', 'Forzar los hombros']
	},
	baton: {
		name: 'Postura del bastón',
		steps: [
			'En el suelo, piernas estiradas delante de ti.',
			'Apoya las manos cerca de la cadera.',
			'Crece y lleva los dedos de los pies hacia ti.',
			'Aguanta. Usa un cojín bajo los glúteos si la espalda se redondea.'
		],
		breathing: CALM,
		mistakes: ['Redondear la zona lumbar', 'Encoger los hombros']
	},
	lezard: {
		name: 'Postura del lagarto',
		steps: [
			'En zancada larga, apoya las dos manos por dentro del pie delantero.',
			'Lleva la pierna de atrás más lejos, talón levantado.',
			'Baja a los antebrazos si puedes.',
			'Aguanta y cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Forzar para tocar el suelo', 'Dejar caer la rodilla delantera hacia fuera']
	},
	'deroule-colonne': {
		name: 'Enrollar la columna de pie',
		steps: [
			'De pie, mete la barbilla.',
			'Enrolla la espalda, vértebra a vértebra.',
			'Deja colgar los brazos, con las rodillas sueltas.',
			'Sube igual de despacio, la cabeza al final.'
		],
		breathing: CALM,
		mistakes: ['Bajar de una sola pieza', 'Bloquear las rodillas']
	},
	'etirement-soleaire': {
		name: 'Estiramiento bajo del gemelo',
		steps: [
			'Manos en la pared, un pie delante del otro.',
			'Dobla las dos rodillas, talón de atrás en el suelo.',
			'Acerca un poco la cadera a la pared.',
			'Aguanta y cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Levantar el talón de atrás', 'Girar el pie hacia fuera']
	},
	'balancement-lateral-jambe': {
		name: 'Balanceo lateral de pierna',
		steps: [
			'Frente a un apoyo firme, apoya las dos manos.',
			'Balancea una pierna por delante de la otra y luego hacia fuera.',
			'Mantén el tronco quieto.',
			'Aumenta poco a poco y cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Balancear demasiado fuerte al principio', 'Inclinar el tronco']
	},
	'anges-mur': {
		name: 'Ángeles en la pared',
		steps: [
			'Espalda en la pared, pies un poco adelantados.',
			'Apoya los brazos en la pared, codos doblados.',
			'Desliza los brazos hacia arriba.',
			'Baja manteniendo el contacto lo más posible.'
		],
		breathing: CALM,
		mistakes: ['Arquear la zona lumbar', 'Forzar si duele el hombro']
	},
	'chevilles-assises': {
		name: 'Movilidad de tobillos en silla',
		steps: [
			'En la silla, adelanta una pierna y levanta el pie.',
			'Lleva los dedos del pie hacia ti.',
			'Empuja la punta del pie lejos.',
			'Sigue despacio y cambia de pie.'
		],
		breathing: CALM,
		mistakes: ['Mover toda la pierna', 'Ir demasiado rápido']
	},
	'quadriceps-duo': {
		name: 'Estiramiento de muslos en pareja',
		steps: [
			'Cara a cara, una mano en el hombro de la otra persona.',
			'Agarrad cada uno un pie por detrás.',
			'Juntad las rodillas, con la cadera recta.',
			'Aguantad y cambiad de pierna.'
		],
		breathing: CALM,
		mistakes: ['Tirar del hombro de la otra persona', 'Arquear la zona lumbar']
	},
	'squat-sac': {
		name: 'Sentadilla abrazando una mochila',
		steps: [
			'Llena una mochila y abrázala contra el pecho.',
			'Separa los pies al ancho de los hombros.',
			'Baja llevando la cadera atrás, como para sentarte.',
			'Empuja con todo el pie para subir.'
		],
		breathing: LOWER,
		mistakes: ['Dejar que las rodillas se metan hacia dentro', 'Levantar los talones']
	},
	'souleve-roumain-sac': {
		name: 'Peso muerto rumano con mochila',
		steps: [
			'De pie, sujeta una mochila llena por el asa, con las dos manos.',
			'Lleva la cadera atrás e inclina el tronco, espalda plana.',
			'Baja la mochila junto a las piernas.',
			'Aprieta los glúteos para subir.'
		],
		breathing: LOWER,
		mistakes: ['Redondear la espalda', 'Doblar las rodillas como en una sentadilla']
	},
	'rowing-sac': {
		name: 'Remo inclinado con mochila',
		steps: [
			'De pie, sujeta una mochila llena por el asa, con las dos manos.',
			'Dobla un poco las rodillas e inclina el tronco, espalda plana.',
			'Tira de la mochila hacia el abdomen, codos junto al cuerpo.',
			'Baja despacio, brazos estirados.'
		],
		breathing: PULL,
		mistakes: ['Redondear la espalda', 'Incorporarte en cada tirón']
	},
	'curl-sac': {
		name: 'Curl de bíceps con mochila',
		steps: [
			'De pie, sujeta una mochila llena por el asa, con las dos manos.',
			'Mantén los codos pegados al cuerpo.',
			'Dobla los brazos hasta el pecho.',
			'Baja en dos segundos.'
		],
		breathing: LIFT,
		mistakes: ['Balancear el tronco', 'Adelantar los codos']
	},
	'developpe-sac': {
		name: 'Press de hombros con mochila',
		steps: [
			'De pie, sujeta una mochila llena por los lados, delante de los hombros.',
			'Aprieta los glúteos y el abdomen.',
			'Empuja la mochila por encima de la cabeza.',
			'Baja despacio hasta los hombros.'
		],
		breathing: PUSH,
		mistakes: ['Arquear la zona lumbar', 'Adelantar la cabeza bajo la mochila']
	},
	'extension-triceps-sac': {
		name: 'Extensión de tríceps con mochila',
		steps: [
			'De pie, sujeta una mochila ligera por los lados, sobre la cabeza.',
			'Dobla los codos para bajarla detrás de la nuca.',
			'Mantén los codos apuntando al techo.',
			'Estira los brazos sin mover los hombros.'
		],
		breathing: 'Toma aire al bajar, suelta el aire al estirar los brazos.',
		mistakes: ['Abrir los codos', 'Arquear la zona lumbar']
	},
	'developpe-sol-sac': {
		name: 'Press en el suelo con mochila',
		steps: [
			'Túmbate boca arriba, pies apoyados, con la mochila sobre el pecho.',
			'Sujétala por los lados, cerrada y bien equilibrada.',
			'Baja hasta apoyar suavemente los codos en el suelo.',
			'Empuja la mochila hacia el techo.'
		],
		breathing: PUSH,
		mistakes: ['Dejar caer los codos en el suelo', 'Usar una mochila mal cerrada']
	},
	'curl-bouteilles': {
		name: 'Curl de bíceps con botellas',
		steps: [
			'De pie, una botella llena en cada mano, brazos estirados.',
			'Mantén los codos pegados al cuerpo.',
			'Dobla los brazos hasta el pecho.',
			'Baja en dos segundos.'
		],
		breathing: LIFT,
		mistakes: ['Balancear el tronco', 'Adelantar los codos']
	},
	'elevations-laterales-bouteilles': {
		name: 'Elevaciones laterales con botellas',
		steps: [
			'De pie, una botella en cada mano, a los lados del cuerpo.',
			'Sube los brazos por los lados, codos apenas doblados.',
			'Para a la altura de los hombros.',
			'Baja despacio.'
		],
		breathing: LIFT,
		mistakes: ['Encoger los hombros', 'Tomar impulso']
	},
	'elevations-frontales-bouteilles': {
		name: 'Elevaciones frontales con botellas',
		steps: [
			'De pie, una botella en cada mano, delante de los muslos.',
			'Sube los brazos estirados por delante.',
			'Para a la altura de los hombros.',
			'Baja despacio, sin balancearte.'
		],
		breathing: LIFT,
		mistakes: ['Inclinarte hacia atrás', 'Subir más alto que los hombros']
	},
	'developpe-epaules-bouteilles': {
		name: 'Press de hombros con botellas',
		steps: [
			'De pie, una botella en cada mano, a la altura de los hombros.',
			'Aprieta los glúteos y el abdomen.',
			'Empuja las botellas por encima de la cabeza.',
			'Baja despacio hasta los hombros.'
		],
		breathing: PUSH,
		mistakes: ['Arquear la zona lumbar', 'Adelantar la cabeza']
	},
	'oiseau-bouteilles': {
		name: 'Pájaros con botellas',
		steps: [
			'De pie, una botella en cada mano, tronco inclinado, espalda plana.',
			'Deja colgar los brazos, codos apenas doblados.',
			'Abre los brazos hacia los lados juntando los omóplatos.',
			'Baja despacio.'
		],
		breathing: EFFORT,
		mistakes: ['Redondear la espalda', 'Lanzar los brazos']
	},
	'rowing-penche-bouteilles': {
		name: 'Remo inclinado con botellas',
		steps: [
			'De pie, una botella en cada mano, rodillas un poco dobladas.',
			'Inclina el tronco, espalda plana, brazos colgando.',
			'Tira de los codos hacia atrás, junto al cuerpo.',
			'Baja sin redondear la espalda.'
		],
		breathing: PULL,
		mistakes: ['Redondear la espalda', 'Incorporarte en cada tirón']
	},
	'kickback-bouteilles': {
		name: 'Patada de tríceps con botellas',
		steps: [
			'Tronco inclinado, espalda plana, una botella en cada mano.',
			'Pega los codos al cuerpo, doblados en ángulo recto.',
			'Estira los brazos hacia atrás.',
			'Vuelve sin mover los codos.'
		],
		breathing: EFFORT,
		mistakes: ['Dejar caer los codos', 'Balancear los brazos']
	},
	'extension-triceps-bouteille': {
		name: 'Extensión de tríceps con botella',
		steps: [
			'De pie, sujeta una botella bien cerrada con las dos manos, brazos arriba.',
			'Dobla los codos para bajarla detrás de la nuca.',
			'Mantén los codos apuntando al techo.',
			'Estira los brazos sin mover los hombros.'
		],
		breathing: 'Toma aire al bajar, suelta el aire al estirar los brazos.',
		mistakes: ['Abrir los codos', 'Arquear la zona lumbar']
	},
	'developpe-sol-bouteilles': {
		name: 'Press en el suelo con botellas',
		steps: [
			'Túmbate boca arriba, pies apoyados, botellas sobre el pecho.',
			'Baja hasta apoyar suavemente los codos en el suelo.',
			'Mantén los codos a medio camino entre el cuerpo y los hombros.',
			'Empuja las botellas hacia el techo.'
		],
		breathing: PUSH,
		mistakes: ['Dejar caer los codos en el suelo', 'Abrir los codos a la altura de los hombros']
	},
	'curl-poignets-bouteilles': {
		name: 'Curl de muñeca con botellas',
		steps: [
			'Sentado o sentada, antebrazos sobre los muslos, muñecas en el aire.',
			'Sujeta una botella en cada mano, palmas hacia arriba.',
			'Sube las manos doblando solo las muñecas.',
			'Baja despacio.'
		],
		breathing: EFFORT,
		mistakes: ['Despegar los antebrazos', 'Ir demasiado rápido']
	},
	'fente-arriere-bouteilles': {
		name: 'Zancada atrás con botellas',
		steps: [
			'De pie, una botella en cada mano, a los lados del cuerpo.',
			'Da un paso largo hacia atrás.',
			'Baja la rodilla trasera hacia el suelo, tronco erguido.',
			'Empuja con el pie delantero para volver.'
		],
		breathing: LOWER,
		mistakes: ['Inclinar el tronco hacia delante', 'Dejar que la rodilla delantera se meta']
	},
	'squat-presse-bouteilles': {
		name: 'Sentadilla y press con botellas',
		steps: [
			'De pie, una botella en cada mano, delante de los hombros.',
			'Baja en sentadilla, espalda recta, talones en el suelo.',
			'Sube y empuja las botellas por encima de la cabeza.',
			'Llévalas a los hombros antes de volver a bajar.'
		],
		breathing: LOWER,
		mistakes: ['Levantar los talones', 'Arquear la zona lumbar al empujar']
	},
	'crunch-bouteille': {
		name: 'Crunch con botella',
		steps: [
			'Boca arriba, pies apoyados, sujeta una botella contra el pecho.',
			'Mantén la zona lumbar en el suelo.',
			'Despega los hombros enrollando la parte alta de la espalda.',
			'Baja despacio, cuello largo.'
		],
		breathing: EFFORT,
		mistakes: ['Tirar de la nuca', 'Tomar impulso']
	},
	'rotation-russe-bouteille': {
		name: 'Giro ruso con botella',
		steps: [
			'En el suelo, rodillas dobladas, talones apoyados, una botella con las dos manos.',
			'Inclínate un poco hacia atrás, espalda larga.',
			'Gira el tronco para llevar la botella a un lado.',
			'Pasa al otro lado sin hundirte.'
		],
		breathing: CALM,
		mistakes: ['Redondear la espalda', 'Mover solo los brazos']
	},
	'curl-assis-bouteilles': {
		name: 'Curl en silla con botellas',
		steps: [
			'En la silla, espalda recta, una botella en cada mano, brazos colgando.',
			'Mantén los codos cerca del cuerpo.',
			'Dobla los brazos hasta el pecho.',
			'Baja despacio.'
		],
		breathing: EFFORT,
		mistakes: ['Balancear el tronco', 'Adelantar los codos']
	},
	'elevations-assises-bouteilles': {
		name: 'Elevaciones laterales en silla, botellas',
		steps: [
			'En la silla, espalda recta, una botella en cada mano.',
			'Sube los brazos por los lados.',
			'Para a la altura de los hombros.',
			'Baja despacio.'
		],
		breathing: EFFORT,
		mistakes: ['Encoger los hombros', 'Inclinarte hacia un lado']
	},
	'developpe-epaules-assis-bouteilles': {
		name: 'Press de hombros en silla, botellas',
		steps: [
			'En la silla, espalda recta, una botella en cada mano, junto a los hombros.',
			'Aprieta el abdomen.',
			'Empuja las botellas por encima de la cabeza.',
			'Baja despacio.'
		],
		breathing: PUSH,
		mistakes: ['Arquear la zona lumbar', 'Adelantar la cabeza']
	},
	'triceps-assis-bouteille': {
		name: 'Extensión de tríceps en silla, botella',
		steps: [
			'En la silla, sujeta una botella bien cerrada con las dos manos, brazos arriba.',
			'Dobla los codos para bajarla detrás de la nuca.',
			'Mantén los codos apuntando al techo.',
			'Estira los brazos despacio.'
		],
		breathing: 'Toma aire al bajar, suelta el aire al estirar los brazos.',
		mistakes: ['Abrir los codos', 'Arquear la zona lumbar']
	},
	'squat-bidon': {
		name: 'Sentadilla con garrafa de agua',
		steps: [
			'Sujeta una garrafa cerrada por el asa, con las dos manos, cerca del cuerpo.',
			'Separa los pies al ancho de los hombros.',
			'Baja llevando la cadera atrás, como para sentarte.',
			'Empuja con todo el pie para subir.'
		],
		breathing: LOWER,
		mistakes: ['Dejar que las rodillas se metan hacia dentro', 'Levantar los talones']
	},
	'souleve-bidon': {
		name: 'Peso muerto con garrafa',
		steps: [
			'Pon la garrafa entre los pies, separados al ancho de la cadera.',
			'Lleva la cadera atrás, espalda plana, y agarra el asa con las dos manos.',
			'Empuja contra el suelo para levantarte.',
			'Deja la garrafa llevando la cadera atrás.'
		],
		breathing: 'Suelta el aire al levantarte, toma aire al bajar.',
		mistakes: ['Redondear la espalda', 'Tirar con los brazos']
	},
	'rowing-bidon': {
		name: 'Remo a un brazo con garrafa',
		steps: [
			'Un pie delante y otro detrás, la mano libre apoyada en el muslo.',
			'Inclina el tronco, espalda plana, la garrafa en la otra mano.',
			'Lleva el codo hacia la cadera.',
			'Baja despacio y cambia de brazo después de la serie.'
		],
		breathing: PULL,
		mistakes: ['Girar el tronco', 'Redondear la espalda']
	},
	'porter-bidon': {
		name: 'Marcha con garrafa a un lado',
		steps: [
			'Sujeta una garrafa con una mano, brazo a lo largo del cuerpo.',
			'Tronco erguido, hombros a la misma altura.',
			'Camina con pasos cortos, sin inclinarte.',
			'Cambia de mano a la mitad.'
		],
		breathing: EVEN,
		mistakes: ['Inclinarte hacia la garrafa', 'Encoger el hombro']
	},
	'marche-cabas': {
		name: 'Marcha con bolsas de la compra',
		steps: [
			'Coge una bolsa en cada mano, con el mismo peso.',
			'Tronco erguido, hombros bajos, abdomen apretado.',
			'Camina con pasos cortos y regulares.',
			'Deja las bolsas doblando las rodillas.'
		],
		breathing: EVEN,
		mistakes: ['Redondear la espalda al coger las bolsas', 'Encoger los hombros']
	},
	'haussement-cabas': {
		name: 'Encogimiento de hombros con bolsas',
		steps: [
			'De pie, una bolsa de la compra en cada mano, brazos estirados.',
			'Sube los hombros hacia las orejas.',
			'Aguanta un segundo arriba.',
			'Baja despacio.'
		],
		breathing: EFFORT,
		mistakes: ['Girar los hombros', 'Doblar los codos']
	},
	'mollets-cabas': {
		name: 'Elevación de talones con bolsas',
		steps: [
			'De pie, una bolsa de la compra en cada mano, brazos estirados.',
			'Sube sobre las puntas de los pies.',
			'Aguanta un segundo arriba.',
			'Baja despacio los talones.'
		],
		breathing: EFFORT,
		mistakes: ['Irte hacia delante', 'Bajar de golpe']
	},
	'presse-livre': {
		name: 'Empuje de un libro entre las palmas',
		steps: [
			'De pie, aprieta un libro grueso entre las palmas, delante del pecho.',
			'Mantén la presión y empuja el libro hacia delante.',
			'Aguanta un segundo, brazos casi estirados.',
			'Vuelve despacio sin aflojar las palmas.'
		],
		breathing: PUSH,
		mistakes: ['Aflojar la presión', 'Encoger los hombros']
	},
	'fente-glissee': {
		name: 'Zancada deslizante con toalla',
		steps: [
			'En un suelo que resbale, apoya la punta de un pie en una toalla.',
			'Desliza ese pie hacia atrás doblando la otra rodilla.',
			'Baja sin apoyar la rodilla, tronco erguido.',
			'Empuja con el pie delantero para traer la toalla.'
		],
		breathing: LOWER,
		mistakes: ['Cargar todo el peso en la toalla', 'Dejar que la rodilla delantera se meta']
	},
	'genoux-glisses': {
		name: 'Rodillas al pecho sobre toalla',
		steps: [
			'Apoya las manos en el suelo y las puntas de los pies en una toalla.',
			'Aprieta el abdomen, cuerpo alineado.',
			'Desliza las rodillas hacia el pecho.',
			'Empuja los pies hacia atrás sin arquear la espalda.'
		],
		breathing: EFFORT,
		mistakes: ['Arquear la zona lumbar', 'Adelantar los hombros más allá de las manos']
	},
	'charniere-balai': {
		name: 'Bisagra de cadera con palo de escoba',
		steps: [
			'De pie, apoya un palo de escoba en la parte alta de la espalda.',
			'Dobla apenas las rodillas.',
			'Lleva la cadera atrás e inclina el tronco, espalda plana.',
			'Aprieta los glúteos para subir.'
		],
		breathing: LOWER,
		mistakes: ['Redondear la espalda', 'Apoyar el palo en la nuca']
	},
	'squat-balai': {
		name: 'Sentadilla con palo sobre la cabeza',
		steps: [
			'De pie, sujeta un palo de escoba con los brazos arriba, manos separadas.',
			'Mantén los brazos estirados sobre la cabeza.',
			'Baja en sentadilla, talones en el suelo.',
			'Sube sin dejar que el palo se vaya hacia delante.'
		],
		breathing: LOWER,
		mistakes: ['Dejar caer los brazos hacia delante', 'Levantar los talones']
	},
	'passage-balai': {
		name: 'Movilidad de hombros con palo',
		steps: [
			'De pie, sujeta un palo de escoba delante, manos muy separadas.',
			'Sube los brazos estirados por encima de la cabeza.',
			'Llega tan lejos como puedas sin dolor.',
			'Baja despacio por delante.'
		],
		breathing: CALM,
		mistakes: ['Juntar demasiado las manos', 'Arquear la zona lumbar']
	},
	'inclinaison-balai': {
		name: 'Inclinaciones laterales con palo',
		steps: [
			'De pie, sujeta un palo de escoba sobre la cabeza, manos separadas.',
			'Inclina el tronco hacia un lado, sin ir hacia delante.',
			'Vuelve al centro.',
			'Inclínate hacia el otro lado.'
		],
		breathing: CALM,
		mistakes: ['Inclinarte hacia delante', 'Sacar demasiado la cadera']
	},
	'squat-boudin': {
		name: 'Sentadilla con saco de arena',
		steps: [
			'Abraza el saco contra el pecho con los dos brazos.',
			'Separa los pies al ancho de los hombros.',
			'Baja llevando la cadera atrás, como para sentarte.',
			'Empuja con todo el pie para subir.'
		],
		breathing: LOWER,
		mistakes: ['Dejar que el saco te incline hacia delante', 'Levantar los talones']
	},
	'souleve-roumain-boudin': {
		name: 'Peso muerto rumano con saco de arena',
		steps: [
			'De pie, sujeta el saco por las dos asas, brazos estirados.',
			'Lleva la cadera atrás, espalda recta, rodillas casi estiradas.',
			'Baja el saco pegado a los muslos, hasta debajo de las rodillas.',
			'Aprieta los glúteos para incorporarte.'
		],
		breathing: LOWER,
		mistakes: ['Redondear la espalda', 'Alejar el saco de las piernas']
	},
	'rowing-boudin': {
		name: 'Remo inclinado con saco de arena',
		steps: [
			'Sujeta el saco por las asas e inclínate con la espalda recta.',
			'Déjalo colgar bajo los hombros.',
			'Tira hacia el ombligo, codos cerca del cuerpo.',
			'Baja despacio, sin redondear la espalda.'
		],
		breathing: PULL,
		mistakes: ['Incorporarte en cada tirón', 'Subir los hombros hacia las orejas']
	},
	'porter-boudin': {
		name: 'Paseo abrazando un saco de arena',
		steps: [
			'Dobla las rodillas para recoger el saco, espalda recta.',
			'Abrázalo contra el pecho con los dos brazos.',
			'Tronco erguido, abdomen apretado.',
			'Camina despacio, en el sitio o avanzando.'
		],
		breathing: EVEN,
		mistakes: ['Inclinarte hacia atrás', 'Recoger el saco con la espalda redondeada']
	},
	'developpe-sol-boudin': {
		name: 'Press en el suelo con saco de arena',
		steps: [
			'Túmbate con las rodillas dobladas y sujeta el saco por las asas.',
			'Apoya los brazos en el suelo, saco encima del pecho.',
			'Empújalo hacia el techo, brazos casi estirados.',
			'Baja hasta tocar el suelo con los codos.'
		],
		breathing: PUSH,
		mistakes: ['Pasar el saco por encima de la cara', 'Dejar caer los codos']
	},
	'pont-boudin': {
		name: 'Puente de glúteos con saco de arena',
		steps: [
			'Túmbate con las rodillas dobladas y el saco sobre la cadera.',
			'Sujétalo con las dos manos para que no ruede.',
			'Sube la pelvis apretando los glúteos.',
			'Baja despacio, apoyando la espalda poco a poco.'
		],
		breathing: EFFORT,
		mistakes: ['Arquear la zona lumbar', 'Dejar que el saco ruede hacia el vientre']
	},
	'fente-arriere-boudin': {
		name: 'Zancada atrás con saco de arena',
		steps: [
			'De pie, abraza el saco contra el pecho.',
			'Da un paso atrás y apoya la parte delantera del pie.',
			'Dobla las dos rodillas, tronco recto.',
			'Empuja con el talón de delante para volver.'
		],
		breathing: LOWER,
		mistakes: ['Dar un paso demasiado corto', 'Inclinar el tronco por el peso']
	},
	'extension-genou-lestee': {
		name: 'Extensión de pierna con tobillera',
		steps: [
			'Siéntate con la espalda recta y la tobillera encima del tobillo.',
			'Estira la pierna delante de ti, sin lanzarla.',
			'Aguanta un segundo, punta hacia ti.',
			'Baja en tres segundos y luego cambia de pierna.'
		],
		breathing: EFFORT,
		mistakes: ['Lanzar la pierna', 'Despegar el muslo de la silla']
	},
	'abduction-lestee': {
		name: 'Elevación lateral de pierna con tobillera',
		steps: [
			'Túmbate de lado con la tobillera en la pierna de arriba.',
			'Alinea cabeza, cadera y pies.',
			'Sube la pierna de arriba, pie en horizontal.',
			'Baja despacio y luego cambia de lado.'
		],
		breathing: EFFORT,
		mistakes: ['Girar la cadera hacia atrás', 'Subir demasiado']
	},
	'adduction-lestee': {
		name: 'Elevación de la pierna de abajo con tobillera',
		steps: [
			'Túmbate de lado con la tobillera en la pierna de abajo.',
			'Apoya el pie de arriba en el suelo, delante de ti.',
			'Sube unos centímetros la pierna de abajo, estirada.',
			'Baja despacio y luego cambia de lado.'
		],
		breathing: EFFORT,
		mistakes: ['Volcar el tronco hacia delante', 'Doblar la pierna que trabaja']
	},
	'extension-hanche-lestee': {
		name: 'Extensión de cadera en el suelo con tobillera',
		steps: [
			'A cuatro patas, ponte la tobillera en una pierna.',
			'Aprieta el abdomen, espalda plana.',
			'Empuja el talón hacia el techo, rodilla doblada.',
			'Baja despacio y luego cambia de pierna.'
		],
		breathing: EFFORT,
		mistakes: ['Arquear la espalda', 'Dar impulso a la pierna']
	},
	'hanche-appui-lestee': {
		name: 'Pierna atrás con apoyo y tobillera',
		steps: [
			'De pie frente a una encimera, ponte una tobillera.',
			'Apoya las dos manos.',
			'Lleva la pierna estirada atrás, sin inclinar el tronco.',
			'Vuelve despacio y luego cambia de pierna.'
		],
		breathing: EFFORT,
		mistakes: ['Arquear la espalda para subir más', 'Soltar el apoyo']
	},
	'flexion-jambe-lestee': {
		name: 'Flexión de pierna de pie con tobillera',
		steps: [
			'De pie detrás de una silla estable, sujeta el respaldo.',
			'Ponte la tobillera y mantén las rodillas juntas.',
			'Sube el talón hacia el glúteo.',
			'Baja en tres segundos y luego cambia de pierna.'
		],
		breathing: EFFORT,
		mistakes: ['Adelantar la rodilla', 'Echarte sobre la silla']
	},
	'marche-assise-lestee': {
		name: 'Marcha sentada con tobilleras',
		steps: [
			'Siéntate en medio de la silla, una tobillera en cada pierna.',
			'Tronco erguido, sin apoyarte en el respaldo.',
			'Sube una rodilla y apoya el pie sin ruido.',
			'Sigue con la otra pierna al mismo ritmo.'
		],
		breathing: EVEN,
		mistakes: ['Inclinarte hacia atrás', 'Dejar caer el pie']
	},
	'serrage-balle': {
		name: 'Apretar la pelota',
		steps: [
			'Siéntate con el antebrazo en el muslo y la pelota en la mano.',
			'Aprieta la pelota con todos los dedos, pulgar incluido.',
			'Aguanta dos segundos sin bloquear la respiración.',
			'Suelta del todo y luego cambia de mano.'
		],
		breathing: EFFORT,
		mistakes: ['Apretar hasta sentir dolor', 'Subir el hombro']
	},
	'massage-pied-balle': {
		name: 'Masaje del pie con una pelota',
		steps: [
			'Siéntate y pon la pelota bajo el arco de un pie descalzo.',
			'Hazla rodar del talón a los dedos, sin prisa.',
			'Aprieta un poco más donde te resulte agradable.',
			'Cambia de pie a mitad del tiempo.'
		],
		breathing: CALM,
		mistakes: ['Apretar hasta sentir dolor', 'Hacerlo de pie sin sujetarte']
	},
	'massage-dos-balle': {
		name: 'Masaje de la parte alta de la espalda en la pared',
		steps: [
			'Espalda a la pared, pon la pelota junto a la columna, nunca encima.',
			'Adelanta los pies y apóyate con suavidad en la pelota.',
			'Dobla y estira un poco las rodillas para hacerla rodar.',
			'Cambia de lado a mitad del tiempo.'
		],
		breathing: CALM,
		mistakes: ['Rodar sobre la columna o el cuello', 'Apretar hasta sentir dolor']
	},
	'balle-des-yeux': {
		name: 'Equilibrio siguiendo la pelota con la mirada',
		steps: [
			'De pie junto a un apoyo, un pie justo delante del otro.',
			'Apoya una mano y sujeta la pelota con la otra.',
			'Sube la pelota despacio y síguela con los ojos y la cabeza.',
			'Bájala sin dejar de mirarla.'
		],
		breathing: CALM,
		mistakes: ['Mover la cabeza demasiado rápido', 'Soltar el apoyo si te mareas']
	},
	'echelle-un-pied': {
		name: 'Escalera en el suelo, un pie por casilla',
		steps: [
			'Colócate en un extremo de la escalera, mirada al frente.',
			'Pisa con un solo pie en cada casilla, con la parte delantera.',
			'Mueve los brazos al ritmo de los pasos.',
			'Al llegar al final, vuelve caminando y repite.'
		],
		breathing: EVEN,
		mistakes: ['Mirarte los pies todo el rato', 'Pisar la cinta']
	},
	'echelle-genoux': {
		name: 'Escalera en el suelo, rodillas arriba',
		steps: [
			'Colócate en un extremo de la escalera, tronco recto.',
			'Avanza subiendo las rodillas a la altura de la cadera.',
			'Pisa con los dos pies en cada casilla, uno tras otro.',
			'Al llegar al final, vuelve caminando y repite.'
		],
		breathing: EVEN,
		mistakes: ['Inclinarte hacia atrás', 'Caer sobre los talones']
	},
	'echelle-cote': {
		name: 'Escalera en el suelo, pasos laterales',
		steps: [
			'Colócate de lado en un extremo de la escalera, rodillas sueltas.',
			'Pon el primer pie en la casilla y luego el otro al lado.',
			'Avanza de casilla en casilla, tronco de frente.',
			'Al final de la escalera, vuelve en el otro sentido.'
		],
		breathing: EVEN,
		mistakes: ['Cruzar los pies', 'Saltar en vez de pasar de una casilla a otra']
	},
	'echelle-croisee': {
		name: 'Escalera en el suelo, pasos cruzados',
		steps: [
			'Colócate de lado en un extremo de la escalera.',
			'Cruza un pie por delante del otro para entrar en la casilla.',
			'Descrúzalo en la casilla siguiente, sin prisa.',
			'Acelera solo cuando domines el paso.'
		],
		breathing: EVEN,
		mistakes: ['Ir rápido antes de conocer el paso', 'Girar todo el cuerpo']
	},
	'echelle-dedans-dehors': {
		name: 'Escalera en el suelo, dentro y fuera',
		steps: [
			'De pie, con los dos pies en una casilla.',
			'Saca un pie a la izquierda y luego el otro a la derecha.',
			'Mete el primer pie y luego el segundo.',
			'Sigue al mismo ritmo o avanza una casilla en cada vuelta.'
		],
		breathing: EVEN,
		mistakes: ['Mantener las piernas rígidas', 'Pisar la cinta']
	},
	'obstacles-genoux': {
		name: 'Paso de obstáculo con rodilla alta',
		steps: [
			'De pie junto a un apoyo, con un pequeño obstáculo delante.',
			'Sube la rodilla y pasa el pie por encima.',
			'Apoya el talón y luego todo el pie.',
			'Pasa el otro pie y vuelve de la misma forma.'
		],
		breathing: CALM,
		mistakes: ['Pasar el pie por un lado', 'Mirar solo al suelo']
	},
	'obstacles-cote': {
		name: 'Paso de obstáculo lateral',
		steps: [
			'De pie, con el obstáculo justo al lado del pie.',
			'Sube la rodilla y pasa un pie al otro lado.',
			'Pasa el otro pie, también con la rodilla alta.',
			'Vuelve en el otro sentido sin tocar el obstáculo.'
		],
		breathing: EVEN,
		mistakes: ['Cruzar los pies', 'Inclinar el tronco para pasar']
	},
	'obstacles-saut': {
		name: 'Salto sobre un pequeño obstáculo',
		steps: [
			'De pie frente al obstáculo, pies al ancho de la cadera.',
			'Dobla las rodillas y lanza los brazos hacia delante.',
			'Salta por encima y cae con todo el pie, rodillas dobladas.',
			'Aguanta la caída y vuelve caminando.'
		],
		breathing: EFFORT,
		mistakes: ['Caer con las piernas estiradas', 'Dejar que las rodillas se metan hacia dentro']
	},
	'pieds-ligne-carre': {
		name: 'Pies en línea sobre una toalla doblada',
		steps: [
			'Pon la toalla doblada junto a un apoyo sólido.',
			'Súbete sujetándote, un pie justo delante del otro.',
			'Mantén la posición con una mano en el apoyo.',
			'Cambia el pie de delante a mitad del tiempo.'
		],
		breathing: CALM,
		mistakes: ['Mirarte los pies', 'Alejarte del apoyo']
	},
	'une-jambe-carre': {
		name: 'A la pata coja sobre una toalla doblada',
		steps: [
			'Pon la toalla doblada junto a un apoyo sólido.',
			'Súbete sujetándote.',
			'Levanta un pie unos centímetros, una mano en el apoyo.',
			'Apoya el pie y luego cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Bloquear la rodilla hacia atrás', 'Soltar el apoyo demasiado pronto']
	},
	'genou-leve-carre': {
		name: 'Rodilla arriba sobre una toalla doblada',
		steps: [
			'Súbete a la toalla doblada, una mano en el apoyo.',
			'Sube una rodilla hasta la altura de la cadera.',
			'Aguanta con la cadera recta y la mirada al frente.',
			'Baja despacio y luego cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Hundirte en la cadera de apoyo', 'Inclinarte hacia el apoyo']
	},
	'mini-squat-carre': {
		name: 'Minisentadilla sobre una toalla doblada',
		steps: [
			'Súbete a la toalla doblada, frente a una encimera.',
			'Apoya las dos manos.',
			'Dobla un poco las rodillas, cadera atrás.',
			'Sube despacio, con todo el pie apoyado.'
		],
		breathing: LOWER,
		mistakes: ['Balancearte sobre los dedos', 'Bajar demasiado']
	},
	'ischios-sangle': {
		name: 'Estiramiento de isquios con cinta',
		steps: [
			'Túmbate, pasa la cinta bajo un pie y sujeta los dos extremos.',
			'Estira la pierna hacia el techo, rodilla algo suelta.',
			'Acércala poco a poco tirando de la cinta.',
			'Aguanta con los hombros en el suelo y cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Tirar a golpes', 'Levantar la cabeza y los hombros']
	},
	'quadriceps-sangle': {
		name: 'Estiramiento del muslo con cinta',
		steps: [
			'Túmbate boca abajo y pasa la cinta alrededor de un pie.',
			'Dobla la rodilla y sujeta los extremos con una mano.',
			'Tira con suavidad del talón hacia el glúteo.',
			'Aguanta con la cadera en el suelo y cambia de pierna.'
		],
		breathing: CALM,
		mistakes: ['Despegar la cadera', 'Forzar la rodilla']
	},
	'mollets-sangle': {
		name: 'Estiramiento de gemelos con cinta',
		steps: [
			'Siéntate en el suelo, piernas delante, cinta bajo la parte delantera del pie.',
			'Tronco erguido, rodillas algo sueltas.',
			'Tira de la cinta para acercar los dedos hacia ti.',
			'Aguanta sin tirones y suelta despacio.'
		],
		breathing: CALM,
		mistakes: ['Redondear la espalda', 'Tirar con los hombros altos']
	},
	'triangle-brique': {
		name: 'Triángulo con la mano en un bloque',
		steps: [
			'Separa los pies, con el bloque de pie junto al pie de delante.',
			'Estira los brazos en horizontal.',
			'Inclínate hacia un lado y apoya la mano en el bloque.',
			'Abre el pecho, aguanta y cambia de lado.'
		],
		breathing: CALM,
		mistakes: ['Cargar todo el peso en el bloque', 'Volcar el tronco hacia delante']
	},
	'pince-brique': {
		name: 'Flexión de pie con las manos en un bloque',
		steps: [
			'De pie, con el bloque delante de los pies.',
			'Dobla un poco las rodillas e inclínate desde la cadera.',
			'Apoya las manos en el bloque, cuello relajado.',
			'Aguanta y sube despacio.'
		],
		breathing: CALM,
		mistakes: ['Estirar las rodillas a la fuerza', 'Subir de golpe']
	},
	'pont-brique': {
		name: 'Puente apoyado en un bloque',
		steps: [
			'Túmbate con las rodillas dobladas y sube un poco la cadera.',
			'Pon el bloque tumbado bajo el hueso plano, al final de la espalda.',
			'Apoya la cadera encima y relaja los glúteos.',
			'Para acabar, sube la cadera, quita el bloque y baja.'
		],
		breathing: CALM,
		mistakes: ['Poner el bloque bajo la cintura', 'Girar la cabeza durante la postura']
	},
	'enroule-poignets': {
		name: 'Rodillo de muñecas',
		steps: [
			'De pie, sujeta el palo delante de ti, con la botella abajo.',
			'Gira el palo con una mano y luego con la otra para subirla.',
			'Bájala de la misma forma, frenando.',
			'Apoya la botella en el suelo para descansar.'
		],
		breathing: EVEN,
		mistakes: ['Dejar que la cuerda se desenrolle de golpe', 'Subir los hombros']
	}
};
