const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count > 1 ? many : one}`;

/** Séances composées par la personne. */
export const frCustom = {
	title: 'Mes séances',
	lead: 'Choisis tes exercices et leur ordre. L’échauffement et le retour au calme s’ajoutent seuls.',
	create: 'Créer une séance',
	empty: 'Aucune séance pour l’instant.',
	/** Nom donné au départ. */
	fresh: (index: number) => (index > 1 ? `Ma séance ${index}` : 'Ma séance'),
	unknown: 'Cette séance n’existe plus.',
	name: 'Nom de la séance',
	exercises: (count: number) => plural(count, 'exercice'),
	/** Espace insécable : la durée ne se coupe pas en fin de ligne. */
	minutes: (count: number) => `environ ${count}\u00a0min`,
	start: 'Commencer',
	add: 'Ajouter des exercices',
	addTitle: 'Tes exercices',
	addLead: 'Touche un exercice pour l’ajouter ou le retirer. Seuls ceux qui te conviennent sont là, avec ton matériel.',
	full: (most: number) => `${most} exercices au plus : retires-en un pour en choisir un autre.`,
	ok: 'C’est bon',
	none: 'Choisis au moins un exercice pour commencer.',
	adjust: 'Régler',
	sets: 'Séries',
	reps: 'Répétitions',
	seconds: 'Secondes',
	minutesLabel: 'Minutes',
	advice: 'Revenir au dosage conseillé',
	adviceText: 'Dosage conseillé : il suit tes progrès.',
	up: (name: string) => `Monter : ${name}`,
	down: (name: string) => `Descendre : ${name}`,
	remove: (name: string) => `Retirer : ${name}`,
	moved: (name: string, place: number) => `${name} : place ${place}`,
	around: 'Échauffement et retour au calme',
	before: 'Avant',
	after: 'Après',
	dropped: 'Écartés pour ta santé',
	droppedText: 'Ces exercices ne te conviennent pas en ce moment. Ils ne seront pas dans la séance.',
	busy: 'Ton programme fait travailler les mêmes muscles hier, aujourd’hui ou demain. Allège cette séance, ou garde-la pour un autre jour.',
	delete: 'Supprimer cette séance',
	deleteTitle: 'Supprimer cette séance ?',
	deleteText: 'Ce que tu as déjà fait reste dans tes progrès.',
	cancel: 'Annuler',
	confirm: 'Supprimer'
};
export type CustomMessages = typeof frCustom;
