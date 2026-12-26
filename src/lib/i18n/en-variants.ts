import type { VariantMessages } from './variants.ts';

const STEADY = 'Breathe calmly, and never hold your breath.';
export const enVariants: VariantMessages = {
	twists: {
		lente: { name: 'slow lowering', step: 'Slow version: count 4 seconds while your body or the weight goes down, then come back up normally.', mistake: 'Letting the end of the lowering drop' },
		pause: { name: '3-second pause', step: 'Pause version: at the end of the movement, stay still for 3 seconds before you return.', mistake: 'Relaxing the muscles during the pause', breathing: 'Breathe gently during the pause, breathe out as you return.' },
		'une-et-demie': { name: 'one and a half reps', step: 'Do the full movement, come halfway back, go to the end again, then return to the start: that counts as one.', mistake: 'Rushing the half rep' },
		demi: { name: 'half range', step: 'Shorter version: stop a little past the middle of the movement, no further.', mistake: 'Going further than you can control' },
		arret: { name: 'mid-way stop', step: 'Halfway up, stop for 2 seconds, then finish the movement.', mistake: 'Jerking as you start again after the stop' },
		rapide: { name: 'fast lift', step: 'Go down in 2 seconds, then come up as fast as you can without losing your position.', mistake: 'Going down fast too, or leaving the floor' },
		tenue: { name: 'held position', step: 'Go to the end of the movement and stay there until the time is up, without repeating.', mistake: 'Holding your breath', breathing: STEADY },
		impulsions: { name: 'small pulses', step: 'At the end of the movement, do 3 short pulses, then return to the start: that counts as one.', mistake: 'Using momentum instead of control' },
		alterne: { name: 'one arm then the other', step: 'Alternate: one arm moves while the other waits. One arm then the other counts as one.', mistake: 'Leaning towards the working arm' },
		'un-bras': { name: 'single arm', step: 'Work with one arm while the other rests. Finish the set, then switch sides.', mistake: 'Twisting or leaning to help' },
		'mains-tete': { name: 'hands behind the head', step: 'Place your fingertips behind your head, elbows wide, and keep them there.', mistake: 'Pulling on your neck' },
		'bras-hauts': { name: 'arms overhead', step: 'Reach your arms overhead and keep them there during the whole movement.', mistake: 'Arching your lower back to keep your arms up' },
		'bras-croises': { name: 'arms crossed', step: 'Cross your arms over your chest: they no longer help with momentum or balance.', mistake: 'Lifting your arms off your chest to help' },
		leste: { name: 'with dumbbells', step: 'Hold light dumbbells, arms by your sides, or a single one on your hips if you are on the floor.', mistake: 'Going heavy before you master the movement without weight' },
		intervalles: { name: '30 s fast, 30 s easy', step: 'Alternate 30 seconds at a fast pace and 30 seconds at an easy pace, without stopping.', mistake: 'Starting too fast to be able to slow down without stopping' },
		'quarante-vingt': { name: '40 s work, 20 s rest', step: 'Work for 40 seconds at a good pace, rest for 20 seconds, and start again.', mistake: 'Skipping the rests' },
		tabata: { name: '8 rounds of 20 seconds', step: 'Once well warmed up, push hard for 20 seconds, rest for 10 seconds, 8 times in a row.', mistake: 'Starting without a warm-up, or going on when your form breaks down' },
		pyramide: { name: 'pyramid', step: 'Every minute, build the pace up to the middle, then bring it back down to the end.', mistake: 'Going flat out at the start of the minute' },
		douce: { name: 'easy pace', step: 'Keep an easy pace from start to finish: you should be able to talk without getting breathless.', mistake: 'Speeding up because it feels easy: that is the point' },
		endurance: { name: 'long session', step: 'Go for half an hour at a steady pace. Take some water, and slow down rather than stop.', mistake: 'Starting faster than the pace you can keep' },
		progressive: { name: 'building pace', step: 'Split the time in three: easy, then steady, then strong. Finish faster than you started.', mistake: 'Speeding up in the first third' },
		contracter: { name: 'contract and relax', step: 'In position, push for 6 seconds against the floor, the support or your hands, relax, then stretch a bit further.', mistake: 'Pushing with all your strength: a light effort is enough', breathing: 'Breathe while you push, then breathe out slowly as you relax.' },
		dynamique: { name: 'moving version', step: 'Moving version: ease into the position and back out slowly, without holding it.', mistake: 'Bouncing to go further', breathing: 'One movement per breath, without rushing.' },
		longue: { name: 'long hold', step: 'Long version: stay for a minute and a half or more, at two thirds of your range, and let everything go.', mistake: 'Going to your limit right away', breathing: 'Breathe slowly into your belly, making each breath longer.' },
		regard: { name: 'moving head', step: 'Once stable, slowly look up then down, keeping your balance.', mistake: 'Moving your head fast, or going on if you feel dizzy' },
		coussin: { name: 'on a cushion', step: 'Put a firm cushion on a non-slip floor, step onto it, and keep the support within reach.', mistake: 'Using a cushion that slides or is too thick' },
		'bras-mobiles': { name: 'moving arms', step: 'Once stable, raise one arm in front of you, then the other, without losing your balance.', mistake: 'Moving away from the support' }
	},
	kettlebell: {
		names: {
			'extension-triceps-kettlebell': 'Kettlebell triceps extension',
			'squat-sumo-kettlebell': 'Kettlebell sumo squat',
			'pont-fessier-kettlebell': 'Kettlebell glute bridge',
			'fente-laterale-kettlebell': 'Kettlebell side lunge',
			'squat-bulgare-kettlebell': 'Kettlebell split squat, rear foot raised',
			'montee-marche-kettlebell': 'Kettlebell step-up',
			'mollets-kettlebell': 'Kettlebell calf raise',
			'crunch-kettlebell': 'Kettlebell crunch',
			'haussement-epaules-kettlebell': 'Kettlebell shrug',
			'pullover-kettlebell': 'Kettlebell pullover',
			'marche-fermier-kettlebell': 'Kettlebell farmer’s walk',
			'souleve-roumain-kettlebell': 'Kettlebell Romanian deadlift',
			'curl-marteau-kettlebell': 'Kettlebell hammer curl',
			'developpe-sol-kettlebell': 'Kettlebell floor press'
		},
		mistake: 'Letting the kettlebell tip onto your wrist',
		words: [['dumbbells', 'kettlebells'], ['Dumbbells', 'Kettlebells'], ['dumbbell', 'kettlebell'], ['Dumbbell', 'Kettlebell']]
	}
};
