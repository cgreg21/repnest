import type { HomeMessages } from './fr-home.ts';

export const enHome: HomeMessages = {
	focuses: { corps: 'Full body', haut: 'Upper body', bas: 'Lower body', cardio: 'Cardio', mobilite: 'Flexibility' },
	absences: {
		decaler: {
			title: 'Pick up where you left off',
			text: (days) => `${days} days without a session. Push the rest back: you lose nothing.`,
			action: 'Push the rest back'
		},
		alleger: {
			title: 'Easing back in',
			text: (days) => `${days} days without a session. The rest is pushed back, with a lighter first week.`,
			action: 'Restart lighter'
		},
		recommencer: {
			title: 'Fresh start?',
			text: (days) => `${days} days without a session. Starting over is often safer. Your history is kept.`,
			action: 'Start the program over'
		}
	},
	program: 'Program',
	create: 'Your 26 weeks',
	light: 'Light',
	test: 'Check-up',
	minutes: (minutes) => `${minutes} min`,
	exercises: (count) => `${count} exercise${count === 1 ? '' : 's'}`,
	done: 'Done',
	missed: 'Missed',
	today: {
		planned: 'In your program',
		short: 'Short sessions',
		span: (min, max) => `${min} to ${max} min`,
		session: 'Today’s session',
		next: 'Next session',
		missed: 'Session to catch up on',
		done: 'Today’s session is done. Well done!',
		open: 'See the session',
		none: 'Your 26-week program is ready to be created.',
		create: 'Create my program',
		over: 'Program complete. You can start a new one.',
		custom: { title: 'My sessions', text: 'Build your own session with the exercises you like.', open: 'See my sessions' }
	}
};
