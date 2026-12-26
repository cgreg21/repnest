import type { ReferenceId } from '../data/sources.ts';
import type { SourcesMessages } from './fr-sources.ts';

/** Titre simple, et ce que la source apporte à l’application. */
const references: Record<ReferenceId, { title: string; text: string }> = {
	assis: {
		title: 'Sitting exercises',
		text: 'Simple movements to do on a chair. They guided the seated exercises in the app.'
	},
	epaules: {
		title: 'Shoulders in a wheelchair',
		text: 'A program to stretch and strengthen the shoulders, which work hard when you push a wheelchair.'
	},
	amputation: {
		title: 'Exercises after a leg amputation',
		text: 'A physiotherapy leaflet: keeping the hip flexible and strong, with or without a prosthesis.'
	},
	bras: {
		title: 'Rehabilitation after an arm amputation',
		text: 'Why to spare the working arm, which does everything, and strengthen the back and belly too.'
	},
	otago: {
		title: 'Otago balance program',
		text: 'A program to prevent falls: first with a support, then without. The app follows this progression.'
	},
	pompes: {
		title: 'Hand position in push-ups',
		text: 'Muscle measurements on 40 people: with hands close together, the chest and triceps work more than with hands wide.'
	},
	hanches: {
		title: 'Exercises for the glutes',
		text: 'A comparison of 18 exercises. It helped rank the clamshell, side planks and single-leg movements.'
	},
	abdos: {
		title: 'Common abdominal exercises',
		text: 'Muscle measurements of the belly and hips. The crunch works the abs hard.'
	},
	'crunch-inverse': {
		title: 'Traditional and less common ab exercises',
		text: 'Another comparison, including the reverse crunch and lesser-known movements.'
	},
	'bas-ventre': {
		title: 'Upper and lower abs',
		text: 'Studies disagree on this point, so the app does not promise to target the lower belly.'
	},
	'dos-menage': {
		title: 'Strengthening the core while sparing the back',
		text: 'The work of researcher Stuart McGill, behind the curl-up with hands under the back.'
	},
	visage: {
		title: 'Face pull',
		text: 'The exercise page, used to check the muscles: the back of the shoulders and the upper back.'
	},
	pullover: {
		title: 'Pullover',
		text: 'An overview of the movement: it works the chest more than the back.'
	},
	elliptique: {
		title: 'Joints on an elliptical trainer',
		text: 'Little impact, but the knees and the front of the thighs work more than when walking.'
	},
	etirements: {
		title: 'New guidance on stretching',
		text: 'A summary of an expert consensus: how long to hold, and how many times.'
	},
	'limites-etirements': {
		title: 'What stretching does not do',
		text: 'The same consensus advises against using it to prevent injuries or recover better. The app does not promise that.'
	},
	duo: {
		title: 'Bodyweight exercises in pairs',
		text: 'Plank with high five, wheelbarrow, leg raises, and the advice to choose someone of similar strength.'
	},
	'duo-force': {
		title: 'Strength training in pairs',
		text: 'The back-to-back wall sit, the plank with high five and the wheelbarrow.'
	},
	'etirement-aide': {
		title: 'Getting help to stretch',
		text: 'Keep talking during the stretch, and only go a few degrees further.'
	},
	nordique: {
		title: 'Nordic curl and injuries',
		text: 'In athletes, this exercise cut injuries to the back of the thigh by up to 51%.'
	},
	yoga: {
		title: 'Building a yoga session',
		text: 'The order of the poses: warm-up, standing, on the floor, then relaxation.'
	},
	force: {
		title: 'Strength training: how many sets and sessions',
		text: 'The most recent review: sessions per week, sets per muscle and reps kept in reserve.'
	},
	progression: {
		title: 'Increasing the weight',
		text: 'How much weight to add, and when.'
	},
	charges: {
		title: 'Starting weights',
		text: 'What volunteer lifters can lift, by sex, body weight and age. The app suggests less.'
	},
	repetitions: {
		title: 'From a maximum lift to a working set',
		text: 'The Epley formula, which estimates the weight to use for a given number of reps.'
	},
	repos: {
		title: 'Rest between sets',
		text: 'To build muscle, more than 60 seconds of rest is better; beyond 90, there is little visible gain.'
	},
	allegees: {
		title: 'Light weeks',
		text: 'Expert opinion on these easier weeks: how often, and how to cut back.'
	},
	arret: {
		title: 'Effects of a training break',
		text: 'What you lose in strength and muscle after a break. Useful for coming back well.'
	},
	oms: {
		title: 'Physical activity: the global recommendations',
		text: 'How much to move each week at every age, including for people with disabilities.'
	},
	marche: {
		title: 'Walking 5 minutes every 30 minutes',
		text: 'The advice shown with the mini-sessions, for anyone who sits for long periods.'
	},
	portee: {
		title: 'Seated balance test',
		text: 'A reliable test, but left out of the check-up: done alone, it can make you fall from the wheelchair.'
	},
	'has-guide': {
		title: 'Exercise and health: the guide for doctors',
		text: 'The basis of the questionnaire: when to ask for medical advice, and the signs that mean you should stop.'
	},
	urgence: {
		title: 'Heart attack and cardiac arrest: what to do',
		text: 'Call for help right away, and what to tell them. A French page, so it gives the French numbers.'
	},
	'has-hta': {
		title: 'High blood pressure',
		text: 'Precautions when blood pressure is high: breathing, intensity and limits not to exceed.'
	},
	'has-asthme': {
		title: 'Asthma',
		text: 'Warming up, keeping your rescue inhaler close and conditions to avoid.'
	},
	'has-diabete': {
		title: 'Type 2 diabetes',
		text: 'Watching your blood sugar and your feet, and avoiding lows.'
	},
	'has-surpoids': {
		title: 'Overweight and obesity',
		text: 'Increase the duration first, then the intensity, with little impact.'
	},
	'has-lombalgie': {
		title: 'Back pain',
		text: 'Staying active helps you recover. The source for the signs that need prompt medical advice.'
	},
	'has-arthrose': {
		title: 'Osteoarthritis',
		text: 'Moving protects the joint, except during a flare-up, when it needs rest.'
	},
	bjsm: {
		title: 'Osteoporosis',
		text: 'The UK expert consensus: yes to strength and balance work, no to a rounded back under load.'
	},
	'yoga-os': {
		title: 'Yoga and fragile vertebrae',
		text: 'Why some poses are ruled out with osteoporosis: strong forward bends, backbends and twists.'
	},
	'has-grossesse': {
		title: 'Pregnancy and after childbirth',
		text: 'Which efforts to keep, which to avoid, and the signs that mean you should stop.'
	},
	csep: {
		title: 'The first year after childbirth',
		text: 'The Canadian guideline for getting active again little by little.'
	},
	'has-ado': {
		title: 'Children and teenagers',
		text: 'Why the app does not offer weights before age 16.'
	},
	'has-chutes': {
		title: 'Older people at risk of falling',
		text: 'Why balance is part of every session from age 65, with a support close by.'
	},
	'chiens-chutes': {
		title: 'Falls while walking a dog',
		text: 'Fractures have become more common after age 65. Hence the advice about the leash.'
	},
	moelle: {
		title: 'Spinal cord injury',
		text: 'The international guidelines: how much cardio and strength work each week.'
	},
	avc: {
		title: 'Exercise after a stroke',
		text: 'The guide for doctors: benefits, precautions and choice of exercises.'
	},
	'avc-chronique': {
		title: 'Rehabilitation long after a stroke',
		text: 'Why to keep working the weaker side, even months later.'
	},
	'avc-epaule': {
		title: 'Shoulder pain after a stroke',
		text: 'Never pull on the weak arm, or raise it too high without control.'
	},
	ansur: {
		title: 'Human body measurements',
		text: 'Measurements of about 6,000 people. They were used to check the proportions of the figures.'
	},
	opensim: {
		title: 'Model of the skeleton and muscles',
		text: 'A research model. It was used to place the muscle attachments around the hip.'
	},
	'grand-fessier': {
		title: 'The gluteus maximus',
		text: 'A description of the muscle: where it attaches and what it does.'
	},
	'moyen-fessier': {
		title: 'The gluteus medius',
		text: 'A description of the muscle that keeps your pelvis level when you walk.'
	}
};

export const enSources: SourcesMessages = {
	references,
	groups: { exercices: 'Exercises', programme: 'Program', sante: 'Health and safety', silhouettes: 'Figures' },
	title: 'Sources',
	open: 'See the sources',
	intro: 'Studies, guides and recommendations behind the exercises and the program.',
	lead: 'What was used to choose the exercises, plan the program and write the health rules.',
	online: 'Pages open in the browser, in French or English. You need a connection.',
	limits: {
		title: 'Without a direct source',
		text: [
			'The instructions for each exercise were written for the app: not every exercise has its own study.',
			'When no source settled the question, the most cautious choice was made, especially for fragile joints and walking aids.',
			'No health or fitness professional has reviewed it all yet.'
		]
	}
};
