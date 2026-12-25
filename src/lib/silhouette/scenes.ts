/** Un exercice par écran, et sa version assise pour une personne en fauteuil. */
export const SCENES = {
	accueil: ['jumping-jack', 'pantin-assis'],
	programme: ['montee-marche', 'propulsion-fauteuil'],
	exercices: ['developpe-epaules-halteres', 'developpe-epaules-assis'],
	mini: ['inclinaison-laterale', 'inclinaison-assise'],
	yoga: ['guerrier-deux', 'torsion-assise'],
	progres: ['course', 'propulsion-intervalles'],
	profil: ['boxe', 'boxe-assise']
} as const;
export type Scene = keyof typeof SCENES;
