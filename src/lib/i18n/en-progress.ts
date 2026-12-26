import type { ProgressMessages } from './fr-progress.ts';

const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;
const number = (value: number) => String(Math.round(value * 10) / 10);

export const enProgress: ProgressMessages = {
	number,
	empty: 'Your progress will show here from your first session or mini-session.',
	emptyAction: 'See my day',
	level: (level) => `Level ${level}`,
	points: (points, to) => `${points} of ${to} points`,
	levelText: 'A session earns 10 points, a mini-session 3. A rest day never takes any away.',
	totals: { sessions: 'Sessions', minis: 'Mini-sessions', hours: 'Hours' },
	muscles: {
		title: 'Muscles worked',
		text: 'Over the last 7 days, in sets.',
		none: 'Nothing in the last 7 days. Rest counts too.',
		front: 'Muscles worked, front view',
		back: 'Muscles worked, back view',
		legend: 'Bright: main muscle. Dark: helping muscle.'
	},
	range: 'Period',
	ranges: { 13: '3 months', 26: '6 months' },
	weekOf: (day) => `Week of ${day}`,
	thisWeek: 'This week',
	review: {
		span: (from, to) => `${from} to ${to}`,
		done: (count) => (count === 1 ? 'session done' : 'sessions done'),
		time: 'of training',
		minis: (count) => `plus ${plural(count, 'mini-session')}`
	},
	regularity: 'Consistency',
	activeDays: (count) => plural(Math.round(count), 'active day'),
	volume: 'Volume',
	volumeBy: 'How volume is measured',
	sets: 'Sets',
	minutes: 'Minutes',
	setsValue: (count) => `${plural(Math.round(count), 'strength set')}`,
	minutesValue: (count) => `${plural(Math.round(count), 'minute')} of activity`,
	numbers: 'See the numbers',
	week: 'Week',
	date: 'Date',
	value: 'Value',
	exercise: {
		title: 'Progress by exercise',
		last: 'Last time',
		curve: 'The whole chart',
		recent: (name) => `Latest times, ${name}`,
		choose: 'Exercise',
		none: 'The chart appears once an exercise has been done twice with the app.',
		reps: (value) => plural(Math.round(value), 'rep'),
		since: (first) => `At the start: ${first}`,
		chart: (name) => `Progress, ${name}`
	},
	records: {
		title: 'Records',
		none: 'Your first record will come when you beat your first time.',
		before: (value) => `Before: ${value}`,
		more: (count) => `See ${plural(count, 'more record')}`
	},
	tests: {
		title: 'Check-ups',
		text: 'Measured in weeks 1, 13 and 26, always with some margin.',
		none: 'The results of your first check-up will show here.',
		change: (value) => `${value} since the first`,
		same: 'Same as the first'
	},
	best: ({ amount, load }, unit, duration) => {
		const value = unit === 'reps' ? plural(amount, 'rep') : duration(amount);
		return load ? `${unit === 'reps' ? `${amount} ×` : `${value},`} ${load}` : value;
	}
};
