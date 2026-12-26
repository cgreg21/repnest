import type { AccessoryId, Filling, Never } from '../data/accessories.ts';

export interface AccessoryText {
	name: string;
	/** À quoi il sert. */
	use: string;
	materials: string[];
	steps: string[];
	/** À vérifier avant de s'en servir. */
	check: string[];
}
const items: Record<AccessoryId, AccessoryText> = {
	bouteilles: {
		name: 'Haltères en bouteilles',
		use: 'Deux petits poids pour les bras, les épaules et le dos.',
		materials: ['2 bouteilles en plastique identiques, avec un creux au milieu', 'De l’eau, du riz ou du sable sec', 'Du ruban adhésif large', 'Un entonnoir'],
		steps: ['Rince et sèche les bouteilles.', 'Remplis-les de la même façon, jusqu’en haut : rien ne ballotte.', 'Visse le bouchon à fond, puis entoure-le de ruban adhésif.', 'Fais trois tours de ruban au milieu, là où tu les tiens.', 'Pèse-les : elles doivent faire le même poids.'],
		check: ['Retourne-les au-dessus de l’évier : rien ne doit couler.', 'Jette une bouteille fendue ou très pliée.']
	},
	bidon: {
		name: 'Bidon à poignée',
		use: 'Un seul poids plus lourd, pour les jambes, le dos et la marche chargée.',
		materials: ['1 bidon d’eau de 5 litres, avec une poignée moulée', 'De l’eau', 'Un vieux chiffon', 'Du ruban adhésif large'],
		steps: ['Remplis le bidon : 1 litre d’eau pèse 1 kilo.', 'Visse le bouchon à fond, puis entoure-le de ruban adhésif.', 'Enroule le chiffon autour de la poignée, sans la rendre trop grosse.', 'Fixe-le avec du ruban, bien serré.'],
		check: ['Tire fort sur la poignée, bidon posé au sol : elle ne doit pas bouger.', 'Ne le lève pas au-dessus de la tête.']
	},
	sac: {
		name: 'Sac à dos lesté',
		use: 'Le plus réglable : il remplace un haltère, et se porte aussi sur le dos.',
		materials: ['1 sac à dos solide, avec deux bretelles', 'Des livres ou des bouteilles pleines', '1 ou 2 serviettes', 'Un pèse-personne'],
		steps: ['Pose une serviette au fond et contre le dos du sac.', 'Mets le plus lourd au milieu, contre ton dos.', 'Cale les vides avec l’autre serviette : rien ne bouge.', 'Ferme le sac et serre toutes les sangles.', 'Pèse-toi avec le sac, puis sans : la différence est son poids.'],
		check: ['Secoue-le : rien ne doit bouger ni dépasser.', 'Regarde les coutures des bretelles et de la poignée.', 'Commence léger, puis ajoute 1 ou 2 kilos à la fois.']
	},
	lest: {
		name: 'Sachets de lest',
		use: 'Des poids d’un kilo à glisser dans un sac, pour changer la charge en quelques secondes.',
		materials: ['Des sachets de congélation épais', 'Du riz ou du sable sec', 'Une balance de cuisine', 'Du ruban adhésif large', 'Un feutre'],
		steps: ['Pèse 1 kilo de riz ou de sable dans un sachet.', 'Chasse l’air et ferme le sachet.', 'Glisse-le tête en bas dans un deuxième sachet, puis ferme.', 'Entoure le tout de ruban adhésif, dans les deux sens.', 'Écris le poids dessus.'],
		check: ['Range-les au sec, loin des jeunes enfants et des animaux.', 'Remplace un sachet percé.']
	},
	cabas: {
		name: 'Sacs de courses équilibrés',
		use: 'Un poids dans chaque main, pour la marche chargée, les épaules et les mollets.',
		materials: ['2 sacs de courses solides, avec des anses courtes', 'Des bouteilles pleines ou des sachets de lest', '2 petits chiffons'],
		steps: ['Mets le même poids dans chaque sac.', 'Pose le plus lourd au fond, au milieu.', 'Enroule un chiffon autour des anses pour protéger tes mains.', 'Soulève les deux sacs : ils doivent pendre droit.'],
		check: ['Tire sur les anses avant chaque séance.', 'Les sacs ne doivent pas toucher le sol ni cogner tes jambes.']
	},
	baton: {
		name: 'Bâton de mobilité',
		use: 'Un guide léger pour garder le dos droit et assouplir les épaules.',
		materials: ['1 manche à balai en bois ou en métal, sans la brosse', 'Du papier de verre', 'Du ruban adhésif ou du ruban de raquette', '2 bouchons en caoutchouc, ou du tissu épais'],
		steps: ['Dévisse la brosse. Le manche doit être plus large que tes épaules.', 'Ponce les échardes, puis essuie la poussière.', 'Couvre les deux bouts avec les bouchons ou le tissu.', 'Enroule du ruban aux deux endroits où tu le tiens.'],
		check: ['Passe un chiffon dessus : s’il accroche, ponce encore.', 'N’y accroche jamais de poids, et ne t’appuie pas dessus : il peut casser.']
	},
	glisseurs: {
		name: 'Patins glissants',
		use: 'Ils font glisser un pied ou une main, pour les jambes et les abdominaux.',
		materials: ['Du carton épais', 'Un vieux drap ou un chiffon doux', 'Des ciseaux', 'De la colle ou du ruban adhésif'],
		steps: ['Trace deux ronds un peu plus grands que ton pied, puis découpe-les.', 'Découpe deux ronds de tissu plus larges.', 'Pose le tissu dessous, rabats les bords sur le carton et colle-les.', 'Laisse sécher, puis essaie avec les mains d’abord.'],
		check: ['Sur parquet ou carrelage sec seulement. Sur un tapis, ils ne glissent pas.', 'Garde un mur ou une chaise stable à portée de main.', 'Range-les après : quelqu’un peut glisser dessus.']
	},
	coussin: {
		name: 'Rouleau de serviettes',
		use: 'À serrer entre les genoux, ou à placer sous le bassin.',
		materials: ['2 serviettes de bain', '2 lacets ou 2 élastiques larges', '1 taie d’oreiller'],
		steps: ['Pose les serviettes l’une sur l’autre et plie-les en deux.', 'Roule-les en serrant fort.', 'Attache le rouleau aux deux bouts.', 'Glisse-le dans la taie et rentre le tissu qui dépasse.'],
		check: ['Serre-le entre tes genoux : il doit résister sans s’aplatir.', 'Les nœuds ne doivent pas toucher ta peau.']
	},
	serviette: {
		name: 'Serviette à nœuds',
		use: 'Une bonne prise pour tirer, essorer ou étirer les épaules.',
		materials: ['1 serviette longue et solide'],
		steps: ['Roule la serviette dans la longueur.', 'Fais un gros nœud à chaque bout.', 'Tire fort pour serrer les nœuds.', 'Règle l’écart entre les nœuds : un peu plus large que tes épaules.'],
		check: ['Tire d’un coup sec : les nœuds doivent tenir.', 'Ne l’accroche ni à une porte, ni à une barre, pour t’y suspendre.']
	},
	corde: {
		name: 'Corde à sauter sans corde',
		use: 'Le geste de la corde, sans s’emmêler ni toucher le plafond.',
		materials: ['2 tubes en carton solides, pour les poignées', '2 cordelettes de 50 cm', '2 chaussettes', '2 poignées de riz', 'Du ruban adhésif'],
		steps: ['Mets une poignée de riz dans chaque chaussette et fais un nœud serré.', 'Attache une cordelette à chaque chaussette, au-dessus du nœud.', 'Passe la cordelette dans le tube et fais un gros nœud de l’autre côté.', 'Entoure les tubes de ruban adhésif.'],
		check: ['Fais-les tourner doucement d’abord, loin de ton visage.', 'Garde un mètre libre autour de toi, sans personne ni objet fragile.']
	},
	ligne: {
		name: 'Ligne d’équilibre',
		use: 'Un repère au sol pour marcher droit et progresser.',
		materials: ['Du ruban de peintre', 'Un mètre'],
		steps: ['Choisis un sol plat, le long d’un mur ou d’un plan de travail.', 'Colle une ligne droite de 3 mètres, bien à plat.', 'Ajoute un repère tous les 50 centimètres.', 'Pour l’étoile, colle aussi deux lignes en croix au bout.'],
		check: ['Appuie sur les bords : un ruban décollé fait trébucher.', 'Garde un appui solide à portée de main, sur toute la longueur.']
	},
	tapis: {
		name: 'Tapis en couvertures',
		use: 'Un sol plus doux pour le dos, les genoux et les coudes.',
		materials: ['2 couvertures épaisses', '1 filet antidérapant, comme sous un tapis de salon', '1 drap ou 1 grande serviette'],
		steps: ['Pose le filet antidérapant sur un sol sec.', 'Plie chaque couverture à ta taille et pose-les l’une sur l’autre.', 'Couvre avec le drap et rentre les bords dessous.', 'Allonge-toi : tu ne dois pas sentir le sol sous tes hanches.'],
		check: ['Pousse avec les mains : le tapis ne doit pas glisser.', 'Pas de saut ni d’équilibre debout dessus : il est trop mou.']
	}
};
const fillings: Record<Filling, string> = { eau: 'Eau', riz: 'Riz', sable: 'Sable sec' };
const never: Record<Never, { name: string; why: string; instead: string }> = {
	traction: { name: 'Une barre de traction', why: 'Elle porte tout ton corps. Si elle lâche, tu tombes sur le dos.', instead: 'Une barre du commerce bien fixée, ou celles d’un parc.' },
	banc: { name: 'Un banc ou une marche', why: 'Des planches ou des caisses peuvent basculer ou casser sous ton poids.', instead: 'Le sol, ou une vraie marche d’escalier.' },
	elastique: { name: 'Un élastique', why: 'Une chambre à air ou une sangle usée peut claquer au visage.', instead: 'Un élastique de sport, vérifié avant chaque séance.' },
	ciment: { name: 'Des poids en ciment', why: 'Ils se fendent, et la barre peut sortir du bloc.', instead: 'Un sac à dos lesté : il se remplit et se vide.' },
	barre: { name: 'Une barre chargée', why: 'Un manche à balai casse, et des seaux pendus se balancent.', instead: 'Le bidon à poignée ou le sac à dos lesté.' }
};

export const frAccessories = {
	title: 'Accessoires maison',
	lead: 'Fabrique ton matériel avec ce que tu as chez toi. Choisis un accessoire.',
	home: 'À fabriquer avec ce que tu as chez toi.',
	intro: 'Haltères, sac lesté, patins, bâton… Comment les fabriquer, et les exercices à faire avec.',
	open: 'Voir les accessoires',
	make: 'Fabriquer',
	young: 'Les accessoires qui servent de poids sont réservés aux 16 ans et plus.',
	minutes: (minutes: number) => `${minutes} min`,
	exercises: (count: number) => (count === 0 ? 'Aucun exercice pour toi en ce moment' : count === 1 ? '1 exercice pour toi' : `${count} exercices pour toi`),
	loaded: 'Sert de poids',
	materials: 'Il te faut',
	steps: 'Fabrication',
	check: 'Vérifie avant de t’en servir',
	uses: 'Exercices à faire avec',
	unknown: 'Cet accessoire n’existe pas.',
	weigh: 'Combien ça pèse ?',
	weighText: 'Poids du contenu, à peu près. Une balance te donnera le vrai chiffre.',
	filling: 'Contenu',
	litres: (litres: string) => `${litres} L`,
	never: 'À ne pas fabriquer',
	neverText: 'Ce qui porte ton corps ou se tend fort doit être solide. Pour ceux-là, ne bricole pas.',
	instead: 'À la place',
	items,
	fillings,
	nevers: never
};
export type AccessoriesMessages = typeof frAccessories;
