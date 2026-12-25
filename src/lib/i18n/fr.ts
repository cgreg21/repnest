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
	home: { hello: (name: string) => `Salut ${name}`, plan: 'Ton cadre d’entraînement' },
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
	}
};

export type Messages = typeof fr;
