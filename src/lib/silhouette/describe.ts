import type { DescribeMessages } from '../i18n/fr-describe.ts';
import type { Posture } from '../engine/types.ts';
import { angleOf, buildSkeleton, endPose, type Limb, type Skeleton } from './skeleton.ts';
import type { Illustration, LimbPose, Pose, View } from './types.ts';

/**
 * Décrit une silhouette avec des mots, à partir de ses articulations : la description dit donc
 * toujours la même chose que le dessin. Ce qui ne se lit pas avec certitude est passé sous silence.
 */
export type Base = 'debout' | 'assis' | 'assis-sol' | 'genoux' | 'quatre-pattes' | 'planche' | 'bassin-haut' | 'crabe' | 'dos' | 'ventre' | 'cote' | 'un-genou' | 'suspendu';
export type Bend = 'tendu' | 'souple' | 'droit' | 'ferme';
export type Height = 'dessus' | 'tete' | 'epaules' | 'poitrine' | 'hanches' | 'cuisses' | 'genoux' | 'tibias' | 'sol';
export interface Facts {
	base?: Base;
	/** Écart à la verticale en degrés, à la dizaine : vers l'avant, l'arrière ou le côté. Absent couché. */
	trunk?: { way: 'droit' | 'avant' | 'arriere' | 'cote'; angle: number };
	/** Membre proche, puis l'autre. */
	knees?: [Bend, Bend];
	elbows?: [Bend, Bend];
	hands?: [Height, Height];
	/** De face : pieds joints ou écartés. */
	feet?: 'joints' | 'ecartes';
	/** Hauteurs en centimètres : bassin, haut du dos, chaque pied. */
	hip: number;
	neck: number;
	foot: [number, number];
}

const FLOOR = 14;
const bendOf = ({ root, mid, end }: Limb): Bend => {
	const gap = Math.abs(angleOf(root, mid) - angleOf(mid, end)) % 360;
	const angle = 180 - Math.min(gap, 360 - gap);
	return angle >= 158 ? 'tendu' : angle >= 115 ? 'souple' : angle >= 72 ? 'droit' : 'ferme';
};
/** Un membre raccourci par la perspective ne montre pas son vrai angle. */
const isFlat = (limb: LimbPose) => !('scale' in limb) || limb.scale === undefined || limb.scale.every((value) => value > 0.96);

/** Indéfini si le dessin peut se lire de deux façons : mieux vaut ne rien dire que se tromper. */
function baseOf(s: Skeleton, posture: Posture, from?: Base): Base | undefined {
	const lean = angleOf(s.hip, s.neck);
	const [hip, neck] = [s.hip[1], s.neck[1]];
	const upright = Math.abs(lean - 90) < 40;
	const handsDown = Math.min(s.arm.end[1], s.arm2.end[1]) < FLOOR;
	const down = [s.leg, s.leg2].filter(({ mid }) => mid[1] < FLOOR);
	const lowFeet = Math.min(s.leg.end[1], s.leg2.end[1]) < 30;
	/** En appui sur les mains derrière soi, bassin dans le vide. */
	const propped = s.view === 'profil' && hip < 60 && Math.min(s.leg.end[0], s.leg2.end[0]) - s.hip[0] > 45;
	if (posture.startsWith('assis')) return 'assis';
	const [feet, hands] = [Math.min(s.leg.end[1], s.leg2.end[1]), Math.min(s.arm.end[1], s.arm2.end[1])];
	if (posture !== 'sol' && upright && hands > (from === 'suspendu' ? neck - 25 : s.head[1]) && feet > 15) return 'suspendu';
	if (s.view !== 'profil') return upright ? (hip < 30 ? 'assis-sol' : 'debout') : hip < 45 ? 'cote' : 'debout';
	if (handsDown && hip > 45 && hip > neck + 10) return 'bassin-haut';
	if (handsDown && Math.abs(lean) < 60 && hip > 16) return down.length > 0 && bendOf(down[0]!) !== 'tendu' ? 'quatre-pattes' : hip < 60 ? 'planche' : 'debout';
	if (Math.abs(lean) < 45 && hip < 35) return 'ventre';
	if (lean > 135 || lean < -135) {
		if (handsDown && hip > 25 && neck > 45) return 'crabe';
		// À plat au sol ou sur un banc. Adossé en biais, on ne sait pas le dire en trois mots.
		return neck < 40 || Math.abs(hip - neck) < 4 ? 'dos' : undefined;
	}
	if (down.length > 0 && lowFeet && hip > 20) return down.length === 2 ? 'genoux' : 'un-genou';
	return hip < 30 ? 'assis-sol' : propped ? undefined : 'debout';
}

const LYING: readonly Base[] = ['dos', 'ventre', 'cote', 'planche', 'quatre-pattes', 'bassin-haut', 'crabe'];

export function factsOf(pose: Pose, view: View, posture: Posture, from?: Base): Facts {
	const s = buildSkeleton(pose, view, 'neutre');
	const base = baseOf(s, posture, from);
	const facts: Facts = { ...(base ? { base } : {}), hip: s.hip[1], neck: s.neck[1], foot: [s.leg.end[1], s.leg2.end[1]] };
	const lying = !base || LYING.includes(base);
	const tilt = Math.round((90 - angleOf(s.hip, s.neck)) / 10) * 10;
	if (!lying) {
		const way = Math.abs(tilt) <= 10 ? 'droit' : view !== 'profil' ? 'cote' : tilt > 0 ? 'avant' : 'arriere';
		facts.trunk = { way, angle: way === 'droit' ? 0 : Math.abs(tilt) };
	}
	const [arm2, leg2] = [pose.arm2 ?? pose.arm, pose.leg2 ?? pose.leg];
	if (isFlat(pose.leg) && isFlat(leg2)) facts.knees = [bendOf(s.leg), bendOf(s.leg2)];
	if (isFlat(pose.arm) && isFlat(arm2)) facts.elbows = [bendOf(s.arm), bendOf(s.arm2)];
	if (!lying && Math.abs(tilt) <= 40) {
		const knee = Math.max(s.leg.mid[1], s.leg2.mid[1]);
		const height = ({ end: [, y] }: Limb): Height =>
			y > s.head[1] + 8 ? 'dessus' : y > s.shoulder[1] + 8 ? 'tete' : y > s.shoulder[1] - 10 ? 'epaules' : y > s.waist[1] ? 'poitrine'
			: y > s.hip[1] - 12 ? 'hanches' : y > knee + 10 ? 'cuisses' : y > knee - 12 ? 'genoux' : y > FLOOR ? 'tibias' : 'sol';
		facts.hands = [height(s.arm), height(s.arm2)];
	}
	if (view !== 'profil' && base === 'debout') {
		const gap = Math.abs(s.leg.end[0] - s.leg2.end[0]);
		if (gap < 26) facts.feet = 'joints';
		else if (gap > 60) facts.feet = 'ecartes';
	}
	return facts;
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const pair = <T extends string>([a, b]: [T, T], words: { both: Record<T, string>; one: Record<T, string>; split: (one: string, other: string) => string }) =>
	a === b ? words.both[a] : words.split(words.one[a], words.one[b]);

/** Phrases sur une pose. Avec `from`, seulement ce qui a changé. */
function say(facts: Facts, t: DescribeMessages, length: (centimeters: number) => string, from?: Facts): string[] {
	const news = <K extends keyof Facts>(key: K) => (facts[key] !== undefined && !same(facts[key], from?.[key]) ? facts[key] : undefined);
	const [base, trunk, knees, elbows, hands, feet] = [news('base'), news('trunk'), news('knees'), news('elbows'), news('hands'), news('feet')];
	/** Déplacement depuis le départ. En dessous de 8 cm, il ne se voit pas. */
	const moved = (now: number, before: number | undefined, part: keyof DescribeMessages['parts'], least = 8) => {
		const by = now - (before ?? now);
		return Math.abs(by) >= least ? [t.parts[part][by > 0 ? 'up' : 'down'](length(Math.abs(by)))] : [];
	};
	const lying = !facts.base || LYING.includes(facts.base);
	const travel = from ? facts.hip - from.hip : 0;
	const [near, far] = from ? [facts.foot[0] - from.foot[0], facts.foot[1] - from.foot[1]] : [0, 0];
	return [
		...(base && (!from || from.base) ? [t.bases[base]] : []),
		...moved(facts.hip, from?.hip, 'hips'),
		...(from && lying && Math.abs(facts.neck - from.neck - travel) >= 8 ? moved(facts.neck, from.neck, 'back') : []),
		...(from && lying ? (Math.abs(near - far) < 8 ? moved(facts.foot[0], from.foot[0], 'feet', 15) : [...moved(facts.foot[0], from.foot[0], 'foot', 15), ...moved(facts.foot[1], from.foot[1], 'foot', 15)].slice(0, 1)) : []),
		...(trunk ? [trunk.angle >= 80 ? t.flat : t.trunk[trunk.way](trunk.angle)] : []),
		...(feet ? [t.feet[feet]] : []),
		...(knees ? [pair(knees, t.knees)] : []),
		...(elbows ? [pair(elbows, t.elbows)] : []),
		...(hands ? [pair(hands, t.hands)] : [])
	];
}
const sentence = (text: string) => `${text[0]!.toUpperCase()}${text.slice(1)}.`;

/** Ce que fait la seconde personne : le même geste, le geste inverse au même moment, ou seulement tenir. */
function pairing({ poses, partner }: Illustration, t: DescribeMessages): string[] {
	if (!partner) return [];
	const way = partner.way === 'aide' ? 'aide' : same(partner.poses[0], poses[0]) ? partner.way : 'inverse';
	return [t.partner[way]];
}

/** Départ et arrivée du mouvement, ou la position à tenir. */
export function describe(
	{ illustration, posture }: { illustration: Illustration; posture: Posture },
	t: DescribeMessages,
	length: (centimeters: number) => string
): { title: string; text: string }[] {
	const { poses, view } = illustration;
	const start = factsOf(poses[0]!, view, posture);
	const end = factsOf(poses[endPose(illustration)]!, view, posture, start.base);
	const first = [t.views[view], ...pairing(illustration, t), ...say(start, t, length)].map(sentence).join(' ');
	const changes = say(end, t, length, start);
	if (changes.length === 0) return [{ title: poses.length > 1 ? t.start : t.hold, text: first }, ...(poses.length > 1 ? [{ title: t.end, text: t.small }] : [])];
	return [{ title: t.start, text: first }, { title: t.end, text: changes.map(sentence).join(' ') }];
}
