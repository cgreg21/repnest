import type { Height } from '../silhouette/describe.ts';
import type { DescribeMessages } from './fr-describe.ts';

const places: Record<Height, string> = {
	dessus: 'por encima de la cabeza',
	tete: 'a la altura de la cabeza',
	epaules: 'a la altura de los hombros',
	poitrine: 'a la altura del pecho',
	hanches: 'a la altura de las caderas',
	cuisses: 'a la altura de los muslos',
	genoux: 'a la altura de las rodillas',
	tibias: 'por debajo de las rodillas',
	sol: 'en el suelo'
};
const both = Object.fromEntries(Object.entries(places).map(([key, value]) => [key, `las manos están ${value}`])) as Record<Height, string>;

export const esDescribe: DescribeMessages = {
	title: 'Describir el dibujo',
	start: 'Al empezar',
	end: 'Después',
	hold: 'Posición que hay que mantener',
	small: 'El movimiento es pequeño: sigue los pasos.',
	views: { profil: 'la persona se ve de perfil', face: 'la persona se ve de frente', dos: 'la persona se ve de espaldas' },
	bases: {
		debout: 'está de pie',
		assis: 'está en una silla o un asiento',
		'assis-sol': 'está en el suelo, con el tronco levantado',
		genoux: 'está de rodillas',
		'quatre-pattes': 'se apoya en los brazos y las rodillas, mirando al suelo',
		planche: 'se apoya en los brazos y los pies, mirando al suelo',
		'bassin-haut': 'tiene las manos en el suelo y la cadera en alto, por encima de la cabeza',
		dos: 'está boca arriba',
		ventre: 'está boca abajo',
		cote: 'está de lado en el suelo',
		crabe: 'mira al techo, apoyándose en las manos y los pies',
		'un-genou': 'tiene una rodilla cerca del suelo y la otra pierna delante',
		suspendu: 'cuelga de las manos'
	},
	parts: {
		hips: { up: (length) => `la cadera sube unos ${length}`, down: (length) => `la cadera baja unos ${length}` },
		back: { up: (length) => `la parte alta de la espalda sube unos ${length}`, down: (length) => `la parte alta de la espalda baja unos ${length}` },
		feet: { up: (length) => `los pies suben unos ${length}`, down: (length) => `los pies bajan unos ${length}` },
		foot: { up: (length) => `un pie sube unos ${length}`, down: (length) => `un pie baja unos ${length}` }
	},
	/* Exercices à deux. */
	partner: {
		face: 'otra persona, enfrente, hace el mismo gesto a la vez',
		dos: 'otra persona, espalda con espalda, hace el mismo gesto a la vez',
		inverse: 'otra persona, enfrente, hace el gesto contrario al mismo tiempo',
		aide: 'otra persona ayuda, sin hacer el ejercicio'
	},
	flat: 'el tronco está en horizontal',
	trunk: {
		droit: (_angle) => 'el tronco está recto',
		avant: (angle) => `el tronco se inclina hacia delante unos ${angle} grados`,
		arriere: (angle) => `el tronco se inclina hacia atrás unos ${angle} grados`,
		cote: (angle) => `el tronco se inclina hacia un lado unos ${angle} grados`
	},
	feet: { joints: 'los pies están cerca uno del otro', ecartes: 'los pies están muy separados' },
	knees: {
		both: { tendu: 'las rodillas están estiradas', souple: 'las rodillas están un poco dobladas', droit: 'las rodillas están dobladas en ángulo recto', ferme: 'las rodillas están muy dobladas' },
		one: { tendu: 'estirada', souple: 'un poco doblada', droit: 'doblada en ángulo recto', ferme: 'muy doblada' },
		split: (a, b) => `una rodilla está ${a} y la otra está ${b}`
	},
	elbows: {
		both: { tendu: 'los codos están estirados', souple: 'los codos están un poco doblados', droit: 'los codos están doblados en ángulo recto', ferme: 'los codos están muy doblados' },
		one: { tendu: 'estirado', souple: 'un poco doblado', droit: 'doblado en ángulo recto', ferme: 'muy doblado' },
		split: (a, b) => `un codo está ${a} y el otro está ${b}`
	},
	hands: { both, one: places, split: (a, b) => `una mano está ${a} y la otra está ${b}` },
	centimeters: (count) => `${count} centímetros`,
	inches: (count) => `${count} pulgadas`
};
