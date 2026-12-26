/** Un exercice par écran, et sa version assise pour une personne en fauteuil. */
export const SCENES = {
	programme: ['montee-marche', 'propulsion-fauteuil'],
	exercices: ['developpe-epaules-halteres', 'developpe-epaules-assis'],
	mini: ['inclinaison-laterale', 'inclinaison-assise'],
	yoga: ['guerrier-deux', 'torsion-assise'],
	perso: ['curl-halteres', 'curl-assis'],
	accessoires: ['marche-cabas', 'curl-assis-bouteilles'],
	progres: ['course', 'propulsion-intervalles'],
	profil: ['boxe', 'boxe-assise']
} as const;
export type Scene = keyof typeof SCENES;
