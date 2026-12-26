import type { Advice, Block } from '#lib/engine/assess.ts';

const blocks: Record<Block, { title: string; text: string }> = {
	'trop-jeune': {
		title: 'Reviens un peu plus tard',
		text: 'L’application est faite à partir de 13 ans. En attendant, bouge en jouant et en faisant du sport en club ou à l’école.'
	},
	incomplet: {
		title: 'Questionnaire à compléter',
		text: 'Il manque des réponses sur ta santé.'
	},
	'a-refaire': {
		title: 'Tes réponses santé ont plus d’un an',
		text: 'Vérifie qu’elles sont toujours justes avant de continuer.'
	},
	accord: {
		title: 'Accord médical nécessaire',
		text: 'Aucun exercice ne sera proposé tant que tu n’auras pas confirmé l’accord d’un médecin.'
	},
	'urgence-dos': {
		title: 'Consulte rapidement',
		text: 'Ces signes demandent un avis médical rapide. En cas de difficulté à uriner, d’engourdissement entre les jambes ou de perte de force soudaine, appelle le 15 ou le 112.'
	},
	asthme: {
		title: 'Asthme à stabiliser',
		text: 'Vois ton médecin pour adapter ton traitement. Quand ton asthme sera contrôlé, modifie ta réponse.'
	},
	poussee: {
		title: 'Articulation au repos',
		text: 'Pendant une poussée d’arthrose, l’articulation doit se reposer. Quand elle aura dégonflé, modifie ta réponse.'
	},
	'terme-depasse': {
		title: 'Grossesse à mettre à jour',
		text: 'Le terme est dépassé. Mets à jour ta situation dans la partie santé.'
	}
};

const advice: Record<Advice, string> = {
	ado: 'Priorité à la technique. Pas de charge maximale, et garde toujours au moins 2 répétitions en réserve.',
	'ado-charge': 'Pour les exercices avec charge, fais-toi accompagner par un adulte compétent.',
	lombaires:
		'Bouger aide ton dos : reste dans une amplitude sans douleur. Perte de force, difficulté à uriner ou engourdissement entre les jambes : appelle le 15 ou le 112.',
	cervicales: 'Garde le regard droit devant et la nuque longue, sans tirer sur la tête.',
	hypertension:
		'Souffle pendant l’effort, ne bloque jamais ta respiration et relève-toi lentement. À 180/110 ou plus au repos, pas de séance : contacte ton médecin.',
	asthme:
		'Garde ton traitement de crise à portée de main et ne saute jamais l’échauffement. Évite l’effort dans l’air froid.',
	diabete:
		'Porte de bonnes chaussures et surveille tes pieds. Glycémie au-dessus de 2,5 g/L avant la séance : pas d’effort intense.',
	'diabete-hypo':
		'Contrôle ta glycémie avant et après la séance, et garde du sucre sur toi. Une hypoglycémie peut arriver plusieurs heures après.',
	surpoids: 'Allonge d’abord la durée, puis augmente l’intensité. Les exercices sans choc ménagent tes articulations.',
	arthrose: 'Si une articulation gonfle ou chauffe, repose-la et modifie ta réponse ici.',
	osteoporose:
		'Renforcement et équilibre sont tes alliés. Garde le dos droit pour te pencher et pour soulever.',
	grossesse:
		'Bois régulièrement et évite la chaleur. Arrête-toi et consulte en cas de saignement, perte de liquide, contractions régulières et douloureuses, vertige, mal de tête, ou mollet gonflé. Douleur dans la poitrine : 15 ou 112.',
	'post-partum':
		'Reprends en douceur, après ta consultation postnatale. Arrête-toi et consulte en cas de saignement inhabituel, de douleur au ventre ou à la cicatrice, ou de mollet gonflé.',
	canne: 'Garde ta canne et un appui solide à portée de main. Pour les bras, installe-toi assis·e.',
	deambulateur: 'Fais les exercices debout face à un plan de travail, pas en t’appuyant sur le déambulateur seul.',
	bequilles: 'Respecte l’appui permis par ton médecin ou ton kiné. Au moindre doute, reste assis·e.',
	fauteuil:
		'Serre les freins, sauf pour rouler. Tes épaules travaillent toute la journée : étire-les, tire autant que tu pousses, et arrête si elles font mal. Soulage souvent tes points d’appui.',
	moelle:
		'Vide ta vessie avant la séance et évite la chaleur. Mal de tête violent, sueurs ou rougeurs au visage : arrête, reste assis·e bien droit et appelle le 15 ou le 112. Règle l’effort à ta parole, pas à ton pouls.',
	'un-bras':
		'Ton bras valide travaille toute la journée : varie les gestes, garde une charge légère et repose-le s’il fait mal. Renforce aussi ton dos et ton ventre, pour rester bien droit·e.',
	'amputation-jambe':
		'Allonge-toi chaque jour sur le ventre si tu le peux, pour garder la hanche souple. Regarde la peau avant et après la séance : rougeur, plaie ou gonflement, laisse-la au repos et montre-la à ton équipe de soin.',
	hemiplegie:
		'Bouge aussi le côté faible, sans tirer sur l’épaule. Visage qui tombe, bras sans force ou parole difficile d’un coup : appelle le 15 ou le 112 tout de suite.',
	senior: 'Garde un appui stable à portée de main pour les exercices d’équilibre.',
	chute: 'Parle de ta chute à ton médecin : il peut te proposer un programme encadré. Ici, garde toujours une main sur un appui.',
	reprise: 'Suis d’abord les consignes de ton médecin : elles passent avant celles de l’application.'
};

/** Blocages et conseils de santé, affichés aussi sur l'accueil. */
export const frHealth = {
	blocks,
	advice,
	summary: {
		health: 'Règles de sécurité',
		allowed: 'Tu peux commencer',
		maxIntensity: 'Effort maximal',
		intensities: { legere: 'Léger', moderee: 'Modéré', elevee: 'Élevé' },
		reserve: 'Répétitions en réserve',
		reserveValue: (value: number) => `Au moins ${value}`,
		loads: 'Charges',
		loadValues: { aucune: 'Aucune', legeres: 'Légères', normales: 'Selon ton niveau' },
		advice: 'À retenir',
		update: 'Mettre à jour mes réponses'
	}
};
export type HealthMessages = typeof frHealth;
