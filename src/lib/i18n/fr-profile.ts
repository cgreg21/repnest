import type { Advice, Block } from '#lib/engine/health.ts';
import type { Note } from '#lib/engine/health-rules.ts';
import type { Phase } from '#lib/engine/questionnaire.ts';
import type {
	Build,
	Condition,
	Equipment,
	Goal,
	Level,
	Place,
	Proportion,
	Sex
} from '#lib/engine/types.ts';

interface Option {
	label: string;
	hint?: string;
}
const phases: Record<Phase, string> = {
	toi: 'Toi',
	corps: 'Ton corps',
	objectif: 'Ton objectif',
	materiel: 'Ton matériel',
	sante: 'Ta santé'
};

const sexes: Record<Sex, string> = { femme: 'Femme', homme: 'Homme', neutre: 'Non précisé' };
const builds: Record<Build, Option> = {
	longiligne: { label: 'Longiligne', hint: 'Ossature fine, membres élancés' },
	intermediaire: { label: 'Intermédiaire', hint: 'Entre les deux, ou tu ne sais pas' },
	robuste: { label: 'Robuste', hint: 'Ossature large, carrure solide' }
};
const proportions: Record<'legs' | 'arms', Record<Proportion, string>> = {
	legs: { courtes: 'Courtes', moyennes: 'Moyennes', longues: 'Longues' },
	arms: { courtes: 'Courts', moyennes: 'Moyens', longues: 'Longs' }
};
const levels: Record<Level, Option> = {
	1: { label: 'Débutant', hint: 'Je commence ou je reprends après une longue pause' },
	2: { label: 'Intermédiaire', hint: 'Je m’entraîne régulièrement depuis plus de 6 mois' },
	3: { label: 'Avancé', hint: 'Je m’entraîne depuis plus de 2 ans et je maîtrise les mouvements' }
};
const goals: Record<Goal, Option> = {
	force: { label: 'Force', hint: 'Porter, pousser et tirer plus facilement' },
	muscle: { label: 'Prise de muscle', hint: 'Développer tes muscles' },
	endurance: { label: 'Endurance', hint: 'Tenir plus longtemps sans t’essouffler' },
	forme: { label: 'Remise en forme', hint: 'Un peu de tout, en douceur' },
	mobilite: { label: 'Mobilité et posture', hint: 'Bouger plus librement, moins de raideurs' }
};
const places: Record<Place, string> = {
	maison: 'Maison',
	salle: 'Salle de sport',
	travail: 'Travail',
	exterieur: 'Extérieur'
};
const equipment: Record<Equipment, string> = {
	tapis: 'Tapis de sol',
	elastiques: 'Élastiques',
	halteres: 'Haltères',
	kettlebell: 'Kettlebell',
	'barre-banc': 'Barre et banc',
	'barre-traction': 'Barre de traction',
	machines: 'Machines de salle',
	velo: 'Vélo',
	rameur: 'Rameur'
};
const conditions: Record<Condition, string> = {
	lombaires: 'Bas du dos',
	hernie: 'Hernie discale',
	cervicales: 'Cou (cervicales)',
	epaule: 'Épaule',
	coude: 'Coude',
	poignet: 'Poignet',
	hanche: 'Hanche',
	genou: 'Genou',
	cheville: 'Cheville',
	hypertension: 'Hypertension',
	asthme: 'Asthme',
	diabete: 'Diabète',
	surpoids: 'Surpoids important',
	arthrose: 'Arthrose',
	osteoporose: 'Ostéoporose',
	grossesse: 'Grossesse',
	'post-partum': 'Accouchement il y a moins d’un an'
};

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
	senior: 'Garde un appui stable à portée de main pour les exercices d’équilibre.',
	reprise: 'Suis d’abord les consignes de ton médecin : elles passent avant celles de l’application.'
};

const notes: Record<Note, string> = {
	'pas-pour-toi': 'Pas adapté à ta situation.',
	impact: 'Trop de chocs pour ta situation.',
	'sans-saut': 'Fais-le sans saut, un pied toujours au sol.',
	'dos-neutre': 'Garde le dos droit et penche-toi à partir des hanches.',
	'petit-mouvement': 'Réduis l’amplitude et reste dans la zone sans douleur.',
	'charge-legere': 'Prends une charge légère, que tu contrôles du début à la fin.',
	souffle: 'Souffle pendant l’effort, sans jamais bloquer ta respiration.',
	'effort-modere': 'Reste à un effort modéré : tu dois pouvoir parler.',
	'bras-bas': 'Ne monte pas les bras au-dessus de la zone sans douleur.',
	'coude-doux': 'Charge légère, sans verrouiller le coude.',
	'poignet-neutre': 'Garde le poignet dans l’axe de l’avant-bras.',
	'hanche-courte': 'Descends moins bas, sans pincement à la hanche.',
	'genou-court': 'Plie moins le genou.',
	coussin: 'Mets un coussin ou un tapis épais sous les genoux.',
	'cheville-courte': 'Réduis l’amplitude de la cheville.',
	'appui-proche': 'Fais-le à côté d’un mur ou d’une chaise stable.',
	court: 'Tiens moins longtemps, et respire en continu.',
	'cote-ou-assis': 'En cas de malaise sur le dos, passe sur le côté ou assis·e.',
	bouge: 'Ne reste pas immobile debout : marche entre les séries.',
	progressif: 'Échauffe-toi bien et augmente l’effort petit à petit.'
};

export const profile = {
	phases,
	sexes,
	builds,
	proportions,
	levels,
	goals,
	places,
	equipment,
	conditions,
	blocks,
	advice,
	notes,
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
	},
	manage: {
		cancel: 'Annuler',
		edit: 'Modifier',
		none: 'Aucun',
		notSaid: 'Non renseigné',
		age: (value: number) => `${value} ans`,
		sessions: (count: number, minutes: number) => `${count} séances de ${minutes} min par semaine`,
		others: 'Profils sur cet appareil',
		current: 'Actif',
		use: 'Utiliser',
		add: 'Ajouter un profil',
		create: 'Créer mon profil',
		remove: 'Supprimer ce profil',
		removeTitle: (name: string) => `Supprimer le profil de ${name} ?`,
		removeText: 'Ses réponses, son programme et son historique seront effacés de cet appareil. C’est définitif.',
		removeConfirm: 'Supprimer',
		healthNone: 'Rien à signaler',
		cleared: 'Accord médical confirmé'
	},
	catalog: { young: 'Pas avant l’âge prévu pour cet exercice.' }
};
