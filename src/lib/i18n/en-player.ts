import type { PlayerMessages } from './fr-player.ts';

const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;

export const enPlayer: PlayerMessages = {
	parts: { warmup: 'Warm-up', balance: 'Balance', tests: 'Check-up', main: 'Workout', cooldown: 'Cool-down' },
	title: 'Session',
	mini: 'Mini-session',
	quit: 'Exit',
	quitHint: 'The session stays saved. You can resume it later.',
	stop: 'Finish',
	set: (set, total) => `Set ${set} of ${total}`,
	side: (side) => (side === 1 ? 'First side' : 'Other side'),
	ramp: 'Warm-up set',
	exercise: (index, total) => `Exercise ${index} of ${total}`,
	reps: (count) => plural(count, 'rep'),
	perSide: 'per side',
	most: 'As many as possible',
	mostReps: 'Stop when you could still do 2 more, or as soon as your form slips.',
	mostTime: 'Stop as soon as your position slips.',
	mostMinute: 'Count your reps for one minute.',
	begin: 'Start',
	done: 'Set done',
	finished: 'I’m done',
	stopTime: 'Stop',
	ready: 'Get ready',
	work: 'Go',
	hold: 'Pause',
	resume: 'Resume',
	skip: 'Skip',
	rest: 'Rest',
	settle: 'Get into position',
	breathe: 'Hold and breathe',
	switchSide: 'Switch sides',
	more: '+ 15 s',
	next: 'Continue',
	after: 'Next',
	how: 'How to do it',
	timer: (seconds) => `Time: ${seconds}`,
	madeReps: 'Reps',
	madeRepsDone: 'Reps done',
	count: 'How many reps?',
	save: 'Save',
	load: 'Weight in kg',
	noLoad: 'Free',
	less: (label) => `${label}: less`,
	plus: (label) => `${label}: more`,
	pain: {
		button: 'It hurts',
		title: 'What is happening?',
		urgent: 'Urgent',
		urgentText: 'Any of these signs: stop everything.',
		pregnancy: 'Another pregnancy warning sign',
		where: 'I have pain somewhere',
		whereText: 'Stop this movement and show where it hurts.',
		other: 'A muscle or something else',
		cancel: 'I’m fine, keep going',
		nextTitle: 'Let’s switch exercise',
		nextText: 'These exercises spare that area. Stop if the pain comes back.',
		none: 'No safe exercise can replace this one. Better to skip it or stop here.',
		skip: 'Move on',
		skipText: 'Anything that works that area is removed.',
		end: 'End the session',
		back: 'Back'
	},
	alarm: {
		alarms: {
			poitrine: 'Pain or pressure in the chest',
			malaise: 'Feeling faint, dizziness or palpitations',
			souffle: 'Unusual breathlessness that does not go away'
		},
		title: 'Stop now',
		steps: [
			'Sit or lie down, and do not stay alone.',
			'Call the emergency number for where you are right away and describe what you feel.',
			'Do not start exercising again, even if it passes.'
		],
		calls: [
			{ number: '112', label: 'Call 112 (Europe)' },
			{ number: '911', label: 'Call 911 (US, Canada)' }
		],
		other: { text: 'UK: 999. Australia: 000. New Zealand: 111. Elsewhere: call your local emergency number.' },
		blocked: 'Sessions are blocked until a doctor clears you.',
		close: 'Close the session',
		mistake: 'It was a mistake',
		pregnancyTitle: 'Stop your session',
		pregnancySigns: [
			'Bleeding or fluid loss',
			'Regular, painful contractions',
			'Headache, dizziness',
			'Weakness that affects your balance',
			'Pain or swelling in a calf'
		],
		pregnancySteps: [
			'Contact your maternity unit, midwife or doctor without delay.',
			'If you have chest pain, feel faint or are bleeding heavily, call 112, 911 or your local emergency number.'
		]
	},
	end: {
		title: 'Session complete',
		mini: 'Mini-session done',
		stats: (done, total) => `${done} of ${plural(total, 'set')}`,
		sets: 'Sets done',
		poses: 'Poses done',
		minutes: 'Minutes',
		how: 'How was it?',
		howText: 'Your next session will take it into account.',
		save: 'Save',
		empty: 'No set done: nothing will be saved.',
		leave: 'Exit the session',
		goOn: 'Continue the session',
		painTitle: 'After the pain',
		painText: 'If it lasts or comes back, talk to a doctor or a physical therapist.',
		painProfile: 'Add this area to my health profile',
		swap: (from, to) => `Also replace “${from}” with “${to}” in future sessions`,
		swapped: 'Replaced in future sessions.'
	},
	amount: ({ item, goal }, duration) => (item.unit === 'reps' ? plural(goal, 'rep') : duration(goal))
};
