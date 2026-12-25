/** Seuils des règles de santé. Séparés des règles : l'accueil n'a besoin que d'eux. */
export const LIMITS = {
	minAge: 13,
	/** Âge des charges extérieures. La HAS dit « après la puberté » : 16 ans est notre repère. */
	loadAge: 16,
	adultAge: 18,
	balanceAge: 65,
	/** Au-delà, la HAS conseille un avis médical avant l'effort intense. */
	intenseAge: 70,
	/** Semaines d'aménorrhée à partir desquelles on évite la position allongée sur le dos. */
	supineWeeks: 24,
	pregnancyWeeks: 42,
	/** Reprise après avis médical : fin de la fourchette de la HAS. */
	birthWeeks: 6,
	cesareanWeeks: 10,
	/** Un an : durée du suivi post-partum de la directive canadienne. */
	postpartumWeeks: 52,
	/** Les réponses sont redemandées au bout d'un an. */
	answersDays: 365
} as const;
