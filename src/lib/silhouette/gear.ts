import { bar, circle, polygon } from './outline.ts';
import { add, angleOf, polar, type Skeleton } from './skeleton.ts';
import type { Gear, Point } from './types.ts';

export type GearRole = 'gear' | 'gear-line' | 'disc' | 'rim';
export interface GearShape {
	d: string;
	role: GearRole;
	/** Derrière le corps, devant le corps mais sous le bras proche, ou devant tout. */
	depth: 'back' | 'under-arm' | 'front';
}

const box = (x0: number, y0: number, x1: number, y1: number) =>
	polygon([
		[x0, y0],
		[x1, y0],
		[x1, y1],
		[x0, y1]
	]);

const middle = (a: Point, b: Point): Point => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

/** Hauteur de ce qui porte le bassin : siège, banc, ou sol à défaut. */
export function seatOf(gear: readonly Gear[], s: Skeleton): number {
	const [x] = s.hip;
	const heights = gear.map((item) => {
		if (item.type === 'rameur') return 37;
		if ((item.type === 'banc' || item.type === 'bloc') && x > item.from && x < item.to) return item.y;
		if (item.type === 'chaise' && x > item.x - 17 && x < item.x + 21) return item.y;
		return 0;
	});
	return Math.max(0, ...heights);
}

export function drawGear(gear: Gear, s: Skeleton): GearShape[] {
	const back = (d: string, role: GearRole = 'gear'): GearShape => ({ d, role, depth: 'back' });
	const front = (d: string, role: GearRole = 'gear'): GearShape => ({ d, role, depth: 'front' });
	switch (gear.type) {
		case 'barre': {
			const radius = gear.radius ?? 17;
			if (s.view === 'profil') {
				const c =
					gear.at === 'epaules' ? add(s.neck, polar(s.upperDir + 90, 9)) : s.arm.grip;
				const depth = gear.at === 'epaules' || gear.behind ? 'back' : 'under-arm';
				return [
					{ d: circle(c, radius), role: 'disc', depth },
					{ d: circle(c, radius * 0.62), role: 'rim', depth },
					front(circle(c, 2))
				];
			}
			const [a, b] = [s.arm2.grip, s.arm.grip];
			const dir = angleOf(a, b);
			const left = add(a, polar(dir, -34));
			const right = add(b, polar(dir, 34));
			const plate = (p: Point) =>
				bar(add(p, polar(dir + 90, radius)), add(p, polar(dir + 90, -radius)), 6);
			return [back(bar(left, right, 3)), back(plate(left)), back(plate(right))];
		}
		case 'halteres': {
			const one = (grip: Point, dir: number): string[] => {
				if (gear.axis === 'bout') return [circle(grip, 7.5), circle(grip, 2.6)];
				const a = add(grip, polar(dir, -9));
				const b = add(grip, polar(dir, 9));
				const head = (p: Point) => bar(add(p, polar(dir, -3)), add(p, polar(dir, 3)), 12);
				return [bar(a, b, 3), head(a), head(b)];
			};
			const role = (i: number): GearRole => (gear.axis === 'bout' && i === 0 ? 'disc' : 'gear');
			const near = one(s.arm.grip, s.arm.dir + 90).map((d, i) => front(d, role(i)));
			if (gear.single) return near;
			const far = one(s.arm2.grip, s.arm2.dir + 90);
			return [...far.map((d, i) => (s.view === 'profil' ? back(d, role(i)) : front(d, role(i)))), ...near];
		}
		case 'tapis':
			return [back(box(gear.from, -3, gear.to, 0))];
		case 'banc':
			return [
				back(box(gear.from + 14, 0, gear.from + 18, gear.y - 6)),
				back(box(gear.to - 18, 0, gear.to - 14, gear.y - 6)),
				back(box(gear.from, gear.y - 7, gear.to, gear.y))
			];
		case 'chaise':
			return [
				back(box(gear.x - 15, 0, gear.x - 12, gear.y)),
				back(box(gear.x + 16, 0, gear.x + 19, gear.y)),
				back(box(gear.x - 17, gear.y, gear.x - 13, gear.y + 46)),
				back(box(gear.x - 17, gear.y - 4, gear.x + 21, gear.y))
			];
		case 'bureau':
			return [
				back(box(gear.to - 8, 0, gear.to - 4, gear.y)),
				back(box(gear.from, gear.y - 4, gear.to, gear.y)),
				back(bar([gear.from + 30, gear.y + 1], [gear.from + 42, gear.y + 27], 2.5)),
				back(box(gear.from + 8, gear.y, gear.from + 31, gear.y + 2.5))
			];
		case 'barre-fixe':
			return [back(bar([gear.from, gear.y], [gear.to, gear.y], 4))];
		case 'elastique': {
			const to = gear.to ?? 'mains';
			const strap = (a: Point, b: Point) => bar(a, b, 1.7);
			const ends: Point[] =
				to === 'mains'
					? [s.arm.grip, s.arm2.grip]
					: to === 'genoux'
						? [s.leg.mid, s.leg2.mid]
						: [s.leg.end, s.leg2.end];
			if (to === 'genoux') return [front(strap(ends[1]!, ends[0]!))];
			if (to === 'cheville' && typeof gear.from === 'string') return [back(strap(ends[1]!, ends[0]!))];
			if (gear.from === 'mains') return [front(strap(ends[1]!, ends[0]!))];
			if (gear.from === 'pieds') {
				const sole = (limb: Skeleton['leg']) =>
					add(limb.end, add(polar(limb.dir, 6), polar(limb.dir + 90, s.view === 'profil' ? -7 : 0)));
				return [back(strap(sole(s.leg2), ends[1]!)), front(strap(sole(s.leg), ends[0]!))];
			}
			return [back(strap(gear.from, ends[1]!)), front(strap(gear.from, ends[0]!)), back(circle(gear.from, 3))];
		}
		case 'kettlebell': {
			const one = (limb: Skeleton['arm']): string[] => {
				const dir = angleOf(limb.mid, limb.grip);
				const at = (along: number, side: number) =>
					add(limb.grip, add(polar(dir, along), polar(dir + 90, side)));
				return [
					polygon([at(-1.6, -5), at(-1.6, 5), at(8, 7), at(8, 4.4), at(1.4, 3), at(1.4, -3), at(8, -4.4), at(8, -7)]),
					circle(at(13, 0), 8.6)
				];
			};
			const near = one(s.arm).map((d) => front(d));
			return gear.single ? near : [...one(s.arm2).map((d) => back(d)), ...near];
		}
		case 'mur':
			return [back(box(Math.min(gear.x, gear.x + gear.side * 6), 0, Math.max(gear.x, gear.x + gear.side * 6), 172))];
		case 'bloc':
			return [back(box(gear.from, 0, gear.to, gear.y))];
		case 'poulie': {
			const [x, y] = gear.pulley;
			const hand = middle(s.arm.grip, s.arm2.grip);
			const stack = gear.mast;
			return [
				back(box(stack - 3, 0, stack + 3, y + 5)),
				back(box(Math.min(stack, x) - 2, y + 2, Math.max(stack, x) + 2, y + 6)),
				back(box(stack - 9, 6, stack + 9, 46), 'disc'),
				back(box(stack - 16, 0, stack + 16, 4)),
				back(bar([x, y], hand, 1.2)),
				back(circle([x, y], 4.5)),
				front(circle(hand, 2.6))
			];
		}
		case 'siege': {
			const behind = polar(s.lowerDir + 90, 13);
			const low = add(s.hip, add(behind, polar(s.lowerDir, 2)));
			const [x, y] = s.hip;
			return [
				back(bar(low, add(low, polar(s.lowerDir, 52)), 6)),
				back(box(x - 12, y - 15, x + 24, y - 9)),
				back(box(x + 1, 0, x + 7, y - 15)),
				back(box(x - 18, 0, x + 26, 4))
			];
		}
		case 'levier': {
			if (gear.to === 'mains') {
				const hand = s.arm.grip;
				return [back(bar(gear.pivot, hand, 4)), back(circle(gear.pivot, 5)), front(circle(hand, 2.8))];
			}
			const dir = angleOf(s.leg.mid, s.leg.end);
			const pad = add(s.leg.end, add(polar(dir, -7), polar(dir + 90, (gear.side ?? 1) * 8.5)));
			return [back(bar(gear.pivot, pad, 3.4)), back(circle(gear.pivot, 5)), front(circle(pad, 4.6))];
		}
		case 'presse': {
			const { end, dir } = s.leg;
			const c = add(end, polar(dir - 90, 11));
			return [
				back(bar([34, 22], [128, 100], 4)),
				back(box(116, 0, 122, 94)),
				back(box(28, 0, 128, 4)),
				back(bar(add(c, polar(dir, -12)), add(c, polar(dir, 28)), 6))
			];
		}
		case 'velo': {
			const [cx, cy] = gear.crank;
			const pedal = (limb: Skeleton['leg']) =>
				add(limb.end, add(polar(limb.dir, 9), polar(limb.dir + 90, -9)));
			const [near, far] = [pedal(s.leg), pedal(s.leg2)];
			const hold = (p: Point) => bar(add(p, [-5, 0]), add(p, [5, 0]), 3);
			const saddle: Point = [gear.crank[0] - 30, 88];
			return [
				back(bar(gear.crank, far, 3)),
				back(hold(far)),
				back(circle([cx + 34, cy + 2], 20), 'disc'),
				back(circle([cx + 34, cy + 2], 12), 'rim'),
				back(bar(gear.crank, saddle, 5)),
				back(bar(gear.crank, [cx + 34, cy + 2], 5)),
				back(bar([cx + 30, cy + 8], [gear.bar[0] - 4, gear.bar[1] - 4], 5)),
				back(bar([gear.bar[0] - 6, gear.bar[1] - 4], gear.bar, 4)),
				back(box(cx - 34, 0, cx + 48, 4)),
				back(box(cx - 3, 0, cx + 3, cy)),
				back(box(saddle[0] - 13, saddle[1], saddle[0] + 13, saddle[1] + 4)),
				back(circle(gear.crank, 7), 'disc'),
				front(bar(gear.crank, near, 3)),
				front(hold(near))
			];
		}
		case 'sac': {
			const c = add(s.waist, add(polar(s.upperDir, 13), polar(s.upperDir - 90, 21)));
			const at = (up: number, fwd: number) =>
				add(c, add(polar(s.upperDir, up), polar(s.upperDir - 90, fwd)));
			return [
				{ d: polygon([at(-17, -9), at(-17, 9), at(13, 10), at(18, 4), at(18, -9)]), role: 'gear', depth: 'under-arm' },
				{ d: polygon([at(-12, 2), at(-12, 9), at(0, 9), at(0, 2)]), role: 'gear', depth: 'under-arm' }
			];
		}
		case 'rameur': {
			const seat: Point = [s.hip[0], 36];
			const handle = middle(s.arm.grip, s.arm2.grip);
			return [
				back(box(-62, 0, -58, 30)),
				back(box(92, 0, 96, 40)),
				back(box(-66, 28, 78, 32)),
				back(circle([98, 44], 21), 'disc'),
				back(circle([98, 44], 13), 'rim'),
				back(circle([98, 44], 4)),
				back(bar([59.7, 8.8], [78.4, 31], 3)),
				back(box(seat[0] - 14, 32.5, seat[0] + 12, 37)),
				back(bar([94, 62], handle, 2.8)),
				front(circle(handle, 2))
			];
		}
	}
}
