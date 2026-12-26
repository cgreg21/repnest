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
	mobilite: { label: 'Souplesse et posture', hint: 'Bouger plus librement, moins de raideurs' }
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
	rameur: 'Rameur',
	elliptique: 'Vélo elliptique',
	batons: 'Bâtons de marche',
	chien: 'Un chien',
	partenaire: 'Un partenaire'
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
	'post-partum': 'Accouchement il y a moins d’un an',
	canne: 'Canne',
	deambulateur: 'Déambulateur',
	bequilles: 'Béquilles',
	fauteuil: 'Fauteuil roulant',
	'un-bras': 'Un seul bras valide',
	'amputation-jambe': 'Amputation d’une jambe',
	hemiplegie: 'Un côté faible ou paralysé (hémiplégie)'
};

export const frProfile = {
	phases,
	sexes,
	builds,
	proportions,
	levels,
	goals,
	places,
	equipment,
	conditions,
	sides: { gauche: 'Gauche', droite: 'Droite', deux: 'Les deux' },
	sided: (joint: string, side: 'gauche' | 'droite') => `${joint} (${side === 'gauche' ? 'gauche' : 'droite'})`,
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
	catalog: { young: 'Pas avant l’âge prévu pour cet exercice.' },
	display: {
		title: 'Affichage',
		names: { simple: 'Simple', avance: 'Avancé' },
		texts: {
			simple: 'L’essentiel pour t’entraîner. Les consignes de santé restent toujours affichées.',
			avance: 'Tout : les 26 semaines, les filtres, le détail des séries, les courbes et les bilans.'
		},
		change: 'Passer en affichage avancé',
		program: 'Les 26 semaines d’un coup d’œil, les phases et le nouveau départ sont dans l’affichage avancé.',
		exercises: 'Les filtres et les exercices pour un autre matériel sont dans l’affichage avancé.',
		exercise: 'La carte des muscles, les variantes et les exercices de remplacement sont dans l’affichage avancé.',
		progress: 'Le volume, la courbe de chaque exercice et les bilans sont dans l’affichage avancé.'
	},
	settings: {
		title: 'Profil et réglages',
		heading: 'Réglages',
		language: 'Langue',
		languageAuto: 'Auto',
		theme: 'Thème',
		themeAuto: 'Auto',
		themeLight: 'Clair',
		themeDark: 'Sombre',
		sound: 'Sons des minuteurs',
		vibration: 'Vibrations',
		units: 'Mesures',
		unitNames: { metrique: 'kg et cm', imperial: 'Livres et pouces' },
		voice: 'Consignes lues à voix haute',
		voiceText: 'L’exercice, la série et le repos sont annoncés pendant la séance, avec la voix du téléphone et sans internet.',
		voiceNone: 'Aucune voix dans cette langue n’est installée sur ce téléphone. Ajoute-en une dans ses réglages de synthèse vocale.',
		contrast: 'Contraste renforcé',
		contrastText: 'Fond uni, textes et contours plus marqués.',
		large: 'Gros chiffres',
		largeText: 'Le minuteur et les répétitions s’affichent en très grand pendant la séance.',
		data: 'Données'
	},
	install: {
		title: 'Installer l’application',
		why: 'Elle s’ouvrira en plein écran et tes données seront mieux conservées.',
		button: 'Installer',
		ios: 'Sur iPhone ou iPad : touche Partager, puis « Sur l’écran d’accueil ».',
		android: 'Sur Android : ouvre le menu du navigateur, puis « Installer l’application ».',
		done: 'L’application est installée.'
	},
	medical: {
		title: 'Avertissement santé',
		text: 'Cette application ne remplace pas un avis médical. Arrête-toi en cas de douleur. Pour une douleur dans la poitrine ou un malaise, appelle le 15 ou le 112.'
	}
};
export type ProfileMessages = typeof frProfile;
