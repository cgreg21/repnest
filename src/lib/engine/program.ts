import { basisOf } from './basis.ts';
import { MAIN_PATTERNS, type Exercise, type Pattern } from '../data/types.ts';
import { addDays, daysBetween, weekday } from './dates.ts';
import {
	balanceDose,
	cardioDose,
	isLoaded,
	itemSeconds,
	mobilityDose,
	strengthDose,
	STEADY,
	WEEKLY_SETS,
	type DoseContext
} from './dose.ts';
import { type Note } from './health-rules.ts';
import { LIMITS } from './limits.ts';
import { assess, type Assessment } from './assess.ts';
import { safeExercises } from './health.ts';
import {
	isLight,
	phaseOf,
	PHASES,
	TEST_WEEKS,
	WEEKS,
	type Focus,
	type Item,
	type Notice,
	type Program,
	type ProgramWeek,
	type Session
} from './program-types.ts';
import { draws } from './random.ts';
import { alternatives, isAvailable, isDuo, isMakeshift, isReady, isTooEasy } from './select.ts';
import { fill, isHeldByEffort, REST, suited, workOf } from './suit.ts';
import { clash, fits, planDays, planFocus, TRAINS, zoneOf } from './split.ts';
import { ADAPTED, INTENSITIES, LOADED, MATERNITY, type Day, type Goal, type Place, type Profile } from './types.ts';

type Slot = Pattern | 'cible-haut' | 'cible-bas';
/** Ordre des mouvements selon le type de séance : les plus importants d'abord. */
const SLOTS: Record<'corps' | 'haut' | 'bas', Slot[][]> = {
	corps: [
		['squat', 'pousser', 'tirer', 'gainage', 'charniere', 'cible-haut', 'fente', 'porter', 'cible-bas', 'rotation'],
		['charniere', 'tirer', 'pousser', 'rotation', 'fente', 'cible-bas', 'porter', 'cible-haut', 'gainage', 'squat'],
		['fente', 'pousser', 'gainage', 'tirer', 'charniere', 'porter', 'cible-haut', 'squat', 'cible-bas', 'rotation']
	],
	haut: [
		['pousser', 'tirer', 'pousser', 'tirer', 'cible-haut', 'cible-haut', 'porter', 'tirer', 'pousser'],
		['tirer', 'pousser', 'tirer', 'pousser', 'cible-haut', 'cible-haut', 'porter', 'pousser', 'tirer']
	],
	bas: [
		['squat', 'charniere', 'gainage', 'fente', 'cible-bas', 'rotation', 'charniere', 'porter'],
		['charniere', 'fente', 'rotation', 'squat', 'gainage', 'cible-bas', 'fente', 'porter']
	]
};
/** Part de la séance réservée au souffle et à la mobilité, selon l'objectif. */
const SHARES: Record<Goal, { cardio: number; mobility: number }> = {
	force: { cardio: 0, mobility: 0 },
	muscle: { cardio: 0, mobility: 0 },
	endurance: { cardio: 0.45, mobility: 0 },
	forme: { cardio: 0.25, mobility: 0 },
	mobilite: { cardio: 0.1, mobility: 0.35 }
};
const PLACE_ORDER: readonly Place[] = ['salle', 'maison', 'exterieur', 'travail'];
/** Variantes de chaque bilan, de la plus dure à la plus douce. */
const TESTS: readonly (readonly string[])[] = [
	['pompe', 'pompe-genoux', 'pompe-inclinee', 'pompe-mur'],
	['planche', 'planche-genoux'],
	['assis-debout']
];
/**
 * Ce qui remplace chaque bilan pour qui a une aide, un bras ou une jambe en moins : les bras, le buste, puis le
 * souffle. Toujours une minute à compter, sans matériel, sur un geste que la chute ne menace pas.
 */
const SEATED_TESTS: readonly (readonly string[])[] = [
	['poussee-haute-assise', 'rameur-assis', 'rotation-externe-assise'],
	['recul-assis', 'rotation-assise', 'flexion-cote-assise'],
	['assis-debout-appui', 'boxe-assise', 'uppercuts-assis', 'moulinets-assis']
];
/** Bilans où l'on compte les répétitions faites en une minute. */
const MINUTE_TESTS: readonly string[] = ['assis-debout', ...SEATED_TESTS.flat()];
export const RAMP = { sets: 1, rest: 45, effort: 'leger', ramp: true } as const;

interface Option {
	exercise: Exercise;
	notes: ReadonlySet<Note>;
}
/** Exercices sûrs à la fois au premier et au dernier jour de chaque semaine donnée. */
type Pool = ReadonlyMap<string, Option>;

/**
 * Le questionnaire de santé expire au bout d'un an, mais l'écran le redemandera : on ne coupe pas
 * le programme pour autant.
 */
const personOn = (profile: Profile, day: Day): Profile => ({
	...profile,
	health: { ...profile.health, answeredOn: profile.health.answeredOn && day }
});

interface Plan {
	profile: Profile;
	catalog: readonly Exercise[];
	seed: number;
	weeks: readonly ProgramWeek[];
	swaps: Record<string, string>;
	days: number[];
	focuses: Focus[];
	/** Semaines sans séance possible, par exemple après le terme d'une grossesse. */
	limits: (Assessment | undefined)[];
	pools: Map<string, Pool>;
	tests: { exercise: Exercise }[];
}

function makePlan(
	profile: Profile,
	catalog: readonly Exercise[],
	seed: number,
	weeks: readonly ProgramWeek[],
	swaps: Record<string, string>
): Plan {
	const limits = weeks.map(({ start }) => {
		const [first, last] = [start, addDays(start, 6)].map((day) => assess(personOn(profile, day), day));
		if (first!.blocks.length + last!.blocks.length > 0) return undefined;
		// La semaine entière suit la limite la plus stricte de ses deux bouts.
		return INTENSITIES.indexOf(first!.maxIntensity) <= INTENSITIES.indexOf(last!.maxIntensity) ? first! : last!;
	});
	const pools = new Map<string, Pool>();
	const all = Array.from({ length: WEEKS }, (_, i) => i + 1);
	for (const phase of new Set(all.map(phaseOf))) {
		let pool: Map<string, Option> | undefined;
		const open = all.filter((week) => phaseOf(week) === phase && limits[week - 1]);
		const ends = open.flatMap((week) => [weeks[week - 1]!.start, addDays(weeks[week - 1]!.start, 6)]);
		// Hors grossesse et post-partum, seul l'âge avance : les deux bouts de la phase suffisent.
		const dated = profile.health.conditions.some((item) => (MATERNITY as readonly string[]).includes(item));
		for (const day of dated ? ends : ends.filter((_, i) => i === 0 || i === ends.length - 1)) {
			const next = new Map<string, Option>();
			for (const { exercise, verdict } of safeExercises(catalog, personOn(profile, day), day)) {
				const before = pool?.get(exercise.id);
				if (pool && !before) continue;
				const notes = verdict.reasons.flatMap(({ note }) => (note ? [note] : []));
				next.set(exercise.id, { exercise, notes: new Set([...(before?.notes ?? []), ...notes]) });
			}
			pool = next;
		}
		pools.set(phase, pool ?? new Map());
	}
	const first = weeks[0]!.start;
	const days = planDays(profile.days, profile.sessions, weekday(first));
	const adapted = profile.health.conditions.filter((item) => (ADAPTED as readonly string[]).includes(item));
	const plan: Plan = {
		profile, catalog, seed, weeks, swaps, days, limits, pools,
		// Avec une aide, un seul bras ou une seule jambe, il y a trop peu d'exercices pour une séance entière du haut ou du bas.
		focuses: planFocus(days, profile.goal, !adapted.some((item) => item !== 'canne')),
		tests: []
	};
	// Les trois bilans utilisent la même variante, sinon ils ne se comparent pas.
	const place = placeFor(profile, 'corps');
	const open = TEST_WEEKS.filter((week) => limits[week - 1]).map((week) => pools.get(phaseOf(week))!);
	// En fauteuil, tout le bilan se fait assis : se lever le plus de fois possible, seul, est trop risqué.
	const wheelchair = profile.health.conditions.includes('fauteuil');
	for (const [index, variants] of TESTS.entries()) {
		const found = [...variants.slice(variants.length > 1 && profile.level === 1 ? 1 : 0), ...(adapted.length > 0 ? SEATED_TESTS[index]! : [])]
			.find((id) => open.length > 0 && open.every((pool) => {
				const option = pool.get(id);
				return option && usable(option.exercise, profile, place) && (!wheelchair || option.exercise.posture === 'assis');
			}));
		if (found) plan.tests.push({ exercise: catalog.find((item) => item.id === found)! });
	}
	return plan;
}

/** Une séance se fait à un seul endroit : le mieux équipé, ou dehors pour le cardio. */
const placeFor = (profile: Profile, focus: Focus): Place =>
	focus === 'cardio' && profile.places.includes('exterieur')
		? 'exterieur'
		: PLACE_ORDER.find((place) => profile.places.includes(place))!;
const usable = (exercise: Exercise, profile: Profile, place: Place) =>
	!isDuo(exercise) &&
	isReady(exercise, profile) &&
	isAvailable(exercise, { equipment: profile.equipment, places: [place] }) &&
	// Avec de vrais poids, ou après des années de pratique, des bouteilles seraient trop légères.
	!(isMakeshift(exercise) && (profile.equipment.some((item) => LOADED.includes(item)) || (profile.level === 3 && exercise.props.includes('bouteilles'))));

/** Exercices retenus pour une séance, dans l'ordre. Ils restent les mêmes pendant toute une phase. */
interface Picks {
	place: Place;
	main: Option[];
	cardio: Option[];
	mobility: Option[];
	stretches: Option[];
	balance: Option[];
	walk?: Option;
}

function pickSession(plan: Plan, week: number, index: number, used: Set<string>): Picks {
	const { profile } = plan;
	const phase = phaseOf(week);
	const focus = plan.focuses[index]!;
	const place = placeFor(profile, focus);
	const pool = [...plan.pools.get(phase)!.values()].filter(({ exercise }) => usable(exercise, profile, place));
	// En consolidation, deux sélections alternent d'une semaine à l'autre pour varier.
	const draw = draws(plan.seed, `${phase}${phase === 'consolidation' ? week % 2 : ''}/${index}`);
	const jitter = new Map(pool.map(({ exercise }) => [exercise.id, draw()]));
	const gentle = plan.limits[week - 1]!.minReserve > 1;
	const late = phase === 'intensification' || phase === 'consolidation';
	const most = Math.min(3, profile.level + Number(late && !gentle));
	const aim = profile.level - (phase === 'adaptation' ? 0.5 : 0);
	const heavy = profile.goal === 'force' || profile.goal === 'muscle';
	const { age } = plan.limits[week - 1]!;
	const sorted = (list: Option[], score: (option: Option) => number) =>
		list
			.map((option) => ({ option, score: score(option) - (isTooEasy(option.exercise, profile, age) ? 4 : 0) + jitter.get(option.exercise.id)! }))
			.sort((a, b) => b.score - a.score || a.option.exercise.id.localeCompare(b.option.exercise.id))
			.map(({ option }) => option);

	const main: Option[] = [];
	if (focus === 'corps' || focus === 'haut' || focus === 'bas') {
		const turn = plan.focuses.slice(0, index).filter((item) => item === focus).length;
		const strength = pool.filter(
			({ exercise }) =>
				(exercise.category === 'musculation' || exercise.category === 'renforcement') &&
				exercise.level <= most &&
				fits(exercise, focus)
		);
		const orders = SLOTS[focus];
		for (const slot of orders[turn % orders.length]!) {
			const [choice] = sorted(
				strength.filter(({ exercise }) => {
					if (main.some((item) => item.exercise.id === exercise.id)) return false;
					if (slot === 'cible-haut' || slot === 'cible-bas') {
						return exercise.pattern === 'isolation' && zoneOf(exercise.primary[0]!) === slot.slice(6);
					}
					return exercise.pattern === slot;
				}),
				({ exercise, notes }) =>
					-1.5 * Math.abs(exercise.level - aim) -
					(exercise.intensity === 'legere' && exercise.pattern !== 'isolation' && (phase !== 'adaptation' || profile.level > 1) ? 2.5 : 0) -
					(exercise.props.includes('bureau') && place !== 'travail' ? 1 : 0) -
					// Un côté après l'autre prend deux fois plus de temps.
					(exercise.unilateral && profile.minutes <= 20 ? 2 : 0) -
					// Une position tenue progresse moins bien qu'un mouvement complet.
					(exercise.measure === 'duree' && !['gainage', 'porter'].includes(exercise.pattern) ? 1 : 0) +
					(isLoaded(exercise) ? (heavy ? 2 : 0.7) : exercise.equipment.length > 0 ? 0.5 : 0) -
					(notes.size > 0 ? 1.2 : 0) -
					(used.has(exercise.id) ? 1.5 : 0) -
					main.filter((item) => item.exercise.primary[0] === exercise.primary[0]).length
			);
			if (choice) main.push(choice);
		}
	}
	const swapped = (list: Option[]) => swapAll(plan, phase, place, list);
	const picked = swapped(main);
	for (const { exercise } of picked) used.add(exercise.id);

	const works = (exercise: Exercise) =>
		focus === 'cardio' || focus === 'mobilite' || exercise.primary.some((muscle) => TRAINS[focus].includes(zoneOf(muscle)));
	const moves = pool.filter(({ exercise }) => exercise.category === 'mobilite' && exercise.level <= profile.level);
	const cardio = pool.filter(({ exercise }) => exercise.category === 'cardio');
	// Un échauffement se fait partout : pas besoin de sortir le chien avant chaque séance.
	const mild = ({ exercise }: Option) => exercise.category === 'cardio' && !exercise.equipment.includes('chien') && exercise.intensity === 'legere' && exercise.impact === 'faible';
	// D'abord avec un appui solide, puis plus difficile à chaque phase, jamais à plus d'un niveau du sien.
	const hardest = Math.min(3, PHASES.indexOf(phase) + 1, profile.level + 1);
	const steady = sorted(
		pool.filter(({ exercise }) => exercise.category === 'equilibre' && exercise.level <= hardest && !isTooEasy(exercise, profile, age)),
		({ exercise }) => 1.2 * exercise.level - (used.has(exercise.id) ? 2 : 0)
	);
	// Une position tenue, un mouvement, et ainsi de suite. Une séance sur deux commence par le mouvement.
	const [holds, moving] = [true, false].map((held) => steady.filter(({ exercise }) => exercise.unilateral === held)) as [Option[], Option[]];
	const [one, two] = index % 2 === 0 ? [holds, moving] : [moving, holds];
	const balance = swapped(steady.flatMap((_, i) => [one[i], two[i]].filter((item) => item !== undefined)));
	for (const { exercise } of balance.slice(0, 2)) used.add(exercise.id);
	return {
		place,
		balance,
		main: picked,
		cardio: swapped(
			sorted(
				cardio.filter(
					({ exercise }) =>
						exercise.level <= most &&
						// L'effort intense compte comme un travail des jambes : jamais la veille ou le lendemain.
						(exercise.intensity !== 'elevee' || (phase !== 'adaptation' && TRAINS[focus].length > 0 && fits(exercise, focus)))
				),
				({ exercise, notes }) =>
					// Ce que la personne a chez elle, ou son chien, passe avant.
					(exercise.equipment.length > 0 ? 0.4 : 0) +
					(STEADY.includes(exercise.id) ? (focus === 'cardio' ? 3 : 1) : 0) +
					(exercise.intensity === 'elevee' && profile.goal === 'endurance' ? 1 : 0) -
					(notes.size > 0 ? 1 : 0) -
					(exercise.intensity === 'legere' && !STEADY.includes(exercise.id) ? 1 : 0)
			)
		),
		mobility: swapped(sorted(moves.filter(({ exercise }) => exercise.measure === 'repetitions'), ({ exercise }) => Number(works(exercise)))),
		stretches: swapped(sorted(moves.filter(({ exercise }) => exercise.measure === 'duree'), ({ exercise }) => 2 * Number(works(exercise)))),
		walk: swapped(sorted(cardio.filter(mild), () => 0).slice(0, 1))[0]
	};
}

/** Applique les remplacements demandés, sans doublon et sans sortir des exercices sûrs. */
function swapAll(plan: Plan, phase: string, place: Place, list: Option[]): Option[] {
	const pool = plan.pools.get(phase)!;
	const ready = (id: string) => {
		const option = pool.get(id);
		return option && usable(option.exercise, plan.profile, place) ? option : undefined;
	};
	const result: Option[] = [];
	const taken = (id: string) => result.some((item) => item.exercise.id === id);
	for (const option of list) {
		const target = plan.swaps[option.exercise.id];
		if (!target) {
			if (!taken(option.exercise.id)) result.push(option);
			continue;
		}
		const wanted = ready(target);
		const free = wanted && !taken(target) && !list.some((item) => item.exercise.id === target);
		const others = [...pool.values()].map((item) => item.exercise).filter((item) => usable(item, plan.profile, place));
		const next = free
			? wanted
			: ready(
					alternatives(option.exercise, others, others.length, plan.profile).find(
						(item) =>
							!plan.swaps[item.id] && !taken(item.id) && !list.some((other) => other.exercise.id === item.id) &&
							item.level <= Math.max(plan.profile.level, option.exercise.level) &&
							item.category !== 'mobilite' === (option.exercise.category !== 'mobilite')
					)?.id ?? ''
				);
		if (next) result.push(next);
	}
	return result;
}

/** Temps d'échauffement et de retour au calme, en secondes. */
export function margins({ minutes, health }: Pick<Profile, 'minutes' | 'health'>, age: number): { warm: number; cool: number } {
	// La HAS demande 10 à 15 min avant et après pendant la grossesse, et 5 à 10 min en général.
	const long = health.conditions.some((item) => item === 'grossesse' || item === 'asthme' || item === 'hypertension') || age >= 65;
	const warm = long ? Math.min(10, minutes / 3) : Math.min(8, Math.max(5, minutes / 7));
	const cool = long ? Math.min(10, minutes / 3) : minutes < 30 ? 3 : 5;
	return { warm: warm * 60, cool: cool * 60 };
}

function buildWeek(plan: Plan, week: number, programId: string, picks: Picks[]): Session[] {
	const { profile } = plan;
	const limits = plan.limits[week - 1];
	if (!limits) return [];
	const { start, comeback } = plan.weeks[week - 1]!;
	const light = isLight(week) || comeback === true;
	const context: DoseContext = { goal: profile.goal, level: profile.level, week, limits };
	const { warm, cool: calmDown } = margins(profile, limits.age);
	const senior = limits.age >= LIMITS.balanceAge;
	const weekly = new Map<string, number>();
	const tests = TEST_WEEKS.includes(week) ? [...plan.tests] : [];

	return plan.days.map((day, index): Session => {
		const focus = plan.focuses[index]!;
		const pick = picks[index]!;
		const phase = phaseOf(week);
		const known = plan.pools.get(phase)!;
		const time = (item: Item) => itemSeconds(item, known.get(item.exerciseId)!.exercise);
		const total = (items: Item[]) => items.reduce((sum, item) => sum + time(item), 0);

		// L'équilibre se travaille juste après l'échauffement, avant que les jambes soient fatiguées.
		const balance: Item[] = [];
		if (senior) {
			// En 15 min, une minute : il doit rester trois séries de renforcement ou de souffle.
			let open = profile.minutes < 20 ? 60 : Math.min(480, profile.minutes * 60 * 0.13);
			for (const { exercise } of pick.balance) {
				const full = balanceDose(exercise, week);
				const item = time(full) <= open ? full : { ...full, sets: 1 };
				if (time(item) > open && balance.length > 0) continue;
				balance.push(item);
				open -= time(item);
			}
		}
		// Ces gestes sont calmes : ils prennent leur temps sur le retour au calme, au-delà de 5 min.
		const cool = Math.max(Math.min(calmDown, 300), calmDown - total(balance));
		const free = profile.minutes * 60 - warm - cool - total(balance);

		const testItems: Item[] = [];
		for (const test of [...tests]) {
			if (!fits(test.exercise, focus)) continue;
			const timed = MINUTE_TESTS.includes(test.exercise.id);
			const item: Item = {
				exerciseId: test.exercise.id,
				sets: 1,
				unit: timed || test.exercise.measure !== 'repetitions' ? 'secondes' : 'reps',
				amount: timed ? [60, 60] : test.exercise.measure === 'repetitions' ? [5, 25] : [20, 60],
				rest: 60,
				reserve: Math.max(2, limits.minReserve),
				most: true
			};
			// Séance trop courte pour tout le bilan : la suite attend une autre séance de la semaine.
			const later = plan.focuses.slice(index + 1).some((other) => fits(test.exercise, other));
			if (later && total([...testItems, item]) > free) continue;
			tests.splice(tests.indexOf(test), 1);
			testItems.push(item);
		}

		const room = free - total(testItems);
		// Une séance courte va à l'essentiel : le renforcement, sauf si l'objectif est le souffle.
		const share = room < 600 && profile.goal !== 'endurance' ? { cardio: 0, mobility: 0 } : SHARES[profile.goal];
		const rest = TRAINS[focus].length === 0;
		const main: Item[] = [];
		let left = room;
		const add = (item: Item) => {
			main.push(item);
			left -= time(item);
		};
		const strengthFloor = rest ? room : room * (share.cardio + share.mobility);
		const muscles = (id: string) => known.get(id)!.exercise.primary;
		const count = (id: string, sets: number) => {
			for (const muscle of muscles(id)) weekly.set(muscle, (weekly.get(muscle) ?? 0) + sets);
		};
		const allowed = (id: string) =>
			Math.min(...muscles(id).map((muscle) => WEEKLY_SETS[profile.level] - (weekly.get(muscle) ?? 0)));
		const doses = pick.main
			.filter(({ exercise }) => !testItems.some((item) => item.exerciseId === exercise.id))
			.slice(0, phase === 'adaptation' ? 7 : undefined)
			.map(({ exercise, notes }) => {
				const item = strengthDose(exercise, notes, context);
				if (profile.minutes <= 20) item.rest = Math.min(item.rest, 40);
				return item;
			});
		/** Ajoute des séries tant que le temps et le volume hebdomadaire le permettent. */
		const grow = (item: Item, sets: number) => {
			const one = time({ ...item, sets: 1 });
			while (item.sets < sets && left - one >= strengthFloor && allowed(item.exerciseId) >= 1) {
				item.sets++;
				left -= one;
				count(item.exerciseId, 1);
			}
		};
		// D'abord quatre mouvements variés à deux séries, puis leur volume complet, puis la suite.
		const tryAdd = (dose: Item, sets: number, least: number) => {
			const item = { ...dose, sets: Math.min(sets, allowed(dose.exerciseId)) };
			while (item.sets > least && left - time(item) < strengthFloor) item.sets--;
			if (item.sets < least || left - time(item) < strengthFloor) return;
			add(item);
			count(item.exerciseId, item.sets);
		};
		for (const dose of doses) if (main.length < 4) tryAdd(dose, 2, main.length < 3 ? 1 : 2);
		const wanted = (item: Item) => doses.find((dose) => dose.exerciseId === item.exerciseId)!.sets;
		for (const item of main) grow(item, wanted(item));
		for (const dose of doses) if (!main.some((item) => item.exerciseId === dose.exerciseId)) tryAdd(dose, dose.sets, 2);
		if (phase !== 'adaptation') for (const item of main) grow(item, Math.min(4, wanted(item) + 1));

		const cardio = (budget: number, list: Option[]) => {
			let open = Math.min(budget, left);
			for (const { exercise } of list) {
				if (open < 150 || main.filter((item) => known.get(item.exerciseId)!.exercise.category === 'cardio').length >= 4) return;
				if (main.some((item) => item.exerciseId === exercise.id)) continue;
				const longest = STEADY.includes(exercise.id) ? (rest ? 2700 : 900) : 540;
				const item = cardioDose(exercise, Math.min(open, longest), context);
				if (time(item) > open || (item.sets < 3 && !isBlock(item))) continue;
				add(item);
				open -= time(item);
			}
		};
		const mobility = (budget: number) => {
			let open = Math.min(budget, left);
			// Quand il y en a peu, il en reste pour l'échauffement et le retour au calme.
			const stretches = pick.stretches.slice(0, -3);
			const moves = pick.mobility.slice(0, -2);
			// Étirements et mouvements lents en alternance.
			const mixed = stretches.flatMap((item, i) => [item, ...(i % 3 === 2 ? moves.slice((i - 2) / 3, (i + 1) / 3) : [])]);
			for (const { exercise, notes } of mixed) {
				if (main.filter((item) => known.get(item.exerciseId)!.exercise.category === 'mobilite').length >= 12) return;
				const item = mobilityDose(exercise, notes, 2);
				if (time(item) > open || main.some((other) => other.exerciseId === exercise.id)) continue;
				add(item);
				open -= time(item);
			}
		};
		const calm = pick.cardio.filter(({ exercise }) => exercise.intensity !== 'elevee');
		if (focus === 'cardio') cardio(left, pick.cardio);
		else if (focus === 'mobilite') {
			mobility(left);
			if (left > 600) cardio(left, calm);
		}
		else {
			if (share.cardio > 0) cardio(room * share.cardio + Math.max(0, left - strengthFloor), pick.cardio);
			if (share.mobility > 0) mobility(room * share.mobility);
			if (left > 240) cardio(Math.min(left, 1200), calm);
		}
		if (left > 240 || main.length === 0) mobility(left);
		// Trop peu de mouvements de souplesse possibles : un peu de souffle, plutôt qu'une séance vide.
		if (main.length === 0 && testItems.length === 0) cardio(left, calm);

		const work = light ? lighten(main) : main;
		// Les gestes d'échauffement et les étirements suivent les muscles de la séance telle qu'elle est.
		const worked = workOf([...testItems, ...work], (id) => known.get(id)!.exercise);
		const easy = (exercise: Exercise) => isTooEasy(exercise, profile, limits.age);

		// Échauffement : souffle, puis mobilité, puis une série facile du premier exercice chargé.
		const taken = new Set(main.map((item) => item.exerciseId));
		const warmup: Item[] = [];
		let spare = warm;
		const first = main[0] && known.get(main[0].exerciseId)!.exercise;
		if (first && isLoaded(first) && main[0]!.unit === 'reps') {
			spare -= time({ exerciseId: first.id, unit: 'reps', amount: [8, 10], ...RAMP });
		}
		const { walk } = pick;
		if (walk) {
			const seconds = Math.max(60, 30 * Math.round((spare * 0.5) / 30));
			warmup.push({ exerciseId: walk.exercise.id, sets: 1, unit: 'secondes', amount: [seconds, seconds], rest: 5, effort: 'leger' });
			spare -= seconds + 5;
		}
		const calmly = (list: Option[], open: number, most: number) =>
			fill(list.filter(({ exercise }) => !taken.has(exercise.id)), open, most, ({ exercise, notes }, sets) => mobilityDose(exercise, notes, sets), time);
		const helps = ({ exercise }: Option) => !REST.includes(exercise.id) && !isHeldByEffort(exercise) && exercise.primary.some((muscle) => worked.has(muscle));
		/** Un seul mouvement utile, ou aucun qui tienne dans le temps : un autre, doux, complète. D'abord pour un muscle qui a un peu servi. */
		const fillUp = (list: Option[], others: Option[], open: number, most: number) => {
			const items = calmly(list, open, most);
			return items.length > 1 ? items : calmly([...new Set([...list, ...others.filter(helps), ...others])], open, 2);
		};
		const moves = fillUp(suited(pick.mobility, worked, easy), pick.mobility, spare, 6);
		warmup.push(...moves);
		for (const { exerciseId } of moves) taken.add(exerciseId);
		if (first && isLoaded(first) && main[0]!.unit === 'reps') {
			warmup.push({ exerciseId: first.id, unit: 'reps', amount: [8, 10], ...RAMP });
		}

		const cooldown: Item[] = [];
		// Un bilan qui déborde d'une séance de 15 min prend son temps sur le retour au calme.
		spare = Math.max(120, cool - Math.max(0, total(testItems) - free));
		if (walk && main.some((item) => item.effort === 'soutenu' || STEADY.includes(item.exerciseId))) {
			cooldown.push({ exerciseId: walk.exercise.id, sets: 1, unit: 'secondes', amount: [60, 60], rest: 5, effort: 'leger' });
			spare -= 65;
		}
		// Les étirements d'abord ; le repos allongé et la respiration ferment la séance s'il reste du temps.
		const stretches = suited(pick.stretches, worked, easy);
		const rests = pick.stretches.filter((option) => REST.includes(option.exercise.id) && !stretches.includes(option));
		cooldown.push(...fillUp([...stretches, ...rests], pick.stretches, spare, 5));
		const closing = ({ exerciseId }: Item) => Number(REST.includes(exerciseId));
		cooldown.sort((a, b) => closing(a) - closing(b));

		const short = left > Math.max(300, room * 0.3);
		const all = [...warmup, ...balance, ...testItems, ...cooldown];
		return {
			programId, id: `w${week}s${index + 1}`, week, date: addDays(start, day), focus, place: pick.place, light,
			tests: testItems, warmup, ...(balance.length > 0 ? { balance } : {}), main: work, cooldown,
			minutes: Math.max(1, Math.round((total(all) + total(work)) / 60)),
			...(short ? { short } : {})
		};
	});
}

/** Un seul long bloc de souffle, qui se raccourcit au lieu de perdre des séries. */
const isBlock = (item: Item) => item.sets === 1 && item.unit === 'secondes' && item.amount[0] >= 120;

/** Semaine allégée : environ 40 % de séries en moins, et une répétition de plus en réserve. */
function lighten(items: Item[]): Item[] {
	const result = items.map((item): Item => ({
		...item,
		...(item.reserve === undefined ? {} : { reserve: Math.min(4, item.reserve + 1) }),
		...(isBlock(item) ? { amount: item.amount.map((value) => 60 * Math.max(1, Math.round((value * 0.6) / 60))) as [number, number] } : {})
	}));
	const full = new Map(items.map((item) => [item.exerciseId, item.sets]));
	const sets = () => result.reduce((sum, item) => sum + (isBlock(item) ? 0 : item.sets), 0);
	const target = Math.round(sets() * 0.6);
	while (sets() > target) {
		// Chaque exercice perd la même part ; les derniers de la séance d'abord.
		const open = result.filter((item) => item.sets > 1);
		const part = (item: Item) => item.sets / full.get(item.exerciseId)!;
		const most = Math.max(...open.map(part));
		if (open.length > 0) open.findLast((item) => part(item) === most)!.sets--;
		else result.splice(result.findLastIndex((item) => !isBlock(item)), 1);
	}
	return result;
}

function buildAll(plan: Plan, programId: string): Session[] {
	const cache = new Map<string, Picks[]>();
	const sessions: Session[] = [];
	for (let week = 1; week <= WEEKS; week++) {
		if (!plan.limits[week - 1]) continue;
		const phase = phaseOf(week);
		const key = phase === 'consolidation' ? `${phase}${week % 2}` : phase;
		if (!cache.has(key)) {
			const used = new Set<string>();
			cache.set(key, plan.focuses.map((_, index) => pickSession(plan, week, index, used)));
		}
		sessions.push(...buildWeek(plan, week, programId, cache.get(key)!));
	}
	return sessions;
}

function noticesOf(plan: Plan, sessions: readonly Session[]): Notice[] {
	const { profile, catalog } = plan;
	const notices: Notice[] = [];
	const pools = [...plan.pools.values()].filter((pool) => pool.size > 0);
	const place = placeFor(profile, 'corps');
	for (const pattern of MAIN_PATTERNS) {
		const safe = pools.flatMap((pool) => [...pool.values()]).filter(({ exercise }) => exercise.pattern === pattern);
		if (safe.some(({ exercise }) => usable(exercise, profile, place))) continue;
		if (!catalog.some((item) => item.pattern === pattern)) continue;
		notices.push({ code: 'sans-mouvement', pattern, why: safe.length > 0 ? 'materiel' : 'sante' });
	}
	if (sessions.some((session) => session.short)) notices.push({ code: 'courte' });
	if (profile.sessions < 3 && sessions.some((session) => session.balance)) notices.push({ code: 'equilibre' });
	if (plan.tests.length < TESTS.length) notices.push({ code: 'bilan-partiel' });
	if (plan.limits.some((item) => !item)) notices.push({ code: 'pause' });
	return notices;
}

export interface Built {
	program: Program;
	sessions: Session[];
}

/**
 * Programme de 26 semaines. Mêmes réponses, même jour et même graine : même programme.
 * Un profil bloqué par le questionnaire de santé n'obtient rien.
 */
export function generateProgram(
	profile: Profile,
	catalog: readonly Exercise[],
	{ id, start, seed, createdAt = 0 }: { id: string; start: Day; seed: number; createdAt?: number }
): Built | undefined {
	if (assess(profile, start).blocks.length > 0) return undefined;
	const weeks = Array.from({ length: WEEKS }, (_, i) => ({ start: addDays(start, 7 * i) }));
	const plan = makePlan(profile, catalog, seed, weeks, {});
	const sessions = buildAll(plan, id);
	return {
		program: {
			id, profileId: profile.id, seed, createdAt, basis: basisOf(profile), weeks, swaps: {},
			notices: noticesOf(plan, sessions)
		},
		sessions
	};
}

/**
 * Recalcule les séances à venir après un changement de profil, de matériel, d'exercice ou de date.
 * Les séances faites et les séances passées ne changent jamais.
 */
export function refreshProgram(
	{ program, sessions }: Built,
	profile: Profile,
	catalog: readonly Exercise[],
	today: Day
): Built | undefined {
	if (assess(profile, today).blocks.length > 0) return undefined;
	const plan = makePlan(profile, catalog, program.seed, program.weeks, program.swaps);
	const fresh = buildAll(plan, program.id);
	const before = new Map(sessions.map((item) => [item.id, item]));
	const settled = (item: Session) => item.done !== undefined || item.date < today;
	const kept = sessions.filter(settled);
	const sameDays = sessions.every((item) => {
		const twin = fresh.find((other) => other.id === item.id);
		return settled(item) || (twin && twin.focus === item.focus);
	});
	const next = fresh.flatMap((item): Session[] => {
		const old = before.get(item.id);
		if (old && settled(old)) return [];
		// Un déplacement choisi à la main est respecté tant que la répartition ne change pas.
		const date = old && sameDays ? old.date : item.date;
		if (date < today) return [];
		const moved = { ...item, date };
		const close = kept.some(
			(other) => other.done && clash(other.focus, item.focus) && Math.abs(daysBetween(other.done.date, date)) < 2
		);
		return close && !sameDays ? [] : [moved];
	});
	const all = [...kept, ...next].sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
	return { program: { ...program, basis: basisOf(profile), notices: noticesOf(plan, next) }, sessions: all };
}
