import { FLOWS, flows, isEffortFlow, type FlowId, type FlowKind, type FlowPlan, type FlowPosition } from '../data/flows.ts';
import { FLOW_GEAR } from '../data/flows-muscu.ts';
import { CRAFTED, type Crafted, type Exercise } from '../data/types.ts';
import { assess } from './assess.ts';
import { onlySide, safeExercises, type Verdict } from './health.ts';
import { LIMITS } from './limits.ts';
import { SWITCH_SIDE } from './player.ts';
import type { Item } from './program-types.ts';
import { isAvailable } from './select.ts';
import { needsSeat, type Day, type Equipment, type Place, type Profile } from './types.ts';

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
/** Musculation : le muscle récupère plus longtemps, et l'exercice se refait davantage. */
const MUSCU_REST = 40;
const MUSCU_SETS = 4;
/** Après un effort, la détente finale reste courte. */
const EFFORT_CLOSE = 60;
const CLOSE: Record<FlowMinutes, number> = { 10: 60, 20: 120, 30: 180 };
/** En dessous, la durée annoncée serait fausse. */
const FILLED = 0.85;
/** Exercices d'effort sans lesquels une séance d'effort n'est pas proposée. */
const LEAST_EFFORTS = 3;
const LEAST_MUSCU = 4;
/** Exercices avec l'objet de la séance. En dessous, elle ne porterait plus son nom. */
const LEAST_OBJECT = 2;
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
	/** Yoga et souplesse : postures. Sinon, des efforts en séries. */
	kind: FlowKind;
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

const isTraining = (kind: FlowKind) => kind !== 'yoga' && kind !== 'souplesse';

function assemble(
	poses: readonly Pose[],
	close: Pose,
	{ minutes, kind, hold, slow, sets: repeats }: Choice
): Omit<Flow, 'minutes'> {
	const training = isTraining(kind);
	const pause = kind === 'muscu' ? MUSCU_REST : EFFORT_REST;
	const all = [...poses, close];
	let seconds = 0;
	const items = all.map((pose, i): Item => {
		const { exercise } = pose;
		const both = exercise.unilateral && !onlySide(exercise, pose.verdict);
		const next = all[i + 1]?.exercise;
		const time = pose === close && !isShort(pose) ? (training ? EFFORT_CLOSE : CLOSE[minutes]) : holdOf(pose, hold);
		const rest = next ? Math.max(settleTime(exercise, next, slow), pose.effort ? pause + (slow ? 5 : 0) : 0) : 0;
		// Un côté après l'autre : la détente se partage entre les deux.
		const work = pose === close && both ? Math.round(time / 2) : time;
		const sets = repeats?.get(pose) ?? 1;
		seconds += sets * ((both ? 2 * work + SWITCH_SIDE : work) + rest);
		// Tout se compte en temps, même un mouvement lent : la suite se fait sans toucher le téléphone.
		return { exerciseId: exercise.id, sets, unit: 'secondes', amount: [work, work], rest, effort: pose.effort && (kind === 'muscu' || exercise.intensity !== 'legere') ? 'modere' : 'leger' };
	});
	return { items, seconds };
}

function build(poses: readonly Pose[], close: Pose, minutes: FlowMinutes, slow: boolean, kind: FlowKind): Flow | undefined {
	const training = isTraining(kind);
	const most = minutes * 60;
	const holds: readonly number[] = training ? WORKS : HOLDS;
	const base = { minutes, slow, kind };
	const chosen = new Set<Pose>();
	const inOrder = () => poses.filter((pose) => chosen.has(pose));
	// Les postures essentielles d'abord, puis les autres tant qu'elles tiennent dans la durée.
	for (const pose of [...poses].sort((a, b) => a.rank - b.rank)) {
		chosen.add(pose);
		if (assemble(inOrder(), close, { ...base, hold: holds[0]! }).seconds > most) chosen.delete(pose);
	}
	if (chosen.size < 4 || (kind === 'muscu' && [...chosen].filter(({ effort }) => effort).length < LEAST_MUSCU)) return undefined;
	// Le temps qui reste sert à tenir plus longtemps.
	const kept = inOrder();
	const hold = holds.findLast((time) => assemble(kept, close, { ...base, hold: time }).seconds <= most);
	if (!hold) return undefined;
	// Puis à refaire des postures une seconde fois, les essentielles d'abord.
	const sets = new Map<Pose, number>();
	const again = kept.filter((pose) => !training || pose.effort).sort((a, b) => a.rank - b.rank);
	for (let count = 2; hold === holds.at(-1) && count <= (kind === 'muscu' ? MUSCU_SETS : training ? MOST_SETS : 2); count++) {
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

type Safe = ReadonlyMap<string, Pick<Pose, 'exercise' | 'verdict'>>;
/** `kept` : ce que la personne peut faire là où elle est, avec son matériel. */
const choose = (plan: FlowPlan, safe: Safe, level: number, kept: (id: string) => boolean) => {
	const used = new Set<string>();
	let [replaced, removed] = [0, 0];
	const pick = (all: readonly string[], rank: number, effort = false): Pose | undefined => {
		const ids = all.filter((one) => !used.has(one) && kept(one));
		const id = ids.find((one) => safe.has(one) && safe.get(one)!.exercise.level <= level);
		// Trop difficile, sans le matériel ou déjà pris n'est pas une raison de santé.
		if (ids.length > 0 && !safe.has(ids[0]!)) id ? replaced++ : removed++;
		if (!id) return undefined;
		used.add(id);
		return { ...safe.get(id)!, rank, effort };
	};
	const close = pick(plan.close, 0);
	const poses = plan.steps.flatMap(({ ids, rank, effort }) => pick(ids, rank, effort) ?? []);
	return { close, poses, replaced, removed };
};

/** Lieux d'une séance de musculation. Ailleurs, on se contente de ce qu'on a chez soi. */
export const FLOW_PLACES = ['maison', 'salle'] as const satisfies readonly Place[];
export type FlowPlace = (typeof FLOW_PLACES)[number];
export const flowPlaces = ({ places }: Pick<Profile, 'places'>): FlowPlace[] => {
	const known = FLOW_PLACES.filter((place) => places.includes(place));
	return known.length > 0 ? known : ['maison'];
};
/** Positions de la séance, dans l'ordre. En musculation, elles dépendent des exercices retenus. */
export function positionsOf({ id, versions }: Pick<FlowChoice, 'id' | 'versions'>, find: (id: string) => Exercise | undefined): FlowPosition[] {
	const planned = flows[id].positions;
	return planned.length > 0 ? [...planned] : [...new Set(versions.at(-1)!.items.map(({ exerciseId }) => positionOf(find(exerciseId)!)))];
}

/**
 * Enchaînements possibles pour cette personne. Chaque posture interdite est remplacée par une plus
 * facile, ou retirée ; un enchaînement qui n'aurait plus de sens n'est pas proposé.
 * `place` : lieu des séances de musculation, la salle par défaut pour qui y va. `only` : une seule séance,
 * même si son accessoire reste à fabriquer.
 */
export function flowsFor(profile: Profile, catalog: readonly Exercise[], day: Day, place: FlowPlace = flowPlaces(profile).at(-1)!, only?: FlowId): FlowChoice[] {
	const safe = new Map(safeExercises(catalog, profile, day).map((option) => [option.exercise.id, option]));
	if (safe.size === 0) return [];
	const slow = assess(profile, day).age >= LIMITS.balanceAge || profile.health.conditions.some(needsSeat);
	const kit = { equipment: profile.equipment, places: [place] };
	const here = new Set(catalog.filter((exercise) => isAvailable(exercise, kit)).map(({ id }) => id));
	// Réservés aux personnes qui ont une aide technique : pour les autres, ce n'est pas un remplacement de santé.
	const others = new Set(catalog.filter(({ id, aids }) => aids && !safe.has(id)).map(({ id }) => id));
	return (only ? [only] : FLOWS).flatMap((id) => {
		const plan = flows[id];
		if (plan.duo && !profile.equipment.includes('partenaire')) return [];
		const { object } = plan;
		if (object && !only && (CRAFTED as readonly string[]).includes(object) && !profile.made?.includes(object as Crafted)) return [];
		const gear: Equipment | undefined = (FLOW_GEAR as Partial<Record<FlowId, Equipment>>)[id];
		if (gear && !profile.equipment.includes(gear)) return [];
		if (gear === 'machines' && place !== 'salle') return [];
		const { close, poses, replaced, removed } = choose(plan, safe, profile.level, (one) => !others.has(one) && (plan.kind !== 'muscu' || here.has(one)));
		// Trop de postures changées : ce ne serait plus le même enchaînement.
		// En musculation, changer d'exercice garde le même muscle : seuls les retraits comptent.
		if (!close || (plan.kind === 'muscu' ? 0 : replaced) + removed > (plan.steps.length + 1) / 2) return [];
		// Sans assez d'efforts, il ne resterait qu'une suite d'étirements.
		if (isEffortFlow(id) && poses.filter(({ effort }) => effort).length < LEAST_EFFORTS) return [];
		const withObject = ({ items }: Flow) => items.filter(({ exerciseId }) => safe.get(exerciseId)!.exercise.props.includes(object!)).length;
		const versions = FLOW_MINUTES.flatMap((minutes) => build(poses, close, minutes, slow, plan.kind) ?? []).filter((flow) => !object || withObject(flow) >= LEAST_OBJECT);
		return versions.length > 0 ? [{ id, versions, replaced, removed }] : [];
	});
}
