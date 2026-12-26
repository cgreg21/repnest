import type { VariantMessages } from './variants.ts';

const STEADY = 'Respira con calma, sin bloquear nunca el aire.';
export const esVariants: VariantMessages = {
	twists: {
		lente: { name: 'bajada lenta', step: 'Versión lenta: cuenta 4 segundos mientras tu cuerpo o la carga baja, y luego sube con normalidad.', mistake: 'Dejar caer el final de la bajada' },
		pause: { name: 'pausa de 3 segundos', step: 'Versión con pausa: al final del movimiento, quédate quieto 3 segundos antes de volver.', mistake: 'Relajar los músculos durante la pausa', breathing: 'Respira suave durante la pausa y suelta el aire al volver.' },
		'une-et-demie': { name: 'una repetición y media', step: 'Haz el movimiento completo, vuelve a la mitad, llega otra vez al final y regresa al inicio: cuenta como una.', mistake: 'Acelerar en la media repetición' },
		demi: { name: 'medio recorrido', step: 'Versión más corta: párate un poco después de la mitad del movimiento, sin ir más lejos.', mistake: 'Ir más lejos de lo que controlas' },
		arret: { name: 'parada a medio camino', step: 'A la mitad de la subida, párate 2 segundos y termina el movimiento.', mistake: 'Arrancar con un tirón después de la parada' },
		rapide: { name: 'subida rápida', step: 'Baja en 2 segundos y sube lo más rápido que puedas sin perder la posición.', mistake: 'Bajar también rápido, o despegarte del suelo' },
		tenue: { name: 'posición mantenida', step: 'Llega al final del movimiento y quédate ahí hasta que acabe el tiempo, sin repetir.', mistake: 'Bloquear la respiración', breathing: STEADY },
		impulsions: { name: 'pequeños impulsos', step: 'Al final del movimiento, haz 3 idas y vueltas cortas y regresa al inicio: cuenta como una.', mistake: 'Usar el impulso en vez de controlar' },
		alterne: { name: 'un brazo y luego el otro', step: 'Alterna: un brazo se mueve mientras el otro espera. Un brazo y luego el otro cuentan como una.', mistake: 'Inclinar el tronco hacia el brazo que trabaja' },
		'un-bras': { name: 'un solo brazo', step: 'Trabaja con un solo brazo mientras el otro descansa. Termina la serie y cambia de lado.', mistake: 'Girar o inclinar el tronco para ayudarte' },
		'mains-tete': { name: 'manos detrás de la cabeza', step: 'Apoya la punta de los dedos detrás de la cabeza, codos abiertos, y mantenlos así.', mistake: 'Tirar de la nuca' },
		'bras-hauts': { name: 'brazos en alto', step: 'Estira los brazos por encima de la cabeza y mantenlos ahí durante todo el movimiento.', mistake: 'Arquear la zona lumbar para mantener los brazos arriba' },
		'bras-croises': { name: 'brazos cruzados', step: 'Cruza los brazos sobre el pecho: ya no ayudan ni al impulso ni al equilibrio.', mistake: 'Despegar los brazos del pecho para ayudarte' },
		leste: { name: 'con mancuernas', step: 'Coge mancuernas ligeras, brazos a los lados, o una sola sobre la cadera si estás en el suelo.', mistake: 'Cargar mucho antes de dominar el gesto sin peso' },
		intervalles: { name: '30 s rápido, 30 s suave', step: 'Alterna 30 segundos a ritmo vivo y 30 segundos a ritmo suave, sin pararte.', mistake: 'Empezar demasiado rápido y no poder bajar el ritmo sin pararte' },
		'quarante-vingt': { name: '40 s de trabajo, 20 s de pausa', step: 'Trabaja 40 segundos a buen ritmo, descansa 20 segundos y vuelve a empezar.', mistake: 'Saltarte los descansos' },
		tabata: { name: '8 veces 20 segundos', step: 'Bien caliente, aprieta fuerte durante 20 segundos, descansa 10 segundos, 8 veces seguidas.', mistake: 'Empezar sin calentar, o seguir cuando el gesto se estropea' },
		pyramide: { name: 'en pirámide', step: 'En cada minuto, sube el ritmo poco a poco hasta la mitad y vuelve a bajarlo hasta el final.', mistake: 'Ir ya al máximo al principio del minuto' },
		douce: { name: 'ritmo suave', step: 'Mantén un ritmo fácil de principio a fin: debes poder hablar sin quedarte sin aire.', mistake: 'Acelerar porque resulta fácil: de eso se trata' },
		endurance: { name: 'larga duración', step: 'Sal media hora a ritmo regular. Lleva agua, y baja el ritmo antes que pararte.', mistake: 'Empezar más rápido de lo que puedes mantener' },
		progressive: { name: 'ritmo en aumento', step: 'Divide el tiempo en tres: fácil, regular y fuerte. Termina más rápido de lo que empezaste.', mistake: 'Acelerar desde el primer tercio' },
		contracter: { name: 'contraer y soltar', step: 'En posición, empuja 6 segundos contra el suelo, el apoyo o tus manos, suelta y estira un poco más.', mistake: 'Empujar con todas tus fuerzas: basta un esfuerzo ligero', breathing: 'Respira mientras empujas y suelta el aire despacio al relajar.' },
		dynamique: { name: 'en movimiento', step: 'Versión en movimiento: entra en la posición y sal de ella despacio, sin mantenerla.', mistake: 'Dar rebotes para llegar más lejos', breathing: 'Un movimiento por respiración, sin prisa.' },
		longue: { name: 'larga y profunda', step: 'Versión larga: quédate un minuto y medio o más, a dos tercios de tu recorrido, y suéltalo todo.', mistake: 'Ir al máximo desde el principio', breathing: 'Respira despacio con el vientre, alargando cada respiración.' },
		regard: { name: 'cabeza en movimiento', step: 'Cuando estés estable, sube y baja despacio la cabeza sin perder el equilibrio.', mistake: 'Mover la cabeza rápido, o seguir si te mareas' },
		coussin: { name: 'sobre un cojín', step: 'Pon un cojín firme en un suelo que no resbale, súbete y ten el apoyo al alcance de la mano.', mistake: 'Usar un cojín que resbala o demasiado grueso' },
		'bras-mobiles': { name: 'brazos en movimiento', step: 'Cuando estés estable, levanta un brazo delante de ti y luego el otro, sin perder el equilibrio.', mistake: 'Alejarte del apoyo' }
	},
	kettlebell: {
		names: {
			'extension-triceps-kettlebell': 'Extensión de tríceps con kettlebell',
			'squat-sumo-kettlebell': 'Sentadilla sumo con kettlebell',
			'pont-fessier-kettlebell': 'Puente de glúteos con kettlebell',
			'fente-laterale-kettlebell': 'Zancada lateral con kettlebells',
			'squat-bulgare-kettlebell': 'Sentadilla búlgara con kettlebells',
			'montee-marche-kettlebell': 'Subida al escalón con kettlebells',
			'mollets-kettlebell': 'Elevación de talones con kettlebells',
			'crunch-kettlebell': 'Crunch con kettlebell',
			'haussement-epaules-kettlebell': 'Encogimiento de hombros con kettlebells',
			'pullover-kettlebell': 'Pullover con kettlebell',
			'marche-fermier-kettlebell': 'Paseo del granjero con kettlebells',
			'souleve-roumain-kettlebell': 'Peso muerto rumano con kettlebells',
			'curl-marteau-kettlebell': 'Curl martillo con kettlebells',
			'developpe-sol-kettlebell': 'Press en el suelo con kettlebells'
		},
		mistake: 'Dejar que la kettlebell se vuelque sobre la muñeca',
		words: [['mancuernas', 'kettlebells'], ['Mancuernas', 'Kettlebells'], ['mancuerna', 'kettlebell'], ['Mancuerna', 'Kettlebell']]
	}
};
