import type { DailyMessages } from './fr-daily.ts';

const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;

export const enDaily: DailyMessages = {
	idle: {
		none: 'No session in progress.',
		open: 'Start the session',
		resume: 'Resume the session',
		resumeTitle: 'Session in progress',
		resumeText: (item, total) => `Exercise ${item} of ${total}`,
		left: (minutes) => `about ${minutes} min left`,
		busy: 'Another session is in progress. Finish it first.',
		offline: 'Done without the app?'
	},
	daily: {
		title: 'Mini-session of the day',
		text: 'A few minutes to move, even on a rest day.',
		why: 'At work, get up as often as you can: the French health agency Anses advises walking 5 minutes every 30 minutes.',
		place: 'Where are you?',
		places: {
			maison: { name: 'Home', text: 'No equipment and no noise.' },
			travail: { name: 'Work', text: 'Seated or standing by your desk, in everyday clothes.' }
		},
		time: 'How much time?',
		minutes: (count) => `${count} min`,
		start: 'Start',
		other: 'Another suggestion',
		open: 'Choose my mini-session',
		done: 'Already done today. You can do another one.',
		none: 'No discreet exercise suits your situation. Try the other place.',
		listLabel: 'Exercises in the mini-session'
	},
	yoga: {
		title: 'Guided sessions',
		text: 'Yoga, flexibility, strength and cardio, ready to follow, from 10 to 30 minutes.',
		open: 'Choose a session'
	},
	week: {
		title: 'Your week',
		sessions: (done, total) => `${done} of ${plural(total, 'session')}`,
		streak: (days) => `${plural(days, 'active day')} in a row`,
		active: 'active',
		days: ['M', 'T', 'W', 'T', 'F', 'S', 'S']
	}
};
