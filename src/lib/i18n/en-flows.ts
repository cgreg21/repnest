import type { FlowsMessages } from './fr-flows.ts';

const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;

export const enFlows: FlowsMessages = {
	names: {
		reveil: { name: 'Gentle wake-up', text: 'Slow movements, then a few stretches.' },
		'yoga-debout': { name: 'Standing yoga', text: 'Poses that tone your legs, then you let go.' },
		'yoga-complet': { name: 'Full yoga', text: 'The whole body, with relaxation to finish.' },
		dos: { name: 'Easy on the back', text: 'Your back rounds, turns and rests.' },
		hanches: { name: 'Hips and legs', text: 'Hips, thighs and calves.' },
		souplesse: { name: 'Full flexibility', text: 'The whole body, from shoulders to ankles.' },
		soir: { name: 'Evening wind-down', text: 'Calm poses, without forcing.' },
		'yoga-chaise': { name: 'Seated yoga', text: 'On a chair or in your wheelchair.' },
		epaules: { name: 'Shoulders and neck', text: 'To release your upper body.' },
		abdos: { name: 'Abs', text: 'Belly, waist and lower back, without straining your neck.' },
		'jambes-fessiers': { name: 'Legs and glutes', text: 'Thighs, glutes and calves.' },
		'haut-du-corps': { name: 'Upper body', text: 'Arms, chest, shoulders and back.' },
		'corps-entier': { name: 'Full body', text: 'One exercise for each major muscle group.' },
		'renfo-assis': { name: 'Seated strength', text: 'Arms, belly and legs, on a chair or in your wheelchair.' },
		'a-deux': { name: 'In pairs', text: 'Face-to-face exercises, to move together.' },
		'cardio-doux': { name: 'No-jump cardio', text: 'Your breathing speeds up, one foot always stays on the floor.' },
		'cardio-assis': { name: 'Seated cardio', text: 'Your arms raise your breathing, without standing up.' },
	'yoga-matin': { name: 'Morning yoga', text: 'Your back unrolls, then your legs wake up.' },
	'yoga-equilibre': { name: 'Balance yoga', text: 'One-leg poses, near a support.' },
	'jambes-souples': { name: 'Runner’s legs', text: 'Calves, thighs and hips, after a run or a walk.' },
	'poitrine-ouverte': { name: 'Shoulders and chest', text: 'To straighten up after a day spent leaning forward.' },
	'dos-assis': { name: 'Seated back and waist', text: 'Your back rounds, turns and stretches, without standing up.' },
	fessiers: { name: 'Glutes and thighs', text: 'All on the floor: glutes, outer and inner thighs.' },
	'gainage-debout': { name: 'Standing core', text: 'Belly, waist and lower back, without going to the floor.' },
	posture: { name: 'Strong back', text: 'Upper back, lower back and belly, to stand tall.' },
	stabilite: { name: 'Balance and stability', text: 'Near a solid support, for steadier ankles and hips.' },
	'buste-assis': { name: 'Seated back and core', text: 'Torso, waist and upper back, on a chair or in your wheelchair.' },
	'cardio-boxe': { name: 'Boxing cardio', text: 'Punches, side steps and kicks in the air.' },
	'cardio-tonique': { name: 'Leg cardio, no jumping', text: 'Knees, heels and squats: your legs work, quietly.' },
	'rythme-assis': { name: 'Seated rope and ski', text: 'Jump rope, skiing and swimming, without leaving your chair.' },
	'etirements-duo': { name: 'Partner stretching', text: 'Hold on, stretch and relax together.' }
	},
	positions: { debout: 'Standing', sol: 'On the floor', assis: 'Seated' },
	title: 'Guided sessions',
	lead: 'Choose a session: everything flows without touching the phone.',
	kinds: { yoga: 'Yoga', souplesse: 'Flexibility', renfo: 'Strength', cardio: 'Cardio' },
	unknown: 'This session does not suit your situation.',
	time: 'How much time?',
	minutes: (values) =>
		(values.length > 1 ? `${values.slice(0, -1).join(', ')} or ${values.at(-1)} min` : `${values[0]} min`).replaceAll(' ', '\u00a0'),
	poses: (count) => plural(count, 'pose'),
	exercises: (count) => plural(count, 'exercise'),
	start: 'Start',
	needs: 'You need',
	list: 'What is in the session',
	adapted: (replaced, removed) =>
		`Adapted to your health: ${[
			...(replaced ? [`${plural(replaced, 'exercise')} replaced`] : []),
			...(removed ? [replaced ? `${removed} removed` : `${plural(removed, 'exercise')} removed`] : [])
		].join(' and ')}.`,
	how: 'How it works',
	howText: [
		'Put your phone where you can see it. A sound announces each change.',
		'Stretch until you feel light tension, never pain.',
		'Breathe slowly, without holding your breath.',
		'Need more time? Tap “Pause”.'
	],
	howEffort: [
		'Put your phone where you can see it. A sound announces each change.',
		'Work at your own pace: you should be able to say a short sentence.',
		'Breathe out during the effort, and never hold your breath.',
		'Too hard? Slow down, or tap “Pause”. Stop if you feel pain.'
	]
};
