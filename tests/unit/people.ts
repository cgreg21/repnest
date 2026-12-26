import { askedConditions, askedDetails } from '../../src/lib/engine/assess.ts';
import { checkExercise } from '../../src/lib/engine/health.ts';
import { addDays } from '../../src/lib/engine/dates.ts';
import {
	ADAPTED,
	AIDS,
	EQUIPMENT,
	IMPACTS,
	INTENSITIES,
	POSTURES,
	SCREENING,
	SEXES,
	STRAINS,
	type Condition,
	type ExerciseSafety,
	type Health,
	type Profile
} from '../../src/lib/engine/types.ts';

export const TODAY = '2026-12-24';
export const born = (age: number) => `${2026 - age}-01`;
export const clear = Object.fromEntries(SCREENING.map((item) => [item, false])) as Health['screening'];

export const person = (
	age = 30,
	conditions: Condition[] = [],
	details: Health['details'] = {},
	extra: Partial<Health> = {}
): Pick<Profile, 'birth' | 'sex' | 'health'> => ({
	birth: born(age),
	sex: 'neutre',
	health: { screening: clear, answeredOn: TODAY, conditions, details, ...extra }
});
export const exercise = (extra: Partial<ExerciseSafety> = {}): ExerciseSafety => ({
	equipment: [],
	minAge: 13,
	impact: 'faible',
	intensity: 'legere',
	strains: [],
	posture: 'debout',
	maternity: ['grossesse', 'post-partum'],
	...extra
});
export const status = (item: Partial<ExerciseSafety>, who: ReturnType<typeof person>) =>
	checkExercise(exercise(item), who, TODAY).status;

/** Générateur pseudo-aléatoire à graine : le même échec se reproduit toujours. */
export function random(seed: number) {
	let state = seed;
	const next = () => {
		state = (state + 0x6d2b79f5) | 0;
		let t = Math.imul(state ^ (state >>> 15), 1 | state);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
	const pick = <T,>(list: readonly T[]) => list[Math.floor(next() * list.length)]!;
	const some = <T,>(list: readonly T[], chance: number) => list.filter(() => next() < chance);
	return { next, pick, some };
}
export function randomPerson(r: ReturnType<typeof random>) {
	const age = 13 + Math.floor(r.next() * 75);
	const base = { birth: born(age), sex: r.pick(SEXES) };
	const ticked = r.some(askedConditions(base, TODAY), 0.15);
	// Une seule aide pour se déplacer, comme dans le questionnaire.
	const isAid = (item: Condition) => (AIDS as readonly Condition[]).includes(item);
	const conditions = ticked.filter((item) => !isAid(item) || item === ticked.find(isAid));
	const health: Health = {
		screening: Object.fromEntries(SCREENING.map((item) => [item, r.next() < 0.06])),
		answeredOn: TODAY,
		conditions,
		details: {}
	};
	for (const item of askedDetails({ ...base, health }, TODAY)) {
		if (item === 'grossesse-semaine') health.details[item] = addDays(TODAY, -7 * Math.ceil(r.next() * 41));
		else if (item === 'accouchement-date') health.details[item] = addDays(TODAY, -Math.ceil(r.next() * 360));
		else health.details[item] = r.next() < 0.5;
	}
	if (r.next() < 0.6) health.clearedOn = TODAY;
	return { ...base, health };
}
export const randomExercise = (r: ReturnType<typeof random>) =>
	exercise({
		equipment: r.some(EQUIPMENT, 0.12),
		minAge: r.pick([13, 13, 16, 18]),
		impact: r.pick(IMPACTS),
		intensity: r.pick(INTENSITIES),
		strains: r.some(STRAINS, 0.12),
		posture: r.pick(POSTURES),
		hands: r.pick([0, 1, 2, undefined]),
		oneLeg: r.pick([true, false, undefined]),
		aids: r.next() < 0.1 ? r.some(ADAPTED, 0.5) : undefined,
		maternity: r.pick([undefined, ['grossesse'], ['post-partum'], ['grossesse', 'post-partum']])
	});
