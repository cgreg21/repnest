import { profile } from './fr-profile.ts';

export const fr = {
	app: { name: 'RepNest' },
	portrait: { title: 'Redresse ton téléphone', text: 'RepNest s’utilise à la verticale. Rien n’est perdu.' },
	nav: {
		label: 'Navigation principale',
		today: 'Aujourd’hui',
		program: 'Programme',
		exercises: 'Exercices',
		progress: 'Progrès',
		profile: 'Profil'
	},
	profile,
	home: { hello: (name: string) => `Salut ${name}`, plan: 'Ton cadre d’entraînement' },
	settings: {
		title: 'Profil et réglages',
		heading: 'Réglages',
		theme: 'Thème',
		themeAuto: 'Auto',
		themeLight: 'Clair',
		themeDark: 'Sombre',
		sound: 'Sons des minuteurs',
		vibration: 'Vibrations',
		data: 'Données',
		dataLocal:
			'Tout reste sur cet appareil. Effacer les données du navigateur supprime aussi ton historique.',
		persisted: 'Stockage protégé : le navigateur ne l’effacera pas de lui-même.',
		notPersisted: 'Stockage non protégé : le navigateur peut l’effacer s’il manque de place.',
		persist: 'Protéger le stockage',
		persistRefused:
			'Le navigateur a refusé pour l’instant. Installe l’application, puis réessaie.'
	},
	install: {
		title: 'Installer l’application',
		why: 'Elle s’ouvrira en plein écran et tes données seront mieux conservées.',
		button: 'Installer',
		ios: 'Sur iPhone ou iPad : touche Partager, puis « Sur l’écran d’accueil ».',
		android: 'Sur Android : ouvre le menu du navigateur, puis « Installer l’application ».',
		done: 'L’application est installée.'
	},
	update: {
		ready: 'Une nouvelle version est prête.',
		apply: 'Mettre à jour',
		later: 'Plus tard'
	},
	offline: { ready: 'L’application est prête à fonctionner hors ligne.', ok: 'Compris' },
	error: {
		notFound: 'Cette page n’existe pas.',
		generic: 'Cette page n’a pas pu s’afficher.',
		home: 'Revenir à l’accueil'
	},
	medical: {
		title: 'Avertissement santé',
		text: 'Cette application ne remplace pas un avis médical. Arrête-toi en cas de douleur. Pour une douleur dans la poitrine ou un malaise, appelle le 15 ou le 112.'
	}
};

export type Messages = typeof fr;
