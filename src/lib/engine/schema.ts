import * as z from 'zod/mini';
import { CRAFTED } from '../data/types.ts';
import { NOTES } from './health-rules.ts';
import {
	ADAPTED,
	BUILDS,
	CONDITIONS,
	EQUIPMENT,
	GOALS,
	IMPACTS,
	INTENSITIES,
	LEVELS,
	MATERNITY,
	PAIRED,
	PLACES,
	POSTURES,
	PROPORTIONS,
	SCREENING,
	SEXES,
	SIDES,
	STRAINS,
	type ExerciseSafety,
	type Profile
} from './types.ts';

const day = z.iso.date();
const flag = z.optional(z.boolean());

/** Vérifie un profil avant de l'écrire dans la base, et plus tard à l'import d'une sauvegarde. */
export const profileSchema: z.ZodMiniType<Profile> = z.object({
	id: z.string().check(z.minLength(1)),
	name: z.string().check(z.minLength(1), z.maxLength(40)),
	createdAt: z.number(),
	birth: z.string().check(z.regex(/^\d{4}-(0[1-9]|1[0-2])$/)),
	sex: z.enum(SEXES),
	height: z.optional(z.number().check(z.gte(120), z.lte(220))),
	weight: z.optional(z.number().check(z.gte(30), z.lte(250))),
	build: z.enum(BUILDS),
	legs: z.enum(PROPORTIONS),
	arms: z.enum(PROPORTIONS),
	level: z.literal([...LEVELS]),
	goal: z.enum(GOALS),
	places: z.array(z.enum(PLACES)).check(z.minLength(1)),
	equipment: z.array(z.enum(EQUIPMENT)),
	made: z.optional(z.array(z.enum(CRAFTED))),
	sessions: z.int().check(z.gte(2), z.lte(6)),
	minutes: z.int().check(z.gte(15), z.lte(75)),
	days: z.array(z.int().check(z.gte(1), z.lte(7))),
	health: z.object({
		screening: z.partialRecord(z.enum(SCREENING), z.boolean()),
		answeredOn: z.optional(day),
		conditions: z.array(z.enum(CONDITIONS)),
		sides: z.optional(z.partialRecord(z.enum(PAIRED), z.enum(SIDES))),
		details: z.object({
			'dos-alerte': flag,
			'hypertension-stable': flag,
			'asthme-controle': flag,
			'diabete-hypo': flag,
			'diabete-complication': flag,
			'arthrose-poussee': flag,
			'osteoporose-fracture': flag,
			'grossesse-semaine': z.optional(day),
			'accouchement-date': z.optional(day),
			cesarienne: flag,
			perinee: flag,
			chute: flag,
			'appui-jambes': flag,
			'jambes-actives': flag,
			'debout-appui': flag,
			moelle: flag,
			'prothese-jambe': flag,
			'main-active': flag
		}),
		clearedOn: z.optional(day)
	})
});

export const safetyShape = {
	equipment: z.array(z.enum(EQUIPMENT)),
	minAge: z.int().check(z.gte(13)),
	impact: z.enum(IMPACTS),
	intensity: z.enum(INTENSITIES),
	strains: z.array(z.enum(STRAINS)),
	posture: z.enum(POSTURES),
	hands: z.optional(z.literal([0, 1, 2])),
	oneLeg: z.optional(z.boolean()),
	aids: z.optional(z.array(z.enum(ADAPTED)).check(z.minLength(1))),
	maternity: z.optional(z.array(z.enum(MATERNITY))),
	health: z.optional(
		z.partialRecord(
			z.enum(CONDITIONS),
			z.object({ status: z.enum(['interdit', 'adapter']), note: z.enum(NOTES) })
		)
	)
};

export const safetySchema: z.ZodMiniType<ExerciseSafety> = z.object(safetyShape);
