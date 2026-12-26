import type { ExerciseText } from '../data/types.ts';

/** Exercices en anglais. Même ordre et mêmes clés que fr-exercises.ts : un test le vérifie. */
/* Respirations les plus courantes. */
const LOWER = 'Breathe in on the way down, breathe out on the way up.';
const PULL = 'Breathe out as you pull, breathe in as you return.';
const PUSH = 'Breathe out as you push, breathe in as you return.';
const EFFORT = 'Breathe out during the effort, breathe in as you return.';
const CALM = 'Breathe slowly, and never hold your breath.';
const EVEN = 'Keep your breathing steady: you should be able to say a short sentence.';
const LIFT = 'Breathe out on the way up, breathe in on the way down.';
const SHORT = 'Short, steady breaths.';
const JUMP = 'Breathe out with each jump.';
const OPEN = 'Breathe in as you open, breathe out as you return.';
const LEAN = 'Breathe out as you lean, breathe in as you return.';
const SQUEEZE = 'Breathe out as you squeeze, breathe in as you release.';

/* Conseils de placement partagés par plusieurs exercices. */
const TIP_1 = 'Take a slightly wider stance and raise your heels by 2 cm: your torso will stay more upright.';
const TIP_2 = 'You can keep your feet hip-width apart and your torso upright.';
const TIP_3 = 'Turn your toes outward to make room for your hips.';
const TIP_4 = 'Take a bigger step to keep your front shin almost vertical.';
const TIP_5 = 'Bend your knees a little more to keep your back flat all the way down.';
const TIP_6 = 'Stop below your knees if your back starts to round.';
const TIP_7 = 'Move your front foot further forward to keep your heel on the floor.';
const TIP_8 = 'Go less low: your long arms stretch your shoulders more.';

export const exercises: Record<string, ExerciseText> = {
	'squat-goblet': {
		name: 'Goblet squat with dumbbell',
		steps: [
			'Hold a dumbbell with both hands against your chest.',
			'Place your feet shoulder-width apart.',
			'Send your hips back and down, as if to sit.',
			'Push through your whole foot to stand up.'
		],
		breathing: LOWER,
		mistakes: ['Letting your knees cave in', 'Lifting your heels'],
		tips: { 'jambes-longues': TIP_1, 'jambes-courtes': TIP_2, robuste: TIP_3 }
	},
	'fente-arriere-halteres': {
		name: 'Reverse lunge with dumbbells',
		steps: [
			'Stand with a dumbbell in each hand, arms by your sides.',
			'Take a big step back.',
			'Lower until your back knee almost touches the floor.',
			'Push through your front foot to return.'
		],
		breathing: LOWER,
		mistakes: ['Taking too short a step', 'Leaning your torso to the side'],
		tips: { 'jambes-longues': TIP_4 }
	},
	'souleve-roumain-halteres': {
		name: 'Romanian deadlift with dumbbells',
		steps: [
			'Stand with dumbbells in front of your thighs, knees barely bent.',
			'Push your hips back and let your torso tip forward.',
			'Lower the dumbbells along your legs, back flat.',
			'Squeeze your glutes to stand up.'
		],
		breathing: LOWER,
		mistakes: ['Rounding your back', 'Bending your knees as in a squat'],
		tips: { 'jambes-longues': TIP_5, 'bras-courts': TIP_6 }
	},
	'developpe-sol-halteres': {
		name: 'Dumbbell floor press',
		steps: [
			'Lie on your back, feet flat, dumbbells above your chest.',
			'Lower until your elbows gently touch the floor.',
			'Keep your elbows halfway between your body and your shoulders.',
			'Push the dumbbells back up to the ceiling.'
		],
		breathing: PUSH,
		mistakes: ['Dropping your elbows onto the floor', 'Flaring your elbows at shoulder height'],
		tips: { 'bras-longs': 'The floor limits how low you go: this version suits your long arms well.' }
	},
	'developpe-epaules-halteres': {
		name: 'Dumbbell shoulder press',
		steps: [
			'Stand with dumbbells at shoulder height, palms forward.',
			'Squeeze your glutes and belly.',
			'Push the dumbbells overhead.',
			'Lower slowly to your shoulders.'
		],
		breathing: PUSH,
		mistakes: ['Arching your lower back', 'Poking your head forward under the load'],
		tips: { 'bras-longs': 'Go lighter than for chest exercises: the lever is longer.' }
	},
	'elevations-laterales': {
		name: 'Dumbbell lateral raise',
		steps: [
			'Stand with a light dumbbell in each hand.',
			'Raise your arms out to the sides, elbows slightly bent.',
			'Stop at shoulder height.',
			'Lower over two seconds.'
		],
		breathing: LIFT,
		mistakes: ['Swinging with your back', 'Shrugging your shoulders toward your ears'],
		tips: { 'bras-longs': 'Bend your elbows a little more to relieve your shoulders.' }
	},
	'rowing-haltere': {
		name: 'One-arm dumbbell row',
		steps: [
			'Rest one hand on a bench or a sturdy chair, back flat.',
			'Let your other arm hang with the dumbbell.',
			'Pull your elbow toward your hip, close to your body.',
			'Lower slowly, then switch sides.'
		],
		breathing: PULL,
		mistakes: ['Twisting your torso to finish the movement', 'Pulling toward your shoulder instead of your hip']
	},
	'curl-halteres': {
		name: 'Dumbbell biceps curl',
		steps: [
			'Stand with straight arms, palms forward.',
			'Keep your elbows close to your body.',
			'Bend your arms up to your chest.',
			'Lower over two seconds.'
		],
		breathing: LIFT,
		mistakes: ['Swinging your torso', 'Moving your elbows forward']
	},
	'extension-triceps-haltere': {
		name: 'Overhead triceps extension',
		steps: [
			'Hold a dumbbell with both hands above your head.',
			'Bend your elbows to lower it behind your neck.',
			'Keep your elbows pointing to the ceiling.',
			'Straighten your arms without moving your shoulders.'
		],
		breathing: 'Breathe in on the way down, breathe out as you straighten your arms.',
		mistakes: ['Flaring your elbows', 'Arching your lower back']
	},
	'marche-fermier': {
		name: 'Farmer’s walk',
		steps: [
			'Pick up a dumbbell in each hand, back flat.',
			'Stand tall, shoulders low.',
			'Walk with small, steady steps.',
			'Bend your knees to put the dumbbells down.'
		],
		breathing: EVEN,
		mistakes: ['Letting your shoulders fall forward', 'Walking too fast'],
		tips: { 'bras-longs': 'Bend your elbows slightly so the dumbbells do not touch your knees.' }
	},
	'mollets-halteres': {
		name: 'Calf raise with dumbbells',
		steps: [
			'Stand with a dumbbell in each hand.',
			'Rise onto your toes.',
			'Hold for one second at the top.',
			'Lower your heels slowly.'
		],
		breathing: LIFT,
		mistakes: ['Bouncing at the bottom', 'Letting your ankles roll outward']
	},
	'squat-bulgare-halteres': {
		name: 'Bulgarian split squat with dumbbells',
		steps: [
			'Rest the top of one foot on a bench behind you.',
			'Hold a dumbbell in each hand.',
			'Lower straight down over your front leg.',
			'Push through your front heel to come up.'
		],
		breathing: LOWER,
		mistakes: ['Pushing with your back leg', 'Standing too close to the bench'],
		tips: { 'jambes-longues': TIP_7 }
	},
	'swing-kettlebell': {
		name: 'Kettlebell swing',
		steps: [
			'Feet apart, grip the kettlebell with both hands.',
			'Push your hips back and swing the load between your legs.',
			'Snap your hips straight to send it up.',
			'Let it come back down and repeat, arms relaxed.'
		],
		breathing: 'Breathe out sharply as your hips straighten.',
		mistakes: ['Lifting the load with your arms', 'Squatting instead of pushing your hips back'],
		tips: { 'jambes-longues': TIP_5 }
	},
	'souleve-kettlebell': {
		name: 'Kettlebell deadlift',
		steps: [
			'Place the kettlebell between your feet.',
			'Push your hips back, bend your knees and grip the handle.',
			'With a flat back, push the floor away to stand up.',
			'Put it down by pushing your hips back.'
		],
		breathing: EFFORT,
		mistakes: ['Rounding your back', 'Pulling with your arms'],
		tips: { 'bras-courts': 'Put the kettlebell on a step or a big book to start higher.' }
	},
	'squat-kettlebell': {
		name: 'Goblet squat with kettlebell',
		steps: [
			'Hold the kettlebell by its sides, against your chest.',
			'Place your feet shoulder-width apart.',
			'Lower between your knees, torso upright.',
			'Push through your whole foot to stand up.'
		],
		breathing: LOWER,
		mistakes: ['Moving the load away from your body', 'Letting your knees cave in'],
		tips: { 'jambes-longues': TIP_1, robuste: TIP_3 }
	},
	'rowing-kettlebell': {
		name: 'One-arm kettlebell row',
		steps: [
			'One foot forward, rest your free forearm on your thigh.',
			'Lean forward, back flat, kettlebell at arm’s length.',
			'Pull your elbow toward your hip.',
			'Lower slowly, then switch sides.'
		],
		breathing: PULL,
		mistakes: ['Rounding your back', 'Twisting your shoulders']
	},
	'porter-valise': {
		name: 'Suitcase carry',
		steps: [
			'Hold the kettlebell on one side only, like a suitcase.',
			'Keep both shoulders at the same height.',
			'Walk slowly, standing tall.',
			'Switch hands every set.'
		],
		breathing: EVEN,
		mistakes: ['Leaning toward the load', 'Leaning away from the load']
	},
	'developpe-couche': {
		name: 'Barbell bench press',
		steps: [
			'Lie down, feet on the floor, shoulder blades squeezed on the bench.',
			'Lower the bar to the middle of your chest.',
			'Keep your wrists straight above your elbows.',
			'Push the bar back up. Ask someone to spot you.'
		],
		breathing: PUSH,
		mistakes: ['Bouncing the bar', 'Lifting your hips off the bench'],
		tips: { 'bras-longs': TIP_8, robuste: 'A slightly wider grip may be more comfortable.' }
	},
	'developpe-incline-halteres': {
		name: 'Incline dumbbell press',
		steps: [
			'Set the backrest at about 30 degrees.',
			'Hold the dumbbells above your shoulders.',
			'Lower them to each side of your chest.',
			'Push them back up to the ceiling.'
		],
		breathing: PUSH,
		mistakes: ['Setting the backrest too upright', 'Going lower than your shoulders allow'],
		tips: { 'bras-longs': TIP_8 }
	},
	'squat-barre': {
		name: 'Barbell back squat',
		steps: [
			'Rest the bar on your upper back, never on your neck.',
			'Place your feet apart and take a deep breath.',
			'Lower, keeping the bar over the middle of your feet.',
			'Push the floor away to stand up. Set the safety bars before you start.'
		],
		breathing: LOWER,
		mistakes: ['Lifting your heels', 'Letting your torso dive forward', 'Forgetting the safety bars'],
		tips: { 'jambes-longues': 'Start with the goblet or box squat, heels raised, before the barbell.', 'jambes-courtes': TIP_2, robuste: TIP_3 }
	},
	'squat-box': {
		name: 'Barbell box squat',
		steps: [
			'Place a sturdy box or bench behind you.',
			'With the bar on your upper back, push your hips back.',
			'Sit down gently, without relaxing.',
			'Push through your heels to stand up.'
		],
		breathing: LOWER,
		mistakes: ['Dropping onto the box', 'Rocking your torso to get up'],
		tips: { 'jambes-longues': 'The box gives you a depth marker: it suits your long legs well.' }
	},
	'souleve-de-terre': {
		name: 'Barbell deadlift',
		steps: [
			'Bar over the middle of your feet, against your shins.',
			'Grip it, back flat, shoulders just in front of the bar.',
			'Push the floor away and keep the bar close to you.',
			'Stand up, then put it down by pushing your hips back.'
		],
		breathing: 'Breathe in at the bottom, breathe out once standing.',
		mistakes: ['Rounding your back', 'Letting the bar drift away from your legs', 'Leaning back at the top'],
		tips: { 'bras-courts': 'Raise the bar a few centimeters to keep your back flat.', 'jambes-longues': 'Start with your hips a little higher, without rounding your back.' }
	},
	'souleve-roumain': {
		name: 'Barbell Romanian deadlift',
		steps: [
			'Stand with the bar against your thighs, knees barely bent.',
			'Push your hips back, keeping your back flat.',
			'Lower until you feel the back of your thighs stretch.',
			'Squeeze your glutes to stand up.'
		],
		breathing: LOWER,
		mistakes: ['Rounding your back', 'Trying to touch the floor'],
		tips: { 'jambes-longues': TIP_5, 'bras-courts': TIP_6 }
	},
	'rowing-barre': {
		name: 'Barbell bent-over row',
		steps: [
			'Lean forward from your hips, back flat.',
			'Let the bar hang, arms straight.',
			'Pull the bar toward your navel.',
			'Lower it without moving your back.'
		],
		breathing: PULL,
		mistakes: ['Standing up on every rep', 'Pulling with your wrists'],
		tips: { 'jambes-longues': 'Bend your knees more to relieve your lower back.' }
	},
	'developpe-militaire': {
		name: 'Barbell overhead press',
		steps: [
			'Stand with the bar on your upper chest, hands just wider than your shoulders.',
			'Squeeze your belly and glutes.',
			'Push the bar overhead, moving your chin back slightly.',
			'Lower it with control.'
		],
		breathing: PUSH,
		mistakes: ['Leaning back', 'Pushing the bar forward'],
		tips: { 'bras-longs': 'Increase the weight in very small steps: the path is longer for you.' }
	},
	'hip-thrust': {
		name: 'Barbell hip thrust',
		steps: [
			'Rest your upper back on a sturdy bench.',
			'Place the bar on the crease of your hips, with padding.',
			'Raise your hips until shoulders and knees line up.',
			'Squeeze your glutes for one second, then lower.'
		],
		breathing: EFFORT,
		mistakes: ['Arching your lower back at the top', 'Pushing through your toes'],
		tips: { 'jambes-longues': 'Move your feet forward a little: your shins should be vertical at the top.' }
	},
	traction: {
		name: 'Pull-up',
		steps: [
			'Hang with your hands wider than your shoulders, palms forward.',
			'Pull your shoulders down, away from your ears.',
			'Pull your elbows down until your chin clears the bar.',
			'Lower slowly until your arms are almost straight.'
		],
		breathing: PULL,
		mistakes: ['Swinging', 'Dropping down suddenly'],
		tips: { 'bras-longs': 'Do fewer reps per set: your path is longer.' }
	},
	'traction-supination': {
		name: 'Chin-up',
		steps: [
			'Hang with your hands shoulder-width apart, palms facing you.',
			'Pull your shoulders down, away from your ears.',
			'Pull until your chin is above the bar.',
			'Lower slowly.'
		],
		breathing: PULL,
		mistakes: ['Swinging', 'Snapping your elbows straight at the bottom']
	},
	'traction-elastique': {
		name: 'Band-assisted pull-up',
		steps: [
			'Hook a thick band over the bar and put your feet in it.',
			'Hang with straight arms.',
			'Pull your elbows toward your ribs.',
			'Lower slowly, without dropping.'
		],
		breathing: PULL,
		mistakes: ['Using a worn or badly fixed band', 'Bouncing at the bottom']
	},
	'suspension-active': {
		name: 'Active hang',
		steps: [
			'Hang with your hands shoulder-width apart.',
			'Without bending your arms, pull your shoulders away from your ears.',
			'Hold the position, belly tight.',
			'Put your feet on the floor to finish, without jumping.'
		],
		breathing: CALM,
		mistakes: ['Hanging loose, shoulders by your ears', 'Bending your elbows']
	},
	'releve-genoux-suspendu': {
		name: 'Hanging knee raise',
		steps: [
			'Hang from the bar, shoulders low.',
			'Raise your knees toward your chest.',
			'Curl your pelvis slightly at the top.',
			'Lower slowly, without swinging.'
		],
		breathing: 'Breathe out as you raise your knees, breathe in on the way down.',
		mistakes: ['Using momentum', 'Letting your legs drop']
	},
	'rowing-australien': {
		name: 'Inverted row under a low bar',
		steps: [
			'Set a solid bar at hip height.',
			'Lie under it, body straight, heels on the floor.',
			'Pull your chest toward the bar.',
			'Lower slowly, arms straight.'
		],
		breathing: PULL,
		mistakes: ['Letting your hips sag', 'Using a bar that can move'],
		tips: { 'jambes-longues': 'Bend your knees, feet flat, if your body is too heavy to keep straight.' }
	},
	'tirage-elastique-assis': {
		name: 'Seated band row',
		steps: [
			'Sit on the floor and loop the band around your feet.',
			'Back straight, arms stretched in front of you.',
			'Pull your elbows back, along your body.',
			'Squeeze your shoulder blades, then return slowly.'
		],
		breathing: PULL,
		mistakes: ['Leaning back', 'Shrugging your shoulders'],
		tips: { 'jambes-longues': 'Bend your knees a little or sit on a cushion to keep your back straight.' }
	},
	'tirage-vertical-elastique': {
		name: 'Band lat pulldown',
		steps: [
			'Fix the band up high, to a solid point.',
			'Hold one end in each hand, arms raised.',
			'Pull your elbows toward your ribs.',
			'Let them rise slowly, resisting.'
		],
		breathing: PULL,
		mistakes: ['Leaning back', 'Fixing the band to a weak point']
	},
	'developpe-elastique': {
		name: 'Standing band press',
		steps: [
			'Fix the band behind you, at chest height.',
			'One foot in front of the other, hands near your chest.',
			'Push your hands straight ahead.',
			'Return slowly, without letting it pull you.'
		],
		breathing: PUSH,
		mistakes: ['Leaning forward', 'Shrugging your shoulders']
	},
	'ecarte-elastique': {
		name: 'Band pull-apart',
		steps: [
			'Stand and hold the band in front of you at shoulder height.',
			'Open your arms to form a T.',
			'Squeeze your shoulder blades.',
			'Return slowly.'
		],
		breathing: PULL,
		mistakes: ['Arching your back', 'Shrugging your shoulders'],
		tips: { 'bras-longs': 'Move your hands closer together on the band to keep it tight.' }
	},
	'curl-elastique': {
		name: 'Band biceps curl',
		steps: [
			'Stand on the middle of the band.',
			'Hold one end in each hand, elbows by your sides.',
			'Bend your arms toward your shoulders.',
			'Lower slowly.'
		],
		breathing: LIFT,
		mistakes: ['Moving your elbows forward', 'Letting the band snap down']
	},
	'extension-triceps-elastique': {
		name: 'Band triceps extension',
		steps: [
			'Fix the band up high, in front of you.',
			'Keep your elbows by your sides, forearms bent.',
			'Straighten your arms down.',
			'Come back up slowly to a right angle.'
		],
		breathing: EFFORT,
		mistakes: ['Lifting your elbows away', 'Pushing with your body weight']
	},
	'squat-elastique': {
		name: 'Band squat',
		steps: [
			'Place your feet on the band, shoulder-width apart.',
			'Hold the ends at shoulder height.',
			'Lower your hips back and down.',
			'Push against the resistance to stand up.'
		],
		breathing: LOWER,
		mistakes: ['Letting the band slip under your feet', 'Letting your knees cave in'],
		tips: { 'jambes-longues': TIP_1, robuste: TIP_3 }
	},
	'charniere-elastique': {
		name: 'Band hip hinge',
		steps: [
			'Fix the band behind you, near the floor.',
			'Pass it between your legs and hold it with both hands.',
			'Push your hips back, back flat.',
			'Push your hips forward to stand up.'
		],
		breathing: EFFORT,
		mistakes: ['Pulling with your arms', 'Rounding your back'],
		tips: { 'jambes-longues': TIP_5 }
	},
	'pas-lateral-elastique': {
		name: 'Lateral band walk',
		steps: [
			'Place a small band just above your knees.',
			'Bend your knees slightly.',
			'Take a step to the side without releasing the tension.',
			'Bring the other foot in slowly.'
		],
		breathing: EVEN,
		mistakes: ['Letting your knees cave in', 'Swaying your torso']
	},
	'rotation-elastique': {
		name: 'Diagonal band chop',
		steps: [
			'Fix the band up high, at your side.',
			'Grip it with both hands, arms almost straight.',
			'Pull diagonally toward the opposite hip.',
			'Return slowly, then switch sides.'
		],
		breathing: PULL,
		mistakes: ['Pulling with your arms only', 'Going too fast']
	},
	'kickback-elastique': {
		name: 'Band hip extension',
		steps: [
			'Loop a band around your ankles.',
			'Hold the back of a sturdy chair.',
			'Stretch one leg backward.',
			'Return slowly, then switch legs.'
		],
		breathing: EFFORT,
		mistakes: ['Arching your lower back', 'Leaning further and further forward']
	},
	'rotation-externe-elastique': {
		name: 'Band shoulder rotation',
		steps: [
			'Elbows bent against your body, hold the band in front of you.',
			'Move your hands apart without lifting your elbows away.',
			'Hold for one second.',
			'Return slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Lifting your elbows away', 'Bending your wrists']
	},
	'presse-cuisses': {
		name: 'Leg press',
		steps: [
			'Sit with your back and hips against the backrest.',
			'Place your feet hip-width apart on the platform.',
			'Bend your knees without lifting your hips.',
			'Push the platform away without locking your knees.'
		],
		breathing: LOWER,
		mistakes: ['Lifting your lower back', 'Locking your knees'],
		tips: { 'jambes-longues': 'Place your feet a little higher and go less low.' }
	},
	'extension-jambes-machine': {
		name: 'Leg extension machine',
		steps: [
			'Line up your knees with the machine’s pivot.',
			'Place the pad above your ankles.',
			'Straighten your legs smoothly.',
			'Lower over two seconds.'
		],
		breathing: EFFORT,
		mistakes: ['Kicking the load up', 'Lifting your hips off the seat']
	},
	'flexion-jambes-machine': {
		name: 'Leg curl machine',
		steps: [
			'Line up your knees with the machine’s pivot.',
			'Place the pad behind your ankles.',
			'Bend your knees backward.',
			'Return slowly, legs almost straight.'
		],
		breathing: EFFORT,
		mistakes: ['Arching your back', 'Letting the load snap back']
	},
	'tirage-vertical-machine': {
		name: 'Lat pulldown machine',
		steps: [
			'Sit down, thighs secured, arms raised.',
			'First pull your shoulders down.',
			'Pull the bar toward your upper chest.',
			'Let it rise slowly, arms almost straight.'
		],
		breathing: PULL,
		mistakes: ['Pulling behind your neck', 'Leaning far back']
	},
	'tirage-horizontal-machine': {
		name: 'Seated cable row',
		steps: [
			'Sit down, feet braced, knees slightly bent.',
			'Back straight, arms stretched in front of you.',
			'Pull the handle toward your navel.',
			'Return slowly without rounding your back.'
		],
		breathing: PULL,
		mistakes: ['Rocking back and forth', 'Shrugging your shoulders']
	},
	'developpe-machine': {
		name: 'Seated chest press machine',
		steps: [
			'Adjust the seat so the handles are at chest height.',
			'Keep your back against the backrest.',
			'Push the handles in front of you.',
			'Return slowly.'
		],
		breathing: PUSH,
		mistakes: ['Locking your elbows', 'Lifting your back away'],
		tips: { 'bras-longs': 'Set the starting point a little further forward so your shoulders do not overstretch.' }
	},
	'triceps-poulie': {
		name: 'Cable triceps pushdown',
		steps: [
			'Stand facing the high pulley, elbows by your sides.',
			'Straighten your arms down.',
			'Hold for one second.',
			'Come back up to a right angle.'
		],
		breathing: EFFORT,
		mistakes: ['Rolling your shoulders forward', 'Flaring your elbows']
	},
	'assis-debout': {
		name: 'Sit to stand',
		steps: [
			'Sit on the edge of a sturdy chair, feet flat.',
			'Bring your torso forward over your feet.',
			'Stand up without using your hands if you can.',
			'Sit back down slowly.'
		],
		breathing: 'Breathe out as you stand, breathe in as you sit.',
		mistakes: ['Dropping onto the chair', 'Letting your knees cave in'],
		tips: { 'jambes-longues': 'Use a higher chair or add a firm cushion.' }
	},
	squat: {
		name: 'Bodyweight squat',
		steps: [
			'Stand with your feet shoulder-width apart.',
			'Push your hips back and bend your knees.',
			'Go as low as you can with a flat back.',
			'Push through your whole foot to stand up.'
		],
		breathing: LOWER,
		mistakes: ['Lifting your heels', 'Letting your knees cave in'],
		tips: { 'jambes-longues': TIP_1, 'jambes-courtes': TIP_2, robuste: TIP_3 }
	},
	'squat-sumo': {
		name: 'Wide-stance squat',
		steps: [
			'Place your feet wide apart, toes turned out.',
			'Keep your torso upright.',
			'Lower while opening your knees.',
			'Squeeze your inner thighs to stand up.'
		],
		breathing: LOWER,
		mistakes: ['Letting your knees cave in', 'Leaning your torso'],
		tips: { 'jambes-longues': 'This wide stance needs less forward lean: it suits you well.' }
	},
	'chaise-mur': {
		name: 'Wall sit',
		steps: [
			'Press your back against the wall, feet forward.',
			'Slide down until your knees are bent.',
			'Hold the position, back against the wall.',
			'Push through your heels to stand up.'
		],
		breathing: CALM,
		mistakes: ['Pressing your hands on your thighs', 'Letting your knees go past your toes'],
		tips: { 'jambes-longues': 'Move your feet a little further from the wall.' }
	},
	pompe: {
		name: 'Push-up',
		steps: [
			'Hands on the floor, slightly wider than your shoulders.',
			'Keep your body straight, from head to heels.',
			'Lower your chest close to the floor.',
			'Push the floor away without arching your back.'
		],
		breathing: PUSH,
		mistakes: ['Letting your hips sag', 'Flaring your elbows at a right angle'],
		tips: { 'bras-longs': 'Place your hands a little wider to shorten the path.' }
	},
	'pompe-genoux': {
		name: 'Knee push-up',
		steps: [
			'Hands on the floor, knees on a mat.',
			'Line up your head, back and thighs.',
			'Lower your chest close to the floor.',
			'Push the floor away, staying in line.'
		],
		breathing: PUSH,
		mistakes: ['Leaving your hips in the air', 'Poking your head forward']
	},
	'pompe-mur': {
		name: 'Wall push-up',
		steps: [
			'Face the wall, hands at chest height.',
			'Take one step back, body straight.',
			'Bend your elbows to bring your face close to the wall.',
			'Push the wall away slowly.'
		],
		breathing: PUSH,
		mistakes: ['Bending at the hips', 'Shrugging your shoulders']
	},
	'pompe-inclinee': {
		name: 'Incline push-up',
		steps: [
			'Place your hands on a bench or a well-braced chair.',
			'Step your feet back, body straight.',
			'Lower your chest toward the support.',
			'Push away, keeping your belly tight.'
		],
		breathing: PUSH,
		mistakes: ['Using a support that slides', 'Arching your back']
	},
	'pompe-declinee': {
		name: 'Decline push-up',
		steps: [
			'Place your feet on a sturdy bench, hands on the floor.',
			'Squeeze your belly and glutes.',
			'Lower your chest slowly.',
			'Push the floor away, body straight.'
		],
		breathing: PUSH,
		mistakes: ['Arching your lower back', 'Letting your head touch the floor']
	},
	'pompe-pike': {
		name: 'Pike push-up',
		steps: [
			'Hands and feet on the floor, hips toward the ceiling.',
			'Look at your feet, neck long.',
			'Bend your elbows to bring your head close to the floor.',
			'Push the floor away from you.'
		],
		breathing: PUSH,
		mistakes: ['Dropping your hips', 'Resting your head on the floor'],
		tips: { 'jambes-longues': 'Bend your knees a little to keep your hips high.' }
	},
	'dips-chaise': {
		name: 'Chair dips',
		steps: [
			'Hands on the edge of a chair braced against a wall.',
			'Step your feet forward, hips just in front of the seat.',
			'Bend your elbows backward, without straining your shoulders.',
			'Straighten your arms to come up.'
		],
		breathing: PUSH,
		mistakes: ['Going too low', 'Moving your hips away from the chair'],
		tips: { 'bras-longs': TIP_8 }
	},
	nageur: {
		name: 'Floor swimmer',
		steps: [
			'Lie on your front, arms stretched out in front of you.',
			'Lift your chest and arms slightly.',
			'Sweep your hands out and around to your hips.',
			'Squeeze your shoulder blades, then reach forward again.'
		],
		breathing: 'Breathe out as you bring your arms back, breathe in as you reach.',
		mistakes: ['Lifting your head', 'Straining your lower back']
	},
	'tirage-serviette': {
		name: 'Towel pulldown',
		steps: [
			'Hold a towel tight above your head.',
			'Pull both hands outward, without letting go of the tension.',
			'Lower your elbows toward your ribs, keeping it tight.',
			'Come back up slowly.'
		],
		breathing: PULL,
		mistakes: ['Letting the towel go slack', 'Shrugging your shoulders']
	},
	'fente-appui': {
		name: 'Small supported lunge',
		steps: [
			'Hold the back of a sturdy chair.',
			'Place one foot in front, the other behind on its toes.',
			'Lower by a few centimeters, torso upright.',
			'Push through your front foot to come up.'
		],
		breathing: LOWER,
		mistakes: ['Going down into pain', 'Leaning heavily on the chair']
	},
	'fente-arriere': {
		name: 'Reverse lunge',
		steps: [
			'Stand with your hands on your hips.',
			'Take a big step back.',
			'Lower your back knee close to the floor.',
			'Push through your front foot to return.'
		],
		breathing: LOWER,
		mistakes: ['Taking too short a step', 'Letting your front knee cave in'],
		tips: { 'jambes-longues': TIP_4 }
	},
	'fente-avant': {
		name: 'Forward lunge',
		steps: [
			'Stand with your hands on your hips.',
			'Take a big step forward.',
			'Lower until both knees are bent at a right angle.',
			'Push the floor away to stand back up.'
		],
		breathing: LOWER,
		mistakes: ['Leaning your torso forward', 'Stepping too close'],
		tips: { 'jambes-longues': TIP_4 }
	},
	'fente-laterale': {
		name: 'Side lunge',
		steps: [
			'Stand with your feet very wide apart.',
			'Bend one knee and push your hips back on that side.',
			'Keep the other leg straight, foot flat.',
			'Push the floor away to return to the center.'
		],
		breathing: LOWER,
		mistakes: ['Lifting your heel', 'Letting your knee cave in']
	},
	'squat-bulgare': {
		name: 'Bulgarian split squat',
		steps: [
			'Rest the top of one foot on a sturdy support behind you.',
			'Move the other foot one big step forward.',
			'Lower straight down.',
			'Push through your front heel to come up.'
		],
		breathing: LOWER,
		mistakes: ['Pushing with your back leg', 'Standing too close to the support'],
		tips: { 'jambes-longues': TIP_7 }
	},
	'montee-marche': {
		name: 'Step-up',
		steps: [
			'Place your whole foot on a sturdy step.',
			'Lean slightly forward.',
			'Push through your upper leg to step up.',
			'Lower slowly with control.'
		],
		breathing: LIFT,
		mistakes: ['Springing off your lower leg', 'Placing only your toes on the step'],
		tips: { 'jambes-courtes': 'Choose a lower step, so your knee does not bend past a right angle.' }
	},
	'pont-fessier': {
		name: 'Glute bridge',
		steps: [
			'Lie on your back, feet flat near your hips.',
			'Squeeze your glutes and raise your hips.',
			'Line up shoulders, hips and knees.',
			'Lower slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Arching your lower back', 'Pushing through your toes']
	},
	'pont-une-jambe': {
		name: 'Single-leg glute bridge',
		steps: [
			'Lie on your back, one foot on the floor, the other leg straight.',
			'Push through your heel to raise your hips.',
			'Keep your pelvis level.',
			'Lower slowly, then switch legs.'
		],
		breathing: EFFORT,
		mistakes: ['Letting one hip drop', 'Arching your back']
	},
	'charniere-hanche': {
		name: 'Hip hinge',
		steps: [
			'Stand with your hands on your hips, knees soft.',
			'Push your hips back as if to close a door.',
			'Keep your back flat; your torso tips forward on its own.',
			'Squeeze your glutes to stand up.'
		],
		breathing: LOWER,
		mistakes: ['Rounding your back', 'Bending your knees too much'],
		tips: { 'jambes-longues': TIP_5 }
	},
	'souleve-une-jambe': {
		name: 'Single-leg hinge',
		steps: [
			'Stand on one leg, knee soft.',
			'Lean your torso forward as your other leg goes back.',
			'Keep your hips facing the floor.',
			'Stand back up, then switch legs.'
		],
		breathing: LOWER,
		mistakes: ['Opening your hip to the side', 'Rounding your back']
	},
	'extension-hanche-sol': {
		name: 'Hip extension on all fours',
		steps: [
			'On all fours, hands under your shoulders.',
			'Keep your knee bent and push one heel toward the ceiling.',
			'Stop when your thigh is in line with your back.',
			'Lower slowly, then switch legs.'
		],
		breathing: EFFORT,
		mistakes: ['Arching your lower back', 'Swinging your leg']
	},
	'mollets-debout': {
		name: 'Standing calf raise',
		steps: [
			'Stand with your feet hip-width apart.',
			'Rise onto your toes.',
			'Hold for one second.',
			'Lower slowly. Hold on to a wall if needed.'
		],
		breathing: LIFT,
		mistakes: ['Bouncing', 'Rolling onto the edges of your feet']
	},
	'abduction-allongee': {
		name: 'Side-lying leg raise',
		steps: [
			'Lie on your side, legs straight, head on your arm.',
			'Raise your top leg, foot pointing forward.',
			'Stop before your pelvis tips.',
			'Lower slowly, then switch sides.'
		],
		breathing: 'Breathe out as you raise your leg, breathe in on the way down.',
		mistakes: ['Rolling your pelvis back', 'Turning your foot toward the ceiling']
	},
	'planche-genoux': {
		name: 'Knee plank',
		steps: [
			'Forearms on the floor, elbows under your shoulders.',
			'Move your knees back and lower your hips.',
			'Line up your head, back and thighs.',
			'Tighten your belly and hold.'
		],
		breathing: CALM,
		mistakes: ['Letting your belly sag', 'Lifting your hips']
	},
	planche: {
		name: 'Plank',
		steps: [
			'Forearms on the floor, elbows under your shoulders.',
			'Straighten your legs, resting on your toes.',
			'Squeeze your belly and glutes.',
			'Hold without arching your back.'
		],
		breathing: CALM,
		mistakes: ['Letting your hips sag', 'Holding your breath'],
		tips: { 'jambes-longues': 'Move your feet apart a little to be more stable.' }
	},
	'planche-laterale-genoux': {
		name: 'Side plank on knees',
		steps: [
			'On your side, knees bent, straight arm or forearm on the floor.',
			'Raise your hips.',
			'Line up your head, pelvis and knees.',
			'Hold, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Letting your pelvis drop', 'Sinking into your shoulder']
	},
	'planche-laterale': {
		name: 'Side plank',
		steps: [
			'On your side, legs straight, hand or forearm under your shoulder.',
			'Raise your hips.',
			'Keep your body in a straight line.',
			'Hold, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Letting your pelvis drop', 'Turning your torso toward the floor'],
		tips: { 'jambes-longues': 'Place your top foot in front of the other for more stability.' }
	},
	'planche-epaules': {
		name: 'Plank with shoulder taps',
		steps: [
			'In a high push-up position, feet apart.',
			'Lift one hand and touch the opposite shoulder.',
			'Put it down gently.',
			'Alternate without moving your hips.'
		],
		breathing: EVEN,
		mistakes: ['Rocking your pelvis', 'Going too fast']
	},
	'gainage-ours': {
		name: 'Bear hold',
		steps: [
			'On all fours, toes tucked under.',
			'Lift your knees a few centimeters.',
			'Keep your back flat.',
			'Hold, then put your knees down.'
		],
		breathing: CALM,
		mistakes: ['Lifting your hips too high', 'Rounding your back']
	},
	'dead-bug': {
		name: 'Dead bug',
		steps: [
			'On your back, arms toward the ceiling, knees at a right angle.',
			'Press your lower back into the floor.',
			'Stretch out one arm and the opposite leg.',
			'Return slowly and switch sides.'
		],
		breathing: 'Breathe out as you stretch, breathe in as you return.',
		mistakes: ['Lifting your lower back', 'Going too fast']
	},
	'bird-dog': {
		name: 'Bird dog',
		steps: [
			'On all fours, back flat.',
			'Stretch one leg behind and the opposite arm in front.',
			'Hold for one to two seconds.',
			'Return slowly and switch sides.'
		],
		breathing: 'Breathe out as you stretch, breathe in as you return.',
		mistakes: ['Arching your back', 'Lifting your leg too high']
	},
	superman: {
		name: 'Superman',
		steps: [
			'Lie on your front, arms in front of you.',
			'Lift your arms and legs a little.',
			'Keep your neck long, eyes on the floor.',
			'Lower slowly.'
		],
		breathing: LIFT,
		mistakes: ['Lifting your head', 'Going too high']
	},
	crunch: {
		name: 'Crunch',
		steps: [
			'On your back, feet flat, arms toward your knees.',
			'Tuck your chin in slightly.',
			'Breathe out and lift your shoulders.',
			'Lower slowly, one vertebra at a time.'
		],
		breathing: LIFT,
		mistakes: ['Pulling on your neck', 'Using momentum']
	},
	'abaisse-jambes': {
		name: 'Leg lowers',
		steps: [
			'On your back, legs toward the ceiling.',
			'Press your lower back into the floor.',
			'Lower your legs as far as your back stays on the floor.',
			'Tighten your belly to bring them up.'
		],
		breathing: 'Breathe out on the way down, breathe in on the way up.',
		mistakes: ['Letting your back arch', 'Dropping your legs'],
		tips: { 'jambes-longues': 'Bend your knees: your long legs put more load on your back.' }
	},
	'gainage-creux': {
		name: 'Hollow body hold',
		steps: [
			'On your back, press your lower back into the floor.',
			'Lift your shoulders, arms behind your head.',
			'Stretch your legs just above the floor.',
			'Hold without arching your back.'
		],
		breathing: CALM,
		mistakes: ['Lifting your lower back', 'Holding your breath'],
		tips: { 'jambes-longues': 'Keep your knees bent as long as your back arches.' }
	},
	'rotation-debout': {
		name: 'Standing torso rotation',
		steps: [
			'Stand with your feet hip-width apart, arms in front of you.',
			'Gently turn your torso to one side.',
			'Keep your pelvis facing forward.',
			'Return to the center, then turn to the other side.'
		],
		breathing: 'Breathe out as you turn, breathe in at the center.',
		mistakes: ['Turning in jerks', 'Forcing at the end of the movement']
	},
	'velo-au-sol': {
		name: 'Bicycle crunch',
		steps: [
			'On your back, hands near your temples.',
			'Lift your shoulders and bend one knee.',
			'Turn your torso toward that knee as the other leg straightens.',
			'Alternate slowly.'
		],
		breathing: EVEN,
		mistakes: ['Pulling on your neck', 'Pedaling too fast']
	},
	'porter-sac': {
		name: 'Bear-hug backpack walk',
		steps: [
			'Fill a backpack with a light weight.',
			'Hug it to your chest with both arms.',
			'Stand tall, belly tight.',
			'Walk slowly, on the spot or moving forward.'
		],
		breathing: EVEN,
		mistakes: ['Leaning back', 'Picking up the bag with a rounded back']
	},
	'marche-gainee': {
		name: 'Slow braced march',
		steps: [
			'Stand with your fists clenched by your sides.',
			'Stand tall, belly tight.',
			'Slowly raise one knee to hip height.',
			'Hold for one second, then switch. Stay near a support if needed.'
		],
		breathing: EVEN,
		mistakes: ['Leaning back', 'Going too fast']
	},
	'marche-sur-place': {
		name: 'March in place',
		steps: [
			'Stand with your arms bent.',
			'Raise your knees one after the other.',
			'Swing your arms opposite your legs.'
		],
		breathing: EVEN,
		mistakes: ['Stamping your feet', 'Looking at the floor']
	},
	'marche-rapide': {
		name: 'Brisk walking',
		steps: [
			'Walk outdoors or on a treadmill.',
			'Land on your heel and roll through your foot.',
			'Speed up until you breathe a little faster.'
		],
		breathing: EVEN,
		mistakes: ['Taking steps that are too long', 'Leaning your torso forward']
	},
	course: {
		name: 'Running',
		steps: [
			'Run outdoors or on a treadmill.',
			'Take short strides, foot landing under your body.',
			'Keep your shoulders relaxed.',
			'Alternate with walking if you get out of breath.'
		],
		breathing: EVEN,
		mistakes: ['Starting too fast', 'Landing your foot far in front of you'],
		tips: { 'jambes-longues': 'Shorten your stride and take quicker steps to spare your knees.' }
	},
	'montees-genoux': {
		name: 'High knees',
		steps: [
			'Run in place, bringing your knees up.',
			'Stay on the balls of your feet.',
			'Keep your torso upright and your belly tight.'
		],
		breathing: SHORT,
		mistakes: ['Leaning back', 'Landing on your heels']
	},
	'talons-fesses': {
		name: 'Butt kicks',
		steps: [
			'Run in place.',
			'Bring your heels toward your glutes.',
			'Keep your thighs almost vertical.'
		],
		breathing: EVEN,
		mistakes: ['Arching your back', 'Landing hard']
	},
	'jumping-jack': {
		name: 'Jumping jack',
		steps: [
			'Stand with your feet together, arms by your sides.',
			'Jump, spreading your feet and raising your arms.',
			'Jump again to return.',
			'Land softly, bending your knees a little.'
		],
		breathing: SHORT,
		mistakes: ['Landing with stiff legs', 'Letting your knees cave in']
	},
	'pas-lateral': {
		name: 'Side step without jumping',
		steps: [
			'Step to the side, opening your arms.',
			'Bring your other foot in.',
			'Go back the other way, without jumping.'
		],
		breathing: EVEN,
		mistakes: ['Crossing your feet', 'Dragging your feet']
	},
	patineur: {
		name: 'Skater jumps',
		steps: [
			'Jump to the side and land on one leg.',
			'Absorb the landing by bending your knee and hip.',
			'Let your other leg pass behind.',
			'Go back to the other side.'
		],
		breathing: JUMP,
		mistakes: ['Letting your knee cave in', 'Jumping too far to stay stable']
	},
	'corde-imaginaire': {
		name: 'Imaginary jump rope',
		steps: [
			'Elbows by your sides, turn your wrists.',
			'Jump a few centimeters off the floor.',
			'Stay on the balls of your feet, knees soft.'
		],
		breathing: EVEN,
		mistakes: ['Jumping too high', 'Landing on your heels']
	},
	boxe: {
		name: 'Shadow boxing',
		steps: [
			'One foot forward, fists in front of your face.',
			'Throw a straight punch in front of you.',
			'Bring it back quickly to protect your face.',
			'Alternate arms without locking your elbows.'
		],
		breathing: 'Breathe out with each punch.',
		mistakes: ['Locking your elbows', 'Dropping your other fist']
	},
	step: {
		name: 'Rhythm step-ups',
		steps: [
			'Facing a low, sturdy step, step up with your whole foot.',
			'Bring the other foot up.',
			'Step down one foot after the other.',
			'Change your leading leg halfway through.'
		],
		breathing: EVEN,
		mistakes: ['Placing only your toes on the step', 'Looking away from the step']
	},
	'squat-saute': {
		name: 'Jump squat',
		steps: [
			'Lower into a squat, arms back.',
			'Jump, swinging your arms forward.',
			'Land softly, knees bent.',
			'Find your balance before the next one.'
		],
		breathing: 'Breathe in on the way down, breathe out as you jump.',
		mistakes: ['Landing with stiff legs', 'Letting your knees cave in']
	},
	grimpeur: {
		name: 'Mountain climber',
		steps: [
			'In a high push-up position, belly tight.',
			'Bring one knee toward your chest.',
			'Switch legs with a small jump.',
			'Keep your shoulders above your hands.'
		],
		breathing: SHORT,
		mistakes: ['Lifting your hips', 'Letting your back sag']
	},
	burpee: {
		name: 'Burpee',
		steps: [
			'Squat down and put your hands on the floor.',
			'Send your feet back, body straight.',
			'Bring your feet back near your hands.',
			'Stand up and jump, arms in the air.'
		],
		breathing: 'Breathe out as you jump, breathe in on the way down.',
		mistakes: ['Letting your hips sag', 'Landing with stiff legs']
	},
	velo: {
		name: 'Cycling',
		steps: [
			'Adjust the saddle: leg almost straight at the bottom.',
			'Pedal with light to medium resistance.',
			'Keep your shoulders and hands relaxed.'
		],
		breathing: EVEN,
		mistakes: ['Setting the saddle too low', 'Tensing up on the handlebars'],
		tips: { 'jambes-longues': 'Raise the saddle and move it back: with the pedal level, your knee should not go past it.' }
	},
	'velo-danseuse': {
		name: 'Standing cycling',
		steps: [
			'Increase the resistance before you stand up.',
			'Stand up, hips above the pedals.',
			'Pedal at a steady pace.',
			'Sit back down to recover.'
		],
		breathing: 'Breathe out hard and steadily.',
		mistakes: ['Standing up without resistance', 'Leaning heavily on the handlebars']
	},
	rameur: {
		name: 'Rowing machine',
		steps: [
			'Start with knees bent, arms straight, back straight.',
			'Push with your legs first.',
			'Lean back slightly, then pull the handle toward your belly.',
			'Return in reverse order: arms, torso, legs.'
		],
		breathing: PULL,
		mistakes: ['Pulling with your arms before you push', 'Rounding your back'],
		tips: { 'jambes-longues': 'Stop the return when your shins are vertical.' }
	},
	'chat-vache': {
		name: 'Cat-cow',
		steps: [
			'On all fours, hands under your shoulders.',
			'Round your back and look at your belly.',
			'Gently arch your back, opening your chest.',
			'Flow slowly from one to the other.'
		],
		breathing: 'Breathe out as you round, breathe in as you arch.',
		mistakes: ['Going too fast', 'Forcing your neck']
	},
	'posture-enfant': {
		name: 'Child’s pose',
		steps: [
			'On all fours, move your hips back toward your heels.',
			'Stretch your arms in front of you.',
			'Relax your head and shoulders.',
			'Breathe deeply.'
		],
		breathing: CALM,
		mistakes: ['Forcing your knees', 'Keeping your shoulders tense'],
		tips: { robuste: 'Open your knees to make room for your torso.' }
	},
	cobra: {
		name: 'Cobra pose',
		steps: [
			'Lie on your front, hands under your shoulders.',
			'Push gently to lift your chest.',
			'Keep your pelvis on the floor and your shoulders low.',
			'Lower slowly.'
		],
		breathing: CALM,
		mistakes: ['Shrugging your shoulders', 'Going beyond comfort']
	},
	'chien-tete-en-bas': {
		name: 'Downward-facing dog',
		steps: [
			'Hands and feet on the floor, knees bent.',
			'Push your hips toward the ceiling.',
			'Gently straighten your legs, heels toward the floor.',
			'Keep your back long and your head relaxed.'
		],
		breathing: CALM,
		mistakes: ['Rounding your back to straighten your legs', 'Forcing your heels down'],
		tips: { 'jambes-longues': 'Keep your knees bent: a long back matters more than straight legs.' }
	},
	'rotation-thoracique': {
		name: 'Chest opening on all fours',
		steps: [
			'On all fours, back flat.',
			'Raise one arm toward the ceiling, opening your chest.',
			'Follow your hand with your eyes.',
			'Return slowly, then switch sides.'
		],
		breathing: OPEN,
		mistakes: ['Turning your pelvis', 'Forcing your shoulder']
	},
	'genou-poitrine': {
		name: 'Knee to chest',
		steps: [
			'On your back, feet flat.',
			'Grab one knee with both hands.',
			'Gently bring it toward you.',
			'Hold, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Pulling in jerks', 'Lifting your head']
	},
	'bascule-bassin': {
		name: 'Pelvic tilt',
		steps: [
			'On your back, feet flat.',
			'Gently press your lower back into the floor.',
			'Relax to return to the natural curve.',
			'Repeat slowly.'
		],
		breathing: 'Breathe out as you press your back down, breathe in as you relax.',
		mistakes: ['Pushing with your legs', 'Holding your breath']
	},
	'etirement-ischios-sol': {
		name: 'Back-of-thigh stretch, on the floor',
		steps: [
			'Sit on the floor, legs straight.',
			'Sit tall, then lean forward from your hips.',
			'Move your hands toward your feet, without forcing.',
			'Hold and breathe.'
		],
		breathing: CALM,
		mistakes: ['Bouncing', 'Rounding your upper back to reach further'],
		tips: { 'jambes-longues': 'Sit on a cushion and bend your knees a little.' }
	},
	'etirement-hanche': {
		name: 'Front-of-hip stretch',
		steps: [
			'One knee on a mat, the other foot in front.',
			'Squeeze the glute on the side of the knee on the floor.',
			'Gently move your pelvis forward.',
			'Hold, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Arching your lower back', 'Leaning your torso forward']
	},
	'etirement-adducteurs': {
		name: 'Inner-thigh stretch',
		steps: [
			'Stand with your feet very wide apart, hands on your hips.',
			'Bend one knee and shift your pelvis to that side.',
			'Keep the other leg straight.',
			'Hold, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Bouncing', 'Lifting the foot of your straight leg']
	},
	'etirement-ischios-debout': {
		name: 'Back-of-thigh stretch, standing',
		steps: [
			'Rest one heel on a step or a low chair.',
			'Keep your leg almost straight.',
			'Lean forward from your hips, back flat.',
			'Hold, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Rounding your back', 'Locking your knee']
	},
	'etirement-quadriceps': {
		name: 'Front-of-thigh stretch',
		steps: [
			'Hold a chair with one hand.',
			'Grab your ankle behind you.',
			'Keep your knees close together and your pelvis straight.',
			'Hold, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Arching your back', 'Pulling hard on your foot'],
		tips: { 'bras-courts': 'Loop a towel around your ankle if you cannot reach it.' }
	},
	'etirement-mollets': {
		name: 'Calf stretch at the wall',
		steps: [
			'Hands on the wall, one foot far behind.',
			'Keep your back heel on the floor, leg straight.',
			'Move your pelvis toward the wall.',
			'Hold, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Lifting your heel', 'Turning your back foot outward']
	},
	'mobilite-cheville': {
		name: 'Knee to wall',
		steps: [
			'One foot forward, a hand’s length from the wall.',
			'Move your knee toward the wall.',
			'Keep your heel firmly on the floor.',
			'Return, then switch feet after your set.'
		],
		breathing: CALM,
		mistakes: ['Lifting your heel', 'Letting your knee cave in']
	},
	'squat-profond-tenu': {
		name: 'Deep squat hold',
		steps: [
			'Feet a little wider than your shoulders.',
			'Go as low as possible, heels on the floor.',
			'Push your knees apart with your elbows.',
			'Hold and breathe. Use a support if needed.'
		],
		breathing: CALM,
		mistakes: ['Lifting your heels', 'Pushing through knee pain'],
		tips: { 'jambes-longues': 'Put a small wedge under your heels.' }
	},
	'balancement-jambe': {
		name: 'Leg swing',
		steps: [
			'Hold a sturdy chair with one hand.',
			'Swing one leg back and forth.',
			'Gradually swing wider, without forcing.',
			'Switch legs.'
		],
		breathing: EVEN,
		mistakes: ['Throwing your leg too hard', 'Rocking your torso']
	},
	'ouverture-poitrine': {
		name: 'Chest opener',
		steps: [
			'Stand and clasp your hands behind your back.',
			'Lower your shoulders.',
			'Move your hands away from your body, opening your chest.',
			'Hold and breathe.'
		],
		breathing: CALM,
		mistakes: ['Arching your lower back', 'Poking your head forward'],
		tips: { 'bras-courts': 'Hold a towel between your hands if you cannot clasp them.' }
	},
	'cercles-bras': {
		name: 'Big arm circles',
		steps: [
			'Stand with your arms by your sides.',
			'Make big circles backward.',
			'Bring your arms close to your ears.',
			'Change direction halfway through the set.'
		],
		breathing: 'Breathe in with your arms up, breathe out on the way down.',
		mistakes: ['Arching your back', 'Going too fast']
	},
	'inclinaison-laterale': {
		name: 'Standing side bend',
		steps: [
			'Stand with your feet apart.',
			'Raise one arm above your head.',
			'Lean to the opposite side.',
			'Return slowly, then switch sides.'
		],
		breathing: LEAN,
		mistakes: ['Leaning your torso forward', 'Locking your hip']
	},
	'etirement-triceps': {
		name: 'Back-of-arm stretch',
		steps: [
			'Raise one arm and bend your elbow, hand behind your back.',
			'With your other hand, gently pull your elbow.',
			'Keep your head straight.',
			'Hold, then switch arms.'
		],
		breathing: CALM,
		mistakes: ['Pushing your head forward', 'Pulling hard on your elbow']
	},
	'extension-dos-debout': {
		name: 'Standing back extension',
		steps: [
			'Stand with your hands on your lower back.',
			'Lightly squeeze your glutes.',
			'Gently lean back.',
			'Stand straight again and repeat.'
		],
		breathing: LEAN,
		mistakes: ['Letting your head fall back', 'Going as far as pain']
	},
	'extension-genou-bureau': {
		name: 'Seated leg extension at the desk',
		steps: [
			'Sit with your back straight, feet flat.',
			'Straighten one leg under the desk.',
			'Hold for one to two seconds, toes toward you.',
			'Lower slowly, then switch legs.'
		],
		breathing: EFFORT,
		mistakes: ['Slumping in your seat', 'Kicking your leg up']
	},
	'mollets-assis': {
		name: 'Seated calf raise',
		steps: [
			'Sit with your feet flat under your knees.',
			'Lift both heels.',
			'Hold for one second.',
			'Lower slowly.'
		],
		breathing: EVEN,
		mistakes: ['Bouncing', 'Moving your feet too far forward']
	},
	'marche-assise': {
		name: 'Seated march',
		steps: [
			'Sit on the edge of the seat, back straight.',
			'Raise one knee a few centimeters.',
			'Put your foot down gently.',
			'Alternate without leaning back.'
		],
		breathing: EVEN,
		mistakes: ['Leaning on the backrest', 'Rounding your back']
	},
	'serrage-omoplates': {
		name: 'Shoulder blade squeeze',
		steps: [
			'Sit or stand, elbows bent at your sides.',
			'Pull your elbows back and down.',
			'Squeeze your shoulder blades for three seconds.',
			'Release.'
		],
		breathing: SQUEEZE,
		mistakes: ['Shrugging your shoulders', 'Arching your back']
	},
	'pompe-bureau': {
		name: 'Desk push-up',
		steps: [
			'Hands on the edge of a heavy, sturdy desk.',
			'Step your feet back, body straight.',
			'Lower your chest toward the desk.',
			'Push away slowly.'
		],
		breathing: PUSH,
		mistakes: ['Using a desk on wheels', 'Arching your back']
	},
	'extension-hanche-bureau': {
		name: 'Hip extension at the desk',
		steps: [
			'Stand with your hands on a sturdy desk.',
			'Lean forward slightly, back flat.',
			'Stretch one leg backward.',
			'Return slowly, then switch legs.'
		],
		breathing: EFFORT,
		mistakes: ['Arching your lower back', 'Raising your leg too high']
	},
	'abduction-bureau': {
		name: 'Side leg raise at the desk',
		steps: [
			'Stand facing the desk, hands resting on it.',
			'Move one leg out to the side.',
			'Keep your torso upright and your foot pointing forward.',
			'Return slowly, then switch legs.'
		],
		breathing: EFFORT,
		mistakes: ['Leaning your torso', 'Turning your foot toward the ceiling']
	},
	'pression-paumes': {
		name: 'Palm press',
		steps: [
			'Sit or stand, palms together in front of your chest, elbows out.',
			'Push your hands against each other.',
			'Hold without holding your breath.',
			'Release gently.'
		],
		breathing: CALM,
		mistakes: ['Shrugging your shoulders', 'Holding your breath']
	},
	'inclinaison-cou': {
		name: 'Neck side bend',
		steps: [
			'Sit or stand, shoulders relaxed.',
			'Gently tilt your ear toward your shoulder.',
			'Hold without pulling with your hand.',
			'Return to the center, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Raising your shoulder toward your ear', 'Making fast circles']
	},
	'chat-vache-assis': {
		name: 'Seated cat-cow',
		steps: [
			'Sit on the edge of the seat, hands on your knees.',
			'Open your chest and look ahead.',
			'Gently round your back, looking at your belly.',
			'Flow slowly from one to the other.'
		],
		breathing: 'Breathe in as you open, breathe out as you round.',
		mistakes: ['Moving only your head', 'Going too fast']
	},
	'inclinaison-assise': {
		name: 'Seated back release',
		steps: [
			'Sit with your feet flat and apart.',
			'Lean forward and let your arms hang.',
			'Relax your neck.',
			'Come up slowly, using your hands on your thighs.'
		],
		breathing: CALM,
		mistakes: ['Coming up too fast', 'Using an unlocked chair on wheels']
	},
	'etirement-poignets': {
		name: 'Wrist stretch',
		steps: [
			'Sit or stand and stretch one arm in front of you.',
			'Raise your hand, fingers toward the ceiling, and hold.',
			'Lower your hand, fingers toward the floor, and hold.',
			'Switch arms.'
		],
		breathing: CALM,
		mistakes: ['Pulling hard with your other hand', 'Shrugging your shoulder']
	},
	'pieds-decales': {
		name: 'Staggered stance balance',
		steps: [
			'Rest one hand on a countertop or a wall.',
			'Move one foot half a step forward: its heel beside the front of your other foot.',
			'Stand tall, looking far ahead.',
			'Hold the position, then switch feet.'
		],
		breathing: CALM,
		mistakes: ['Looking at your feet', 'Putting your full weight on your hand']
	},
	'pieds-ligne-appui': {
		name: 'Tandem stance with support',
		steps: [
			'Rest one hand on a countertop or a wall.',
			'Place one foot right in front of the other, heel to toe.',
			'Stand tall, looking far ahead.',
			'Gradually lighten your hand, then switch feet.'
		],
		breathing: CALM,
		mistakes: ['Looking at your feet', 'Locking your knees']
	},
	'pieds-ligne': {
		name: 'Tandem stance without support',
		steps: [
			'Start with one hand on the support, one foot right in front of the other.',
			'Let go and keep your hand just above it.',
			'Hold without moving your feet.',
			'Less than 10 s? Go back to the supported version.'
		],
		breathing: CALM,
		mistakes: ['Moving away from the support', 'Looking at your feet']
	},
	'une-jambe-appui': {
		name: 'Single-leg stance with support',
		steps: [
			'Rest one hand on a countertop or a wall.',
			'Lift one foot off the floor, knee in front of you.',
			'Keep your pelvis level and look far ahead.',
			'Put your foot down gently, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Leaning your torso to the side', 'Pressing your raised leg against the other']
	},
	'une-jambe': {
		name: 'Single-leg stance without support',
		steps: [
			'Start with one hand on the support and one foot off the floor.',
			'Let go and keep your hand just above it.',
			'Hold, then put your foot down and switch legs.',
			'Less than 10 s? Go back to the supported version.'
		],
		breathing: CALM,
		mistakes: ['Moving away from the support', 'Hopping to stay up']
	},
	'transfert-poids': {
		name: 'Weight shift',
		steps: [
			'Face a countertop, put both hands on it and stand with your feet apart.',
			'Slowly shift your weight onto one foot.',
			'Lighten the other foot without lifting it.',
			'Return to the middle and go to the other side.'
		],
		breathing: EVEN,
		mistakes: ['Leaning your torso instead of moving your pelvis', 'Going too fast']
	},
	'pointes-talons': {
		name: 'Toes then heels',
		steps: [
			'Put both hands on a countertop.',
			'Rise onto your toes and pause.',
			'Put your heels down.',
			'Raise your toes, heels on the floor, then lower them.'
		],
		breathing: EVEN,
		mistakes: ['Rocking back and forth', 'Pushing your hips back as you raise your toes']
	},
	'pas-cotes': {
		name: 'Slow side steps',
		steps: [
			'Face a countertop or a wall and keep your hands on it.',
			'Take a step to the side, then bring your other foot in.',
			'Take about ten steps one way.',
			'Come back the other way.'
		],
		breathing: EVEN,
		mistakes: ['Crossing your feet', 'Dragging your feet on the floor']
	},
	'marche-ligne': {
		name: 'Heel-to-toe walk',
		steps: [
			'Walk along a countertop or a wall, one hand on it.',
			'With each step, place your heel right in front of your other foot’s toes.',
			'Look far ahead and take about ten steps.',
			'Turn around slowly, then come back.'
		],
		breathing: EVEN,
		mistakes: ['Looking at your feet', 'Turning around suddenly']
	},
	'marche-arriere': {
		name: 'Slow backward walk',
		steps: [
			'Check that the floor behind you is clear.',
			'Walk along a countertop or a wall, one hand on it.',
			'Step one foot back, toes first, then heel.',
			'Take about ten small steps, then come back forward.'
		],
		breathing: EVEN,
		mistakes: ['Taking big steps', 'Leaning your torso back']
	},
	elliptique: {
		name: 'Elliptical trainer',
		steps: [
			'Hold the moving handles and place your whole foot on the pedal.',
			'Push and pull with your arms along with your legs.',
			'Keep your torso upright and your shoulders low.',
			'Set the resistance so that you can still talk.'
		],
		breathing: EVEN,
		mistakes: ['Clinging to the handles', 'Lifting your heels', 'Leaning forward']
	},
	'elliptique-arriere': {
		name: 'Backward elliptical',
		steps: [
			'Start forward, then slow down to a stop.',
			'Pedal backward, slowly, with little resistance.',
			'Keep your knees soft and your hands on the handles.'
		],
		breathing: EVEN,
		mistakes: ['Changing direction suddenly', 'Straightening your knees fully']
	},
	'elliptique-intervalles': {
		name: 'Elliptical intervals',
		steps: [
			'Warm up at an easy pace.',
			'Speed up clearly during the effort, staying in control.',
			'Pedal gently during the rest, without getting off.',
			'Finish with a few easy minutes.'
		],
		breathing: EVEN,
		mistakes: ['Going too fast from the first set', 'Stopping dead after the effort']
	},
	'marche-nordique': {
		name: 'Nordic walking',
		steps: [
			'Walk at a good pace, opposite arm and leg together.',
			'Plant the pole behind you, at an angle.',
			'Push on it until your hand passes your hip.',
			'Open your hand at the end of the push.'
		],
		breathing: EVEN,
		mistakes: ['Planting the poles in front of you', 'Moving the arm and leg on the same side']
	},
	'marche-cote': {
		name: 'Uphill walking',
		steps: [
			'Choose a path that climbs or hilly ground.',
			'Shorten your steps and lean only slightly, from your ankles.',
			'Push the ground with your whole foot.',
			'Walk down slowly, knees soft.'
		],
		breathing: EVEN,
		mistakes: ['Bending in half on the way up', 'Racing down the slope']
	},
	'course-fractionnee': {
		name: 'Interval running',
		steps: [
			'Jog for 10 minutes to warm up.',
			'Run fast but relaxed during the effort.',
			'Walk or jog during the rest.',
			'Keep the same speed from the first set to the last.'
		],
		breathing: EVEN,
		mistakes: ['Sprinting from the start', 'Doing it two days in a row']
	},
	'course-cote': {
		name: 'Hill running',
		steps: [
			'Choose a steady climb on firm ground.',
			'Run up with short strides, high knees and active arms.',
			'Look a few meters ahead.',
			'Walk back down: that is your rest.'
		],
		breathing: EVEN,
		mistakes: ['Running back down', 'Bending in half']
	},
	'foulees-bondissantes': {
		name: 'Bounding strides',
		steps: [
			'Go on soft ground: grass, dirt or a track.',
			'Push hard into the ground and drive the opposite knee up.',
			'Stay in the air for a moment with each stride.',
			'Land softly, foot under your body.'
		],
		breathing: EVEN,
		mistakes: ['Landing with a straight leg', 'Doing it on concrete', 'Carrying on when your landings get heavy']
	},
	'pas-chasses': {
		name: 'Side shuffle',
		steps: [
			'Bend your knees slightly, feet apart.',
			'Move sideways, one foot chasing the other.',
			'Stay low and light on the balls of your feet.',
			'After about ten steps, go back the other way.'
		],
		breathing: EVEN,
		mistakes: ['Crossing your feet', 'Standing up with each step']
	},
	'marche-chien': {
		name: 'Walk with your dog',
		steps: [
			'Hold the leash in your hand, without wrapping it around your wrist.',
			'Let your dog sniff first, then walk at a good pace.',
			'Keep it beside you or just in front.',
			'Bring water for both of you and avoid the hot hours.'
		],
		breathing: EVEN,
		mistakes: ['Looking at your phone', 'Wrapping the leash around your hand']
	},
	'marche-chien-rythmee': {
		name: 'Interval walk with your dog',
		steps: [
			'Walk easily for a few minutes.',
			'Speed up during the effort, until you breathe faster.',
			'Slow down during the rest and let your dog sniff.',
			'Follow its lead: if it lags behind, slow down.'
		],
		breathing: EVEN,
		mistakes: ['Pulling on the leash to make it follow', 'Speeding up on slippery ground']
	},
	'course-chien': {
		name: 'Run with your dog',
		steps: [
			'Check with your vet that your dog can run and has finished growing.',
			'Put a harness on it, linked to your belt by a bungee line.',
			'Start with short outings, at its pace.',
			'Avoid heat, and stop if it pants hard or lags behind.'
		],
		breathing: EVEN,
		mistakes: ['Attaching the line to a collar', 'Running right after its meal', 'Making outings longer too quickly']
	},
	'poussee-haute-assise': {
		name: 'Seated upward push',
		steps: [
			'Sit with your back straight, fists at shoulder height.',
			'Push your arms toward the ceiling, without arching your back.',
			'Tighten your shoulders for one second at the top.',
			'Lower slowly.'
		],
		breathing: PUSH,
		mistakes: ['Arching your lower back', 'Shrugging your shoulders toward your ears']
	},
	'rameur-assis': {
		name: 'Seated imaginary rowing',
		steps: [
			'Sit with your back straight, arms stretched in front of you, fists closed.',
			'Pull your elbows far behind you, close to your body.',
			'Squeeze your shoulder blades hard for two seconds.',
			'Stretch your arms again, slowly.'
		],
		breathing: PULL,
		mistakes: ['Shrugging your shoulders', 'Rocking to gain momentum']
	},
	'recul-assis': {
		name: 'Seated lean-back',
		steps: [
			'Sit at the front of the seat, hands in front of your chest.',
			'Tighten your belly and sit tall.',
			'Slowly lean back, back straight, without touching the backrest.',
			'Return to upright.'
		],
		breathing: 'Breathe in as you lean back, breathe out as you return.',
		mistakes: ['Rounding your back', 'Leaning back too far', 'Holding your breath']
	},
	'rotation-assise': {
		name: 'Seated torso rotation',
		steps: [
			'Sit with your back straight, arms in front of you.',
			'Gently turn your torso to one side.',
			'Keep your pelvis still on the seat.',
			'Return to the center, then turn to the other side.'
		],
		breathing: 'Breathe out as you turn, breathe in at the center.',
		mistakes: ['Turning in jerks', 'Lifting one hip off the seat']
	},
	'poussee-accoudoirs': {
		name: 'Armrest push-up',
		steps: [
			'Put your brakes on and place your hands on the armrests.',
			'Lower your shoulders, away from your ears.',
			'Straighten your arms to lift your hips off the cushion.',
			'Lower slowly, without dropping.'
		],
		breathing: PUSH,
		mistakes: ['Shrugging your shoulders', 'Forgetting the brakes', 'Carrying on despite shoulder discomfort']
	},
	'developpe-epaules-assis': {
		name: 'Seated dumbbell shoulder press',
		steps: [
			'Sit with your back straight, a dumbbell in each hand at shoulder height.',
			'Tighten your belly.',
			'Push the dumbbells toward the ceiling.',
			'Lower slowly to your shoulders.'
		],
		breathing: PUSH,
		mistakes: ['Arching your back', 'Going too heavy', 'Letting your arms drop']
	},
	'elevations-assises': {
		name: 'Seated lateral raise',
		steps: [
			'Sit with a light dumbbell in each hand, arms by your sides.',
			'Raise your arms out to the sides, elbows slightly bent.',
			'Stop at shoulder height.',
			'Lower slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Going higher than your shoulders', 'Shrugging your shoulders']
	},
	'curl-assis': {
		name: 'Seated dumbbell curl',
		steps: [
			'Sit on the edge of the seat, a dumbbell in each hand.',
			'Keep your elbows close to your body.',
			'Bend your elbows to lift the dumbbells.',
			'Lower slowly, without touching your thighs or the wheels.'
		],
		breathing: EFFORT,
		mistakes: ['Rocking', 'Moving your elbows forward']
	},
	'triceps-assis': {
		name: 'Seated triceps extension',
		steps: [
			'Sit and hold a light dumbbell with both hands above your head.',
			'Keep your elbows close to your ears.',
			'Bend your elbows to lower the dumbbell behind your head.',
			'Straighten your arms to raise it.'
		],
		breathing: 'Breathe in as you bend, breathe out as you straighten your arms.',
		mistakes: ['Flaring your elbows', 'Arching your back']
	},
	'tirage-assis': {
		name: 'Band row on a seat',
		steps: [
			'Fix the band in front of you, at chest height.',
			'Sit with your back straight and hold it with straight arms.',
			'Pull your elbows back, squeezing your shoulder blades.',
			'Return slowly.'
		],
		breathing: PULL,
		mistakes: ['Shrugging your shoulders', 'Leaning your torso back']
	},
	'developpe-assis': {
		name: 'Seated band press',
		steps: [
			'Fix the band behind you, at chest height.',
			'Sit with your back straight, hands near your chest.',
			'Push your hands straight ahead.',
			'Return slowly, without letting it pull you.'
		],
		breathing: PUSH,
		mistakes: ['Leaning forward', 'Shrugging your shoulders']
	},
	'tirage-haut-assis': {
		name: 'Seated band pulldown',
		steps: [
			'Fix the band firmly above you.',
			'Sit with your back straight and hold it with raised arms.',
			'Pull your elbows toward your ribs.',
			'Let your arms rise slowly.'
		],
		breathing: PULL,
		mistakes: ['Pulling behind your neck', 'Leaning back']
	},
	'ecarte-assis': {
		name: 'Seated band pull-apart',
		steps: [
			'Sit and hold the band in front of you at shoulder height.',
			'Open your arms to form a T.',
			'Squeeze your shoulder blades.',
			'Return slowly.'
		],
		breathing: PULL,
		mistakes: ['Shrugging your shoulders', 'Bending your wrists']
	},
	'rotation-epaule-assise': {
		name: 'Seated band shoulder rotation',
		steps: [
			'Sit with your elbows bent against your body, band between your hands.',
			'Move your hands apart without lifting your elbows away.',
			'Squeeze your shoulder blades for one second.',
			'Return slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Lifting your elbows away', 'Using a band that is too strong']
	},
	'moulinets-assis': {
		name: 'Seated arm cycling',
		steps: [
			'Sit with your back straight, fists in front of your chest.',
			'Turn your hands as if on pedals.',
			'Keep your shoulders low.',
			'Change direction halfway through.'
		],
		breathing: EVEN,
		mistakes: ['Shrugging your shoulders', 'Going too fast from the start']
	},
	'boxe-assise': {
		name: 'Seated boxing',
		steps: [
			'Sit with your back straight, fists in front of your face.',
			'Throw a straight punch in front of you.',
			'Bring it back quickly to protect your face.',
			'Alternate arms without locking your elbows.'
		],
		breathing: 'Breathe out with each punch.',
		mistakes: ['Locking your elbows', 'Rounding your back']
	},
	'talons-pointes-assis': {
		name: 'Seated heel taps',
		steps: [
			'Sit on the edge of the seat, feet flat.',
			'Move one heel in front of you, toes up.',
			'Bring your foot back flat.',
			'Alternate legs to a rhythm.'
		],
		breathing: EVEN,
		mistakes: ['Slumping against the backrest', 'Hitting the floor hard with your heel']
	},
	'pantin-assis': {
		name: 'Seated jumping jack',
		steps: [
			'Sit on the edge of the seat, back straight, feet together.',
			'Move your feet apart as you raise your arms out to the sides.',
			'Bring your feet and arms back together.',
			'Find a steady rhythm.'
		],
		breathing: EVEN,
		mistakes: ['Arching your back as you raise your arms', 'Landing your feet heavily']
	},
	'propulsion-fauteuil': {
		name: 'Wheelchair outing',
		steps: [
			'Choose flat, clear and safe ground.',
			'Place your hands toward the back of the push rims.',
			'Push long and forward, then let go.',
			'Let your hands swing back down smoothly.',
			'Keep a pace at which you can talk.'
		],
		breathing: EVEN,
		mistakes: ['Making lots of short, sharp pushes', 'Shrugging your shoulders', 'Forgetting to drink']
	},
	'propulsion-intervalles': {
		name: 'Wheelchair sprints',
		steps: [
			'Warm up for 5 minutes at an easy pace.',
			'Speed up on flat, clear ground.',
			'Push long, without shortening the movement.',
			'Recover by rolling gently.'
		],
		breathing: 'Breathe out with each push.',
		mistakes: ['Starting too hard', 'Speeding up on a slope or near traffic']
	},
	'atteinte-assise': {
		name: 'Seated far reach',
		steps: [
			'Sit with your back straight, one hand on your thigh.',
			'Stretch your other arm in front of you.',
			'Move your torso forward to touch an imaginary point, further away.',
			'Hold, then return with control.'
		],
		breathing: CALM,
		mistakes: ['Going further than you can control', 'Holding your breath']
	},
	'inclinaison-equilibre-assise': {
		name: 'Seated weight shift',
		steps: [
			'Sit with your back straight, arms slightly out.',
			'Slowly shift your weight onto one hip.',
			'Keep your balance for a moment.',
			'Return to the center, then go to the other side.'
		],
		breathing: CALM,
		mistakes: ['Going too fast', 'Moving away from a support if your trunk is weak']
	},
	'torsion-assise': {
		name: 'Seated twist',
		steps: [
			'Sit with your back very straight, hands on your thighs.',
			'Put one hand on the opposite knee, the other behind you.',
			'Sit tall, then gently turn your torso.',
			'Hold and breathe, then switch sides.'
		],
		breathing: 'Breathe in to grow taller, breathe out to turn a little more.',
		mistakes: ['Pulling hard with your arms', 'Rounding your back']
	},
	'inclinaison-cote-assise': {
		name: 'Seated side bend',
		steps: [
			'Sit with one hand on the seat or the wheel.',
			'Raise your other arm above your head.',
			'Gently lean toward the side of the resting hand.',
			'Return slowly, then switch sides.'
		],
		breathing: LEAN,
		mistakes: ['Lifting one hip', 'Leaning your torso forward']
	},
	'epaule-croisee': {
		name: 'Cross-body shoulder stretch',
		steps: [
			'Sit and bring one straight arm across your chest.',
			'With your other arm, gently draw it toward you.',
			'Keep your shoulder low.',
			'Hold, then switch arms.'
		],
		breathing: CALM,
		mistakes: ['Shrugging your shoulder', 'Pressing on your elbow']
	},
	'poitrine-assise': {
		name: 'Seated chest opener',
		steps: [
			'Sit at the front of the seat, back straight.',
			'Take your arms behind you, palms forward.',
			'Move your hands back, opening your chest.',
			'Hold and breathe.'
		],
		breathing: CALM,
		mistakes: ['Arching your lower back', 'Poking your head forward']
	},
	'cercles-epaules': {
		name: 'Elbow circles',
		steps: [
			'Sit with your fingers resting on your shoulders.',
			'Draw big circles with your elbows.',
			'Slow down where it feels stiff.',
			'Change direction halfway through the set.'
		],
		breathing: 'Breathe in as your elbows rise, breathe out as they lower.',
		mistakes: ['Going too fast', 'Forcing if your shoulder pinches']
	},
	'etreinte-dos': {
		name: 'Upper back stretch',
		steps: [
			'Sit and stretch your arms in front of you, hands clasped.',
			'Push your hands far ahead.',
			'Round your upper back and lower your head.',
			'Hold, then sit up slowly.'
		],
		breathing: CALM,
		mistakes: ['Shrugging your shoulders', 'Forcing your neck']
	},
	'fessier-assis': {
		name: 'Seated glute stretch',
		steps: [
			'Sit and rest one ankle on the opposite knee.',
			'Let your knee open to the side.',
			'Lean your torso forward, back straight.',
			'Hold, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Pressing hard on your knee', 'Rounding your back']
	},
	'ischios-assis': {
		name: 'Back-of-thigh stretch, seated',
		steps: [
			'Sit on the edge of the seat, one leg straight, heel on the floor.',
			'Keep the other foot flat.',
			'Lean your torso forward from your hips.',
			'Hold as soon as you feel the stretch, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Rounding your back', 'Bouncing']
	},
	'respiration-ventre': {
		name: 'Belly breathing',
		steps: [
			'Sit comfortably, one hand on your belly.',
			'Breathe in through your nose for four seconds: your belly rises.',
			'Breathe out gently through your mouth for six seconds.',
			'Relax your shoulders and jaw.'
		],
		breathing: 'Four seconds in, six seconds out.',
		mistakes: ['Raising your shoulders', 'Carrying on if you feel dizzy']
	},
	montagne: {
		name: 'Mountain pose',
		steps: [
			'Stand with your feet parallel, weight spread over your whole foot.',
			'Stand tall, shoulders low.',
			'Raise your arms toward the sky.',
			'Hold and breathe calmly.'
		],
		breathing: 'Breathe in as you raise your arms, then breathe slowly.',
		mistakes: ['Arching your lower back', 'Locking your knees']
	},
	'chaise-yoga': {
		name: 'Chair pose',
		steps: [
			'Stand with your feet hip-width apart, arms raised.',
			'Push your hips back as if to sit down.',
			'Keep your heels on the floor and your chest open.',
			'Hold, then push through your feet to come up.'
		],
		breathing: CALM,
		mistakes: ['Letting your knees cave in', 'Lifting your heels', 'Holding your breath']
	},
	'guerrier-un': {
		name: 'Warrior 1',
		steps: [
			'Take a big step forward.',
			'Bend your front knee, back leg straight.',
			'Raise your arms toward the sky, pelvis facing forward.',
			'Hold, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Letting your knee cave in', 'Arching your lower back']
	},
	'guerrier-deux': {
		name: 'Warrior 2',
		steps: [
			'Place your feet wide apart, one foot turned out.',
			'Bend that knee, above your ankle.',
			'Stretch your arms out to the sides, at shoulder height.',
			'Look over your front hand and hold.',
			'Switch sides.'
		],
		breathing: CALM,
		mistakes: ['Leaning your torso toward your knee', 'Letting your knee cave in']
	},
	triangle: {
		name: 'Triangle pose',
		steps: [
			'Feet very wide apart, arms stretched out to the sides.',
			'Lengthen your torso to one side, from your hip.',
			'Rest your hand on your shin, other arm toward the sky.',
			'Hold, come up gently, then switch sides.'
		],
		breathing: 'Breathe out as you lean, then breathe slowly.',
		mistakes: ['Pressing on your knee', 'Letting your torso fall forward']
	},
	arbre: {
		name: 'Tree pose',
		steps: [
			'Stand near a wall, weight on one leg.',
			'Place your other foot on your calf or thigh, never on your knee.',
			'Join your hands in front of your chest.',
			'Fix your eyes on a point ahead, hold, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Pressing your foot on your knee', 'Pushing your hip out to the side']
	},
	'guerrier-trois': {
		name: 'Warrior 3',
		steps: [
			'Stand near a wall, weight on one leg.',
			'Lean your torso forward, raising your other leg behind.',
			'Stretch your arms in front of you, back flat.',
			'Hold, return slowly, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Opening your hip', 'Rounding your back', 'Locking your standing knee']
	},
	'pince-debout': {
		name: 'Standing forward fold',
		steps: [
			'Stand with your feet hip-width apart, knees soft.',
			'Bend forward from your hips.',
			'Let your head and arms hang.',
			'Hold, then roll up slowly, head last.'
		],
		breathing: 'Breathe out on the way down, then breathe slowly.',
		mistakes: ['Forcing your knees straight', 'Coming up suddenly'],
		tips: { 'jambes-longues': 'Bend your knees more: your back will relax more easily.' }
	},
	'salutation-soleil': {
		name: 'Sun salutation',
		steps: [
			'Stand, raise your arms, then bend forward.',
			'Put your hands down and step your feet back into a plank.',
			'Lower your pelvis and open your chest.',
			'Push your hips toward the sky and hold for three breaths.',
			'Step your feet forward and roll up your back to stand.'
		],
		breathing: 'One movement per breath: in as you open, out as you fold.',
		mistakes: ['Going too fast', 'Letting your pelvis sag in the plank']
	},
	sphinx: {
		name: 'Sphinx pose',
		steps: [
			'Lie on your front, elbows under your shoulders.',
			'Rest your forearms on the floor.',
			'Gently lift your chest, pelvis on the floor.',
			'Hold and breathe into your belly.'
		],
		breathing: CALM,
		mistakes: ['Sinking your head into your shoulders', 'Forcing if your lower back pinches']
	},
	papillon: {
		name: 'Butterfly stretch',
		steps: [
			'Sit on the floor, soles of your feet together.',
			'Hold your ankles and sit tall.',
			'Let your knees drop to the sides.',
			'Hold without pressing.'
		],
		breathing: CALM,
		mistakes: ['Bouncing your knees', 'Rounding your back']
	},
	bateau: {
		name: 'Boat pose',
		steps: [
			'Sit on the floor, knees bent, back straight.',
			'Lean back a little, tightening your belly.',
			'Lift your feet, shins parallel to the floor.',
			'Stretch your arms in front of you and hold.'
		],
		breathing: 'Take small, steady breaths, without holding them.',
		mistakes: ['Rounding your lower back', 'Holding your breath']
	},
	'ischios-allonge': {
		name: 'Back-of-thigh stretch, lying down',
		steps: [
			'On your back, one foot flat on the floor.',
			'Raise your other leg and hold the back of your thigh.',
			'Gently straighten your knee toward the ceiling.',
			'Hold, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Lifting your head', 'Pulling behind your knee'],
		tips: { 'bras-courts': 'Loop a towel behind your thigh to hold it without lifting your head.' }
	},
	'fente-ouverture': {
		name: 'Lunge with arm opening',
		steps: [
			'In a long lunge, one hand on the floor beside your front foot.',
			'Keep your back leg long.',
			'Open your other arm toward the sky and follow it with your eyes.',
			'Put your hand down, then switch sides at the end.'
		],
		breathing: 'Breathe in as you open your arm, breathe out as you return.',
		mistakes: ['Letting your pelvis sag', 'Turning in jerks']
	},
	savasana: {
		name: 'Lying relaxation',
		steps: [
			'Lie on your back, legs straight.',
			'Move your arms out a little, palms toward the sky.',
			'Relax each part of your body, from feet to head.',
			'Stay still and notice your breathing.',
			'To get up, roll onto your side first.'
		],
		breathing: 'Let your breath come on its own.',
		mistakes: ['Getting up suddenly', 'Getting cold: cover yourself']
	},
	'pectoraux-mur': {
		name: 'Chest stretch at the wall',
		steps: [
			'Stand with your back to the wall, one arm behind, hand resting on it.',
			'Keep your shoulder low.',
			'Gently move your chest forward.',
			'Hold, then switch arms.'
		],
		breathing: CALM,
		mistakes: ['Shrugging your shoulder', 'Arching your lower back']
	},
	'dos-appui': {
		name: 'Supported back stretch',
		steps: [
			'Put your hands on a solid countertop.',
			'Move your feet and hips back.',
			'Lower your chest between your arms, back long.',
			'Hold, then step forward to stand up.'
		],
		breathing: CALM,
		mistakes: ['Rounding your back', 'Leaning on unstable furniture']
	},
	'assis-debout-appui': {
		name: 'Supported sit to stand',
		steps: [
			'Sit and put your hands on a solid countertop.',
			'Bring your torso forward, feet flat.',
			'Push through your legs to stand up.',
			'Sit back down slowly, without dropping.'
		],
		breathing: 'Breathe out as you stand, breathe in as you sit.',
		mistakes: ['Pulling hard with your arms', 'Dropping onto the chair']
	},
	'mini-squat-appui': {
		name: 'Supported mini squat',
		steps: [
			'Stand with your hands on a solid countertop.',
			'Feet hip-width apart.',
			'Push your hips back a little as you bend your knees.',
			'Squeeze your glutes to come up.'
		],
		breathing: LOWER,
		mistakes: ['Letting your knees cave in', 'Lifting your heels']
	},
	'mollets-appui': {
		name: 'Supported calf raise',
		steps: [
			'Stand with your hands on a solid countertop.',
			'Rise slowly onto your toes.',
			'Hold for one second.',
			'Lower your heels slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Dropping onto your heels', 'Tipping forward']
	},
	'hanche-appui': {
		name: 'Supported backward leg raise',
		steps: [
			'Stand with your hands on a solid countertop.',
			'Tighten your belly and keep your back straight.',
			'Move one leg back, squeezing your glute.',
			'Return slowly, then switch legs at the end.'
		],
		breathing: EFFORT,
		mistakes: ['Arching your lower back', 'Swinging your leg']
	},
	'marche-appui': {
		name: 'Supported march in place',
		steps: [
			'Stand with your hands on a solid countertop.',
			'Raise one knee, then put your foot down quietly.',
			'Alternate legs.',
			'Keep your back straight and look ahead.'
		],
		breathing: EVEN,
		mistakes: ['Leaning on the support', 'Stamping your feet']
	},
	'marche-canne': {
		name: 'Walking with a cane',
		steps: [
			'Hold the cane on the side opposite your weaker leg.',
			'Move the cane and the weaker leg forward together.',
			'Follow with your other leg.',
			'Look ahead, on flat, clear ground.'
		],
		breathing: EVEN,
		mistakes: ['Holding the cane on the wrong side', 'Taking steps that are too long', 'Keeping a worn rubber tip']
	},
	'marche-deambulateur': {
		name: 'Walking with a walker',
		steps: [
			'Set the handles at wrist height, arms by your sides.',
			'Move the walker forward a little.',
			'Walk between the handles, without staying far behind.',
			'Stand tall and look ahead.'
		],
		breathing: EVEN,
		mistakes: ['Pushing the walker too far', 'Leaning forward', 'Stopping without putting the brakes on']
	},
	'marche-bequilles': {
		name: 'Walking with two crutches',
		steps: [
			'Put your weight on your hands, elbows slightly bent.',
			'Move one crutch and the opposite leg forward.',
			'Continue with the other crutch and the other leg.',
			'Take small steps, on dry, clear ground.'
		],
		breathing: EVEN,
		mistakes: ['Putting your weight on your armpits', 'Taking big steps', 'Carrying on if a shoulder or wrist hurts']
	},
	'coude-genou': {
		name: 'Standing elbow to knee',
		steps: [
			'Stand with your hands near your temples, elbows out.',
			'Raise one knee and bring the opposite elbow toward it.',
			'Stand fully upright again.',
			'Alternate to a rhythm.'
		],
		breathing: 'Breathe out as your elbow nears your knee.',
		mistakes: ['Pulling on your neck', 'Leaning instead of raising your knee']
	},
	'squat-bras-leves': {
		name: 'Small squat with arm raise',
		steps: [
			'Stand with your feet shoulder-width apart.',
			'Push your hips back and down a little, arms forward.',
			'Come up, raising your arms toward the sky.',
			'Keep going at a steady rhythm.'
		],
		breathing: LOWER,
		mistakes: ['Letting your knees cave in', 'Arching your back with your arms up']
	},
	'ecarte-bras-assis': {
		name: 'Seated T arms',
		steps: [
			'Sit with your arms stretched in front of you, palms facing each other.',
			'Open your arms to the sides, at shoulder height.',
			'Squeeze your shoulder blades for one second.',
			'Return slowly to the front.'
		],
		breathing: PULL,
		mistakes: ['Shrugging your shoulders', 'Arching your back']
	},
	'bras-en-y-assis': {
		name: 'Seated Y arms',
		steps: [
			'Sit with your arms by your sides, thumbs up.',
			'Raise your arms diagonally to form a Y.',
			'Keep your shoulders away from your ears.',
			'Lower slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Shrugging your shoulders', 'Carrying on if your shoulder pinches']
	},
	'mains-crochetees-assis': {
		name: 'Seated hooked hands',
		steps: [
			'Sit and hook the fingers of one hand into the other, in front of your chest.',
			'Pull your elbows outward, without letting go.',
			'Feel your upper back work.',
			'Release gently.'
		],
		breathing: CALM,
		mistakes: ['Holding your breath', 'Shrugging your shoulders']
	},
	'rotation-externe-assise': {
		name: 'Seated shoulder rotation',
		steps: [
			'Sit with your elbows bent, close to your body.',
			'Move your hands apart without lifting your elbows away.',
			'Squeeze your shoulder blades for one second.',
			'Return slowly.'
		],
		breathing: PULL,
		mistakes: ['Lifting your elbows away', 'Turning your wrists instead of your shoulders']
	},
	'flexion-contre-main': {
		name: 'Arm curl against your hand',
		steps: [
			'Sit with one elbow bent, palm up.',
			'Put your other hand on top and press down.',
			'Raise your arm despite this resistance.',
			'Lower with control, then switch arms.'
		],
		breathing: EFFORT,
		mistakes: ['Pressing too hard', 'Moving your elbow away from your body']
	},
	'mains-contre-cuisses': {
		name: 'Seated hands against thighs',
		steps: [
			'Sit with your back straight, hands on your thighs.',
			'Press your hands down.',
			'Draw your belly in and round your lower back a little.',
			'Hold without holding your breath, then release.'
		],
		breathing: CALM,
		mistakes: ['Holding your breath', 'Shrugging your shoulders']
	},
	'buste-avant-assis': {
		name: 'Seated forward lean',
		steps: [
			'Sit with your back straight, hands on your thighs.',
			'Lean your torso from your hips, without rounding your back.',
			'Slide your hands forward: they hold you up.',
			'Sit up straight with your back muscles.'
		],
		breathing: 'Breathe out as you lean, breathe in as you return.',
		mistakes: ['Leaning further than you can control', 'Letting go with your hands']
	},
	'flexion-cote-assise': {
		name: 'Seated side-to-side bend',
		steps: [
			'Sit with your back straight, arms by your sides.',
			'Lower one hand toward the floor, to the side.',
			'Come up using the muscles of your waist.',
			'Switch sides.'
		],
		breathing: 'Breathe out on the way up, breathe in on the way down.',
		mistakes: ['Leaning your torso forward', 'Going lower than you can control']
	},
	'bucheron-assis': {
		name: 'Seated wood chop',
		steps: [
			'Sit with your hands together near one hip.',
			'Raise your hands diagonally, toward the opposite shoulder.',
			'Follow them with your eyes as your torso turns a little.',
			'Lower with control, then switch sides.'
		],
		breathing: LIFT,
		mistakes: ['Using momentum', 'Forcing your back to twist']
	},
	'pantin-bras-assis': {
		name: 'Seated arm jacks',
		steps: [
			'Sit with your back straight, arms by your sides.',
			'Raise your arms out to the sides, above your head.',
			'Lower them straight away.',
			'Keep a steady rhythm.'
		],
		breathing: EVEN,
		mistakes: ['Shrugging your shoulders', 'Arching your back']
	},
	'crawl-assis': {
		name: 'Seated front crawl',
		steps: [
			'Sit with your torso leaning slightly forward.',
			'Reach one arm far in front of you.',
			'Pull it toward your hip, as if in water.',
			'Alternate arms, without stopping.'
		],
		breathing: EVEN,
		mistakes: ['Shrugging your shoulders', 'Rocking your whole torso']
	},
	'uppercuts-assis': {
		name: 'Seated uppercuts',
		steps: [
			'Sit with your back straight, fists in front of you, elbows bent.',
			'Bring one fist up to chin height.',
			'Lower it as the other one rises.',
			'Keep your elbows bent.'
		],
		breathing: 'Breathe out with each punch.',
		mistakes: ['Arching your back', 'Snapping your arm straight']
	},
	'buste-sans-dossier': {
		name: 'Upright sitting without backrest',
		steps: [
			'Sit away from the backrest, hands on your thighs.',
			'Sit tall, looking far ahead.',
			'Raise your arms in front of you, if you stay stable.',
			'Hold, then put your hands down.'
		],
		breathing: CALM,
		mistakes: ['Moving too far from the backrest', 'Holding your breath']
	},
	'triceps-etire-assis': {
		name: 'Seated back-of-arm stretch',
		steps: [
			'Sit, raise one arm and bend your elbow, hand behind your back.',
			'With your other hand, gently pull your elbow toward you.',
			'Hold without jerking.',
			'Switch arms.'
		],
		breathing: CALM,
		mistakes: ['Pushing your head forward', 'Pulling hard on your elbow']
	},
	'bras-au-ciel-assis': {
		name: 'Seated sky reach',
		steps: [
			'Sit and interlace your fingers in front of you.',
			'Turn your palms and raise your arms above your head.',
			'Grow tall, as if to touch the ceiling.',
			'Hold, then lower.'
		],
		breathing: CALM,
		mistakes: ['Shrugging your shoulders', 'Arching your back']
	},
	'cercles-poignets': {
		name: 'Wrist circles',
		steps: [
			'Sit or stand, forearms in front of you, fists loose.',
			'Draw big circles with your hands.',
			'Change direction halfway through.',
			'Open and close your fingers to finish.'
		],
		breathing: CALM,
		mistakes: ['Going too fast', 'Moving your elbows']
	},
	'demi-tour-bras-assis': {
		name: 'Seated arm opening',
		steps: [
			'Sit with your hands on your thighs, palms down.',
			'Open your arms to the sides, down low.',
			'Turn your palms up.',
			'Return slowly, palms down.'
		],
		breathing: OPEN,
		mistakes: ['Shrugging your shoulders', 'Forcing at the end of the movement']
	},
	'curl-marteau': {
		name: 'Hammer curl',
		steps: [
			'Stand with a dumbbell in each hand, palms facing your thighs.',
			'Keep your elbows close to your body.',
			'Bend your arms without turning your wrists.',
			'Lower slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Swinging your torso', 'Moving your elbows forward'],
		tips: { 'bras-longs': 'Go a little lighter: your lever arm is longer.' }
	},
	'developpe-couche-halteres': {
		name: 'Dumbbell bench press',
		steps: [
			'Lie on a bench, feet on the floor, dumbbells above your chest.',
			'Squeeze your shoulder blades against the bench.',
			'Lower the dumbbells to each side of your chest.',
			'Push up without banging them together.'
		],
		breathing: PUSH,
		mistakes: ['Flaring your elbows at a right angle', 'Lifting your hips off the bench'],
		tips: { 'bras-longs': TIP_8 }
	},
	'pullover-haltere': {
		name: 'Dumbbell pullover',
		steps: [
			'Lie on a bench and hold a dumbbell with both hands above your chest.',
			'Keep your elbows barely bent.',
			'Move your arms back behind your head, without arching your back.',
			'Bring the dumbbell back above your chest.'
		],
		breathing: 'Breathe in as your arms go back, breathe out as you return.',
		mistakes: ['Arching your lower back', 'Going lower than your shoulder allows'],
		tips: { 'bras-longs': TIP_8 }
	},
	'fente-marchee-halteres': {
		name: 'Walking lunge with dumbbells',
		steps: [
			'Stand with a dumbbell in each hand.',
			'Take a big step forward and lower straight down.',
			'Push through your front foot to stand up.',
			'Continue with the other leg, moving forward.'
		],
		breathing: LOWER,
		mistakes: ['Taking steps that are too short', 'Letting your front knee cave in'],
		tips: { 'jambes-longues': TIP_4 }
	},
	'montee-marche-halteres': {
		name: 'Step-up with dumbbells',
		steps: [
			'Face a sturdy step or box, a dumbbell in each hand.',
			'Place your whole foot on the step.',
			'Push through that leg to step up.',
			'Lower slowly, then switch sides after your set.'
		],
		breathing: LIFT,
		mistakes: ['Pushing with your lower leg', 'Dropping on the way down']
	},
	'souleve-une-jambe-haltere': {
		name: 'Single-leg deadlift with dumbbells',
		steps: [
			'Stand on one leg, knee barely bent, dumbbells in front of you.',
			'Lean your torso forward, stretching your other leg behind.',
			'Keep your back flat and your hips square.',
			'Squeeze your glute to stand up.'
		],
		breathing: LOWER,
		mistakes: ['Opening your pelvis to the side', 'Rounding your back'],
		tips: { 'jambes-longues': TIP_5, 'bras-courts': TIP_6 }
	},
	'squat-presse-halteres': {
		name: 'Dumbbell thruster',
		steps: [
			'Stand with dumbbells at shoulder height.',
			'Lower into a squat, torso tall.',
			'Come up in one go and push the dumbbells toward the ceiling.',
			'Bring them back to your shoulders before you lower again.'
		],
		breathing: 'Breathe in on the way down, breathe out as you push.',
		mistakes: ['Arching your back with your arms up', 'Starting too heavy'],
		tips: { 'jambes-longues': TIP_1, 'jambes-courtes': TIP_2 }
	},
	'fente-kettlebell': {
		name: 'Reverse lunge with kettlebell',
		steps: [
			'Stand and hold the kettlebell with both hands against your chest.',
			'Take a big step back.',
			'Lower until your back knee almost touches the floor.',
			'Push through your front foot to return.'
		],
		breathing: LOWER,
		mistakes: ['Leaning your torso forward', 'Moving the load away from your body'],
		tips: { 'jambes-longues': TIP_4 }
	},
	'developpe-kettlebell': {
		name: 'One-arm kettlebell press',
		steps: [
			'Stand with the kettlebell at your shoulder, resting against your forearm.',
			'Tighten your belly and glutes.',
			'Push the load above your shoulder.',
			'Lower slowly, then switch arms after your set.'
		],
		breathing: PUSH,
		mistakes: ['Leaning your torso to the side', 'Bending your wrist back']
	},
	'epaule-kettlebell': {
		name: 'Kettlebell clean',
		steps: [
			'Legs apart, one hand on the kettlebell, back flat.',
			'Snap your hips straight to send the load up.',
			'Keep it close to your body and bring it to your shoulder.',
			'Let it come down between your legs, pushing your hips back.'
		],
		breathing: LIFT,
		mistakes: ['Pulling with your arm instead of your hips', 'Letting the load bang your forearm']
	},
	'squat-avant': {
		name: 'Barbell front squat',
		steps: [
			'Rest the bar on the front of your shoulders, elbows high.',
			'Place your feet shoulder-width apart.',
			'Lower straight down, torso vertical.',
			'Come up, keeping your elbows high.'
		],
		breathing: LOWER,
		mistakes: ['Dropping your elbows', 'Lifting your heels'],
		tips: { 'jambes-longues': TIP_1, 'jambes-courtes': TIP_2, robuste: TIP_3 }
	},
	'curl-barre': {
		name: 'Barbell curl',
		steps: [
			'Stand with the bar in your hands, palms forward.',
			'Keep your elbows close to your body.',
			'Bend your arms up to your chest.',
			'Lower slowly, arms almost straight.'
		],
		breathing: EFFORT,
		mistakes: ['Leaning back', 'Dropping the bar on the way down']
	},
	'developpe-serre': {
		name: 'Close-grip bench press',
		steps: [
			'Lie on a bench and grip the bar at shoulder width.',
			'Keep your elbows close to your body.',
			'Lower the bar to your lower chest.',
			'Push until your arms are straight.'
		],
		breathing: PUSH,
		mistakes: ['Gripping the bar too narrow: your wrists suffer', 'Flaring your elbows'],
		tips: { 'bras-longs': TIP_8 }
	},
	'flexion-buste-barre': {
		name: 'Barbell good morning',
		steps: [
			'Bar on your upper back, knees barely bent.',
			'Push your hips back and tip your torso, back flat.',
			'Stop as soon as you feel the back of your thighs stretch.',
			'Squeeze your glutes to stand up.'
		],
		breathing: LOWER,
		mistakes: ['Rounding your back', 'Going heavy before mastering the movement'],
		tips: { 'jambes-longues': TIP_5 }
	},
	'tirage-visage-poulie': {
		name: 'Cable face pull',
		steps: [
			'Face the pulley, set at face height, a rope in your hands.',
			'Take one step back, arms stretched in front of you.',
			'Pull the rope toward your face, elbows high and wide.',
			'Squeeze your shoulder blades, then return slowly.'
		],
		breathing: PULL,
		mistakes: ['Leaning back', 'Dropping your elbows']
	},
	'tirage-bras-tendus-poulie': {
		name: 'Straight-arm cable pulldown',
		steps: [
			'Face the high pulley, bar in your hands, torso leaning slightly.',
			'Keep your arms almost straight.',
			'Bring the bar down to your thighs.',
			'Let it rise slowly to face height.'
		],
		breathing: PULL,
		mistakes: ['Bending your elbows to cheat', 'Rocking your torso']
	},
	'developpe-epaules-machine': {
		name: 'Shoulder press machine',
		steps: [
			'Sit with your back against the backrest, handles at shoulder height.',
			'Push up without shrugging your shoulders.',
			'Stop just before locking your elbows.',
			'Lower slowly.'
		],
		breathing: PUSH,
		mistakes: ['Lifting your back off the backrest', 'Setting the seat too low']
	},
	'enroulement-poulie': {
		name: 'Kneeling cable crunch',
		steps: [
			'Kneel facing the high pulley, rope held near your head.',
			'Keep your hips still.',
			'Curl your torso toward your thighs.',
			'Come up slowly, without arching your back.'
		],
		breathing: 'Breathe out as you curl, breathe in on the way up.',
		mistakes: ['Pulling with your arms', 'Sitting on your heels']
	},
	'tirage-visage-elastique': {
		name: 'Band face pull',
		steps: [
			'Fix the band at face height, to a solid point.',
			'Hold one end in each hand, arms straight.',
			'Pull toward your face, elbows high and wide.',
			'Return slowly, without releasing the tension.'
		],
		breathing: PULL,
		mistakes: ['Leaning back', 'Shrugging your shoulders']
	},
	'developpe-epaules-elastique': {
		name: 'Band shoulder press',
		steps: [
			'Stand with both feet on the band, hands at shoulder height.',
			'Tighten your belly.',
			'Push your hands toward the ceiling.',
			'Lower slowly to your shoulders.'
		],
		breathing: PUSH,
		mistakes: ['Arching your back', 'Letting the band snap your arms back']
	},
	'diagonale-elastique': {
		name: 'Low-to-high band chop',
		steps: [
			'Fix the band at floor level, at your side.',
			'Hold it with both hands, near your hip.',
			'Raise your hands diagonally to above the opposite shoulder.',
			'Return slowly, then switch sides after your set.'
		],
		breathing: EFFORT,
		mistakes: ['Turning with your arms only', 'Locking your hips and twisting your lower back']
	},
	'pompe-serree': {
		name: 'Close-grip push-up',
		steps: [
			'Rest on your hands, placed right under your chest.',
			'Keep your body straight, belly tight.',
			'Lower with your elbows along your body.',
			'Push to come up.'
		],
		breathing: PUSH,
		mistakes: ['Letting your pelvis sag', 'Flaring your elbows'],
		tips: { 'bras-longs': 'Place your hands a little wider if your wrists feel strained.' }
	},
	'rotation-russe': {
		name: 'Russian twist',
		steps: [
			'Sit on the floor, knees bent, heels down.',
			'Lean back a little, back long.',
			'Join your hands and turn your torso to one side.',
			'Go to the other side, without momentum.'
		],
		breathing: 'Breathe out as you turn, breathe in at the middle.',
		mistakes: ['Rounding your back', 'Moving only your arms']
	},
	'planche-dynamique': {
		name: 'Up-down plank',
		steps: [
			'In a forearm plank.',
			'Place one hand, then the other, and straighten your arms.',
			'Lower one forearm after the other.',
			'Change your leading hand each time.'
		],
		breathing: CALM,
		mistakes: ['Rocking your pelvis from side to side', 'Arching your back']
	},
	coquille: {
		name: 'Clamshell',
		steps: [
			'Lie on your side, knees bent, head on your arm.',
			'Keep your heels together.',
			'Open your top knee, without rolling your pelvis.',
			'Close slowly, then switch sides after your set.'
		],
		breathing: EFFORT,
		mistakes: ['Tipping your pelvis back', 'Going too fast']
	},
	'marche-crabe': {
		name: 'Crab walk',
		steps: [
			'Sit with your hands behind you, feet flat.',
			'Lift your hips, chest open.',
			'Move one hand and the opposite foot.',
			'Keep going with small steps, without lowering your hips.'
		],
		breathing: EVEN,
		mistakes: ['Letting your hips drop', 'Sinking your head into your shoulders']
	},
	chenille: {
		name: 'Inchworm',
		steps: [
			'Stand, bend forward and place your hands in front of your feet.',
			'Walk your hands forward in small steps to a plank.',
			'Hold for one second, body straight.',
			'Walk back on your hands, then stand up.'
		],
		breathing: CALM,
		mistakes: ['Letting your pelvis sag in the plank', 'Standing up suddenly'],
		tips: { 'jambes-longues': 'Bend your knees to put your hands down without straining your back.' }
	},
	portefeuille: {
		name: 'V-up',
		steps: [
			'Lie on your back, arms behind your head, legs straight.',
			'Raise your arms and legs at the same time.',
			'Touch your shins, belly tight.',
			'Lower slowly, without arching your back.'
		],
		breathing: LIFT,
		mistakes: ['Using momentum', 'Pulling on your neck'],
		tips: { 'jambes-longues': 'Bend your knees a little: the exercise still works.' }
	},
	'fente-sautee': {
		name: 'Jumping lunge',
		steps: [
			'Start in a lunge, torso upright.',
			'Jump and switch legs in the air.',
			'Land softly, knees soft.',
			'Keep going without rushing.'
		],
		breathing: JUMP,
		mistakes: ['Landing with stiff legs', 'Letting your front knee cave in']
	},
	'saut-groupe': {
		name: 'Tuck jump',
		steps: [
			'Stand, bend your legs a little, arms back.',
			'Jump, swinging your arms.',
			'Bring your knees toward your chest.',
			'Land softly and find your balance.'
		],
		breathing: 'Breathe out as you jump.',
		mistakes: ['Landing with stiff legs', 'Leaning your torso toward your knees']
	},
	'pas-croises': {
		name: 'Grapevine',
		steps: [
			'Stand with your feet apart, hands on your hips.',
			'Take a step to the side.',
			'Cross your other foot, then step to the side again.',
			'Go back the other way.'
		],
		breathing: EVEN,
		mistakes: ['Looking at your feet all the time', 'Crossing too far']
	},
	'pas-obstacle': {
		name: 'Step over an obstacle',
		steps: [
			'One hand on a solid support, put a thick book in front of you.',
			'Raise your knee and take your foot over it.',
			'Put your heel down on the other side.',
			'Come back the same way, then switch feet after your set.'
		],
		breathing: CALM,
		mistakes: ['Brushing the obstacle', 'Leaning back']
	},
	'etoile-equilibre': {
		name: 'Single-leg star reach',
		steps: [
			'Stand on one leg, a support within reach.',
			'Stretch your other foot far in front, without putting it down.',
			'Return to the center, then stretch it far behind.',
			'Switch legs after your set.'
		],
		breathing: CALM,
		mistakes: ['Putting weight on the moving foot', 'Letting your standing knee cave in']
	},
	'fente-genou-leve': {
		name: 'Lunge to knee raise',
		steps: [
			'One hand on a solid support, step one foot back and bend a little.',
			'Push through your front leg to stand up.',
			'Raise your knee in front of you and hold for one second.',
			'Step back and repeat.'
		],
		breathing: 'Breathe out on the way up, breathe in as you step back.',
		mistakes: ['Pulling on the support with your hand', 'Going too fast']
	},
	'crunch-mains-dos': {
		name: 'Curl-up with hands under back',
		steps: [
			'On your back, one knee bent, the other leg straight.',
			'Slide your hands under the curve of your back to keep its shape.',
			'Barely lift your head and shoulders, as one block.',
			'Hold for two seconds, lower, then switch legs after your set.'
		],
		breathing: LIFT,
		mistakes: ['Flattening your back onto your hands', 'Going too high']
	},
	'crunch-jambes-levees': {
		name: 'Raised-leg crunch',
		steps: [
			'On your back, hips and knees bent at a right angle.',
			'Place your fingertips near your temples.',
			'Breathe out and lift your shoulders, without moving your legs.',
			'Lower slowly.'
		],
		breathing: LIFT,
		mistakes: ['Pulling on your neck', 'Letting your legs drift forward']
	},
	'crunch-croise': {
		name: 'Cross crunch',
		steps: [
			'On your back, feet flat, hands near your temples.',
			'Lift your shoulders as you raise one knee.',
			'Turn your torso to bring your shoulder toward the opposite knee.',
			'Lower slowly, then switch sides after your set.'
		],
		breathing: LIFT,
		mistakes: ['Moving only your elbow', 'Pulling on your neck']
	},
	'toucher-talons': {
		name: 'Heel touches',
		steps: [
			'On your back, feet flat, arms by your sides.',
			'Lift your shoulders a little and keep them up.',
			'Bend to one side to touch your heel.',
			'Go to the other side without lowering your shoulders.'
		],
		breathing: EVEN,
		mistakes: ['Bending your neck to the side', 'Going too fast'],
		tips: { 'bras-courts': 'Bring your heels closer to your hips so you can reach them.' }
	},
	'crunch-inverse': {
		name: 'Reverse crunch',
		steps: [
			'On your back, arms on the floor, knees bent above your hips.',
			'Curl your pelvis to bring your knees toward your chest.',
			'Lift your hips off the floor, without momentum.',
			'Unroll your back slowly.'
		],
		breathing: 'Breathe out as you curl your pelvis, breathe in as you unroll.',
		mistakes: ['Throwing your legs', 'Letting your back arch on the way down']
	},
	'crunch-toucher-pieds': {
		name: 'Toe-touch crunch',
		steps: [
			'On your back, legs raised, almost straight.',
			'Stretch your arms toward the ceiling.',
			'Lift your shoulders to bring your hands close to your feet.',
			'Lower slowly, legs still raised.'
		],
		breathing: LIFT,
		mistakes: ['Swinging your legs', 'Tucking your chin in hard'],
		tips: { 'jambes-longues': 'Bend your knees a little and aim for your shins.' }
	},
	'crunch-bras-tendus': {
		name: 'Straight-arm crunch',
		steps: [
			'On your back, feet flat, arms stretched behind your head.',
			'Keep your arms close to your ears.',
			'Breathe out and lift your shoulders, arms and torso together.',
			'Lower slowly.'
		],
		breathing: LIFT,
		mistakes: ['Throwing your arms for momentum', 'Arching your lower back'],
		tips: { 'bras-longs': 'Cross your arms over your chest if it is too hard.' }
	},
	'double-crunch': {
		name: 'Double crunch',
		steps: [
			'On your back, hands near your temples, feet off the floor.',
			'Curl your torso and pelvis at the same time.',
			'Bring your knees and chest together.',
			'Return slowly, without putting your feet down.'
		],
		breathing: 'Breathe out as you curl up, breathe in as you return.',
		mistakes: ['Pulling on your neck', 'Letting your back arch']
	},
	'releve-buste': {
		name: 'Sit-up',
		steps: [
			'On your back, feet flat, arms toward your knees.',
			'Tuck your chin in and roll up, one vertebra at a time.',
			'Come up until you are sitting.',
			'Lower slowly, unrolling your back.'
		],
		breathing: LIFT,
		mistakes: ['Throwing your arms', 'Dropping backward'],
		tips: { 'jambes-courtes': 'Hook your feet under heavy, stable furniture if you tip over.' }
	},
	'battements-jambes': {
		name: 'Flutter kicks',
		steps: [
			'On your back, arms by your sides, lower back pressed into the floor.',
			'Raise both legs, almost straight.',
			'Make small kicks, one leg after the other.',
			'Raise your legs higher if your back arches.'
		],
		breathing: CALM,
		mistakes: ['Arching your lower back', 'Lowering your legs too far'],
		tips: { 'jambes-longues': 'Keep your legs higher: their weight pulls more on your back.' }
	},
	'rentre-genoux': {
		name: 'Seated knee tucks',
		steps: [
			'Sit on the floor, hands behind you, torso leaning slightly back.',
			'Lift your feet and stretch your legs in front of you.',
			'Bring your knees toward your chest.',
			'Stretch your legs again, without putting your feet down.'
		],
		breathing: 'Breathe out as you bring your knees in, breathe in as you stretch.',
		mistakes: ['Collapsing onto your arms', 'Rocking your torso']
	},
	'crunch-haltere': {
		name: 'Dumbbell crunch',
		steps: [
			'On your back, feet flat, a dumbbell held against your chest.',
			'Tuck your chin in slightly.',
			'Breathe out and lift your shoulders.',
			'Lower slowly, keeping your belly tight.'
		],
		breathing: LIFT,
		mistakes: ['Going too heavy', 'Pushing the dumbbell with your arms']
	},
	'crunch-assis': {
		name: 'Seated crunch',
		steps: [
			'Sit with your back straight, hands near your temples, feet on the floor.',
			'Breathe out and bring your ribs toward your pelvis.',
			'Round your upper back, tightening your belly.',
			'Sit up slowly.'
		],
		breathing: 'Breathe out as you curl, breathe in as you sit up.',
		mistakes: ['Leaning from your hips', 'Pulling on your neck']
	},
	'developpe-crush': {
		name: 'Dumbbell crush press',
		steps: [
			'Lie on the floor, feet flat, a dumbbell in each hand.',
			'Press the dumbbells together above your chest.',
			'Squeeze them hard against each other throughout the movement.',
			'Lower toward your chest, then push up.'
		],
		breathing: PUSH,
		mistakes: ['Releasing the pressure between the dumbbells', 'Flaring your elbows']
	},
	'barre-front-halteres': {
		name: 'Lying triceps extension',
		steps: [
			'Lie on the floor, dumbbells above your shoulders, arms straight.',
			'Keep your upper arms still, elbows toward the ceiling.',
			'Bend your elbows to lower the dumbbells to each side of your head.',
			'Straighten your arms without moving your shoulders.'
		],
		breathing: EFFORT,
		mistakes: ['Flaring your elbows', 'Lowering too fast toward your face']
	},
	'oiseau-halteres': {
		name: 'Dumbbell reverse fly',
		steps: [
			'Stand with your torso tipped forward, back flat, knees slightly bent.',
			'Let the dumbbells hang under your shoulders.',
			'Open your arms to the sides, elbows slightly bent.',
			'Lower slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Swinging with your back', 'Shrugging your shoulders']
	},
	'elevations-frontales': {
		name: 'Front raise',
		steps: [
			'Stand with a dumbbell in each hand, in front of your thighs.',
			'Tighten your belly, shoulders low.',
			'Raise your arms in front of you to shoulder height.',
			'Lower slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Leaning back', 'Going above your shoulders'],
		tips: { 'bras-longs': 'Go lighter: your lever arm is longer.' }
	},
	'rowing-penche-halteres': {
		name: 'Dumbbell bent-over row',
		steps: [
			'Stand with a dumbbell in each hand, knees slightly bent.',
			'Tip your torso forward, back flat, arms hanging.',
			'Pull your elbows back, along your body.',
			'Lower without rounding your back.'
		],
		breathing: PULL,
		mistakes: ['Rounding your back', 'Standing up with each pull'],
		tips: { 'jambes-longues': TIP_5 }
	},
	'squat-sumo-haltere': {
		name: 'Dumbbell sumo squat',
		steps: [
			'Stand with your feet very wide apart, toes turned out.',
			'Hold a dumbbell with both hands between your legs.',
			'Lower straight down, knees in line with your feet.',
			'Push through your heels to stand up.'
		],
		breathing: LOWER,
		mistakes: ['Letting your knees cave in', 'Leaning your torso forward']
	},
	'pont-fessier-haltere': {
		name: 'Dumbbell glute bridge',
		steps: [
			'On your back, feet flat, a dumbbell resting on your lower belly.',
			'Hold the dumbbell with both hands.',
			'Raise your hips, squeezing your glutes.',
			'Lower slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Arching your lower back', 'Pushing through your toes']
	},
	'curl-concentre': {
		name: 'Concentration curl',
		steps: [
			'Sit with your feet apart, a dumbbell in one hand.',
			'Brace the back of your arm against your inner thigh.',
			'Bend your arm without lifting your elbow.',
			'Lower slowly, then switch arms after your set.'
		],
		breathing: EFFORT,
		mistakes: ['Lifting your elbow off your thigh', 'Pulling with your back']
	},
	'traction-negative': {
		name: 'Negative pull-up',
		steps: [
			'Stand on a sturdy step to bring your chin above the bar.',
			'Grip the bar, then step off.',
			'Lower yourself as slowly as possible, until your arms are straight.',
			'Put your feet back on the step and repeat.'
		],
		breathing: 'Breathe out slowly on the way down.',
		mistakes: ['Dropping down', 'Pulling up with arms that are already tired']
	},
	'mollets-une-jambe': {
		name: 'Single-leg calf raise',
		steps: [
			'Stand holding a solid support with one hand.',
			'Lift one foot off the floor.',
			'Rise onto the toes of your other foot.',
			'Lower slowly, then switch sides after your set.'
		],
		breathing: LIFT,
		mistakes: ['Pulling on the support', 'Letting your ankle roll outward']
	},
	'squat-cosaque': {
		name: 'Cossack squat',
		steps: [
			'Stand with your feet very wide apart.',
			'Lower onto one leg, the other stays straight.',
			'Keep the heel of your bent leg on the floor.',
			'Push to return to the center, then switch sides after your set.'
		],
		breathing: LOWER,
		mistakes: ['Lifting your heel', 'Letting your knee cave in'],
		tips: { 'jambes-longues': 'Hold a support in front of you or go less low.' }
	},
	'fente-croisee': {
		name: 'Curtsy lunge',
		steps: [
			'Stand with your hands on your hips.',
			'Step one foot back, crossing it behind your other leg.',
			'Lower straight down, weight on your front leg.',
			'Push to return, then switch sides after your set.'
		],
		breathing: LOWER,
		mistakes: ['Turning your pelvis', 'Letting your front knee cave in']
	},
	'pont-marche': {
		name: 'Marching glute bridge',
		steps: [
			'On your back, feet flat, raise your hips.',
			'Lift one foot without letting your pelvis drop.',
			'Put it down, then lift the other.',
			'Keep your hips at the same height.'
		],
		breathing: EVEN,
		mistakes: ['Letting your pelvis tip', 'Arching your lower back']
	},
	'adduction-allongee': {
		name: 'Bottom leg raise',
		steps: [
			'On your side, bottom leg straight.',
			'Place your top foot on the floor, in front of you.',
			'Raise your bottom leg, foot level with the floor.',
			'Lower slowly, then switch sides after your set.'
		],
		breathing: EFFORT,
		mistakes: ['Rolling your pelvis back', 'Using momentum']
	},
	'ischios-nordique': {
		name: 'Nordic hamstring lower',
		steps: [
			'Kneel on a mat, ankles held under a heavy, stable piece of furniture.',
			'Keep your body straight from knees to head.',
			'Lower yourself forward as slowly as possible.',
			'Catch yourself with your hands, then push back up.'
		],
		breathing: 'Breathe out on the way down, breathe in as you return.',
		mistakes: ['Bending your hips', 'Choosing a support that can slide or tip over']
	},
	'marche-ours': {
		name: 'Bear crawl',
		steps: [
			'On all fours, hands under your shoulders.',
			'Lift your knees a few centimeters.',
			'Move one hand and the opposite foot forward.',
			'Keep going with small steps, back flat.'
		],
		breathing: EVEN,
		mistakes: ['Lifting your hips', 'Taking steps that are too big']
	},
	'talons-avant': {
		name: 'Front heel taps',
		steps: [
			'Stand with your arms by your sides.',
			'Put one heel in front of you, bending your arms.',
			'Return to the center.',
			'Alternate to a rhythm, without jumping.'
		],
		breathing: EVEN,
		mistakes: ['Leaning back', 'Hitting your heel too hard']
	},
	'jack-sans-saut': {
		name: 'No-jump jumping jack',
		steps: [
			'Stand with your feet together, arms by your sides.',
			'Step to the side as you raise your arms.',
			'Return to the center as you lower them.',
			'Alternate sides, at a good rhythm.'
		],
		breathing: EVEN,
		mistakes: ['Shrugging your shoulders', 'Keeping your knees stiff']
	},
	'coups-de-pied': {
		name: 'Front kicks',
		steps: [
			'Stand with your fists in front of your face.',
			'Raise one knee in front of you.',
			'Straighten your leg, then bend it back.',
			'Put your foot down and switch legs.'
		],
		breathing: 'Breathe out with each kick.',
		mistakes: ['Snapping your knee straight', 'Sinking into your standing leg']
	},
	'burpee-marche': {
		name: 'No-jump burpee',
		steps: [
			'From standing, squat down and put your hands on the floor.',
			'Step one foot back, then the other, into a plank.',
			'Step one foot, then the other, back near your hands.',
			'Push through your legs to stand up.'
		],
		breathing: EVEN,
		mistakes: ['Arching your back in the plank', 'Standing up with a rounded back']
	},
	'saut-etoile': {
		name: 'Star jump',
		steps: [
			'Stand, bend your knees, arms by your sides.',
			'Jump, spreading your arms and legs.',
			'Bring your legs back together before you land.',
			'Absorb the landing by bending your knees.'
		],
		breathing: 'Breathe out as you jump, breathe in as you get set.',
		mistakes: ['Landing with stiff legs', 'Letting your knees cave in']
	},
	'angle-cote': {
		name: 'Extended side angle pose',
		steps: [
			'Feet very wide apart, one foot turned out.',
			'Bend that knee above your ankle.',
			'Rest your forearm on your thigh.',
			'Stretch your other arm in line with your body, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Collapsing onto your thigh', 'Letting your knee cave in']
	},
	'demi-lune': {
		name: 'Half moon pose',
		steps: [
			'Stand with a low, sturdy support in front of one foot.',
			'Lean to the side and put your hand on the support.',
			'Raise your other leg to hip height.',
			'Open your arm toward the sky, hold, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Locking your standing knee', 'Letting your hip fall forward']
	},
	'croissant-lune': {
		name: 'Low lunge, arms raised',
		steps: [
			'Kneel and place one foot in front of you.',
			'Move your pelvis forward until you feel the front of your back thigh.',
			'Raise your arms and grow tall.',
			'Hold, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Arching your lower back', 'Moving your knee far past your toes']
	},
	'demi-pont': {
		name: 'Bridge pose',
		steps: [
			'On your back, feet flat, hip-width apart.',
			'Press into your feet and raise your pelvis.',
			'Keep your knees parallel, neck long.',
			'Hold, then unroll your back slowly.'
		],
		breathing: CALM,
		mistakes: ['Turning your head during the pose', 'Letting your knees open']
	},
	'chien-trois-pattes': {
		name: 'Three-legged dog',
		steps: [
			'Hands and feet on the floor, raise your hips toward the ceiling.',
			'Spread your weight over both hands.',
			'Raise one leg in line with your back.',
			'Hold, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Opening your hip a lot', 'Shifting your weight onto one arm']
	},
	sauterelle: {
		name: 'Locust pose',
		steps: [
			'On your front, arms by your sides.',
			'Lengthen your legs and squeeze your glutes.',
			'Lift your chest, arms and legs.',
			'Hold, then lower gently.'
		],
		breathing: CALM,
		mistakes: ['Bending your neck back', 'Aiming for height rather than length']
	},
	arc: {
		name: 'Bow pose',
		steps: [
			'On your front, bend your knees and grab your ankles.',
			'Keep your knees hip-width apart.',
			'Push your feet into your hands to lift your chest and thighs.',
			'Hold, then lower gently.'
		],
		breathing: CALM,
		mistakes: ['Pulling with your arms', 'Forcing if your lower back pinches'],
		tips: { 'bras-courts': 'Loop a towel around your ankles to hold them.' }
	},
	chameau: {
		name: 'Half camel pose',
		steps: [
			'Kneel, thighs vertical, hands on your lower back.',
			'Squeeze your glutes and push your hips forward.',
			'Open your chest upward, looking ahead.',
			'Hold, then return slowly.'
		],
		breathing: CALM,
		mistakes: ['Tipping your head back', 'Bending only your lower back']
	},
	pigeon: {
		name: 'Pigeon pose',
		steps: [
			'On the floor, one leg bent in front of you, the other stretched behind.',
			'Keep your hips square.',
			'Lean your torso forward, arms stretched out.',
			'Hold, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Forcing your front knee', 'Tipping onto one hip'],
		tips: { robuste: 'Slip a cushion under the hip of your bent leg.' }
	},
	'tete-genou': {
		name: 'Head-to-knee pose',
		steps: [
			'Sit with one leg straight, the other foot against your thigh.',
			'Sit tall, back long.',
			'Lean toward your straight leg.',
			'Hold, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Tugging on your foot', 'Rounding your back to reach further'],
		tips: { 'jambes-longues': 'Rest your hands on your shin or bend your knee a little.' }
	},
	'planche-inversee': {
		name: 'Reverse plank',
		steps: [
			'Sit with your legs straight, hands on the floor behind you.',
			'Press into your hands and heels.',
			'Raise your pelvis until your body is in line.',
			'Hold, then lower gently.'
		],
		breathing: CALM,
		mistakes: ['Letting your pelvis sag', 'Tipping your head back']
	},
	'bebe-heureux': {
		name: 'Happy baby pose',
		steps: [
			'On your back, bring your knees toward your chest.',
			'Grab the outside of your feet, or your ankles.',
			'Open your knees to each side of your torso.',
			'Hold, back resting on the floor.'
		],
		breathing: CALM,
		mistakes: ['Lifting your head', 'Pulling hard on your feet'],
		tips: { 'jambes-longues': 'Hold the back of your thighs if your feet are too far away.' }
	},
	'jambes-au-mur': {
		name: 'Legs up the wall',
		steps: [
			'Sit sideways against a wall, then swivel to lie down.',
			'Raise your legs along the wall.',
			'Move your hips closer to the wall, without forcing.',
			'Relax your arms and stay there for a few minutes.'
		],
		breathing: CALM,
		mistakes: ['Forcing your knees straight', 'Getting up too fast'],
		tips: { 'jambes-longues': 'Move your hips away from the wall a little if the back of your thighs feels tight.' }
	},
	'fessier-allonge': {
		name: 'Lying glute stretch',
		steps: [
			'On your back, rest one ankle on the opposite knee.',
			'Grab the back of your bottom thigh.',
			'Gently bring it toward you.',
			'Hold, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Lifting your head', 'Pressing on your bent knee']
	},
	'quadriceps-ventre': {
		name: 'Lying front-of-thigh stretch',
		steps: [
			'On your front, forehead resting on one hand.',
			'Bend one knee and grab your ankle.',
			'Bring your heel toward your glute.',
			'Hold, pelvis on the floor, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Lifting your hip', 'Arching your lower back'],
		tips: { 'bras-courts': 'Loop a towel around your ankle.' }
	},
	'demi-grand-ecart': {
		name: 'Half split',
		steps: [
			'Kneel and stretch one leg in front of you, heel on the floor.',
			'Move your hips back above your back knee.',
			'Lean your torso forward, back long, hands on your leg.',
			'Hold, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Rounding your back', 'Locking your straight knee']
	},
	'ecart-assis': {
		name: 'Seated straddle side bend',
		steps: [
			'Sit with your legs apart, knees toward the ceiling.',
			'Raise one arm and sit tall.',
			'Lean toward the opposite leg.',
			'Hold, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Spreading your legs too wide', 'Lifting one hip'],
		tips: { robuste: 'Sit on a cushion to straighten your pelvis.' }
	},
	'inclinaison-tailleur': {
		name: 'Cross-legged side bend',
		steps: [
			'Sit cross-legged, back long.',
			'Rest one hand on the floor, beside you.',
			'Raise your other arm and lean to the side.',
			'Hold, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Lifting your hips', 'Falling forward']
	},
	'torsion-allongee': {
		name: 'Lying twist',
		steps: [
			'On your back, knees bent above your hips.',
			'Rest your arms on the floor, slightly out.',
			'Let your knees drop to one side.',
			'Hold, shoulders on the floor, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Pushing on your knees', 'Letting your shoulder lift']
	},
	'passage-serviette': {
		name: 'Towel pass-over',
		steps: [
			'Stand and hold a towel, hands very wide apart.',
			'Keep your arms straight and the towel tight.',
			'Raise your arms in front of you, to above your head.',
			'Lower slowly.'
		],
		breathing: 'Breathe in on the way up, breathe out on the way down.',
		mistakes: ['Arching your back', 'Shrugging your shoulders'],
		tips: { robuste: 'Move your hands even wider to pass without forcing.' }
	},
	'tirage-un-bras-assis': {
		name: 'Seated one-arm band row',
		steps: [
			'Fix the band in front of you, at chest height, to a solid point.',
			'Sit with your back straight and hold it in one hand, arm straight.',
			'Pull your elbow back, close to your ribs.',
			'Return slowly, without letting your shoulder go forward.'
		],
		breathing: PULL,
		mistakes: ['Twisting your torso to pull', 'Shrugging your shoulder']
	},
	'developpe-un-bras-assis': {
		name: 'Seated one-arm band press',
		steps: [
			'Fix the band behind you, at chest height, to a solid point.',
			'Sit with your back straight and bring your hand in front of your chest.',
			'Push straight ahead, without locking your elbow.',
			'Return slowly, belly tight.'
		],
		breathing: PUSH,
		mistakes: ['Letting your torso turn', 'Letting the band snap your hand back']
	},
	'rotation-un-bras-assis': {
		name: 'Seated one-shoulder band rotation',
		steps: [
			'Fix the band on the opposite side, at elbow height.',
			'Sit with your elbow bent against your ribs, hand in front of your belly.',
			'Move your hand outward without lifting your elbow away.',
			'Return slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Lifting your elbow away', 'Using a band that is too strong']
	},
	'epaule-un-bras-assis': {
		name: 'Seated one-arm shoulder press',
		steps: [
			'Sit with your back straight, a light dumbbell at shoulder height.',
			'Tighten your belly to stay in the middle of the seat.',
			'Push the dumbbell up, without locking your elbow.',
			'Lower slowly to your shoulder.'
		],
		breathing: PUSH,
		mistakes: ['Leaning to the other side', 'Arching your lower back']
	},
	'rowing-un-bras-assis': {
		name: 'Seated one-arm dumbbell row',
		steps: [
			'Sit on the edge of the seat, torso leaning forward, back flat.',
			'Let a dumbbell hang beside your leg.',
			'Pull your elbow toward the ceiling, close to your ribs.',
			'Lower slowly, without rounding your back.'
		],
		breathing: PULL,
		mistakes: ['Rounding your back', 'Rocking your torso to lift the weight']
	},
	'pompe-mur-un-bras': {
		name: 'One-arm wall push-up',
		steps: [
			'Face the wall, one hand flat at chest height.',
			'Take one step back, feet apart, body straight.',
			'Bend your elbow to bring your torso close to the wall.',
			'Push the wall away slowly, without turning your shoulders.'
		],
		breathing: PUSH,
		mistakes: ['Turning your torso toward your hand', 'Stepping too far back']
	},
	'extension-hanche-ventre': {
		name: 'Lying thigh raise, on your front',
		steps: [
			'Lie on your front, forehead resting on your hands.',
			'Squeeze your glute, then lift your thigh off the floor.',
			'Keep your pelvis on the floor and hold for one second.',
			'Lower slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Arching your lower back', 'Tipping your pelvis to the side']
	},
	'bassin-coussin': {
		name: 'Hip raise, thighs on a cushion',
		steps: [
			'Lie on your back, a firm cushion under your thighs.',
			'Rest your arms by your sides.',
			'Press your thighs into the cushion to lift your pelvis.',
			'Hold for one second, then lower slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Pushing with your neck', 'Using a cushion that is too soft']
	},
	'serrage-coussin': {
		name: 'Seated cushion squeeze',
		steps: [
			'Sit with your back straight and place a cushion between your thighs.',
			'Squeeze the cushion without holding your breath.',
			'Hold for two seconds.',
			'Release gently, without dropping it.'
		],
		breathing: SQUEEZE,
		mistakes: ['Holding your breath', 'Slumping against the backrest']
	},
	'repos-ventre': {
		name: 'Rest on your front',
		steps: [
			'Lie down on your front, using your forearms to help.',
			'Rest your forehead or cheek on your hands.',
			'Let both hips lie flat, legs close together.',
			'Breathe and let the front of your hips lengthen.'
		],
		breathing: CALM,
		mistakes: ['Slipping a cushion under your hip', 'Staying there if your lower back hurts']
	},
	'glisse-table': {
		name: 'Forward table slide',
		steps: [
			'Sit facing a table and put your hands on a towel.',
			'If one arm is weak, put your other hand on top to guide it.',
			'Slide the towel far in front of you, your torso follows.',
			'Return slowly, without pulling on your shoulder.'
		],
		breathing: 'Breathe out as you slide forward, breathe in as you return.',
		mistakes: ['Shrugging your shoulders', 'Going as far as pain']
	},
	'bras-joints-leves': {
		name: 'Seated joined-arm raise',
		steps: [
			'Sit with your back straight, your working hand holding the wrist of your weak hand.',
			'Straighten your arms as much as possible, without forcing.',
			'Raise them together in front of you, to shoulder height at most.',
			'Lower slowly, keeping your wrist supported.'
		],
		breathing: EFFORT,
		mistakes: ['Going higher than your shoulder', 'Pulling on the fingers of your weak hand']
	},
	'squat-duo': {
		name: 'Face-to-face squat',
		steps: [
			'Stand face to face and hold each other’s wrists, arms straight.',
			'Place your feet shoulder-width apart.',
			'Go down together, as if to sit. Each of you holds the other back.',
			'Push through your heels to stand up at the same time.'
		],
		breathing: LOWER,
		mistakes: ['Yanking on the arms', 'Letting your knees cave in']
	},
	'dos-a-dos': {
		name: 'Back-to-back wall sit',
		steps: [
			'Stand back to back and step your feet well forward.',
			'Lean on each other and slide down together, slowly.',
			'Hold with your thighs almost level and your arms by your sides.',
			'To finish, push through your feet and rise at the same time.'
		],
		breathing: CALM,
		mistakes: ['Standing up without warning the other person', 'Pushing your knees past your toes']
	},
	'fente-duo': {
		name: 'Face-to-face reverse lunge',
		steps: [
			'Stand face to face and hold hands for balance.',
			'Both of you take a big step back with one foot.',
			'Go down until your back knee nearly touches the floor.',
			'Push through your front foot to come back together.'
		],
		breathing: LOWER,
		mistakes: ['Hanging on the other person’s hands to stand up', 'Taking too short a step']
	},
	'poussee-duo': {
		name: 'Palm-to-palm press',
		steps: [
			'Stand face to face, one foot forward, palms against palms.',
			'One person pushes while the other resists a little and lets the hands move back.',
			'With arms almost straight, switch: the other person pushes.',
			'Keep the effort even and slow, without trying to win.'
		],
		breathing: PUSH,
		mistakes: ['Pushing suddenly', 'Arching your lower back']
	},
	'equilibre-duo': {
		name: 'Two-person single-leg balance',
		steps: [
			'Stand face to face, arms straight in front, fingertips touching.',
			'Bend one knee to lift your foot off the floor.',
			'Look at a fixed point behind the other person’s shoulder.',
			'Hold, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Leaning heavily on the other person', 'Locking the knee of your standing leg']
	},
	'tirage-duo': {
		name: 'Seated partner row',
		steps: [
			'Sit on the floor, feet against feet, knees slightly bent.',
			'Hold each other’s wrists and keep your back long.',
			'One person pulls the elbows back, the other resists and leans forward a little.',
			'Switch slowly, like two rowers.'
		],
		breathing: PULL,
		mistakes: ['Rounding your back', 'Pulling in jerks']
	},
	'pompe-duo': {
		name: 'Push-up with high five',
		steps: [
			'Get into a plank face to face, one arm’s length apart.',
			'Go down together into a push-up, body straight.',
			'Push back up, then high-five the hand in front of you.',
			'Do another push-up, then switch hands.'
		],
		breathing: 'Breathe in on the way down, breathe out as you push.',
		mistakes: ['Letting your hips turn as you lift your hand', 'Starting without waiting for the other person']
	},
	'planche-duo': {
		name: 'Plank with high five',
		steps: [
			'Get into a plank face to face, hands under your shoulders.',
			'Move your feet slightly apart to stay steady.',
			'High-five the hand in front of you together, then put it down.',
			'Switch hands every time.'
		],
		breathing: CALM,
		mistakes: ['Letting your hips turn', 'Letting your belly drop']
	},
	'releve-duo': {
		name: 'Partner sit-up',
		steps: [
			'Lie down facing each other, knees bent, feet flat.',
			'Breathe out and curl your back to sit up.',
			'At the top, clap the other person’s hands.',
			'Go down together, slowly, one vertebra at a time.'
		],
		breathing: EFFORT,
		mistakes: ['Pulling on your neck', 'Letting yourself drop back']
	},
	'bateau-duo': {
		name: 'Partner boat pose',
		steps: [
			'Sit face to face, hold hands and put the soles of your feet together.',
			'With a long back, raise both legs together.',
			'Straighten your knees only if your back stays straight.',
			'Hold while breathing, then lower gently.'
		],
		breathing: CALM,
		mistakes: ['Rounding your back to straighten your legs', 'Pulling on the other person’s arms']
	},
	'jambes-duo': {
		name: 'Leg raise holding ankles',
		steps: [
			'Lie on your back and hold the ankles of the other person, standing behind you.',
			'Raise both legs until they are vertical, knees soft.',
			'Lower them slowly, without touching the floor.',
			'Keep your lower back on the mat. Then swap places.'
		],
		breathing: EFFORT,
		mistakes: ['Arching your lower back', 'Lowering your legs too far or too fast']
	},
	'nordique-duo': {
		name: 'Nordic hamstring curl',
		steps: [
			'Kneel on a mat while the other person holds your ankles firmly to the floor.',
			'Squeeze your glutes and keep your body straight from knees to head.',
			'Lean forward as slowly as you can.',
			'Brake with the back of your thighs, then return. Use your hands if you need to.'
		],
		breathing: 'Breathe in on the way down, breathe out as you return.',
		mistakes: ['Bending at the hips', 'Going lower than you can control']
	},
	brouette: {
		name: 'Wheelbarrow walk',
		steps: [
			'With your hands on the floor, the other person lifts your legs by the ankles.',
			'Tighten your belly: your body stays straight.',
			'Move one hand after the other in small steps. The other person follows.',
			'Say so before you stop, put your feet down, then swap.'
		],
		breathing: EVEN,
		mistakes: ['Letting your belly drop', 'Pushing the person who is walking on their hands']
	},
	'genoux-duo': {
		name: 'Face-to-face high knees',
		steps: [
			'Stand face to face, arms in front, palms against palms.',
			'Run in place, lifting your knees to hip height.',
			'Keep the same rhythm, like a mirror.',
			'Land on the front of your foot, without noise.'
		],
		breathing: EVEN,
		mistakes: ['Leaning back', 'Leaning on the other person’s hands']
	},
	'mains-duo': {
		name: 'Seated hand claps',
		steps: [
			'Sit face to face, back straight, feet flat.',
			'Straighten one arm and clap the hand in front of you.',
			'Bring your hand back, then switch arms.',
			'Speed up together without losing the rhythm.'
		],
		breathing: EVEN,
		mistakes: ['Slumping into the backrest', 'Snapping your elbow straight']
	},
	'epaules-duo': {
		name: 'Face-to-face back stretch',
		steps: [
			'Stand face to face and put your hands on each other’s shoulders.',
			'Step back and lean your torso forward, knees soft.',
			'Let your chest sink between your arms, back long.',
			'To come back, take a step forward and stand up slowly.'
		],
		breathing: CALM,
		mistakes: ['Pressing down on the other person’s shoulders', 'Forcing your shoulders']
	},
	'ischios-duo': {
		name: 'Partner hamstring stretch',
		steps: [
			'Lie on your back with one leg up. The other person kneels and holds your ankle.',
			'Let your leg rise gently, knee almost straight.',
			'Say stop as soon as it pulls a little: the other person stops there.',
			'Hold, release slowly, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Pushing without asking the other person', 'Going as far as pain']
	},
	'haussement-epaules-halteres': {
		name: 'Dumbbell shrug',
		steps: [
			'Stand with a dumbbell in each hand, arms by your sides.',
			'Lift your shoulders towards your ears, arms straight.',
			'Pause at the top.',
			'Lower slowly, all the way down.'
		],
		breathing: PULL,
		mistakes: ['Rolling your shoulders', 'Bending your elbows to cheat']
	},
	'curl-inverse-halteres': {
		name: 'Dumbbell reverse curl',
		steps: [
			'Hold the dumbbells with your palms facing back, arms straight.',
			'Keep your elbows close and your wrists straight.',
			'Bend your elbows to lift the dumbbells.',
			'Lower with control.'
		],
		breathing: PULL,
		mistakes: ['Bending your wrists', 'Swinging your torso']
	},
	'curl-poignets-halteres': {
		name: 'Seated wrist curl',
		steps: [
			'Sit and rest your forearms on your thighs, wrists past your knees.',
			'Let your hands drop, palms up.',
			'Curl your wrists to lift the dumbbells.',
			'Lower slowly.'
		],
		breathing: PULL,
		mistakes: ['Lifting your forearms off your thighs', 'Going too heavy']
	},
	'developpe-arnold': {
		name: 'Arnold press',
		steps: [
			'Hold the dumbbells in front of your face, palms towards you.',
			'Open your elbows while turning your palms forward.',
			'Press the dumbbells overhead.',
			'Follow the same path back, slowly.'
		],
		breathing: PUSH,
		mistakes: ['Arching your lower back', 'Turning your wrists too fast']
	},
	'kickback-halteres': {
		name: 'Bent-over triceps extension',
		steps: [
			'Lean your torso forward, back flat, knees soft.',
			'Keep your upper arms against your body, elbows bent.',
			'Straighten your elbows backwards without moving your upper arms.',
			'Come back slowly.'
		],
		breathing: PUSH,
		mistakes: ['Letting your elbows drop', 'Using momentum']
	},
	'fente-laterale-halteres': {
		name: 'Dumbbell side lunge',
		steps: [
			'Stand with your feet wide apart, a dumbbell in each hand.',
			'Bend one knee and push your hips back.',
			'Keep the other leg straight, feet flat.',
			'Push through your foot to come back.'
		],
		breathing: LOWER,
		mistakes: ['Letting your knee cave in', 'Rounding your back']
	},
	'rowing-planche-halteres': {
		name: 'Dumbbell plank row',
		steps: [
			'Get into a plank with your hands on the dumbbells, feet apart.',
			'Tighten your belly and glutes.',
			'Pull one dumbbell towards your hip, elbow close.',
			'Put it down quietly, then switch arms.'
		],
		breathing: PULL,
		mistakes: ['Letting your hips turn', 'Using round dumbbells that roll']
	},
	'mollets-barre': {
		name: 'Barbell calf raise',
		steps: [
			'Rest the bar on your upper back, feet hip-width apart.',
			'Rise as high as you can on your toes.',
			'Hold for one second at the top.',
			'Lower slowly, heels to the floor.'
		],
		breathing: LOWER,
		mistakes: ['Resting the bar on your neck', 'Bouncing at the bottom']
	},
	'fente-arriere-barre': {
		name: 'Barbell reverse lunge',
		steps: [
			'Rest the bar on your upper back and tighten your belly.',
			'Take a big step back with one foot.',
			'Go down until your back knee nearly touches the floor.',
			'Push through your front foot to come back.'
		],
		breathing: LOWER,
		mistakes: ['Leaning your torso forward', 'Taking too short a step']
	},
	'souleve-une-jambe-kettlebell': {
		name: 'Kettlebell single-leg deadlift',
		steps: [
			'Hold the kettlebell on the side of the leg that lifts.',
			'Lean forward while your leg moves back.',
			'Keep your back flat and your hips square.',
			'Squeeze your glute to stand up.'
		],
		breathing: LOWER,
		mistakes: ['Opening your hips to the side', 'Rounding your back']
	},
	'swing-un-bras-kettlebell': {
		name: 'One-arm swing',
		steps: [
			'Hold the kettlebell in one hand, back flat, hips back.',
			'Swing it between your legs.',
			'Snap your hips straight: the weight floats up by itself.',
			'Let it drop back and repeat.'
		],
		breathing: EFFORT,
		mistakes: ['Lifting the weight with your arm', 'Letting your shoulder get pulled forward']
	},
	'marche-rack-kettlebell': {
		name: 'Kettlebell rack walk',
		steps: [
			'Rest the kettlebell against your shoulder, elbow close.',
			'Stand tall, belly tight.',
			'Walk with small steps, without leaning.',
			'Switch sides halfway through.'
		],
		breathing: EVEN,
		mistakes: ['Leaning to one side', 'Arching your lower back']
	},
	'releve-jambes-suspendu': {
		name: 'Hanging leg raise',
		steps: [
			'Hang from the bar, arms straight.',
			'Raise your legs, almost straight, until they are level.',
			'Curl your pelvis slightly at the top.',
			'Lower slowly, without swinging.'
		],
		breathing: EFFORT,
		mistakes: ['Using momentum', 'Letting your legs drop']
	},
	'rowing-australien-supination': {
		name: 'Underhand inverted row',
		steps: [
			'Under a low, solid bar, grab it with your palms towards you.',
			'Keep your body straight, heels on the floor.',
			'Pull your chest towards the bar.',
			'Lower with control, arms straight.'
		],
		breathing: PULL,
		mistakes: ['Letting your hips sag', 'Shrugging your shoulders']
	},
	'curl-poulie': {
		name: 'Low cable curl',
		steps: [
			'Stand facing the low pulley, arms straight.',
			'Keep your elbows against your body.',
			'Bend your elbows to lift the handle.',
			'Lower without letting the weights touch down.'
		],
		breathing: PULL,
		mistakes: ['Moving your elbows forward', 'Leaning back']
	},
	'rowing-poulie-debout': {
		name: 'Standing cable row',
		steps: [
			'Stand facing the pulley, knees soft, one foot forward.',
			'Pull the handle towards your belly, elbows back.',
			'Squeeze your shoulder blades for a moment.',
			'Return with straight arms and a long back.'
		],
		breathing: PULL,
		mistakes: ['Pulling with your torso', 'Shrugging your shoulders']
	},
	'mollets-presse': {
		name: 'Leg press calf raise',
		steps: [
			'Sit in the press with the front of your feet low on the plate.',
			'Straighten your legs without locking your knees.',
			'Push with your toes.',
			'Come back slowly, heels towards you.'
		],
		breathing: PUSH,
		mistakes: ['Locking your knees', 'Forgetting the safety stops']
	},
	'abduction-elastique': {
		name: 'Band leg abduction',
		steps: [
			'Loop the band around your ankles.',
			'Hands on hips, stand tall on one leg.',
			'Lift the other leg out to the side, without leaning.',
			'Come back while resisting the band.'
		],
		breathing: EFFORT,
		mistakes: ['Leaning your torso', 'Letting the band pull your leg back']
	},
	'adduction-elastique': {
		name: 'Band leg adduction',
		steps: [
			'Anchor the band low, to your side, and loop it around the nearest ankle.',
			'Step away until it is tight.',
			'Bring your leg in towards the other one, without leaning.',
			'Go back out slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Turning your hips', 'Anchoring the band to something that moves']
	},
	'flexion-jambe-elastique': {
		name: 'Standing band leg curl',
		steps: [
			'Band around your ankles, hands on the back of a chair.',
			'Keep your knees side by side.',
			'Bend one knee to bring your heel towards your buttocks.',
			'Lower with control.'
		],
		breathing: EFFORT,
		mistakes: ['Arching your lower back', 'Moving your knee forward']
	},
	'rowing-penche-elastique': {
		name: 'Bent-over band row',
		steps: [
			'Stand on the band, one handle in each hand.',
			'Lean your torso forward, back flat, knees soft.',
			'Pull your elbows back.',
			'Lower slowly, arms straight.'
		],
		breathing: PULL,
		mistakes: ['Rounding your back', 'Standing up as you pull']
	},
	'squat-pulse': {
		name: 'Pulse squat',
		steps: [
			'With your feet shoulder-width apart, go down into a squat.',
			'Come up only about ten centimetres.',
			'Go straight back down.',
			'Then stand all the way up.'
		],
		breathing: LOWER,
		mistakes: ['Bouncing sharply', 'Letting your knees cave in']
	},
	'squat-mollets': {
		name: 'Squat to calf raise',
		steps: [
			'Go down into a squat, arms in front.',
			'Stand up, pushing through your whole foot.',
			'Carry on up onto your toes.',
			'Lower your heels, then repeat.'
		],
		breathing: LOWER,
		mistakes: ['Tipping forward on your toes', 'Lifting your heels during the squat']
	},
	'fente-statique': {
		name: 'Split squat',
		steps: [
			'Place one foot far in front, the other behind with the heel up.',
			'Go straight down without moving your feet.',
			'Stop when your back knee nearly touches the floor.',
			'Rise and repeat on the same side.'
		],
		breathing: LOWER,
		mistakes: ['Lining your feet up on one line', 'Leaning your torso forward']
	},
	'squat-une-jambe-chaise': {
		name: 'Single-leg chair stand',
		steps: [
			'Sit on the edge of a stable chair with one leg straight in front.',
			'Lean forward and reach your arms out.',
			'Stand up on one leg.',
			'Sit back down with control, right to the end.'
		],
		breathing: LOWER,
		mistakes: ['Dropping onto the chair', 'Letting your knee cave in']
	},
	'descente-marche': {
		name: 'Controlled step-down',
		steps: [
			'Stand on a step, one foot near the edge.',
			'Bend your knee to lower the other foot in front.',
			'Brush the floor with your heel, without leaning on it.',
			'Push through the foot on the step to rise.'
		],
		breathing: LOWER,
		mistakes: ['Letting yourself drop', 'Letting your knee cave in']
	},
	'chaise-une-jambe': {
		name: 'Single-leg wall sit',
		steps: [
			'With your back against a wall, slide down until your thighs are level.',
			'Straighten one leg in front of you.',
			'Keep your back against the wall.',
			'Hold, put your foot down, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Pushing your hands into your thigh', 'Letting your hips slide to one side']
	},
	'pompe-large': {
		name: 'Wide push-up',
		steps: [
			'Get into a plank with your hands wider than your shoulders.',
			'Keep your body straight from heels to head.',
			'Lower your chest between your hands.',
			'Push to come back up.'
		],
		breathing: LOWER,
		mistakes: ['Placing your hands too wide', 'Letting your belly drop']
	},
	'planche-jambe-levee': {
		name: 'Plank with leg lift',
		steps: [
			'Get into a forearm plank, body straight.',
			'Lift one foot a few centimetres, leg straight.',
			'Hold briefly, then put it down.',
			'Switch legs without moving your hips.'
		],
		breathing: CALM,
		mistakes: ['Lifting your leg too high', 'Letting your belly drop']
	},
	'planche-laterale-dynamique': {
		name: 'Side plank hip lifts',
		steps: [
			'Lie on your side, propped on your forearm.',
			'Lift your hips until your body is straight.',
			'Pause at the top.',
			'Lower without resting, then repeat.'
		],
		breathing: EFFORT,
		mistakes: ['Sinking into your shoulder', 'Rolling your hips back']
	},
	'extension-dos-sol': {
		name: 'Floor back extension',
		steps: [
			'Lie face down, hands near your temples.',
			'Keep your feet on the floor and look at the mat.',
			'Gently lift your chest.',
			'Hold briefly, then lower.'
		],
		breathing: EFFORT,
		mistakes: ['Looking up at the ceiling', 'Going too high']
	},
	'glisse-ischios': {
		name: 'Heel slides',
		steps: [
			'Lie on your back, heels on a towel on a smooth floor.',
			'Lift your hips.',
			'Slide your heels away from you, hips up.',
			'Bring them back towards your buttocks.'
		],
		breathing: EFFORT,
		mistakes: ['Letting your hips drop', 'Sliding too far at first']
	},
	'pont-banc': {
		name: 'Hip thrust without weight',
		steps: [
			'Rest your upper back on a bench, or a sofa set against a wall.',
			'With your feet flat, lower your hips.',
			'Push through your heels to raise your hips.',
			'Squeeze your glutes at the top, then lower.'
		],
		breathing: EFFORT,
		mistakes: ['Arching your lower back', 'Using a support that slides']
	},
	'pont-coussin': {
		name: 'Bridge with cushion squeeze',
		steps: [
			'Lie on your back, feet flat, a cushion between your knees.',
			'Squeeze the cushion.',
			'Lift your hips while keeping the pressure.',
			'Lower slowly, then release.'
		],
		breathing: EFFORT,
		mistakes: ['Releasing the cushion on the way up', 'Arching your lower back']
	},
	'cercles-jambe-sol': {
		name: 'Lying leg circles',
		steps: [
			'Lie on your back, one foot flat, the other leg towards the ceiling.',
			'Draw a small circle with the raised leg.',
			'Keep your hips still.',
			'Change direction, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Drawing circles that are too big', 'Letting your hips roll']
	},
	'tirage-serviette-assis': {
		name: 'Seated towel pulldown',
		steps: [
			'Sit tall with a towel stretched overhead.',
			'Pull your hands apart as if to stretch it.',
			'Bring your elbows down by your sides, towel tight.',
			'Go back up without losing the tension.'
		],
		breathing: PULL,
		mistakes: ['Pushing your head forward', 'Shrugging your shoulders']
	},
	'essorage-serviette': {
		name: 'Towel wring',
		steps: [
			'Sit and hold a rolled towel in front of you.',
			'Turn your hands in opposite directions, as if to wring it.',
			'Hold the squeeze for two seconds.',
			'Release, then turn the other way.'
		],
		breathing: CALM,
		mistakes: ['Shrugging your shoulders', 'Forcing when your wrist hurts']
	},
	'squat-boxe': {
		name: 'Squat and punch',
		steps: [
			'Go down into a squat, fists near your face.',
			'Stand up and punch in front of you.',
			'Go straight back down.',
			'Stand up and switch arms.'
		],
		breathing: EVEN,
		mistakes: ['Snapping your elbow straight', 'Rounding your back at the bottom']
	},
	'talons-fesses-marches': {
		name: 'Low-impact butt kicks',
		steps: [
			'Stand and bend one knee to bring your heel towards your buttocks.',
			'Put your foot down, then switch legs.',
			'Swing your arms at the same rhythm.',
			'Keep your knees side by side.'
		],
		breathing: EVEN,
		mistakes: ['Leaning your torso forward', 'Stamping your feet']
	},
	'genoux-marches': {
		name: 'Low-impact high knees',
		steps: [
			'Lift one knee to hip height.',
			'Put your foot down gently, then switch legs.',
			'Swing the opposite arm.',
			'Speed up while always keeping one foot on the floor.'
		],
		breathing: EVEN,
		mistakes: ['Leaning back', 'Rounding your back']
	},
	'grimpeur-croise': {
		name: 'Cross-body mountain climber',
		steps: [
			'Get into a plank, arms straight, hands under your shoulders.',
			'Bring one knee towards the opposite elbow.',
			'Take your foot back, then switch legs.',
			'Keep your shoulders above your hands.'
		],
		breathing: EVEN,
		mistakes: ['Lifting your buttocks', 'Going too fast and losing your alignment']
	},
	'montee-escalier': {
		name: 'Stair climbing',
		steps: [
			'Place your whole foot on the step.',
			'Push through your front leg to go up.',
			'Keep climbing, torso upright.',
			'Come down calmly, with the handrail within reach.'
		],
		breathing: EVEN,
		mistakes: ['Staring at your feet', 'Running down']
	},
	fartlek: {
		name: 'Fartlek run',
		steps: [
			'Run easily for five minutes.',
			'Speed up to a landmark: a tree, a bench.',
			'Slow down until you catch your breath.',
			'Pick a new landmark and repeat.'
		],
		breathing: EVEN,
		mistakes: ['Starting too fast', 'Forgetting to slow down between efforts']
	},
	'marche-nordique-cote': {
		name: 'Uphill Nordic walking',
		steps: [
			'Choose a steady slope.',
			'Lean forward a little, from your ankles.',
			'Push on the poles, behind you.',
			'Come down with small steps, knees soft.'
		],
		breathing: EVEN,
		mistakes: ['Planting the poles in front of you', 'Bending your back instead of your ankles']
	},
	'velo-intervalles': {
		name: 'Bike intervals',
		steps: [
			'Pedal gently to warm up.',
			'Increase the resistance and pedal hard.',
			'Ease off and pedal gently to recover.',
			'Keep your back long and your shoulders low.'
		],
		breathing: EVEN,
		mistakes: ['Bouncing on the saddle', 'Going all out without recovering']
	},
	'rameur-intervalles': {
		name: 'Rowing intervals',
		steps: [
			'Start with a few easy minutes.',
			'Push hard with your legs, then pull with your arms.',
			'Return in reverse order: arms, torso, legs.',
			'Between efforts, row gently.'
		],
		breathing: EVEN,
		mistakes: ['Pulling before pushing', 'Rounding your back when you get tired']
	},
	'corde-assise': {
		name: 'Seated jump rope',
		steps: [
			'Sit tall, elbows close to your body.',
			'Draw small circles with your wrists.',
			'Lift your heels on every turn, if you can.',
			'Speed up while keeping your shoulders low.'
		],
		breathing: EVEN,
		mistakes: ['Making big circles with your arms', 'Shrugging your shoulders']
	},
	'ski-assis': {
		name: 'Seated ski pull',
		steps: [
			'Sit in the middle of the seat, arms raised in front.',
			'Pull both arms down and back.',
			'Lean forward a little, back long.',
			'Raise your arms again and repeat.'
		],
		breathing: EVEN,
		mistakes: ['Rounding your back', 'Forcing your shoulders on the way up']
	},
	'boxe-duo': {
		name: 'Partner palm boxing',
		steps: [
			'The other person faces you, palms open at shoulder height.',
			'Punch lightly into one palm.',
			'Bring your fist back to your chin, then switch arms.',
			'Swap roles halfway through.'
		],
		breathing: EVEN,
		mistakes: ['Hitting hard without gloves', 'Snapping your elbow straight']
	},
	'marche-pointes': {
		name: 'Toe walking',
		steps: [
			'With one hand above a support, rise onto your toes.',
			'Move forward in small steps, heels up.',
			'Look far ahead.',
			'At the end, lower your heels and turn around.'
		],
		breathing: CALM,
		mistakes: ['Looking at your feet', 'Moving away from the support']
	},
	'marche-talons': {
		name: 'Heel walking',
		steps: [
			'With one hand above a support, lift your toes.',
			'Move forward in small steps on your heels.',
			'Keep your torso upright and your knees soft.',
			'At the end, put your feet down and turn around.'
		],
		breathing: CALM,
		mistakes: ['Pushing your buttocks back', 'Walking too fast']
	},
	'genou-leve-appui': {
		name: 'Supported knee-lift hold',
		steps: [
			'Stand tall with one hand on a solid support.',
			'Lift one knee to hip height.',
			'Hold without tilting your hips.',
			'Put your foot down, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Sinking into your standing leg', 'Leaning back']
	},
	'pas-avant-arriere': {
		name: 'Step forward, step back',
		steps: [
			'One hand on a support, both feet flat.',
			'Step forward and shift your weight.',
			'Come back to the centre.',
			'Step back with the same foot, then return.'
		],
		breathing: CALM,
		mistakes: ['Keeping your weight on your back leg', 'Looking at your feet']
	},
	'ramasse-une-jambe': {
		name: 'Single-leg pick-up',
		steps: [
			'Near a support, stand on one leg, knee soft.',
			'Lean forward with a flat back and reach your hand down.',
			'Your other leg moves back to balance you.',
			'Squeeze your glute to stand up.'
		],
		breathing: LOWER,
		mistakes: ['Rounding your back', 'Turning your hips']
	},
	'genou-leve-assis': {
		name: 'Knee lift without backrest',
		steps: [
			'Sit on the edge of the chair, back straight, away from the backrest.',
			'Lift one foot a few centimetres.',
			'Hold without leaning.',
			'Put it down, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Leaning on the backrest', 'Tipping backwards']
	},
	'guerrier-inverse': {
		name: 'Reverse warrior',
		steps: [
			'Start from warrior 2, front knee bent.',
			'Rest your back hand on your back leg, without pressing.',
			'Reach your other arm up and lean back.',
			'Keep your front knee bent, then return.'
		],
		breathing: CALM,
		mistakes: ['Straightening your front knee', 'Leaning on your back leg']
	},
	'fente-haute': {
		name: 'High lunge',
		steps: [
			'Take a big step forward, back heel up.',
			'Bend your front knee above your ankle.',
			'Raise your arms, shoulders low.',
			'Hold, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Arching your lower back', 'Letting your knee cave in']
	},
	deesse: {
		name: 'Goddess pose',
		steps: [
			'Place your feet wide apart, toes turned out.',
			'Bend your knees in line with your feet.',
			'Open your arms, elbows at shoulder height.',
			'Hold with a straight back, then rise.'
		],
		breathing: CALM,
		mistakes: ['Letting your knees cave in', 'Leaning your torso forward']
	},
	'demi-pince-debout': {
		name: 'Standing half forward fold',
		steps: [
			'Stand with soft knees and fold from your hips.',
			'Place your hands on your shins.',
			'Lengthen your back and look at the floor.',
			'Hold, then rise with a flat back.'
		],
		breathing: CALM,
		mistakes: ['Rounding your back', 'Pressing on your knees']
	},
	danseur: {
		name: 'Dancer pose',
		steps: [
			'Stand on one leg and hold your other foot behind you.',
			'Reach your free arm forward.',
			'Push your foot into your hand: your leg opens.',
			'Hold, return gently, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Opening your hips to the side', 'Locking your standing knee']
	},
	dauphin: {
		name: 'Dolphin pose',
		steps: [
			'On all fours, place your forearms on the floor.',
			'Lift your hips towards the ceiling.',
			'Press into your forearms, neck relaxed.',
			'Bend your knees if your back rounds.'
		],
		breathing: CALM,
		mistakes: ['Sinking into your shoulders', 'Resting your head on the floor']
	},
	chiot: {
		name: 'Puppy pose',
		steps: [
			'On all fours, walk your hands far forward.',
			'Keep your hips above your knees.',
			'Let your chest sink towards the floor.',
			'Hold while breathing, then return.'
		],
		breathing: CALM,
		mistakes: ['Sitting back on your heels', 'Forcing your shoulders']
	},
	baton: {
		name: 'Staff pose',
		steps: [
			'Sit on the floor, legs straight in front of you.',
			'Place your hands near your hips.',
			'Grow tall and pull your toes towards you.',
			'Hold. Sit on a cushion if your back rounds.'
		],
		breathing: CALM,
		mistakes: ['Rounding your lower back', 'Shrugging your shoulders']
	},
	lezard: {
		name: 'Lizard pose',
		steps: [
			'In a deep lunge, place both hands inside your front foot.',
			'Move your back leg away, heel up.',
			'Lower onto your forearms if you can.',
			'Hold, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Forcing to reach the floor', 'Letting your front knee fall outwards']
	},
	'deroule-colonne': {
		name: 'Standing roll-down',
		steps: [
			'Stand and tuck your chin in.',
			'Curl your back down, one vertebra at a time.',
			'Let your arms hang, knees soft.',
			'Come up just as slowly, head last.'
		],
		breathing: CALM,
		mistakes: ['Going down in one block', 'Locking your knees']
	},
	'etirement-soleaire': {
		name: 'Lower calf stretch',
		steps: [
			'Place your hands on a wall, one foot in front of the other.',
			'Bend both knees, back heel on the floor.',
			'Move your hips a little towards the wall.',
			'Hold, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Lifting your back heel', 'Turning your foot out']
	},
	'balancement-lateral-jambe': {
		name: 'Side leg swing',
		steps: [
			'Face a solid support and place both hands on it.',
			'Swing one leg across the other, then out to the side.',
			'Keep your torso still.',
			'Go wider little by little, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Swinging too hard at first', 'Leaning your torso']
	},
	'anges-mur': {
		name: 'Wall angels',
		steps: [
			'Stand with your back against a wall, feet slightly forward.',
			'Place your arms on the wall, elbows bent.',
			'Slide your arms up.',
			'Lower them, staying in contact as much as you can.'
		],
		breathing: CALM,
		mistakes: ['Arching your lower back', 'Forcing when your shoulder hurts']
	},
	'chevilles-assises': {
		name: 'Seated ankle mobility',
		steps: [
			'Sit, move one leg forward and lift your foot.',
			'Pull your toes towards you.',
			'Point your foot far away.',
			'Continue slowly, then switch feet.'
		],
		breathing: CALM,
		mistakes: ['Moving your whole leg', 'Going too fast']
	},
	'quadriceps-duo': {
		name: 'Partner thigh stretch',
		steps: [
			'Stand face to face, one hand on the other person’s shoulder.',
			'Each of you holds one foot behind you.',
			'Bring your knees together, hips straight.',
			'Hold, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Pulling on the other person’s shoulder', 'Arching your lower back']
	},
	'squat-sac': {
		name: 'Squat hugging a backpack',
		steps: [
			'Fill a backpack and hug it to your chest.',
			'Place your feet shoulder-width apart.',
			'Send your hips back and down, as if to sit.',
			'Push through your whole foot to stand up.'
		],
		breathing: LOWER,
		mistakes: ['Letting your knees cave in', 'Lifting your heels']
	},
	'souleve-roumain-sac': {
		name: 'Romanian deadlift with a backpack',
		steps: [
			'Stand holding a filled backpack by its handle, with both hands.',
			'Push your hips back and let your torso tip forward, back flat.',
			'Lower the bag along your legs.',
			'Squeeze your glutes to stand up.'
		],
		breathing: LOWER,
		mistakes: ['Rounding your back', 'Bending your knees as in a squat']
	},
	'rowing-sac': {
		name: 'Bent-over row with a backpack',
		steps: [
			'Stand holding a filled backpack by its handle, with both hands.',
			'Bend your knees a little and tip your torso forward, back flat.',
			'Pull the bag to your belly, elbows along your body.',
			'Lower slowly until your arms are straight.'
		],
		breathing: PULL,
		mistakes: ['Rounding your back', 'Standing up with each pull']
	},
	'curl-sac': {
		name: 'Biceps curl with a backpack',
		steps: [
			'Stand holding a filled backpack by its handle, with both hands.',
			'Keep your elbows close to your body.',
			'Bend your arms up to your chest.',
			'Lower over two seconds.'
		],
		breathing: LIFT,
		mistakes: ['Swinging your torso', 'Moving your elbows forward']
	},
	'developpe-sac': {
		name: 'Shoulder press with a backpack',
		steps: [
			'Stand holding a filled backpack by its sides, in front of your shoulders.',
			'Squeeze your glutes and belly.',
			'Push the bag overhead.',
			'Lower slowly to your shoulders.'
		],
		breathing: PUSH,
		mistakes: ['Arching your lower back', 'Poking your head forward under the bag']
	},
	'extension-triceps-sac': {
		name: 'Triceps extension with a backpack',
		steps: [
			'Stand holding a light backpack by its sides, above your head.',
			'Bend your elbows to lower it behind your neck.',
			'Keep your elbows pointing to the ceiling.',
			'Straighten your arms without moving your shoulders.'
		],
		breathing: 'Breathe in on the way down, breathe out as you straighten your arms.',
		mistakes: ['Flaring your elbows', 'Arching your lower back']
	},
	'developpe-sol-sac': {
		name: 'Floor press with a backpack',
		steps: [
			'Lie on your back, feet flat, with the bag above your chest.',
			'Hold it by the sides, zipped up and well balanced.',
			'Lower until your elbows gently touch the floor.',
			'Push the bag back up to the ceiling.'
		],
		breathing: PUSH,
		mistakes: ['Dropping your elbows onto the floor', 'Using a bag that is not zipped up']
	},
	'curl-bouteilles': {
		name: 'Water bottle biceps curl',
		steps: [
			'Stand with a full bottle in each hand, arms straight.',
			'Keep your elbows close to your body.',
			'Bend your arms up to your chest.',
			'Lower over two seconds.'
		],
		breathing: LIFT,
		mistakes: ['Swinging your torso', 'Moving your elbows forward']
	},
	'elevations-laterales-bouteilles': {
		name: 'Water bottle lateral raise',
		steps: [
			'Stand with a bottle in each hand, arms by your sides.',
			'Raise your arms out to the sides, elbows barely bent.',
			'Stop at shoulder height.',
			'Lower slowly.'
		],
		breathing: LIFT,
		mistakes: ['Shrugging your shoulders', 'Using momentum']
	},
	'elevations-frontales-bouteilles': {
		name: 'Water bottle front raise',
		steps: [
			'Stand with a bottle in each hand, in front of your thighs.',
			'Raise your straight arms in front of you.',
			'Stop at shoulder height.',
			'Lower slowly, without swinging.'
		],
		breathing: LIFT,
		mistakes: ['Leaning back', 'Going higher than your shoulders']
	},
	'developpe-epaules-bouteilles': {
		name: 'Water bottle shoulder press',
		steps: [
			'Stand with a bottle in each hand, at shoulder height.',
			'Squeeze your glutes and belly.',
			'Push the bottles overhead.',
			'Lower slowly to your shoulders.'
		],
		breathing: PUSH,
		mistakes: ['Arching your lower back', 'Poking your head forward']
	},
	'oiseau-bouteilles': {
		name: 'Water bottle reverse fly',
		steps: [
			'Stand with a bottle in each hand, torso tipped forward, back flat.',
			'Let your arms hang, elbows barely bent.',
			'Open your arms to the sides, squeezing your shoulder blades.',
			'Lower slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Rounding your back', 'Throwing your arms']
	},
	'rowing-penche-bouteilles': {
		name: 'Water bottle bent-over row',
		steps: [
			'Stand with a bottle in each hand, knees slightly bent.',
			'Tip your torso forward, back flat, arms hanging.',
			'Pull your elbows back, along your body.',
			'Lower without rounding your back.'
		],
		breathing: PULL,
		mistakes: ['Rounding your back', 'Standing up with each pull']
	},
	'kickback-bouteilles': {
		name: 'Water bottle triceps kickback',
		steps: [
			'Torso tipped forward, back flat, a bottle in each hand.',
			'Keep your elbows by your sides, bent at a right angle.',
			'Straighten your arms behind you.',
			'Return without moving your elbows.'
		],
		breathing: EFFORT,
		mistakes: ['Letting your elbows drop', 'Swinging your arms']
	},
	'extension-triceps-bouteille': {
		name: 'Overhead water bottle extension',
		steps: [
			'Stand holding a tightly closed bottle with both hands, arms up.',
			'Bend your elbows to lower it behind your neck.',
			'Keep your elbows pointing to the ceiling.',
			'Straighten your arms without moving your shoulders.'
		],
		breathing: 'Breathe in on the way down, breathe out as you straighten your arms.',
		mistakes: ['Flaring your elbows', 'Arching your lower back']
	},
	'developpe-sol-bouteilles': {
		name: 'Water bottle floor press',
		steps: [
			'Lie on your back, feet flat, bottles above your chest.',
			'Lower until your elbows gently touch the floor.',
			'Keep your elbows halfway between your body and your shoulders.',
			'Push the bottles back up to the ceiling.'
		],
		breathing: PUSH,
		mistakes: ['Dropping your elbows onto the floor', 'Flaring your elbows at shoulder height']
	},
	'curl-poignets-bouteilles': {
		name: 'Water bottle wrist curl',
		steps: [
			'Sit with your forearms on your thighs, wrists past your knees.',
			'Hold a bottle in each hand, palms up.',
			'Raise your hands by bending only your wrists.',
			'Lower slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Lifting your forearms', 'Going too fast']
	},
	'fente-arriere-bouteilles': {
		name: 'Reverse lunge with water bottles',
		steps: [
			'Stand with a bottle in each hand, arms by your sides.',
			'Take a big step back.',
			'Lower your back knee toward the floor, torso upright.',
			'Push through your front foot to return.'
		],
		breathing: LOWER,
		mistakes: ['Leaning your torso forward', 'Letting your front knee cave in']
	},
	'squat-presse-bouteilles': {
		name: 'Squat and press with water bottles',
		steps: [
			'Stand with a bottle in each hand, in front of your shoulders.',
			'Squat down, back straight, heels on the floor.',
			'Stand up and push the bottles overhead.',
			'Bring them back to your shoulders before the next squat.'
		],
		breathing: LOWER,
		mistakes: ['Lifting your heels', 'Arching your lower back as you press']
	},
	'crunch-bouteille': {
		name: 'Water bottle crunch',
		steps: [
			'On your back, feet flat, hold a bottle against your chest.',
			'Keep your lower back on the floor.',
			'Lift your shoulders by curling your upper back.',
			'Lower slowly, neck long.'
		],
		breathing: EFFORT,
		mistakes: ['Pulling on your neck', 'Using momentum']
	},
	'rotation-russe-bouteille': {
		name: 'Russian twist with a water bottle',
		steps: [
			'Sit on the floor, knees bent, heels down, a bottle in both hands.',
			'Lean back a little, back long.',
			'Turn your torso to bring the bottle to one side.',
			'Go to the other side without slumping.'
		],
		breathing: CALM,
		mistakes: ['Rounding your back', 'Moving only your arms']
	},
	'curl-assis-bouteilles': {
		name: 'Seated water bottle curl',
		steps: [
			'Sit tall with a bottle in each hand, arms hanging.',
			'Keep your elbows close to your body.',
			'Bend your arms up to your chest.',
			'Lower slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Swinging your torso', 'Moving your elbows forward']
	},
	'elevations-assises-bouteilles': {
		name: 'Seated water bottle lateral raise',
		steps: [
			'Sit tall with a bottle in each hand.',
			'Raise your arms out to the sides.',
			'Stop at shoulder height.',
			'Lower slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Shrugging your shoulders', 'Leaning to one side']
	},
	'developpe-epaules-assis-bouteilles': {
		name: 'Seated water bottle shoulder press',
		steps: [
			'Sit tall with a bottle in each hand, near your shoulders.',
			'Tighten your belly.',
			'Push the bottles overhead.',
			'Lower slowly.'
		],
		breathing: PUSH,
		mistakes: ['Arching your lower back', 'Poking your head forward']
	},
	'triceps-assis-bouteille': {
		name: 'Seated water bottle triceps extension',
		steps: [
			'Sit holding a tightly closed bottle with both hands, arms up.',
			'Bend your elbows to lower it behind your neck.',
			'Keep your elbows pointing to the ceiling.',
			'Straighten your arms slowly.'
		],
		breathing: 'Breathe in on the way down, breathe out as you straighten your arms.',
		mistakes: ['Flaring your elbows', 'Arching your lower back']
	},
	'squat-bidon': {
		name: 'Water jug squat',
		steps: [
			'Hold a closed jug by the handle with both hands, close to your body.',
			'Place your feet shoulder-width apart.',
			'Send your hips back and down, as if to sit.',
			'Push through your whole foot to stand up.'
		],
		breathing: LOWER,
		mistakes: ['Letting your knees cave in', 'Lifting your heels']
	},
	'souleve-bidon': {
		name: 'Water jug deadlift',
		steps: [
			'Place the jug between your feet, hip-width apart.',
			'Push your hips back, back flat, and grab the handle with both hands.',
			'Push into the floor to stand up.',
			'Put the jug down by pushing your hips back.'
		],
		breathing: 'Breathe out as you stand up, breathe in on the way down.',
		mistakes: ['Rounding your back', 'Pulling with your arms']
	},
	'rowing-bidon': {
		name: 'One-arm water jug row',
		steps: [
			'One foot forward, one back, free hand resting on your thigh.',
			'Tip your torso forward, back flat, the jug in your other hand.',
			'Pull your elbow toward your hip.',
			'Lower slowly, then switch arms after your set.'
		],
		breathing: PULL,
		mistakes: ['Turning your torso', 'Rounding your back']
	},
	'porter-bidon': {
		name: 'One-sided water jug carry',
		steps: [
			'Hold a jug in one hand, arm by your side.',
			'Stand tall, shoulders level.',
			'Walk with small steps, without leaning.',
			'Switch hands halfway through.'
		],
		breathing: EVEN,
		mistakes: ['Leaning toward the jug', 'Shrugging your shoulder']
	},
	'marche-cabas': {
		name: 'Shopping bag carry',
		steps: [
			'Take a bag in each hand, equally heavy.',
			'Stand tall, shoulders down, belly tight.',
			'Walk with small, steady steps.',
			'Put the bags down by bending your knees.'
		],
		breathing: EVEN,
		mistakes: ['Rounding your back to pick up the bags', 'Shrugging your shoulders']
	},
	'haussement-cabas': {
		name: 'Shopping bag shrug',
		steps: [
			'Stand with a shopping bag in each hand, arms straight.',
			'Lift your shoulders toward your ears.',
			'Hold for one second at the top.',
			'Lower slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Rolling your shoulders', 'Bending your elbows']
	},
	'mollets-cabas': {
		name: 'Calf raise with shopping bags',
		steps: [
			'Stand with a shopping bag in each hand, arms straight.',
			'Rise onto your toes.',
			'Hold for one second at the top.',
			'Lower your heels slowly.'
		],
		breathing: EFFORT,
		mistakes: ['Tipping forward', 'Dropping down fast']
	},
	'presse-livre': {
		name: 'Book squeeze press',
		steps: [
			'Stand and squeeze a thick book between your palms, at your chest.',
			'Keep the pressure and push the book in front of you.',
			'Hold for one second, arms almost straight.',
			'Bring it back slowly without relaxing your palms.'
		],
		breathing: PUSH,
		mistakes: ['Releasing the pressure', 'Shrugging your shoulders']
	},
	'fente-glissee': {
		name: 'Towel slide lunge',
		steps: [
			'On a slippery floor, place the toes of one foot on a towel.',
			'Slide that foot back as you bend your other knee.',
			'Lower without touching your knee down, torso upright.',
			'Push through your front foot to bring the towel back.'
		],
		breathing: LOWER,
		mistakes: ['Putting all your weight on the towel', 'Letting your front knee cave in']
	},
	'genoux-glisses': {
		name: 'Towel slide knee tuck',
		steps: [
			'In a push-up position, place the toes of both feet on a towel.',
			'Tighten your belly, body in one line.',
			'Slide your knees toward your chest.',
			'Push your feet back without arching your back.'
		],
		breathing: EFFORT,
		mistakes: ['Arching your lower back', 'Moving your shoulders past your hands']
	},
	'charniere-balai': {
		name: 'Broomstick hip hinge',
		steps: [
			'Stand with a broom handle across your upper back, held with both hands.',
			'Bend your knees very slightly.',
			'Push your hips back and tip your torso forward, back flat.',
			'Squeeze your glutes to stand up.'
		],
		breathing: LOWER,
		mistakes: ['Rounding your back', 'Resting the handle on your neck']
	},
	'squat-balai': {
		name: 'Overhead squat with a broomstick',
		steps: [
			'Stand holding a broom handle overhead, hands wide apart.',
			'Keep your arms straight above your head.',
			'Squat down, heels on the floor.',
			'Stand up without letting the handle drift forward.'
		],
		breathing: LOWER,
		mistakes: ['Letting your arms fall forward', 'Lifting your heels']
	},
	'passage-balai': {
		name: 'Broomstick shoulder mobility',
		steps: [
			'Stand holding a broom handle in front of you, hands very wide.',
			'Raise your straight arms overhead.',
			'Go as far as you can without pain.',
			'Lower slowly in front of you.'
		],
		breathing: CALM,
		mistakes: ['Holding your hands too close', 'Arching your lower back']
	},
	'inclinaison-balai': {
		name: 'Broomstick side bends',
		steps: [
			'Stand holding a broom handle overhead, hands apart.',
			'Lean your torso to one side, without tipping forward.',
			'Come back to the center.',
			'Lean to the other side.'
		],
		breathing: CALM,
		mistakes: ['Leaning forward', 'Pushing your hip out too far']
	},
	'squat-boudin': {
		name: 'Sandbag squat',
		steps: [
			'Hug the sandbag to your chest with both arms.',
			'Place your feet shoulder-width apart.',
			'Send your hips back and down, as if to sit.',
			'Push through your whole foot to stand up.'
		],
		breathing: LOWER,
		mistakes: ['Letting the sandbag pull your chest forward', 'Lifting your heels']
	},
	'souleve-roumain-boudin': {
		name: 'Sandbag Romanian deadlift',
		steps: [
			'Stand holding the sandbag by both handles, arms straight.',
			'Send your hips back, back straight, knees slightly bent.',
			'Lower the bag along your thighs to just below your knees.',
			'Squeeze your glutes to stand back up.'
		],
		breathing: LOWER,
		mistakes: ['Rounding your back', 'Letting the bag drift away from your legs']
	},
	'rowing-boudin': {
		name: 'Bent-over sandbag row',
		steps: [
			'Hold the sandbag by its handles and bend forward, back straight.',
			'Let it hang below your shoulders.',
			'Pull it toward your belly button, elbows close to your body.',
			'Lower slowly without rounding your back.'
		],
		breathing: PULL,
		mistakes: ['Standing up with each pull', 'Shrugging your shoulders toward your ears']
	},
	'porter-boudin': {
		name: 'Sandbag bear-hug walk',
		steps: [
			'Bend your knees to pick up the sandbag, back straight.',
			'Hug it to your chest with both arms.',
			'Stand tall, belly tight.',
			'Walk slowly, on the spot or moving forward.'
		],
		breathing: EVEN,
		mistakes: ['Leaning back', 'Picking up the sandbag with a rounded back']
	},
	'developpe-sol-boudin': {
		name: 'Sandbag floor press',
		steps: [
			'Lie down with knees bent, holding the sandbag by its handles.',
			'Rest your upper arms on the floor, bag above your chest.',
			'Push it toward the ceiling until your arms are almost straight.',
			'Lower until your elbows touch the floor.'
		],
		breathing: PUSH,
		mistakes: ['Moving the sandbag over your face', 'Dropping your elbows']
	},
	'pont-boudin': {
		name: 'Sandbag glute bridge',
		steps: [
			'Lie down with knees bent, sandbag across your hips.',
			'Hold it with both hands so it cannot roll.',
			'Lift your hips by squeezing your glutes.',
			'Lower slowly, one part of your back at a time.'
		],
		breathing: EFFORT,
		mistakes: ['Arching your lower back', 'Letting the sandbag roll onto your belly']
	},
	'fente-arriere-boudin': {
		name: 'Sandbag reverse lunge',
		steps: [
			'Stand and hug the sandbag to your chest.',
			'Step one foot back onto the ball of your foot.',
			'Bend both knees, chest upright.',
			'Push through your front heel to come back.'
		],
		breathing: LOWER,
		mistakes: ['Taking too short a step', 'Leaning forward under the weight']
	},
	'extension-genou-lestee': {
		name: 'Ankle-weight leg extension',
		steps: [
			'Sit with your back straight, ankle weight fastened above your ankle.',
			'Straighten your leg in front of you without kicking.',
			'Hold for one second, toes toward you.',
			'Lower over three seconds, then switch legs.'
		],
		breathing: EFFORT,
		mistakes: ['Kicking your leg up', 'Lifting your thigh off the chair']
	},
	'abduction-lestee': {
		name: 'Side-lying leg raise with ankle weight',
		steps: [
			'Lie on your side with the ankle weight on your top leg.',
			'Line up your head, hips and feet.',
			'Raise your top leg, foot level.',
			'Lower slowly, then switch sides.'
		],
		breathing: EFFORT,
		mistakes: ['Rolling your hips backward', 'Lifting too high']
	},
	'adduction-lestee': {
		name: 'Inner-thigh raise with ankle weight',
		steps: [
			'Lie on your side with the ankle weight on your bottom leg.',
			'Place your top foot on the floor in front of you.',
			'Raise your straight bottom leg a few centimeters.',
			'Lower slowly, then switch sides.'
		],
		breathing: EFFORT,
		mistakes: ['Tipping your chest forward', 'Bending the working leg']
	},
	'extension-hanche-lestee': {
		name: 'Kneeling hip extension with ankle weight',
		steps: [
			'On hands and knees, fasten the ankle weight to one leg.',
			'Tighten your belly, back flat.',
			'Push your heel toward the ceiling, knee bent.',
			'Lower slowly, then switch legs.'
		],
		breathing: EFFORT,
		mistakes: ['Arching your back', 'Swinging your leg']
	},
	'hanche-appui-lestee': {
		name: 'Supported back leg raise with ankle weight',
		steps: [
			'Stand facing a countertop with one ankle weight on.',
			'Rest both hands on the support.',
			'Move your straight leg back without leaning forward.',
			'Return slowly, then switch legs.'
		],
		breathing: EFFORT,
		mistakes: ['Arching your back to go higher', 'Letting go of the support']
	},
	'flexion-jambe-lestee': {
		name: 'Standing leg curl with ankle weight',
		steps: [
			'Stand behind a sturdy chair and hold the backrest.',
			'Fasten the ankle weight and keep your knees side by side.',
			'Bring your heel up toward your glutes.',
			'Lower over three seconds, then switch legs.'
		],
		breathing: EFFORT,
		mistakes: ['Moving your knee forward', 'Leaning on the chair']
	},
	'marche-assise-lestee': {
		name: 'Seated march with ankle weights',
		steps: [
			'Sit in the middle of the chair with a weight on each ankle.',
			'Sit tall without leaning on the backrest.',
			'Lift one knee, then set your foot down quietly.',
			'Carry on with the other leg at the same pace.'
		],
		breathing: EVEN,
		mistakes: ['Leaning back', 'Letting your foot drop']
	},
	'serrage-balle': {
		name: 'Ball squeeze',
		steps: [
			'Sit with your forearm on your thigh and the ball in your hand.',
			'Squeeze the ball with all your fingers, thumb included.',
			'Hold for two seconds without holding your breath.',
			'Release fully, then switch hands.'
		],
		breathing: EFFORT,
		mistakes: ['Squeezing until it hurts', 'Raising your shoulder']
	},
	'massage-pied-balle': {
		name: 'Foot massage with a ball',
		steps: [
			'Sit and place the ball under the arch of one bare foot.',
			'Roll it from heel to toes, taking your time.',
			'Press a little more where it feels good.',
			'Switch feet halfway through.'
		],
		breathing: CALM,
		mistakes: ['Pressing until it hurts', 'Doing it standing with nothing to hold']
	},
	'massage-dos-balle': {
		name: 'Upper back massage against a wall',
		steps: [
			'Back to the wall, place the ball beside your spine, never on it.',
			'Move your feet forward and lean gently into the ball.',
			'Bend and straighten your knees a little to roll it.',
			'Switch sides halfway through.'
		],
		breathing: CALM,
		mistakes: ['Rolling over your spine or neck', 'Pressing until it hurts']
	},
	'balle-des-yeux': {
		name: 'Balance, eyes on the ball',
		steps: [
			'Stand beside a support with one foot right in front of the other.',
			'Rest one hand on the support and hold the ball in the other.',
			'Raise the ball slowly, following it with your eyes and head.',
			'Lower it again without taking your eyes off it.'
		],
		breathing: CALM,
		mistakes: ['Moving your head too fast', 'Letting go of the support when dizzy']
	},
	'echelle-un-pied': {
		name: 'Floor ladder, one foot per square',
		steps: [
			'Stand at the end of the ladder, eyes forward.',
			'Place one foot in each square, on the ball of your foot.',
			'Swing your arms in time with your steps.',
			'At the end, walk back and start again.'
		],
		breathing: EVEN,
		mistakes: ['Staring at your feet the whole time', 'Stepping on the tape']
	},
	'echelle-genoux': {
		name: 'Floor ladder high knees',
		steps: [
			'Stand at the end of the ladder, chest upright.',
			'Move forward, bringing your knees up to hip height.',
			'Place both feet in each square, one after the other.',
			'At the end, walk back and start again.'
		],
		breathing: EVEN,
		mistakes: ['Leaning back', 'Landing on your heels']
	},
	'echelle-cote': {
		name: 'Floor ladder side steps',
		steps: [
			'Stand sideways at the end of the ladder, knees soft.',
			'Place your first foot in the square, then the other beside it.',
			'Move from square to square, chest facing forward.',
			'Go back the other way at the end of the ladder.'
		],
		breathing: EVEN,
		mistakes: ['Crossing your feet', 'Jumping instead of stepping across']
	},
	'echelle-croisee': {
		name: 'Floor ladder crossover steps',
		steps: [
			'Stand sideways at the end of the ladder.',
			'Cross one foot in front of the other to enter the square.',
			'Uncross into the next square, taking your time.',
			'Speed up only once the step feels safe.'
		],
		breathing: EVEN,
		mistakes: ['Going fast before you know the step', 'Turning your whole body']
	},
	'echelle-dedans-dehors': {
		name: 'Floor ladder in and out',
		steps: [
			'Stand with both feet inside one square.',
			'Step one foot out to the left, then the other to the right.',
			'Bring the first foot back in, then the second.',
			'Keep the same pace, or move up one square each round.'
		],
		breathing: EVEN,
		mistakes: ['Keeping your legs stiff', 'Stepping on the tape']
	},
	'obstacles-genoux': {
		name: 'High-knee hurdle step',
		steps: [
			'Stand beside a support with a small hurdle in front of you.',
			'Lift your knee and pass your foot over it.',
			'Set down your heel, then your whole foot.',
			'Bring the other foot over, then come back the same way.'
		],
		breathing: CALM,
		mistakes: ['Swinging your foot around the side', 'Looking only at the floor']
	},
	'obstacles-cote': {
		name: 'Lateral hurdle step',
		steps: [
			'Stand with the hurdle right beside your foot.',
			'Lift your knee and pass one foot over to the other side.',
			'Follow with the other foot, knee high too.',
			'Come back the other way without touching the hurdle.'
		],
		breathing: EVEN,
		mistakes: ['Crossing your feet', 'Leaning your chest to get over']
	},
	'obstacles-saut': {
		name: 'Small hurdle jump',
		steps: [
			'Stand in front of the hurdle, feet hip-width apart.',
			'Bend your knees and swing your arms forward.',
			'Jump over and land on your whole foot, knees bent.',
			'Hold the landing, then walk back.'
		],
		breathing: EFFORT,
		mistakes: ['Landing with straight legs', 'Letting your knees cave in']
	},
	'pieds-ligne-carre': {
		name: 'Heel-to-toe stand on a folded towel',
		steps: [
			'Place the folded towel beside a solid support.',
			'Hold on and step up, one foot right in front of the other.',
			'Hold the position with one hand on the support.',
			'Switch your front foot halfway through.'
		],
		breathing: CALM,
		mistakes: ['Staring at your feet', 'Moving away from the support']
	},
	'une-jambe-carre': {
		name: 'One-leg stand on a folded towel',
		steps: [
			'Place the folded towel beside a solid support.',
			'Hold on and step onto it.',
			'Lift one foot a few centimeters, one hand on the support.',
			'Put your foot down, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Locking your knee back', 'Letting go of the support too soon']
	},
	'genou-leve-carre': {
		name: 'Knee lift on a folded towel',
		steps: [
			'Step onto the folded towel, one hand on the support.',
			'Lift one knee to hip height.',
			'Hold with your hips level and eyes forward.',
			'Lower slowly, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Sinking into your standing hip', 'Leaning toward the support']
	},
	'mini-squat-carre': {
		name: 'Mini squat on a folded towel',
		steps: [
			'Step onto the folded towel, facing a countertop.',
			'Rest both hands on the support.',
			'Bend your knees a little, hips back.',
			'Come up slowly, whole foot down.'
		],
		breathing: LOWER,
		mistakes: ['Rocking onto your toes', 'Going too low']
	},
	'ischios-sangle': {
		name: 'Hamstring stretch with a strap',
		steps: [
			'Lie down, loop the strap under one foot and hold both ends.',
			'Straighten your leg toward the ceiling, knee slightly soft.',
			'Bring it closer by pulling gently on the strap.',
			'Hold with your shoulders down, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Pulling in jerks', 'Lifting your head and shoulders']
	},
	'quadriceps-sangle': {
		name: 'Thigh stretch with a strap',
		steps: [
			'Lie on your stomach and loop the strap around one foot.',
			'Bend your knee and hold the ends in one hand.',
			'Gently pull your heel toward your glutes.',
			'Hold with your hips down, then switch legs.'
		],
		breathing: CALM,
		mistakes: ['Lifting your hips', 'Forcing your knee']
	},
	'mollets-sangle': {
		name: 'Calf stretch with a strap',
		steps: [
			'Sit on the floor, legs in front of you, strap under the balls of your feet.',
			'Sit tall, knees slightly soft.',
			'Pull the strap to bring your toes toward you.',
			'Hold steadily, then release slowly.'
		],
		breathing: CALM,
		mistakes: ['Rounding your back', 'Pulling with raised shoulders']
	},
	'triangle-brique': {
		name: 'Triangle, hand on a brick',
		steps: [
			'Step your feet wide, brick upright beside your front foot.',
			'Stretch your arms out level.',
			'Lean to the side and rest your hand on the brick.',
			'Open your chest, hold, then switch sides.'
		],
		breathing: CALM,
		mistakes: ['Putting all your weight on the brick', 'Tipping your chest forward']
	},
	'pince-brique': {
		name: 'Standing forward fold, hands on a brick',
		steps: [
			'Stand with the brick in front of your feet.',
			'Bend your knees slightly and fold from your hips.',
			'Rest your hands on the brick, neck relaxed.',
			'Hold, then come up slowly.'
		],
		breathing: CALM,
		mistakes: ['Forcing your knees straight', 'Coming up suddenly']
	},
	'pont-brique': {
		name: 'Supported bridge on a brick',
		steps: [
			'Lie down with knees bent and lift your hips a little.',
			'Slide the brick flat under the bony plate below your lower back.',
			'Rest your hips on it and relax your glutes.',
			'To finish, lift your hips, take the brick out, then lower.'
		],
		breathing: CALM,
		mistakes: ['Placing the brick under your waist', 'Turning your head during the pose']
	},
	'enroule-poignets': {
		name: 'Wrist roller',
		steps: [
			'Stand holding the stick in front of you, bottle at the bottom.',
			'Turn the stick one hand at a time to wind the bottle up.',
			'Lower it the same way, keeping it under control.',
			'Rest the bottle on the floor for a break.'
		],
		breathing: EVEN,
		mistakes: ['Letting the cord unwind all at once', 'Raising your shoulders']
	}
};
