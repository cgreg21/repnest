import type { Messages } from './fr.ts';

export const en: Messages = {
	app: { name: 'RepNest' },
	colon: ':',
	decimal: '.',
	portrait: { title: 'Turn your phone upright', text: 'RepNest works in portrait mode. Nothing is lost.' },
	nav: {
		label: 'Main navigation',
		today: 'Today',
		program: 'Program',
		exercises: 'Exercises',
		progress: 'Progress',
		profile: 'Profile and settings',
		back: 'Back'
	},
	home: { hello: (name) => `Hi ${name}`, plan: 'Your training limits' },
	leave: 'Press Back once more to exit.',
	update: { ready: 'A new version is ready.', apply: 'Update', later: 'Later' },
	offline: { ready: 'The app is ready to work offline.', ok: 'Got it' },
	error: {
		notFound: 'This page does not exist.',
		generic: 'This page could not be displayed.',
		home: 'Back to home'
	}
};
