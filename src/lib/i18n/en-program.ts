import type { Hold } from '../engine/load.ts';
import type { Pattern } from '../data/types.ts';
import type { Item, Rating } from '../engine/program-types.ts';
import type { ProgramMessages } from './fr-program.ts';

const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;
/** « 45 s », « 1 min 30 », avec des espaces insécables, comme en français. */
const duration = (seconds: number) => {
	const minutes = Math.floor(seconds / 60);
	const rest = Math.round(seconds % 60);
	if (minutes === 0) return `${rest}\u00a0s`;
	return rest === 0 ? `${minutes}\u00a0min` : `${minutes}\u00a0min\u00a0${String(rest).padStart(2, '0')}`;
};
const between = ([min, max]: Item['amount']) => (min === max ? `${min}` : `${min} to ${max}`);
const time = (item: Item) => (item.amount[0] === item.amount[1] ? duration(item.amount[0]) : `${between(item.amount)} s`);
const patterns: Record<Pattern, string> = {
	pousser: 'push',
	tirer: 'pull',
	squat: 'squat',
	charniere: 'hip hinge',
	fente: 'lunge',
	gainage: 'core',
	rotation: 'rotation',
	porter: 'carry',
	isolation: 'isolation',
	cardio: 'cardio',
	mobilite: 'mobility',
	equilibre: 'balance'
};
const ratings: Record<Rating, string> = { facile: 'Easy', bien: 'Good', dur: 'Too hard' };
const holds: Record<Hold, (load: string) => string> = {
	un: (load) => `one ${load} dumbbell`,
	deux: (load) => `two dumbbells, ${load} each`,
	kettlebell: (load) => `one ${load} kettlebell`,
	barre: (load) => `${load} in total, bar included`,
	machine: (load) => `${load} on the machine`,
	sac: (load) => `a ${load} backpack`,
	bouteille: (load) => `one full bottle, about ${load}`,
	bouteilles: (load) => `two full bottles, about ${load} each`,
	bidon: (load) => `a jug filled to about ${load}`,
	cabas: (load) => `two shopping bags, ${load} each`,
	boudin: (load) => `a sandbag of ${load}`,
	chevilleres: (load) => `about ${load} at the ankle`,
	enrouleur: (load) => `a bottle of about ${load} on the cord`
};
const steps: ProgramMessages['set']['step'] = (step, amount, load) =>
	({
		debut: `First time: aim for ${amount}.`,
		allege: `Light week: stay at ${amount}.`,
		maintien: `Do the same again: aim for ${amount}.`,
		repetitions: `A little more than last time: aim for ${amount}.`,
		charge: `Increase the weight${load ? `: ${load}` : ' by one step'}, and start again at ${amount}.`,
		variante: 'You have mastered this exercise: move on to a harder variation.',
		baisse: `Ease off a little${load ? `: ${load}` : ''}, and aim for ${amount}.`,
		'plus-facile': 'Choose an easier variation, then come back to this one.'
	})[step];

export const enProgram: ProgramMessages = {
	phases: {
		adaptation: { name: 'Adaptation', text: 'You learn the movements, with few sets and plenty of margin.' },
		construction: { name: 'Building', text: 'The number of sets goes up little by little.' },
		intensification: { name: 'Intensification', text: 'Sets get harder, without ever going to failure.' },
		consolidation: { name: 'Consolidation', text: 'Two sets of exercises alternate for variety and to keep your progress.' }
	},
	efforts: {
		leger: { name: 'Light', text: 'You could sing.' },
		modere: { name: 'Moderate', text: 'You can talk, but not sing.' },
		soutenu: { name: 'Hard', text: 'You can only say a few words.' }
	},
	ratings,
	refusals: { passe: 'Day already past', occupe: 'Already a session', recuperation: 'Less than 48 h of recovery' },
	duration,
	create: {
		text: 'A program built from your answers, which adapts if they change.',
		frame: (sessions, minutes) => `${sessions} sessions per week, ${minutes} min each`,
		start: 'When do you want to start?',
		today: 'Today',
		tomorrow: 'Tomorrow',
		monday: 'Monday',
		button: 'Create my program',
		busy: 'Working it out…',
		weeks: (from, to) => `Weeks ${from} to ${to}`
	},
	week: (index) => `Week ${index}`,
	weekOf: (index) => `Week ${index} of 26`,
	weeks: 'Choose a week',
	before: 'Previous week',
	after: 'Next week',
	current: 'current week',
	lightText: 'About 40% fewer sets, to recover.',
	testText: 'Three simple measurements to track your progress, without maximal weights.',
	doneCount: (done, total) => `${done} of ${plural(total, 'session')} done`,
	noSession: 'No session this week.',
	legend: 'Bar: light week. Dot: check-up.',
	adapted: 'Your program follows your new answers. Sessions already done have not changed.',
	ok: 'Got it',
	notices: {
		title: 'Good to know',
		materiel: (pattern) => `No “${patterns[pattern]}” exercise with your equipment and your place.`,
		sante: (pattern) => `No “${patterns[pattern]}” exercise: your health situation rules them out.`,
		courte: 'Some sessions are shorter than planned: there are too few suitable exercises. Add equipment or a place to your profile.',
		equilibre: 'From age 65, the WHO recommends balance work at least 3 times a week. Add a mini-session on another day: it always includes some.',
		'bilan-partiel': 'The check-up is incomplete: part of it does not suit your situation.',
		pause: 'The program stops before the end: your health answers will need updating.'
	},
	restart: 'Start over from week 1',
	restartTitle: 'Start the program over?',
	restartText: 'A new program starts today. What you have already done stays in your history.',
	cancel: 'Cancel',
	session: {
		unknown: 'This session does not exist.',
		doneOn: (day, rating) => `Done on ${day}. How it felt: ${rating.toLowerCase()}.`,
		undo: 'Undo',
		tests: 'Check-up',
		warmup: 'Warm-up',
		count: (count) => plural(count, 'exercise'),
		balance: 'Balance',
		balanceText: 'Keep a solid support within reach. If you wobble, hold on or put your foot down.',
		main: 'Workout',
		cooldown: 'Cool-down',
		move: 'Move',
		moveTitle: 'Choose another day',
		moveText: 'Leave 48 h between two sessions that work the same muscles.',
		noDay: 'No nearby day leaves enough recovery. If you cannot do it, skip this session.',
		close: 'Close',
		swap: 'Replace',
		swapTitle: (name) => `Replace “${name}”`,
		swapText: 'The change applies to all upcoming sessions.',
		noSwap: 'No other suitable exercise with your equipment.',
		details: 'Set details',
		see: 'See the exercise',
		finishText: 'Sets are recorded as planned. Say how it felt: the rest will take it into account.',
		short: 'Shorter session than planned: there are too few suitable exercises.',
		guide: 'How to read a set',
		guideText: [
			'Stay within the range shown. When you reach the top on every set, the exercise gets harder.',
			'Keep reps in reserve: stop before failure.',
			'Pain is not normal effort: stop the exercise.'
		]
	},
	pace: {
		title: 'Tempo',
		phases: { retiens: 'Resist', pause: 'Pause', pousse: 'Push', tire: 'Pull', effort: 'Effort' },
		seconds: (time) => `${time} s`,
		hint: 'Resist: slow the movement down, no momentum.',
		tenu: 'Hold the position and keep breathing.',
		lent: 'Slowly: about 2 seconds out, 2 seconds back.',
		vif: 'Brisk, but always under control.',
		regulier: 'At a steady speed from start to finish.'
	},
	set: {
		title: 'Your set',
		from: (when) => `Planned ${when}`,
		advice: 'Recommended amount for you this week.',
		sets: 'Sets',
		reps: 'Reps',
		time: 'Duration',
		rest: 'Rest',
		line: (item) =>
			item.most
				? item.unit === 'secondes' && item.amount[0] === item.amount[1]
					? `As many reps as possible in ${duration(item.amount[1])}`
					: 'One set, as many as possible'
				: `${item.sets > 1 ? `${item.sets} × ` : ''}${item.unit === 'reps' ? `${between(item.amount)} reps` : time(item)}`,
		amount: (item) => (item.unit === 'reps' ? between(item.amount) : time(item)),
		perSide: 'per side',
		onlySide: { gauche: 'left side only', droite: 'right side only' },
		most: 'As many as possible',
		tempo: 'Tempo',
		tempoText: ([down, pause, up]) => `${down} s to return, ${pause > 0 ? `${pause} s pause, ` : 'no pause, '}${up} s of effort`,
		reserve: 'Reserve',
		reserveText: (reps) => `Stop when you could still do ${reps} more.`,
		reserveTime: 'Stop as soon as your position slips.',
		load: 'Weight',
		loadFind: (reps, reserve) => `Choose a weight you could lift ${reps + reserve} times, no more.`,
		loadStart: (hold, load) => `To start: ${holds[hold](load)}.`,
		loadCheck: (reps) => `This is a cautious estimate. The right weight is one you could lift ${reps} times, no more.`,
		loadCarry: 'This is a cautious estimate: go lighter if your back does not stay straight.',
		loadMachine: 'Machines vary a lot: try one step lighter first.',
		loadLight: 'Too light? Do more reps, or switch to a filled backpack.',
		loadRough: 'With your weight in your profile, the estimate would be more accurate.',
		loadUse: (load) => `Use ${load}`,
		loadLast: (load) => `Same as last time: ${load}.`,
		loadNew: (load) => `Move up to ${load}.`,
		loadRamp: 'About half of your working weight.',
		band: 'Band',
		bandText: 'Use a band that makes the last 3 reps hard.',
		effort: 'Effort',
		ramp: 'Warm-up set',
		last: 'Last time',
		lastText: (sets, amount, rating) => `${sets} × ${amount}, ${ratings[rating].toLowerCase()}`,
		first: 'First time',
		target: 'Target',
		step: steps,
		repsValue: (count) => plural(count, 'rep')
	}
};
