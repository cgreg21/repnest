import type { StepId } from '#lib/engine/questionnaire.ts';

interface Question {
	title: string;
	help?: string;
}

const questions: Record<StepId, Question> = {
	avertissement: { title: 'Avant de commencer' },
	prenom: {
		title: 'Comment t’appelles-tu ?',
		help: 'Un prénom ou un surnom. Il reste sur cet appareil.'
	},
	naissance: {
		title: 'Quand es-tu né·e ?',
		help: 'Ton âge sert à choisir des exercices sûrs pour toi.'
	},
	silhouette: {
		title: 'Quelle silhouette veux-tu afficher ?',
		help: 'Ce choix ne limite aucun exercice.'
	},
	taille: { title: 'Quelle est ta taille ?', help: 'Facultatif. Tu peux passer cette étape.' },
	morphologie: {
		title: 'Quelle est ta morphologie ?',
		help: 'Elle sert à régler les placements, jamais à te juger.'
	},
	proportions: {
		title: 'Tes proportions',
		help: 'Des cuisses longues changent la façon de faire un squat, par exemple.'
	},
	niveau: { title: 'Quel est ton niveau ?' },
	objectif: { title: 'Quel est ton objectif principal ?' },
	rythme: { title: 'Combien de temps as-tu ?' },
	jours: {
		title: 'Quels jours préfères-tu ?',
		help: 'Facultatif. Laisse un jour de repos entre deux séances quand c’est possible.'
	},
	lieux: { title: 'Où t’entraînes-tu ?', help: 'Tu peux choisir plusieurs lieux.' },
	materiel: { title: 'Quel matériel as-tu ?', help: 'Ne coche rien si tu n’as pas de matériel.' },
	coeur: { title: 'Un médecin t’a-t-il déjà parlé d’un problème cardiaque ?' },
	poitrine: {
		title: 'Ressens-tu parfois une douleur ou un poids dans la poitrine ?',
		help: 'Au repos, dans la journée ou pendant un effort.'
	},
	malaise: {
		title: 'As-tu eu un malaise, des vertiges ou une perte de connaissance ?',
		help: 'Au cours des 12 derniers mois.'
	},
	souffle: {
		title: 'Es-tu essoufflé·e de façon anormale ?',
		help: 'Au repos, pour un petit effort, ou avec le cœur qui s’emballe.'
	},
	operation: {
		title: 'As-tu eu une opération ou une hospitalisation récente ?',
		help: 'Au cours des 6 derniers mois. Un accouchement est demandé plus loin.'
	},
	avis: {
		title: 'Un médecin t’a-t-il déconseillé le sport ?',
		help: 'Ou conseillé de n’en faire que sous surveillance médicale.'
	},
	aide: {
		title: 'Utilises-tu une aide pour te déplacer ?',
		help: 'Choisis celle que tu utilises le plus. Les exercices et les dessins s’y adaptent.'
	},
	'appui-jambes': {
		title: 'Peux-tu poser du poids sur tes deux jambes ?',
		help: 'Avec l’accord de ton médecin ou de ton kiné. Si tu ne sais pas, réponds non.'
	},
	'jambes-actives': {
		title: 'Peux-tu bouger tes jambes ?',
		help: 'Tendre un genou ou lever un pied en étant assis·e, même un peu.'
	},
	'debout-appui': {
		title: 'Peux-tu tenir debout avec un appui solide ?',
		help: 'Au moins 30 secondes, en te tenant à un plan de travail. Si tu ne sais pas, réponds non.'
	},
	moelle: {
		title: 'As-tu une lésion de la moelle épinière au-dessus du milieu du dos ?',
		help: 'Au niveau T6 ou plus haut, tétraplégie comprise. Si tu ne sais pas, réponds oui.'
	},
	membres: {
		title: 'As-tu un bras, une jambe ou un côté qui ne sert pas ?',
		help: 'Tu peux cocher plusieurs réponses. Deux jambes amputées : choisis plutôt le fauteuil roulant à la question d’avant. Rien à signaler : continue.'
	},
	'prothese-jambe': {
		title: 'Marches-tu avec une prothèse de jambe ?',
		help: 'Sans douleur, et avec l’accord de ton équipe de soin. Si tu ne la portes pas pour le sport, réponds non.'
	},
	'main-active': {
		title: 'Ta main faible peut-elle tenir un objet et pousser ?',
		help: 'Tenir une bouteille, par exemple, sans que l’épaule fasse mal. Si tu ne sais pas, réponds non.'
	},
	articulations: {
		title: 'As-tu une articulation fragile ou douloureuse ?',
		help: 'Coche dans la liste ou touche la silhouette. Rien à signaler : continue.'
	},
	general: {
		title: 'Es-tu concerné·e par une de ces situations ?',
		help: 'Rien à signaler : continue.'
	},
	'dos-alerte': {
		title: 'As-tu un de ces signes avec ton mal de dos ou de cou ?',
		help: 'Perte de force dans un bras ou une jambe, engourdissement entre les jambes, difficulté nouvelle à uriner ou à te retenir, fièvre, ou douleur la nuit qui s’aggrave.'
	},
	'hypertension-stable': {
		title: 'Ta tension est-elle bien contrôlée ?',
		help: 'Sous 140/90 au repos, avec ou sans traitement. Si tu ne sais pas, réponds non.'
	},
	'asthme-controle': {
		title: 'Ton asthme est-il bien contrôlé ?',
		help: 'Peu de gêne dans la semaine et pas de crise récente. Si tu ne sais pas, réponds non.'
	},
	'diabete-hypo': {
		title: 'Ton traitement peut-il provoquer des hypoglycémies ?',
		help: 'C’est le cas de l’insuline et de certains comprimés. Si tu ne sais pas, réponds oui.'
	},
	'diabete-complication': {
		title: 'As-tu une complication du diabète ?',
		help: 'Aux yeux, aux reins, aux nerfs, ou une plaie au pied.'
	},
	'arthrose-poussee': {
		title: 'Une articulation est-elle gonflée ou chaude en ce moment ?',
		help: 'C’est le signe d’une poussée d’arthrose.'
	},
	'osteoporose-fracture': {
		title: 'As-tu déjà eu une fracture liée à l’ostéoporose ?',
		help: 'Une vertèbre tassée, ou plusieurs fractures après un choc léger.'
	},
	'grossesse-semaine': {
		title: 'À combien de semaines de grossesse es-tu ?',
		help: 'En semaines d’aménorrhée, comme sur tes comptes rendus. Le compte avancera tout seul.'
	},
	'accouchement-date': { title: 'Quand as-tu accouché ?' },
	cesarienne: { title: 'Était-ce une césarienne ?' },
	perinee: {
		title: 'As-tu terminé ta rééducation du périnée ?',
		help: 'Sauts et course ne reprennent qu’après.'
	},
	chute: { title: 'Es-tu tombé·e au cours des 12 derniers mois ?' },
	accord: {
		title: 'Il te faut l’accord d’un médecin',
		help: 'D’après tes réponses, un professionnel de santé doit donner son avis avant de commencer.'
	},
	bilan: { title: 'Ton profil est prêt' }
};

/** Textes du questionnaire. */
export const frQuestions = {
	questions,
	form: {
		title: 'Ton profil',
		progress: (step: number, total: number) => `Étape ${step} sur ${total}`,
		start: 'C’est parti',
		next: 'Continuer',
		back: 'Retour',
		save: 'Enregistrer',
		finish: 'Terminer',
		cancel: 'Annuler',
		yes: 'Oui',
		no: 'Non',
		introLead: 'On construit ton profil ensemble, étape par étape. Compte environ 3 minutes.',
		introLocal: 'Tes réponses restent sur cet appareil. Personne d’autre ne les voit.',
		introMedical:
			'Cette application ne remplace pas un avis médical. Arrête-toi en cas de douleur. Pour une douleur dans la poitrine ou un malaise, appelle le 15 ou le 112.',
		name: 'Prénom ou surnom',
		month: 'Mois',
		year: 'Année',
		height: (unit: string) => `Taille (${unit})`,
		feet: 'Pieds',
		inches: 'Pouces',
		weight: (unit: string) => `Poids (${unit}), facultatif`,
		range: (min: string, max: string) => `Entre ${min} et ${max}`,
		legs: 'Jambes',
		legsHint: 'Assis·e contre un mur, jambes longues : tes genoux dépassent nettement.',
		arms: 'Bras',
		armsHint: 'Bras écartés, bras longs : ton envergure dépasse ta taille.',
		sessions: 'Séances par semaine',
		minutes: 'Durée d’une séance',
		minutesValue: (value: number) => `${value} min`,
		days: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
		dayNames: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'],
		youngEquipment:
			'Avant 16 ans, on travaille au poids du corps et avec des élastiques. Les charges viendront plus tard, avec un adulte compétent.',
		weeks: 'Semaines d’aménorrhée',
		birthDate: 'Date de l’accouchement',
		clearanceFor: 'Réponses concernées',
		clearance: 'J’ai l’accord d’un médecin ou d’une sage-femme pour faire du sport',
		clearanceLater:
			'Pas encore ? Tu peux terminer sans cocher. Ton profil sera gardé, et les exercices s’ouvriront dès que tu auras confirmé cet accord.',
		readyText: 'Voici ce que l’application retient pour te proposer des exercices sûrs.',
		missing: 'Réponds à cette question pour continuer.',
		invalid: 'Vérifie la valeur saisie.',
		body: 'Silhouette choisie',
		joints: 'Articulations cochées sur la silhouette, vue de dos',
		whichSide: 'de quel côté ?',
		sideText: 'Montre de quel côté tu as mal : les exercices qui se font de l’autre côté restent possibles.',
		noAid: 'Aucune aide',
		saveError: 'Le profil n’a pas pu être enregistré. Vérifie l’espace libre, puis réessaie.'
	}
};
export type QuestionMessages = typeof frQuestions;
