import { FLOWS, flows, isEffortFlow, type FlowId, type FlowPlan } from '../data/flows.ts';
import type { Exercise } from '../data/types.ts';
import { assess } from './assess.ts';
import { safeExercises, type Verdict } from './health.ts';
import { LIMITS } from './limits.ts';
import { SWITCH_SIDE } from './player.ts';
import type { Item } from './program-types.ts';
import { needsSeat, type Day, type Profile } from './types.ts';

export const FLOW_MINUTES = [10, 20, 30] as const;
export type FlowMinutes = (typeof FLOW_MINUTES)[number];

/** Enchaînement prêt à suivre, pour cette personne et cette durée. */
export interface Flow {
	minutes: FlowMinutes;
	/** Durée estimée, en secondes, changements de posture compris. */
	seconds: number;
	items: Item[];
}
export interface FlowChoice {
	id: FlowId;
	/** Une version par durée qui peut être remplie, de la plus courte à la plus longue. */
	versions: Flow[];
	/** Postures prévues à l'origine qui ne conviennent pas à la santé de la personne. */
	replaced: number;
	removed: number;
}

/** Durées de tenue essayées, en secondes. */
const HOLDS = [30, 40, 50, 60] as const;
/** Une posture qui demande un effort ne se tient pas plus longtemps. */
const EFFORT_HOLD = 30;
const SHORT_HOLD = 15;
/** Séances d'effort : secondes de travail essayées, repos entre les séries, et séries au plus. */
const WORKS = [30, 40] as const;
const EFFORT_REST = 20;
const MOST_SETS = 3;
/** Après un effort, la détente finale reste courte. */
const EFFORT_CLOSE = 60;
const CLOSE: Record<FlowMinutes, number> = { 10: 60, 20: 120, 30: 180 };
/** En dessous, la durée annoncée serait fausse. */
const FILLED = 0.85;
/** Au-delà, refaire presque tout deux fois lasserait : cette durée n'est pas proposée. */
const MOST_TWICE = 0.8;

export const positionOf = ({ posture }: Pick<Exercise, 'posture'>) =>
	posture === 'sol' ? 'sol' : posture.startsWith('assis') ? 'assis' : 'debout';

interface Pose {
	exercise: Exercise;
	verdict: Verdict;
	rank: number;
	effort: boolean;
}
interface Choice {
	minutes: FlowMinutes;
	/** Séance de renforcement ou de cardio. */
	training: boolean;
	slow: boolean;
	hold: number;
	/** Séries de chaque exercice refait. Absent : une seule. */
	sets?: ReadonlyMap<Pose, number>;
}
const isShort = ({ verdict }: Pose) => verdict.reasons.some(({ note }) => note === 'court');
const holdOf = (pose: Pose, hold: number) => {
	const { exercise } = pose;
	if (isShort(pose)) return SHORT_HOLD;
	if (pose.effort) return hold;
	const hard = exercise.strains.includes('statique') || exercise.strains.includes('sans-appui') || exercise.intensity !== 'legere';
	return hard ? Math.min(hold, EFFORT_HOLD) : hold;
};

/** Temps pour s'installer dans la posture suivante : plus long pour aller au sol ou s'en relever. */
const settleTime = (from: Exercise, to: Exercise, slow: boolean) =>
	(positionOf(from) === positionOf(to) ? 10 : 20) + (slow ? 5 : 0);

function assemble(
	poses: readonly Pose[],
	close: Pose,
	{ minutes, training, hold, slow, sets: repeats }: Choice
): Omit<Flow, 'minutes'> {
	const all = [...poses, close];
	let seconds = 0;
	const items = all.map((pose, i): Item => {
		const { exercise } = pose;
		const next = all[i + 1]?.exercise;
		const time = pose === close && !isShort(pose) ? (training ? EFFORT_CLOSE : CLOSE[minutes]) : holdOf(pose, hold);
		const rest = next ? Math.max(settleTime(exercise, next, slow), pose.effort ? EFFORT_REST + (slow ? 5 : 0) : 0) : 0;
		// Un côté après l'autre : la détente se partage entre les deux.
		const work = pose === close && exercise.unilateral ? Math.round(time / 2) : time;
		const sets = repeats?.get(pose) ?? 1;
		seconds += sets * ((exercise.unilateral ? 2 * work + SWITCH_SIDE : work) + rest);
		// Tout se compte en temps, même un mouvement lent : la suite se fait sans toucher le téléphone.
		return { exerciseId: exercise.id, sets, unit: 'secondes', amount: [work, work], rest, effort: pose.effort && exercise.intensity !== 'legere' ? 'modere' : 'leger' };
	});
	return { items, seconds };
}

function build(poses: readonly Pose[], close: Pose, minutes: FlowMinutes, slow: boolean, training: boolean): Flow | undefined {
	const most = minutes * 60;
	const holds: readonly number[] = training ? WORKS : HOLDS;
	const base = { minutes, slow, training };
	const chosen = new Set<Pose>();
	const inOrder = () => poses.filter((pose) => chosen.has(pose));
	// Les postures essentielles d'abord, puis les autres tant qu'elles tiennent dans la durée.
	for (const pose of [...poses].sort((a, b) => a.rank - b.rank)) {
		chosen.add(pose);
		if (assemble(inOrder(), close, { ...base, hold: holds[0]! }).seconds > most) chosen.delete(pose);
	}
	if (chosen.size < 4) return undefined;
	// Le temps qui reste sert à tenir plus longtemps.
	const kept = inOrder();
	const hold = holds.findLast((time) => assemble(kept, close, { ...base, hold: time }).seconds <= most);
	if (!hold) return undefined;
	// Puis à refaire des postures une seconde fois, les essentielles d'abord.
	const sets = new Map<Pose, number>();
	const again = kept.filter((pose) => !training || pose.effort).sort((a, b) => a.rank - b.rank);
	for (let count = 2; hold === holds.at(-1) && count <= (training ? MOST_SETS : 2); count++) {
		for (const pose of again) {
			// Une troisième série seulement après la deuxième.
			if ((sets.get(pose) ?? 1) !== count - 1) continue;
			sets.set(pose, count);
			if (assemble(kept, close, { ...base, hold, sets }).seconds > most) sets.set(pose, count - 1);
		}
	}
	const flow = assemble(kept, close, { ...base, hold, sets });
	const twice = [...sets.values()].filter((count) => count > 1).length;
	return flow.seconds >= most * FILLED && (training || twice <= kept.length * MOST_TWICE) ? { ...flow, minutes } : undefined;
}

const choose = (plan: FlowPlan, safe: ReadonlyMap<string, Pick<Pose, 'exercise' | 'verdict'>>, level: number) => {
	const used = new Set<string>();
	let [replaced, removed] = [0, 0];
	const pick = (ids: readonly string[], rank: number, effort = false): Pose | undefined => {
		const id = ids.find((one) => !used.has(one) && safe.has(one) && safe.get(one)!.exercise.level <= level);
		// Trop difficile pour l'instant n'est pas une raison de santé.
		if (!safe.has(ids[0]!)) id ? replaced++ : removed++;
		if (!id) return undefined;
		used.add(id);
		return { ...safe.get(id)!, rank, effort };
	};
	const close = pick(plan.close, 0);
	const poses = plan.steps.flatMap(({ ids, rank, effort }) => pick(ids, rank, effort) ?? []);
	return { close, poses, replaced, removed };
};

/**
 * Enchaînements possibles pour cette personne. Chaque posture interdite est remplacée par une plus
 * facile, ou retirée ; un enchaînement qui n'aurait plus de sens n'est pas proposé.
 */
export function flowsFor(profile: Profile, catalog: readonly Exercise[], day: Day): FlowChoice[] {
	const safe = new Map(safeExercises(catalog, profile, day).map((option) => [option.exercise.id, option]));
	if (safe.size === 0) return [];
	const slow = assess(profile, day).age >= LIMITS.balanceAge || profile.health.conditions.some(needsSeat);
	return FLOWS.flatMap((id) => {
		if (flows[id].duo && !profile.equipment.includes('partenaire')) return [];
		const { close, poses, replaced, removed } = choose(flows[id], safe, profile.level);
		// Trop de postures changées : ce ne serait plus le même enchaînement.
		if (!close || replaced + removed > (flows[id].steps.length + 1) / 2) return [];
		const versions = FLOW_MINUTES.flatMap((minutes) => build(poses, close, minutes, slow, isEffortFlow(id)) ?? []);
		return versions.length > 0 ? [{ id, versions, replaced, removed }] : [];
	});
}
