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
	made: 'I made it',
	madeOn: 'It is now part of your equipment: your program and mini sessions can use it.',
	madeOff: 'Tap this button once it is ready: your program and mini sessions will be able to use it.',
	ready: 'Made',
	session: 'Guided session',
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
		},
		boudin: {
			name: 'Sandbag',
			use: 'A soft weight to hug, for your legs, back and core.',
			materials: ['1 old, sturdy jeans leg', 'Dry sand', '3 or 4 thick freezer bags', 'Strong string', 'Wide tape'],
			steps: ['Fill the bags with sand without packing it, and push the air out.', 'Close each bag, then double-bag it and wrap it in tape.', 'Tie one end of the jeans leg with string, very tightly.', 'Slide the bags in, end to end.', 'Tie the other end. Leave 15 cm of fabric on each side as handles.', 'Weigh yourself with and without the sandbag: the difference is its weight.'],
			check: ['Shake it over a sheet: not a grain should come out.', 'Pull hard on both handles: the knots must hold.', 'Start at 3 or 4 kilos.']
		},
		chevilleres: {
			name: 'Ankle weights',
			use: 'A small weight at your ankles, for your thighs and glutes.',
			materials: ['1 pair of thick knee socks', '500 g to 1 kg of rice per sock', '2 freezer bags', 'String', '2 hook-and-loop straps or 2 scarves'],
			steps: ['Weigh the same amount of rice into two bags, then close them.', 'Slide each bag into the middle of a sock and flatten it.', 'Tie a knot on each side of the bag.', 'Wrap it above your ankle, over a sock.', 'Fasten with the strap or scarf, not too tight.'],
			check: ['You should be able to slip a finger underneath.', 'Walk around the room: it must not turn or slide down.', 'Do not run or jump with them: the impact strains your knees.']
		},
		balle: {
			name: 'Sock ball',
			use: 'To squeeze, or to roll under your foot or against a wall.',
			materials: ['3 or 4 old socks', '1 wide rubber band'],
			steps: ['Roll one sock very tightly into a ball.', 'Wrap the next one around it, the other way.', 'Keep going until it is the size of a tennis ball.', 'Slip it all into the last sock and turn the cuff over it twice.', 'For a firmer massage, use a real tennis ball.'],
			check: ['Squeeze it: it should resist, then spring back.', 'Put it away afterward: it is easy to slip on.']
		},
		echelle: {
			name: 'Floor ladder',
			use: 'Squares to follow for quick, precise steps.',
			materials: ['Painter’s tape', 'A tape measure'],
			steps: ['Choose a flat, dry floor with 1 meter clear all around.', 'Stick down two 3-meter lines, 45 centimeters apart.', 'Join them with a strip of tape every 45 centimeters.', 'Press down all the edges.', 'Outdoors, draw the same ladder with chalk.'],
			check: ['Wear shoes: socks slip.', 'Stick down any tape that lifts: it can trip you.']
		},
		obstacles: {
			name: 'Mini hurdles',
			use: 'To step over with high knees, for walking and balance.',
			materials: ['Empty paper towel tubes', '2 low cardboard boxes per hurdle', 'Scissors'],
			steps: ['Choose boxes about 10 centimeters high.', 'Cut a small notch in the top of each box.', 'Rest the tube in the two notches without fixing it.', 'Set the hurdles two foot-lengths apart.'],
			check: ['Nudge the tube with your foot: it must fall off by itself.', 'Keep a support within reach the first time.', 'Never use a wooden, glass or metal box.']
		},
		carre: {
			name: 'Balance pad',
			use: 'A slightly soft surface to work your ankles.',
			materials: ['1 large bath towel', '1 piece of non-slip mesh', '2 wide rubber bands or some string'],
			steps: ['Fold the towel in half, then again, into a 40 cm square.', 'It should be about 5 centimeters thick.', 'Fasten it with the rubber bands, near the edges.', 'Place it on the non-slip mesh, beside a solid support.'],
			check: ['Push it with your foot: it must not slide.', 'Always keep one hand on the support.', 'Barefoot or in shoes, never in socks.']
		},
		sangle: {
			name: 'Stretching strap',
			use: 'It makes your arms longer: you stretch without rounding your back.',
			materials: ['1 fabric belt or 1 long, strong scarf', '2 clothespins'],
			steps: ['Choose a fabric that does not stretch, at least 1.80 meters long.', 'Fold back 15 centimeters at each end.', 'Tie a knot to make a loop your hand fits through.', 'Mark the middle with the clothespins: your foot goes there. Take them off before you stretch.'],
			check: ['Pull hard on both loops: the knots must hold.', 'No metal buckle against your skin.', 'Never put it around your neck.']
		},
		brique: {
			name: 'Book brick',
			use: 'It brings the floor closer, for yoga and stretching.',
			materials: ['3 or 4 thick books of the same size', 'Strong string or wide tape', '1 old knee sock or some fabric'],
			steps: ['Stack the books: the pile should be about 10 centimeters thick.', 'Line up the edges.', 'Tie the pile both ways, very tightly.', 'Cover it with the fabric and tuck in the ends.'],
			check: ['Try to twist it: no book should move.', 'Standing upright, it is a light support for your hand, not for all your weight.', 'Lying flat, it can support your hips.']
		},
		enrouleur: {
			name: 'Wrist roller',
			use: 'You wind up a bottle by turning a stick, for your forearms.',
			materials: ['1 sturdy 40-centimeter wooden stick', '1 meter of strong cord', '1 plastic bottle, 50 cl or 1 liter', 'Wide tape'],
			steps: ['Sand the stick, then mark the middle.', 'Tie the cord to the middle and cover the knot with tape.', 'Tie the other end to the neck of the bottle with a double knot.', 'Fill the bottle with water and close it tightly.'],
			check: ['Jerk the stick up with the bottle close to the floor: nothing should slip.', 'Keep your feet apart so the bottle cannot fall on them.']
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
