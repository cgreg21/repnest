import type { AccessoriesMessages } from './fr-accessories.ts';

export const enAccessories: AccessoriesMessages = {
	title: 'Homemade gear',
	lead: 'Make your own gear with what you have at home. Pick an item.',
	home: 'Make it with what you have at home.',
	intro: 'Dumbbells, loaded backpack, sliders, stick… How to make them, and the exercises to do with them.',
	open: 'See homemade gear',
	make: 'Make it',
	young: 'Gear used as weight is for people aged 16 and over.',
	minutes: (minutes) => `${minutes} min`,
	exercises: (count) => (count === 0 ? 'No exercise for you right now' : count === 1 ? '1 exercise for you' : `${count} exercises for you`),
	loaded: 'Used as a weight',
	materials: 'You need',
	steps: 'How to make it',
	check: 'Check before you use it',
	uses: 'Exercises to do with it',
	unknown: 'This item does not exist.',
	weigh: 'How much does it weigh?',
	weighText: 'Rough weight of the contents. A scale will give you the real figure.',
	filling: 'Contents',
	litres: (litres) => `${litres} L`,
	never: 'Do not make these',
	neverText: 'Anything that holds your body or stretches hard must be strong. Do not build these yourself.',
	instead: 'Instead',
	items: {
		bouteilles: {
			name: 'Bottle dumbbells',
			use: 'Two small weights for your arms, shoulders and back.',
			materials: ['2 matching plastic bottles with a narrow middle', 'Water, rice or dry sand', 'Wide tape', 'A funnel'],
			steps: ['Rinse and dry the bottles.', 'Fill them the same way, right to the top, so nothing sloshes.', 'Screw the cap on tight, then wrap tape around it.', 'Wrap tape three times around the middle, where you hold them.', 'Weigh them: they should weigh the same.'],
			check: ['Turn them upside down over the sink: nothing should leak.', 'Throw away a cracked or badly bent bottle.']
		},
		bidon: {
			name: 'Jug with a handle',
			use: 'One heavier weight for your legs, your back and loaded walks.',
			materials: ['1 five-litre water jug with a moulded handle', 'Water', 'An old cloth', 'Wide tape'],
			steps: ['Fill the jug: 1 litre of water weighs 1 kilo (2.2 lb).', 'Screw the cap on tight, then wrap tape around it.', 'Wrap the cloth around the handle without making it too thick.', 'Hold it in place with tape, nice and tight.'],
			check: ['Pull hard on the handle with the jug on the floor: it should not move.', 'Do not lift it over your head.']
		},
		sac: {
			name: 'Loaded backpack',
			use: 'The easiest to adjust: it replaces a dumbbell, and you can wear it too.',
			materials: ['1 strong backpack with two straps', 'Books or full bottles', '1 or 2 towels', 'A bathroom scale'],
			steps: ['Put a towel at the bottom and against the back of the bag.', 'Put the heaviest things in the middle, close to your back.', 'Fill the gaps with the other towel so nothing moves.', 'Close the bag and tighten all the straps.', 'Weigh yourself with the bag, then without: the difference is its weight.'],
			check: ['Shake it: nothing should move or stick out.', 'Look at the seams of the straps and the handle.', 'Start light, then add 1 or 2 kilos (2 to 4 lb) at a time.']
		},
		lest: {
			name: 'Weight pouches',
			use: 'One-kilo weights to slip into a bag, so you can change the load in seconds.',
			materials: ['Thick freezer bags', 'Rice or dry sand', 'A kitchen scale', 'Wide tape', 'A marker'],
			steps: ['Weigh 1 kilo (2.2 lb) of rice or sand in a bag.', 'Push the air out and close the bag.', 'Slide it upside down into a second bag, then close it.', 'Wrap tape around it in both directions.', 'Write the weight on it.'],
			check: ['Keep them dry, away from young children and pets.', 'Replace a pouch with a hole.']
		},
		cabas: {
			name: 'Balanced shopping bags',
			use: 'A weight in each hand for loaded walks, shoulders and calves.',
			materials: ['2 strong shopping bags with short handles', 'Full bottles or weight pouches', '2 small cloths'],
			steps: ['Put the same weight in each bag.', 'Put the heaviest things at the bottom, in the middle.', 'Wrap a cloth around the handles to protect your hands.', 'Lift both bags: they should hang straight.'],
			check: ['Pull on the handles before each session.', 'The bags should not touch the floor or hit your legs.']
		},
		baton: {
			name: 'Mobility stick',
			use: 'A light guide to keep your back straight and loosen your shoulders.',
			materials: ['1 wooden or metal broom handle, without the brush', 'Sandpaper', 'Tape or racket grip', '2 rubber caps, or thick fabric'],
			steps: ['Unscrew the brush. The handle should be wider than your shoulders.', 'Sand off any splinters, then wipe away the dust.', 'Cover both ends with the caps or the fabric.', 'Wrap tape around the two places where you hold it.'],
			check: ['Run a cloth over it: if it catches, sand it again.', 'Never hang weight on it or lean on it: it can break.']
		},
		glisseurs: {
			name: 'Sliders',
			use: 'They let a foot or a hand slide, for your legs and abs.',
			materials: ['Thick cardboard', 'An old sheet or soft cloth', 'Scissors', 'Glue or tape'],
			steps: ['Draw two circles a little bigger than your foot and cut them out.', 'Cut two wider circles of fabric.', 'Put the fabric underneath, fold the edges over the card and glue them.', 'Let them dry, then try them with your hands first.'],
			check: ['Only on dry wood or tiles. They do not slide on carpet.', 'Keep a wall or a steady chair within reach.', 'Put them away afterwards: someone could slip on them.']
		},
		coussin: {
			name: 'Towel roll',
			use: 'To squeeze between your knees or place under your hips.',
			materials: ['2 bath towels', '2 shoelaces or 2 wide rubber bands', '1 pillowcase'],
			steps: ['Lay one towel on the other and fold them in half.', 'Roll them up as tight as you can.', 'Tie the roll at both ends.', 'Slide it into the pillowcase and tuck in the loose fabric.'],
			check: ['Squeeze it between your knees: it should push back and not go flat.', 'The knots should not touch your skin.']
		},
		serviette: {
			name: 'Knotted towel',
			use: 'A good grip to pull, wring or stretch your shoulders.',
			materials: ['1 long, strong towel'],
			steps: ['Roll the towel lengthways.', 'Tie a big knot at each end.', 'Pull hard to tighten the knots.', 'Set the gap between the knots a little wider than your shoulders.'],
			check: ['Give it a sharp tug: the knots should hold.', 'Never fix it to a door or a bar to hang from it.']
		},
		corde: {
			name: 'Ropeless jump rope',
			use: 'The jump rope movement, with no tangles and no ceiling to hit.',
			materials: ['2 strong cardboard tubes for the handles', '2 cords, 50 cm (20 in) long', '2 socks', '2 handfuls of rice', 'Tape'],
			steps: ['Put a handful of rice in each sock and tie a tight knot.', 'Tie a cord to each sock, above the knot.', 'Pass the cord through the tube and tie a big knot on the other side.', 'Wrap the tubes in tape.'],
			check: ['Spin them slowly at first, away from your face.', 'Keep one metre (3 ft) clear around you, with no people or fragile things.']
		},
		ligne: {
			name: 'Balance line',
			use: 'A mark on the floor to walk straight and make progress.',
			materials: ['Painter’s tape', 'A tape measure'],
			steps: ['Choose a flat floor along a wall or a kitchen counter.', 'Stick down a straight 3-metre (10 ft) line, nice and flat.', 'Add a mark every 50 centimetres (20 in).', 'For the star, also stick two crossed lines at the end.'],
			check: ['Press the edges down: loose tape can trip you.', 'Keep something solid within reach along the whole line.']
		},
		tapis: {
			name: 'Blanket mat',
			use: 'A softer floor for your back, knees and elbows.',
			materials: ['2 thick blankets', '1 non-slip net, like the ones used under rugs', '1 sheet or 1 large towel'],
			steps: ['Lay the non-slip net on a dry floor.', 'Fold each blanket to your height and stack them.', 'Cover them with the sheet and tuck the edges under.', 'Lie down: you should not feel the floor under your hips.'],
			check: ['Push with your hands: the mat should not slide.', 'No jumping or standing balance on it: it is too soft.']
		}
	},
	fillings: { eau: 'Water', riz: 'Rice', sable: 'Dry sand' },
	nevers: {
		traction: { name: 'A pull-up bar', why: 'It holds your whole body. If it gives way, you fall on your back.', instead: 'A shop-bought bar fixed properly, or the bars in a park.' },
		banc: { name: 'A bench or a step', why: 'Boards or crates can tip over or break under your weight.', instead: 'The floor, or a real stair.' },
		elastique: { name: 'A resistance band', why: 'An inner tube or a worn strap can snap into your face.', instead: 'A sports band, checked before each session.' },
		ciment: { name: 'Cement weights', why: 'They crack, and the bar can come out of the block.', instead: 'A loaded backpack: you can fill it and empty it.' },
		barre: { name: 'A loaded bar', why: 'A broom handle breaks, and hanging buckets swing.', instead: 'The jug with a handle or the loaded backpack.' }
	}
};
