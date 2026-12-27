import type { AccessoriesMessages } from './fr-accessories.ts';

export const esAccessories: AccessoriesMessages = {
	title: 'Material casero',
	lead: 'Fabrica tu material con lo que tienes en casa. Elige un accesorio.',
	home: 'Para fabricar con lo que tienes en casa.',
	intro: 'Mancuernas, mochila con peso, deslizadores, palo… Cómo hacerlos y qué ejercicios hacer con ellos.',
	open: 'Ver el material casero',
	make: 'Fabricar',
	young: 'Los accesorios que sirven de peso son a partir de los 16 años.',
	minutes: (minutes) => `${minutes} min`,
	made: 'Ya lo he hecho',
	madeOn: 'Ahora forma parte de tu material: el programa y las minisesiones pueden usarlo.',
	madeOff: 'Toca este botón cuando esté listo: el programa y las minisesiones podrán usarlo.',
	ready: 'Hecho',
	session: 'Sesión guiada',
	exercises: (count) => (count === 0 ? 'Ningún ejercicio para ti por ahora' : count === 1 ? '1 ejercicio para ti' : `${count} ejercicios para ti`),
	loaded: 'Sirve de peso',
	materials: 'Necesitas',
	steps: 'Cómo se hace',
	check: 'Comprueba antes de usarlo',
	uses: 'Ejercicios para hacer con él',
	unknown: 'Este accesorio no existe.',
	weigh: '¿Cuánto pesa?',
	weighText: 'Peso aproximado del contenido. Una báscula te dará la cifra real.',
	filling: 'Contenido',
	litres: (litres) => `${litres} L`,
	never: 'No lo fabriques',
	neverText: 'Lo que sostiene tu cuerpo o se estira con fuerza debe ser resistente. No lo hagas en casa.',
	instead: 'En su lugar',
	items: {
		bouteilles: {
			name: 'Mancuernas de botellas',
			use: 'Dos pesos pequeños para los brazos, los hombros y la espalda.',
			materials: ['2 botellas de plástico iguales, estrechas en el centro', 'Agua, arroz o arena seca', 'Cinta adhesiva ancha', 'Un embudo'],
			steps: ['Enjuaga y seca las botellas.', 'Llénalas igual, hasta arriba, para que nada se mueva.', 'Cierra bien el tapón y rodéalo con cinta adhesiva.', 'Da tres vueltas de cinta en el centro, por donde las agarras.', 'Pésalas: deben pesar lo mismo.'],
			check: ['Ponlas boca abajo sobre el fregadero: no debe salir nada.', 'Tira una botella rajada o muy doblada.']
		},
		bidon: {
			name: 'Garrafa con asa',
			use: 'Un solo peso mayor para las piernas, la espalda y la marcha con carga.',
			materials: ['1 garrafa de agua de 5 litros con asa moldeada', 'Agua', 'Un trapo viejo', 'Cinta adhesiva ancha'],
			steps: ['Llena la garrafa: 1 litro de agua pesa 1 kilo (2,2 lb).', 'Cierra bien el tapón y rodéalo con cinta adhesiva.', 'Enrolla el trapo en el asa sin que quede muy gruesa.', 'Sujétalo con cinta, bien apretado.'],
			check: ['Tira fuerte del asa con la garrafa en el suelo: no debe moverse.', 'No la levantes por encima de la cabeza.']
		},
		sac: {
			name: 'Mochila con peso',
			use: 'La más fácil de ajustar: sustituye a una mancuerna y también se lleva a la espalda.',
			materials: ['1 mochila resistente con dos tirantes', 'Libros o botellas llenas', '1 o 2 toallas', 'Una báscula de baño'],
			steps: ['Pon una toalla en el fondo y contra la espalda de la mochila.', 'Pon lo más pesado en el centro, cerca de tu espalda.', 'Rellena los huecos con la otra toalla para que nada se mueva.', 'Cierra la mochila y ajusta todas las correas.', 'Pésate con la mochila y luego sin ella: la diferencia es su peso.'],
			check: ['Agítala: nada debe moverse ni sobresalir.', 'Mira las costuras de los tirantes y del asa.', 'Empieza con poco y añade 1 o 2 kilos (2 a 4 lb) cada vez.']
		},
		lest: {
			name: 'Bolsitas de peso',
			use: 'Pesos de un kilo para meter en una bolsa y cambiar la carga en segundos.',
			materials: ['Bolsas de congelación gruesas', 'Arroz o arena seca', 'Una báscula de cocina', 'Cinta adhesiva ancha', 'Un rotulador'],
			steps: ['Pesa 1 kilo (2,2 lb) de arroz o arena en una bolsa.', 'Saca el aire y cierra la bolsa.', 'Métela boca abajo en otra bolsa y ciérrala.', 'Rodéala con cinta en los dos sentidos.', 'Escribe el peso encima.'],
			check: ['Guárdalas en un lugar seco, lejos de niños pequeños y animales.', 'Cambia una bolsita con agujeros.']
		},
		cabas: {
			name: 'Bolsas de la compra equilibradas',
			use: 'Un peso en cada mano para la marcha con carga, los hombros y las pantorrillas.',
			materials: ['2 bolsas de la compra resistentes con asas cortas', 'Botellas llenas o bolsitas de peso', '2 trapos pequeños'],
			steps: ['Pon el mismo peso en cada bolsa.', 'Coloca lo más pesado en el fondo, en el centro.', 'Enrolla un trapo en las asas para proteger tus manos.', 'Levanta las dos bolsas: deben colgar rectas.'],
			check: ['Tira de las asas antes de cada sesión.', 'Las bolsas no deben tocar el suelo ni golpear tus piernas.']
		},
		baton: {
			name: 'Palo de movilidad',
			use: 'Una guía ligera para mantener la espalda recta y soltar los hombros.',
			materials: ['1 palo de escoba de madera o metal, sin el cepillo', 'Papel de lija', 'Cinta adhesiva o cinta para raqueta', '2 tapones de goma o tela gruesa'],
			steps: ['Quita el cepillo. El palo debe ser más ancho que tus hombros.', 'Lija las astillas y limpia el polvo.', 'Cubre los dos extremos con los tapones o la tela.', 'Enrolla cinta en los dos puntos por donde lo agarras.'],
			check: ['Pasa un trapo: si se engancha, lija más.', 'Nunca cuelgues peso ni te apoyes en él: puede romperse.']
		},
		glisseurs: {
			name: 'Deslizadores',
			use: 'Hacen deslizar un pie o una mano, para las piernas y los abdominales.',
			materials: ['Cartón grueso', 'Una sábana vieja o un trapo suave', 'Tijeras', 'Pegamento o cinta adhesiva'],
			steps: ['Dibuja dos círculos algo más grandes que tu pie y recórtalos.', 'Recorta dos círculos de tela más anchos.', 'Pon la tela debajo, dobla los bordes sobre el cartón y pégalos.', 'Deja secar y prueba primero con las manos.'],
			check: ['Solo sobre madera o baldosas secas. En una alfombra no deslizan.', 'Ten una pared o una silla estable al alcance de la mano.', 'Guárdalos después: alguien puede resbalar.']
		},
		coussin: {
			name: 'Rollo de toallas',
			use: 'Para apretar entre las rodillas o poner bajo la cadera.',
			materials: ['2 toallas de baño', '2 cordones o 2 gomas anchas', '1 funda de almohada'],
			steps: ['Pon una toalla sobre la otra y dóblalas por la mitad.', 'Enróllalas apretando mucho.', 'Ata el rollo por los dos extremos.', 'Mételo en la funda y esconde la tela que sobra.'],
			check: ['Apriétalo entre las rodillas: debe resistir sin aplastarse.', 'Los nudos no deben tocar tu piel.']
		},
		serviette: {
			name: 'Toalla con nudos',
			use: 'Un buen agarre para tirar, escurrir o estirar los hombros.',
			materials: ['1 toalla larga y resistente'],
			steps: ['Enrolla la toalla a lo largo.', 'Haz un nudo grande en cada extremo.', 'Tira fuerte para apretar los nudos.', 'Deja entre los nudos un poco más que el ancho de tus hombros.'],
			check: ['Da un tirón seco: los nudos deben aguantar.', 'No la enganches a una puerta ni a una barra para colgarte.']
		},
		corde: {
			name: 'Comba sin cuerda',
			use: 'El gesto de la comba, sin enredos y sin tocar el techo.',
			materials: ['2 tubos de cartón resistentes para los mangos', '2 cordones de 50 cm', '2 calcetines', '2 puñados de arroz', 'Cinta adhesiva'],
			steps: ['Pon un puñado de arroz en cada calcetín y haz un nudo apretado.', 'Ata un cordón a cada calcetín, por encima del nudo.', 'Pasa el cordón por el tubo y haz un nudo grande al otro lado.', 'Rodea los tubos con cinta adhesiva.'],
			check: ['Gíralos despacio al principio, lejos de tu cara.', 'Deja un metro libre a tu alrededor, sin personas ni objetos frágiles.']
		},
		ligne: {
			name: 'Línea de equilibrio',
			use: 'Una marca en el suelo para caminar recto y progresar.',
			materials: ['Cinta de pintor', 'Una cinta métrica'],
			steps: ['Elige un suelo plano, junto a una pared o una encimera.', 'Pega una línea recta de 3 metros, bien lisa.', 'Añade una marca cada 50 centímetros.', 'Para la estrella, pega también dos líneas en cruz al final.'],
			check: ['Presiona los bordes: una cinta despegada hace tropezar.', 'Ten un apoyo firme al alcance de la mano en toda la línea.']
		},
		tapis: {
			name: 'Esterilla de mantas',
			use: 'Un suelo más blando para la espalda, las rodillas y los codos.',
			materials: ['2 mantas gruesas', '1 malla antideslizante, como la que va bajo las alfombras', '1 sábana o 1 toalla grande'],
			steps: ['Pon la malla antideslizante sobre un suelo seco.', 'Dobla cada manta a tu altura y ponlas una sobre otra.', 'Cúbrelas con la sábana y mete los bordes debajo.', 'Túmbate: no debes notar el suelo bajo la cadera.'],
			check: ['Empuja con las manos: la esterilla no debe deslizarse.', 'Nada de saltos ni equilibrio de pie encima: es demasiado blanda.']
		},
		boudin: {
			name: 'Saco de arena',
			use: 'Un peso blando para abrazar, para piernas, espalda y abdomen.',
			materials: ['1 pernera vieja de vaquero resistente', 'Arena seca', '3 o 4 bolsas de congelación gruesas', 'Cordel resistente', 'Cinta adhesiva ancha'],
			steps: ['Llena las bolsas de arena sin apretar y saca el aire.', 'Cierra cada bolsa, ponla dentro de otra y envuélvela con cinta.', 'Ata un extremo de la pernera con el cordel, muy apretado.', 'Mete las bolsas dentro, una tras otra.', 'Ata el otro extremo. Deja 15 cm de tela a cada lado: son las asas.', 'Pésate con el saco y sin él: la diferencia es su peso.'],
			check: ['Sacúdelo sobre un plástico: no debe salir ni un grano.', 'Tira fuerte de las dos asas: los nudos deben aguantar.', 'Empieza con 3 o 4 kilos.']
		},
		chevilleres: {
			name: 'Tobilleras lastradas',
			use: 'Un pequeño peso en los tobillos, para muslos y glúteos.',
			materials: ['1 par de calcetines altos gruesos', 'De 500 g a 1 kg de arroz por calcetín', '2 bolsas de congelación', 'Cordel', '2 tiras de velcro o 2 pañuelos'],
			steps: ['Pesa la misma cantidad de arroz en dos bolsas y ciérralas.', 'Mete cada bolsa en el centro de un calcetín y aplástala.', 'Haz un nudo a cada lado de la bolsa.', 'Enróllalo encima del tobillo, sobre otro calcetín.', 'Sujétalo con la tira o el pañuelo, sin apretar demasiado.'],
			check: ['Debe caber un dedo por debajo.', 'Camina por la habitación: no debe girar ni bajarse.', 'No corras ni saltes con ellas: el impacto castiga las rodillas.']
		},
		balle: {
			name: 'Pelota de calcetines',
			use: 'Para apretar, o para rodar bajo el pie o contra la pared.',
			materials: ['3 o 4 calcetines viejos', '1 goma elástica ancha'],
			steps: ['Enrolla un calcetín muy apretado, en forma de bola.', 'Enrolla el siguiente alrededor, en el otro sentido.', 'Sigue hasta el tamaño de una pelota de tenis.', 'Mételo todo en el último calcetín y dale la vuelta dos veces.', 'Para un masaje más firme, usa una pelota de tenis.'],
			check: ['Apriétala: debe resistir y recuperar su forma.', 'Guárdala después: es fácil resbalar con ella.']
		},
		echelle: {
			name: 'Escalera en el suelo',
			use: 'Casillas para dar pasos rápidos y precisos.',
			materials: ['Cinta de pintor', 'Una cinta métrica'],
			steps: ['Elige un suelo plano y seco, con 1 metro libre alrededor.', 'Pega dos líneas de 3 metros, a 45 centímetros una de otra.', 'Únelas con una tira de cinta cada 45 centímetros.', 'Aprieta bien todos los bordes.', 'Al aire libre, dibuja la misma escalera con tiza.'],
			check: ['Ponte zapatillas: con calcetines se resbala.', 'Vuelve a pegar la cinta que se levante: puede hacerte tropezar.']
		},
		obstacles: {
			name: 'Pequeños obstáculos',
			use: 'Para pasar levantando las rodillas: marcha y equilibrio.',
			materials: ['Tubos vacíos de papel de cocina', '2 cajas de cartón bajas por obstáculo', 'Tijeras'],
			steps: ['Elige cajas de unos 10 centímetros de alto.', 'Corta una pequeña muesca en la parte de arriba de cada caja.', 'Apoya el tubo en las dos muescas, sin fijarlo.', 'Coloca los obstáculos a dos pies de distancia.'],
			check: ['Empuja el tubo con el pie: debe caer solo.', 'Ten un apoyo a mano la primera vez.', 'No uses nunca una caja de madera, cristal o metal.']
		},
		carre: {
			name: 'Cuadrado de equilibrio',
			use: 'Un suelo algo blando para trabajar los tobillos.',
			materials: ['1 toalla de baño grande', '1 trozo de malla antideslizante', '2 gomas anchas o cordel'],
			steps: ['Dobla la toalla varias veces, hasta un cuadrado de 40 cm.', 'Debe tener unos 5 centímetros de grosor.', 'Sujétala con las gomas, cerca de los bordes.', 'Ponla sobre la malla antideslizante, junto a un apoyo sólido.'],
			check: ['Empújala con el pie: no debe resbalar.', 'Mantén siempre una mano en el apoyo.', 'Descalzo o con zapatillas, nunca con calcetines.']
		},
		sangle: {
			name: 'Cinta para estirar',
			use: 'Alarga tus brazos: te estiras sin redondear la espalda.',
			materials: ['1 cinturón de tela o 1 bufanda larga y resistente', '2 pinzas de la ropa'],
			steps: ['Elige una tela que no se estire, de al menos 1,80 metros.', 'Dobla 15 centímetros en cada extremo.', 'Haz un nudo para formar un lazo donde quepa la mano.', 'Marca el centro con las pinzas: ahí va el pie. Quítalas antes de estirarte.'],
			check: ['Tira fuerte de los dos lazos: los nudos deben aguantar.', 'Sin hebilla de metal contra la piel.', 'No te la pases nunca alrededor del cuello.']
		},
		brique: {
			name: 'Bloque de libros',
			use: 'Acerca el suelo, para el yoga y los estiramientos.',
			materials: ['3 o 4 libros gruesos del mismo tamaño', 'Cordel resistente o cinta adhesiva ancha', '1 calcetín alto viejo o un trozo de tela'],
			steps: ['Apila los libros: la pila debe tener unos 10 centímetros.', 'Alinea bien los bordes.', 'Ata la pila en los dos sentidos, muy apretada.', 'Cúbrela con la tela y mete lo que sobre.'],
			check: ['Intenta torcerlo: ningún libro debe moverse.', 'De pie, es un apoyo ligero para la mano, no para todo tu peso.', 'Tumbado, puede sostener tu cadera.']
		},
		enrouleur: {
			name: 'Rodillo de muñecas',
			use: 'Subes una botella girando un palo, para los antebrazos.',
			materials: ['1 palo de madera resistente de 40 centímetros', '1 metro de cuerda resistente', '1 botella de plástico de 50 cl o 1 litro', 'Cinta adhesiva ancha'],
			steps: ['Lija el palo y marca el centro.', 'Ata la cuerda en el centro y cubre el nudo con cinta.', 'Ata el otro extremo al cuello de la botella, con doble nudo.', 'Llena la botella de agua y ciérrala bien.'],
			check: ['Levanta el palo de golpe, con la botella cerca del suelo: nada debe soltarse.', 'Separa los pies para que la botella no caiga encima.']
		}
	},
	fillings: { eau: 'Agua', riz: 'Arroz', sable: 'Arena seca' },
	nevers: {
		traction: { name: 'Una barra de dominadas', why: 'Sostiene todo tu cuerpo. Si cede, caes de espaldas.', instead: 'Una barra comprada y bien fijada, o las de un parque.' },
		banc: { name: 'Un banco o un escalón', why: 'Las tablas o las cajas pueden volcar o romperse con tu peso.', instead: 'El suelo, o un escalón de verdad.' },
		elastique: { name: 'Una banda elástica', why: 'Una cámara de bicicleta o una correa gastada puede saltarte a la cara.', instead: 'Una banda deportiva, revisada antes de cada sesión.' },
		ciment: { name: 'Pesas de cemento', why: 'Se agrietan y la barra puede salirse del bloque.', instead: 'Una mochila con peso: se llena y se vacía.' },
		barre: { name: 'Una barra cargada', why: 'Un palo de escoba se rompe, y los cubos colgados se balancean.', instead: 'La garrafa con asa o la mochila con peso.' }
	}
};
