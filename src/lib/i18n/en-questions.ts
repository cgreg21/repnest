import type { QuestionMessages } from './fr-questions.ts';

export const enQuestions: QuestionMessages = {
	questions: {
		avertissement: { title: 'Before you start' },
		prenom: { title: 'What is your name?', help: 'A first name or a nickname. It stays on this device.' },
		naissance: { title: 'When were you born?', help: 'Your age is used to choose exercises that are safe for you.' },
		silhouette: { title: 'Which figure do you want to show?', help: 'This choice does not limit any exercise.' },
		taille: { title: 'How tall are you?', help: 'Optional. You can skip this step.' },
		morphologie: { title: 'What is your body type?', help: 'It is used to adjust positions, never to judge you.' },
		proportions: { title: 'Your proportions', help: 'Long thighs change the way you squat, for example.' },
		niveau: { title: 'What is your level?' },
		objectif: { title: 'What is your main goal?' },
		rythme: { title: 'How much time do you have?' },
		jours: {
			title: 'Which days do you prefer?',
			help: 'Optional. Leave a rest day between two sessions when you can.'
		},
		lieux: { title: 'Where do you train?', help: 'You can choose several places.' },
		materiel: { title: 'What equipment do you have?', help: 'Leave everything unchecked if you have none.' },
		coeur: { title: 'Has a doctor ever told you about a heart problem?' },
		poitrine: {
			title: 'Do you ever feel pain or heaviness in your chest?',
			help: 'At rest, during the day or during exercise.'
		},
		malaise: { title: 'Have you fainted, felt dizzy or lost consciousness?', help: 'In the last 12 months.' },
		souffle: {
			title: 'Do you get unusually short of breath?',
			help: 'At rest, with little effort, or with a racing heart.'
		},
		operation: {
			title: 'Have you had recent surgery or a hospital stay?',
			help: 'In the last 6 months. Childbirth is asked about later.'
		},
		avis: {
			title: 'Has a doctor advised you against exercise?',
			help: 'Or advised you to exercise only under medical supervision.'
		},
		aide: {
			title: 'Do you use an aid to get around?',
			help: 'Choose the one you use most. The exercises and drawings adapt to it.'
		},
		'appui-jambes': {
			title: 'Can you put weight on both legs?',
			help: 'With the approval of your doctor or physical therapist. If you do not know, answer no.'
		},
		'jambes-actives': {
			title: 'Can you move your legs?',
			help: 'Straighten a knee or lift a foot while seated, even a little.'
		},
		'debout-appui': {
			title: 'Can you stand with a solid support?',
			help: 'For at least 30 seconds, holding on to a countertop. If you do not know, answer no.'
		},
		moelle: {
			title: 'Do you have a spinal cord injury above the middle of your back?',
			help: 'At level T6 or higher, including tetraplegia. If you do not know, answer yes.'
		},
		membres: {
			title: 'Is there an arm, a leg or a side that you cannot use?',
			help: 'You can check several answers. Both legs amputated: go back and choose the wheelchair in the previous question. Nothing to report: continue.'
		},
		'prothese-jambe': {
			title: 'Do you walk with a prosthetic leg?',
			help: 'Without pain, and with the approval of your care team. If you do not wear it for exercise, answer no.'
		},
		'main-active': {
			title: 'Can your weak hand hold an object and push?',
			help: 'Hold a bottle, for example, without shoulder pain. If you do not know, answer no.'
		},
		articulations: {
			title: 'Do you have a fragile or painful joint?',
			help: 'Check it in the list or tap the figure. Nothing to report: continue.'
		},
		general: { title: 'Do any of these situations apply to you?', help: 'Nothing to report: continue.' },
		'dos-alerte': {
			title: 'Do you have any of these signs with your back or neck pain?',
			help: 'Loss of strength in an arm or leg, numbness between your legs, new trouble urinating or holding it in, fever, or night pain that is getting worse.'
		},
		'hypertension-stable': {
			title: 'Is your blood pressure well controlled?',
			help: 'Below 140/90 at rest, with or without treatment. If you do not know, answer no.'
		},
		'asthme-controle': {
			title: 'Is your asthma well controlled?',
			help: 'Few symptoms during the week and no recent attack. If you do not know, answer no.'
		},
		'diabete-hypo': {
			title: 'Can your treatment cause low blood sugar?',
			help: 'This is the case with insulin and some tablets. If you do not know, answer yes.'
		},
		'diabete-complication': {
			title: 'Do you have a complication of diabetes?',
			help: 'In your eyes, kidneys or nerves, or a wound on your foot.'
		},
		'arthrose-poussee': {
			title: 'Is a joint swollen or hot right now?',
			help: 'It is the sign of an osteoarthritis flare-up.'
		},
		'osteoporose-fracture': {
			title: 'Have you ever had a fracture due to osteoporosis?',
			help: 'A compressed vertebra, or several fractures after a light impact.'
		},
		'grossesse-semaine': {
			title: 'How many weeks pregnant are you?',
			help: 'Counted from the first day of your last period, as in your medical records. The count moves forward on its own.'
		},
		'accouchement-date': { title: 'When did you give birth?' },
		cesarienne: { title: 'Was it a C-section?' },
		perinee: {
			title: 'Have you finished your pelvic floor rehabilitation?',
			help: 'Jumping and running only resume afterwards.'
		},
		chute: { title: 'Have you fallen in the last 12 months?' },
		accord: {
			title: 'You need a doctor’s clearance',
			help: 'Based on your answers, a health professional should give their opinion before you start.'
		},
		bilan: { title: 'Your profile is ready' }
	},
	form: {
		title: 'Your profile',
		progress: (step, total) => `Step ${step} of ${total}`,
		start: 'Let’s go',
		next: 'Continue',
		back: 'Back',
		save: 'Save',
		finish: 'Finish',
		cancel: 'Cancel',
		yes: 'Yes',
		no: 'No',
		introLead: 'We build your profile together, step by step. It takes about 3 minutes.',
		introLocal: 'Your answers stay on this device. Nobody else sees them.',
		introMedical:
			'This app does not replace medical advice. Stop if you feel pain. For chest pain or if you feel faint, call 112, 911 or your local emergency number.',
		name: 'First name or nickname',
		month: 'Month',
		year: 'Year',
		height: (unit) => `Height (${unit})`,
		feet: 'Feet',
		inches: 'Inches',
		weight: (unit) => `Weight (${unit}), optional`,
		range: (min, max) => `Between ${min} and ${max}`,
		legs: 'Legs',
		legsHint: 'Sitting against a wall, long legs: your knees clearly stick out.',
		arms: 'Arms',
		armsHint: 'Arms out to the sides, long arms: your span is greater than your height.',
		sessions: 'Sessions per week',
		minutes: 'Session length',
		minutesValue: (value) => `${value} min`,
		days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
		dayNames: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
		youngEquipment:
			'Before age 16, you train with your body weight and with bands. Weights will come later, with a qualified adult.',
		weeks: 'Weeks of pregnancy',
		birthDate: 'Date of birth of the baby',
		clearanceFor: 'Answers concerned',
		clearance: 'I have a doctor’s or midwife’s clearance to exercise',
		clearanceLater:
			'Not yet? You can finish without checking the box. Your profile will be kept, and the exercises will open as soon as you confirm this clearance.',
		readyText: 'Here is what the app keeps in mind to offer you safe exercises.',
		missing: 'Answer this question to continue.',
		invalid: 'Check the value you entered.',
		body: 'Chosen figure',
		joints: 'Joints checked on the figure, back view',
		whichSide: 'which side?',
		sideText: 'Show which side hurts: exercises done on the other side stay available.',
		noAid: 'No aid',
		saveError: 'The profile could not be saved. Check the free space, then try again.'
	}
};
