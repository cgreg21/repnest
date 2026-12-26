import * as z from 'zod/mini';
import { LEVELS, PLACES } from '../engine/types.ts';
import { safetyShape } from '../engine/schema.ts';
import { MUSCLES } from '../silhouette/types.ts';
import { CATEGORIES, PATTERNS, PROPS, TRAITS } from './types.ts';

/** Vérifie le catalogue pendant les tests. N'est pas envoyé au navigateur. */
const point = z.tuple([z.number(), z.number()]);
const turn = z.optional(z.number());
const limb = z.union([
	z.strictObject({ a: point, end: turn }),
	z.strictObject({
		to: point,
		bend: z.optional(z.union([z.literal(1), z.literal(-1)])),
		end: turn,
		scale: z.optional(point)
	})
]);
const pose = z.strictObject({
	hip: point,
	torso: z.number(),
	curve: turn,
	head: turn,
	arm: limb,
	arm2: z.optional(limb),
	leg: limb,
	leg2: z.optional(limb)
});
const gear = z.optional(z.array(z.looseObject({ type: z.string() })));
const text = z.string().check(z.minLength(3), z.maxLength(140));
const id = z.string().check(z.regex(/^[a-z]+(-[a-z]+)*$/));
const muscles = z.array(z.enum(MUSCLES));

export const exerciseSchema = z.strictObject({
	...safetyShape,
	id,
	category: z.enum(CATEGORIES),
	pattern: z.enum(PATTERNS),
	primary: muscles.check(z.minLength(1)),
	secondary: muscles,
	props: z.array(z.enum(PROPS)),
	places: z.array(z.enum(PLACES)).check(z.minLength(1)),
	level: z.literal([...LEVELS]),
	discreet: z.boolean(),
	easierId: z.optional(id),
	harderId: z.optional(id),
	measure: z.enum(['repetitions', 'duree', 'distance']),
	unilateral: z.boolean(),
	variantOf: z.optional(id),
	tempo: z.optional(z.nullable(z.tuple([z.number(), z.number(), z.number()]))),
	dose: z.optional(z.strictObject({ sets: z.int(), work: z.int(), rest: z.int() })),
	yoga: z.optional(z.literal(true)),
	illustration: z.strictObject({
		view: z.enum(['profil', 'face', 'dos']),
		poses: z.array(pose).check(z.minLength(2), z.maxLength(8)),
		cycle: z
			.array(z.strictObject({ pose: z.int(), move: z.number().check(z.gte(0)), hold: turn }))
			.check(z.minLength(2)),
		flow: z.optional(z.boolean()),
		gear,
		partner: z.optional(
			z.strictObject({ way: z.enum(['face', 'dos', 'aide']), poses: z.array(pose).check(z.minLength(1), z.maxLength(8)), at: z.number(), mirror: z.optional(z.boolean()), gear })
		)
	})
});

export const exerciseTextSchema = z.strictObject({
	name: text,
	steps: z.array(text).check(z.minLength(3), z.maxLength(6)),
	breathing: text,
	mistakes: z.array(text).check(z.minLength(2)),
	tips: z.optional(z.partialRecord(z.enum(TRAITS), text))
});
