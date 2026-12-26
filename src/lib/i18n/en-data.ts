import type { DataMessages } from './fr-data.ts';

const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;

export const enData: DataMessages = {
	palette: 'Colors',
	paletteText: 'The figures change too.',
	palettes: { turquoise: 'Turquoise', bleu: 'Blue', indigo: 'Indigo', violet: 'Purple', fuchsia: 'Fuchsia', rose: 'Pink', cerise: 'Cherry', cuivre: 'Copper', orange: 'Orange', jaune: 'Yellow', citron: 'Lime', vert: 'Green', menthe: 'Mint', argent: 'Silver' },
	preview: 'Color preview on a figure',
	dataLocal: 'Everything stays on this device. Clearing the browser data also deletes your history.',
	persisted: 'Protected storage: the browser will not clear it on its own.',
	notPersisted: 'Unprotected storage: the browser may clear it if space runs low.',
	persist: 'Protect storage',
	persistRefused: 'The browser refused for now. Install the app, then try again.',
	refusals: {
		autre: 'This file is not a RepNest backup.',
		recente: 'This backup comes from a newer version. Update the app, then try again.',
		abimee: 'This file is incomplete or has been changed. Try another backup.'
	},
	backup: 'Backup',
	text: 'A file with your profiles, your program and your history. It is the only way to get everything back if the browser data is cleared.',
	private: 'It contains your health answers and is not encrypted: keep it somewhere private.',
	last: (day) => `Last backup: ${day}.`,
	never: 'No backup yet.',
	save: 'Back up',
	saved: 'Backup file created.',
	failed: 'The backup could not be created. Try again.',
	restore: 'Restore a file',
	restoreTitle: 'Replace your data?',
	restoreFrom: (day) => `Backup of ${day}:`,
	contents: (profiles, sessions, minis) => [
		plural(profiles, 'profile'),
		plural(sessions, 'session done', 'sessions done'),
		plural(minis, 'mini-session')
	],
	restoreText: 'Everything on this phone will be replaced. What you have done since this backup will be lost.',
	saveFirst: 'Back up first',
	replace: 'Replace',
	restoreFailed: 'The restore failed. Your data has not changed.',
	cancel: 'Cancel',
	close: 'Close',
	erase: 'Erase everything',
	eraseTitle: 'Erase the whole app?',
	eraseText: 'All profiles, programs and history on this phone will be deleted. Without a backup, this is permanent.',
	reminder: {
		title: 'Remember to back up',
		text: 'Your history exists only on this phone. One file a month is enough to lose nothing.',
		later: 'Later'
	},
	calendar: {
		open: 'Add to my calendar',
		title: 'Your sessions in your calendar',
		text: 'The app cannot send you a reminder when it is closed. Your calendar can.',
		period: 'Period',
		month: '4 weeks',
		all: 'All',
		time: 'Session time',
		reminder: 'Reminder',
		reminders: { none: 'None', short: '30 min before', long: '2 h before' },
		event: 'Workout',
		private: 'It contains only the title “Workout”, the date and the duration.',
		again: 'If you move a session, add them again.',
		create: (count) => `Create the file (${plural(count, 'session')})`,
		created: 'File created. Open it to add your sessions.',
		none: 'No upcoming session in this period.'
	}
};
