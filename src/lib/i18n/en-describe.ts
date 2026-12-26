import type { Height } from '../silhouette/describe.ts';
import type { DescribeMessages } from './fr-describe.ts';

const places: Record<Height, string> = {
	dessus: 'above the head',
	tete: 'at head height',
	epaules: 'at shoulder height',
	poitrine: 'at chest height',
	hanches: 'at hip height',
	cuisses: 'at thigh height',
	genoux: 'at knee height',
	tibias: 'below the knees',
	sol: 'on the floor'
};
const one = { tendu: 'straight', souple: 'slightly bent', droit: 'bent at a right angle', ferme: 'fully bent' };
const both = Object.fromEntries(Object.entries(places).map(([key, value]) => [key, `the hands are ${value}`])) as Record<Height, string>;

export const enDescribe: DescribeMessages = {
	title: 'Describe the drawing',
	start: 'At the start',
	end: 'Then',
	hold: 'Position to hold',
	small: 'The movement is small: follow the steps.',
	views: { profil: 'the person is seen from the side', face: 'the person is seen from the front', dos: 'the person is seen from behind' },
	bases: {
		debout: 'they are standing',
		assis: 'they are seated',
		'assis-sol': 'they are sitting on the floor',
		genoux: 'they are kneeling',
		'quatre-pattes': 'they are supported on their arms and knees, facing the floor',
		planche: 'they are supported on their arms and feet, facing the floor',
		'bassin-haut': 'their hands are on the floor and their hips are up, higher than the head',
		dos: 'they are lying on their back',
		ventre: 'they are lying on their stomach',
		cote: 'they are on their side, on the floor',
		crabe: 'they face the ceiling, supported on their hands and feet',
		'un-genou': 'they have one knee near the floor and the other leg in front',
		suspendu: 'they are hanging by the hands'
	},
	parts: {
		hips: { up: (length) => `the hips rise by about ${length}`, down: (length) => `the hips drop by about ${length}` },
		back: { up: (length) => `the upper back rises by about ${length}`, down: (length) => `the upper back drops by about ${length}` },
		feet: { up: (length) => `the feet rise by about ${length}`, down: (length) => `the feet drop by about ${length}` },
		foot: { up: (length) => `one foot rises by about ${length}`, down: (length) => `one foot drops by about ${length}` }
	},
	/* Exercices à deux. */
	partner: {
		face: 'a second person, opposite, does the same movement at the same time',
		dos: 'a second person, back to back, does the same movement at the same time',
		inverse: 'a second person, opposite, does the reverse movement at the same time',
		aide: 'a second person helps, without doing the exercise'
	},
	flat: 'the torso is horizontal',
	trunk: {
		droit: (_angle) => 'the torso is upright',
		avant: (angle) => `the torso leans forward by about ${angle} degrees`,
		arriere: (angle) => `the torso leans back by about ${angle} degrees`,
		cote: (angle) => `the torso leans sideways by about ${angle} degrees`
	},
	feet: { joints: 'the feet are close together', ecartes: 'the feet are wide apart' },
	knees: {
		both: { tendu: 'the knees are straight', souple: 'the knees are slightly bent', droit: 'the knees are bent at a right angle', ferme: 'the knees are fully bent' },
		one,
		split: (a, b) => `one knee is ${a}, the other is ${b}`
	},
	elbows: {
		both: { tendu: 'the elbows are straight', souple: 'the elbows are slightly bent', droit: 'the elbows are bent at a right angle', ferme: 'the elbows are fully bent' },
		one,
		split: (a, b) => `one elbow is ${a}, the other is ${b}`
	},
	hands: { both, one: places, split: (a, b) => `one hand is ${a}, the other is ${b}` },
	centimeters: (count) => `${count} centimeters`,
	inches: (count) => `${count} inches`
};
