import type { ProfileMessages } from './fr-profile.ts';

export const enProfile: ProfileMessages = {
	phases: { toi: 'You', corps: 'Your body', objectif: 'Your goal', materiel: 'Your equipment', sante: 'Your health' },
	sexes: { femme: 'Woman', homme: 'Man', neutre: 'Not specified' },
	builds: {
		longiligne: { label: 'Slender', hint: 'Light frame, long limbs' },
		intermediaire: { label: 'In between', hint: 'Between the two, or you are not sure' },
		robuste: { label: 'Sturdy', hint: 'Broad frame, solid build' }
	},
	proportions: {
		legs: { courtes: 'Short', moyennes: 'Average', longues: 'Long' },
		arms: { courtes: 'Short', moyennes: 'Average', longues: 'Long' }
	},
	levels: {
		1: { label: 'Beginner', hint: 'I’m starting out or coming back after a long break' },
		2: { label: 'Intermediate', hint: 'I’ve trained regularly for over 6 months' },
		3: { label: 'Advanced', hint: 'I’ve trained for over 2 years and master the movements' }
	},
	goals: {
		force: { label: 'Strength', hint: 'Carry, push and pull more easily' },
		muscle: { label: 'Build muscle', hint: 'Develop your muscles' },
		endurance: { label: 'Endurance', hint: 'Last longer without getting out of breath' },
		forme: { label: 'Get back in shape', hint: 'A bit of everything, gently' },
		mobilite: { label: 'Flexibility and posture', hint: 'Move more freely, with less stiffness' }
	},
	places: { maison: 'Home', salle: 'Gym', travail: 'Work', exterieur: 'Outdoors' },
	equipment: {
		tapis: 'Exercise mat',
		elastiques: 'Resistance bands',
		halteres: 'Dumbbells',
		kettlebell: 'Kettlebell',
		'barre-banc': 'Barbell and bench',
		'barre-traction': 'Pull-up bar',
		machines: 'Gym machines',
		velo: 'Bike',
		rameur: 'Rowing machine',
		elliptique: 'Elliptical trainer',
		batons: 'Walking poles',
		chien: 'A dog',
		partenaire: 'A workout partner'
	},
	conditions: {
		lombaires: 'Lower back',
		hernie: 'Herniated disc',
		cervicales: 'Neck',
		epaule: 'Shoulder',
		coude: 'Elbow',
		poignet: 'Wrist',
		hanche: 'Hip',
		genou: 'Knee',
		cheville: 'Ankle',
		hypertension: 'High blood pressure',
		asthme: 'Asthma',
		diabete: 'Diabetes',
		surpoids: 'Significant excess weight',
		arthrose: 'Osteoarthritis',
		osteoporose: 'Osteoporosis',
		grossesse: 'Pregnancy',
		'post-partum': 'Gave birth less than a year ago',
		canne: 'Cane',
		deambulateur: 'Walker',
		bequilles: 'Crutches',
		fauteuil: 'Wheelchair',
		'un-bras': 'Only one working arm',
		'amputation-jambe': 'Leg amputation',
		hemiplegie: 'One weak or paralyzed side (hemiplegia)'
	},
	sides: { gauche: 'Left', droite: 'Right', deux: 'Both' },
	sided: (joint: string, side: 'gauche' | 'droite') => `${joint} (${side === 'gauche' ? 'left' : 'right'})`,
	manage: {
		cancel: 'Cancel',
		edit: 'Edit',
		none: 'None',
		notSaid: 'Not provided',
		age: (value) => `${value} years old`,
		sessions: (count, minutes) => `${count} sessions of ${minutes} min per week`,
		others: 'Profiles on this device',
		current: 'Active',
		use: 'Use',
		add: 'Add a profile',
		create: 'Create my profile',
		remove: 'Delete this profile',
		removeTitle: (name) => `Delete ${name}’s profile?`,
		removeText: 'Its answers, program and history will be erased from this device. This is permanent.',
		removeConfirm: 'Delete',
		healthNone: 'Nothing to report',
		cleared: 'Medical clearance confirmed'
	},
	catalog: { young: 'Not before the minimum age for this exercise.' },
	display: {
		title: 'Display',
		names: { simple: 'Simple', avance: 'Advanced' },
		texts: {
			simple: 'The essentials for training. Health instructions are always shown.',
			avance: 'Everything: all 26 weeks, filters, set details, charts and check-ups.'
		},
		change: 'Switch to advanced display',
		program: 'The 26 weeks at a glance, the phases and starting over are in the advanced display.',
		exercises: 'Filters and exercises for other equipment are in the advanced display.',
		exercise: 'The muscle map, variations and replacement exercises are in the advanced display.',
		progress: 'Volume, the chart for each exercise and check-ups are in the advanced display.'
	},
	settings: {
		title: 'Profile and settings',
		heading: 'Settings',
		language: 'Language',
		languageAuto: 'Auto',
		theme: 'Theme',
		themeAuto: 'Auto',
		themeLight: 'Light',
		themeDark: 'Dark',
		sound: 'Timer sounds',
		vibration: 'Vibration',
		units: 'Units',
		unitNames: { metrique: 'kg and cm', imperial: 'Pounds and inches' },
		voice: 'Spoken instructions',
		voiceText: 'Each exercise, set and rest is announced during the session, with your phone’s own voice and no internet.',
		voiceNone: 'No voice for this language is installed on this phone. Add one in its text-to-speech settings.',
		contrast: 'High contrast',
		contrastText: 'Plain background, stronger text and outlines.',
		large: 'Large numbers',
		largeText: 'The timer and reps are shown extra large during the session.',
		data: 'Data'
	},
	install: {
		title: 'Install the app',
		why: 'It will open in full screen and your data will be better protected.',
		button: 'Install',
		ios: 'On iPhone or iPad: tap Share, then “Add to Home Screen”.',
		android: 'On Android: open the browser menu, then “Install app”.',
		done: 'The app is installed.'
	},
	medical: {
		title: 'Health warning',
		text: 'This app does not replace medical advice. Stop if you feel pain. For chest pain or if you feel faint, call 112, 911 or your local emergency number.'
	}
};
