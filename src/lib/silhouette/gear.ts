import { bar, blob, circle, polygon } from './outline.ts';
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
		if ((item.type === 'chaise' || item.type === 'fauteuil') && x > item.x - 17 && x < item.x + 21) return item.y;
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
			if (s.view !== 'profil') {
				// Dossier bas : le haut du dos reste visible.
				const rest = (d: string): GearShape => ({ d, role: 'gear', depth: s.view === 'dos' ? 'front' : 'back' });
				return [
					back(box(gear.x - 21, 0, gear.x - 18, gear.y)),
					back(box(gear.x + 18, 0, gear.x + 21, gear.y)),
					back(box(gear.x - 23, gear.y - 4, gear.x + 23, gear.y)),
					rest(box(gear.x - 21, gear.y, gear.x - 18, gear.y + 26)),
					rest(box(gear.x + 18, gear.y, gear.x + 21, gear.y + 26)),
					rest(box(gear.x - 21, gear.y + 20, gear.x + 21, gear.y + 27))
				];
			}
			return [
				back(box(gear.x - 15, 0, gear.x - 12, gear.y)),
				back(box(gear.x + 16, 0, gear.x + 19, gear.y)),
				back(box(gear.x - 17, gear.y, gear.x - 13, gear.y + 46)),
				back(box(gear.x - 17, gear.y - 4, gear.x + 21, gear.y))
			];
		case 'fauteuil': {
			const { x, y } = gear;
			if (s.view !== 'profil') {
				const rest = (d: string): GearShape => ({ d, role: 'gear', depth: s.view === 'dos' ? 'front' : 'back' });
				return [
					back(box(x - 24, y - 5, x + 24, y)),
					rest(box(x - 21, y, x - 18, y + 26)),
					rest(box(x + 18, y, x + 21, y + 26)),
					rest(box(x - 21, y + 18, x + 21, y + 25)),
					...[-1, 1].flatMap((side) => [
						back(box(x + side * 20 - 2, 0, x + side * 20 + 2, 14), 'disc'),
						front(bar([x + side * 33, 1], [x + side * 28, 60], 5), 'disc'),
						front(bar([x + side * 37, 7], [x + side * 32, 54], 2))
					])
				];
			}
			const wheel: Point = [x - 6, 30];
			return [
				back(circle([wheel[0] - 3, wheel[1]], 29), 'disc'),
				back(bar([x - 15, y - 2], [x - 19, y + 41], 4)),
				back(bar([x - 19, y + 39], [x - 29, y + 41], 3)),
				back(box(x - 16, y - 5, x + 23, y)),
				back(bar([x - 14, y + 20], [x + 14, y + 20], 3.4)),
				back(bar([x + 12, y + 20], [x + 14, y - 3], 2.6)),
				back(bar([x + 21, y - 3], [x + 36, 5], 3)),
				back(bar([x + 34, 1], [x + 60, 1], 3)),
				back(circle([x + 25, 7], 7), 'disc'),
				front(circle(wheel, 29), 'gear-line'),
				front(circle(wheel, 25), 'rim'),
				front(circle(wheel, 4))
			];
		}
		case 'canne': {
			const { grip } = s.arm;
			const tip: Point = [grip[0] + gear.tip, 1];
			return [front(bar(tip, grip, 2.6)), front(bar(add(grip, [-7, 1]), add(grip, [6, 1]), 3.4)), front(box(tip[0] - 2.6, 0, tip[0] + 2.6, 3))];
		}
		case 'bequilles': {
			// Canne anglaise : la poignée dans la main, l'embrasse sous le coude.
			const one = ({ grip, mid }: Skeleton['arm']) => {
				const tip: Point = [grip[0] + gear.tip, 1];
				const dir = angleOf(tip, grip);
				const cuff = add(grip, polar(angleOf(grip, mid), 24));
				return [
					bar(tip, grip, 2.8),
					bar(grip, cuff, 2.6),
					bar(add(grip, polar(dir - 90, 1)), add(grip, polar(dir - 90, 9)), 3),
					bar(add(cuff, [-5, 0]), add(cuff, [5, 0]), 4.5),
					box(tip[0] - 2.8, 0, tip[0] + 2.8, 3)
				];
			};
			return [...one(s.arm2).map((d) => back(d)), ...one(s.arm).map((d) => front(d))];
		}
		case 'deambulateur': {
			const [x, y] = s.arm.grip;
			const side = (shift: number) => [
				bar([x + shift - 7, y], [x + shift + 11, y], 4),
				bar([x + shift - 6, y], [x + shift - 13, 2], 2.8),
				bar([x + shift + 9, y], [x + shift + 20, 8], 2.8),
				bar([x + shift - 9.5, y * 0.46], [x + shift + 15, y * 0.46], 2.4)
			];
			return [
				...side(5).map((d) => back(d, 'disc')),
				back(circle([x + 25, 6], 6), 'disc'),
				...side(0).map((d) => front(d)),
				front(circle([x + 20, 6], 6), 'disc')
			];
		}
		case 'bureau':
			return [
				back(box(gear.to - 8, 0, gear.to - 4, gear.y)),
				back(box(gear.from, gear.y - 4, gear.to, gear.y)),
				back(bar([gear.from + 30, gear.y + 1], [gear.from + 42, gear.y + 27], 2.5)),
				back(box(gear.from + 8, gear.y, gear.from + 31, gear.y + 2.5))
			];
		case 'plan':
			return [
				back(box(gear.from + 5, 0, gear.from + 9, gear.y - 5)),
				back(box(gear.to - 9, 0, gear.to - 5, gear.y - 5)),
				back(box(gear.from, gear.y - 5, gear.to, gear.y))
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
			// Un seul bras tire : rien ne part de l'autre main.
			const one = gear.single && to === 'mains';
			if (gear.from === 'pieds') {
				const sole = (limb: Skeleton['leg']) =>
					add(limb.end, add(polar(limb.dir, 6), polar(limb.dir + 90, s.view === 'profil' ? -7 : 0)));
				return [...(one ? [] : [back(strap(sole(s.leg2), ends[1]!))]), front(strap(sole(s.leg), ends[0]!))];
			}
			return [...(one ? [] : [back(strap(gear.from, ends[1]!))]), front(strap(gear.from, ends[0]!)), back(circle(gear.from, 3))];
		}
		case 'coussin': {
			const [a, b] = [s.leg2.mid, s.leg.mid];
			const [x, y] = gear.at === 'genoux' ? add(middle(a, b), [0, -6]) : gear.at;
			const wide = gear.at === 'genoux' ? Math.max(3, gear.size[0], Math.abs(b[0] - a[0]) / 2 - 2) : gear.size[0];
			const high = gear.size[1];
			const d = blob([[x - wide, y + high * 0.8], [x, y + high], [x + wide, y + high * 0.8], [x + wide, y - high * 0.8], [x, y - high], [x - wide, y - high * 0.8]], 0.6);
			return [back(d)];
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
			const hand = gear.single ? s.arm.grip : middle(s.arm.grip, s.arm2.grip);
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
			if (gear.at) {
				// Par la poignée, le sac pend droit ; par les côtés, il suit l'avant-bras.
				const { grip, mid } = s.arm;
				const dir = gear.at === 'poignee' ? -90 : angleOf(mid, grip);
				const on = (along: number, across: number) => add(grip, add(polar(dir, along), polar(dir + 90, across)));
				const from = gear.at === 'poignee' ? 5 : -7;
				return [
					...(gear.at === 'poignee' ? [{ d: polygon([on(-2, -4), on(-2, 4), on(from + 2, 6), on(from + 2, -6)]), role: 'gear' as const, depth: 'under-arm' as const }] : []),
					{ d: polygon([on(from, -7), on(from, 7), on(from + 5, 11), on(from + 25, 11), on(from + 28, 8), on(from + 28, -8), on(from + 25, -11), on(from + 5, -11)]), role: 'gear', depth: 'under-arm' },
					{ d: polygon([on(from + 13, -7), on(from + 13, 7), on(from + 23, 7), on(from + 23, -7)]), role: 'disc', depth: 'under-arm' }
				];
			}
			const c = add(s.waist, add(polar(s.upperDir, 13), polar(s.upperDir - 90, 21)));
			const at = (up: number, fwd: number) =>
				add(c, add(polar(s.upperDir, up), polar(s.upperDir - 90, fwd)));
			return [
				{ d: polygon([at(-17, -9), at(-17, 9), at(13, 10), at(18, 4), at(18, -9)]), role: 'gear', depth: 'under-arm' },
				{ d: polygon([at(-12, 2), at(-12, 9), at(0, 9), at(0, 2)]), role: 'gear', depth: 'under-arm' }
			];
		}
		case 'bouteilles': {
			const one = ({ grip, dir }: Skeleton['arm']): [string, GearRole][] => {
				const at = (along: number, across: number) => add(grip, add(polar(dir + 90, along), polar(dir, across)));
				return [
					[polygon([at(-11, -4.2), at(-11, 4.2), at(5, 4.2), at(9, 1.8), at(11, 1.8), at(11, -1.8), at(9, -1.8), at(5, -4.2)]), 'gear'],
					[bar(at(11, 0), at(13.5, 0), 5), 'disc'],
					[bar(at(-9, 0), at(-4, 0), 8.4), 'disc']
				];
			};
			const near = one(s.arm).map(([d, role]) => front(d, role));
			if (gear.single) return near;
			return [...one(s.arm2).map(([d, role]) => (s.view === 'profil' ? back(d, role) : front(d, role))), ...near];
		}
		case 'bidon': {
			// Plein, il pend toujours droit sous la main.
			const { grip } = s.arm;
			const at = (down: number, x: number): Point => [grip[0] + x, grip[1] - down];
			return [
				front(polygon([at(-1.6, -5), at(-1.6, 5), at(7, 7), at(7, 4.4), at(1.4, 3), at(1.4, -3), at(7, -4.4), at(7, -7)])),
				front(polygon([at(5, -8), at(5, 6), at(8, 9), at(24, 9), at(24, -9), at(8, -9)])),
				front(polygon([at(12, -9), at(12, 9), at(20, 9), at(20, -9)]), 'disc')
			];
		}
		case 'cabas': {
			const one = ({ grip }: Skeleton['arm']): [string, GearRole][] => {
				const at = (down: number, x: number): Point => [grip[0] + x, grip[1] - down];
				return [
					[polygon([at(-1, -2), at(-1, 2), at(12, 7), at(12, 5), at(1.5, 0), at(12, -5), at(12, -7)]), 'gear'],
					[polygon([at(11, -9), at(11, 9), at(32, 11), at(32, -11)]), 'gear'],
					[polygon([at(18, -9.7), at(18, 9.7), at(23, 10.2), at(23, -10.2)]), 'disc']
				];
			};
			const near = one(s.arm).map(([d, role]) => front(d, role));
			return [...one(s.arm2).map(([d, role]) => (s.view === 'profil' ? back(d, role) : front(d, role))), ...near];
		}
		case 'balai': {
			if (s.view === 'profil') {
				const c = gear.at === 'epaules' ? add(s.neck, polar(s.upperDir + 90, 9)) : s.arm.grip;
				return [{ d: circle(c, 3.4), role: 'disc', depth: gear.at === 'epaules' ? 'back' : 'front' }];
			}
			const [a, b] = [s.arm2.grip, s.arm.grip];
			const dir = angleOf(a, b);
			return [front(bar(add(a, polar(dir, -14)), add(b, polar(dir, 14)), 3.2))];
		}
		case 'livre': {
			const { grip } = s.arm;
			const at = (x: number, y: number) => add(grip, add(polar(s.upperDir - 90, x), polar(s.upperDir, y)));
			return [
				{ d: polygon([at(-2, -11), at(-2, 11), at(5, 11), at(5, -11)]), role: 'gear', depth: 'under-arm' },
				{ d: polygon([at(0, -9.5), at(0, 9.5), at(3, 9.5), at(3, -9.5)]), role: 'disc', depth: 'under-arm' }
			];
		}
		case 'boudin': {
			const c = gear.at ? s.arm.grip : add(s.waist, add(polar(s.upperDir, 9), polar(s.upperDir - 90, 17)));
			return [
				{ d: circle(c, 9.5), role: 'gear', depth: 'under-arm' },
				{ d: circle(c, 6), role: 'disc', depth: 'under-arm' },
				{ d: circle(c, 2), role: 'gear', depth: 'under-arm' }
			];
		}
		case 'chevilleres': {
			const one = ({ mid, end }: Skeleton['leg']): [string, GearRole][] => {
				const dir = angleOf(end, mid);
				const at = (along: number) => bar(add(end, add(polar(dir, along), polar(dir + 90, 6))), add(end, add(polar(dir, along), polar(dir - 90, 6))), 4.4);
				return [[at(4.5), 'gear'], [at(9), 'disc'], [at(13.5), 'gear']];
			};
			return [
				...(gear.legs === 'proche' ? [] : one(s.leg2).map(([d, role]) => (s.view === 'profil' ? back(d, role) : front(d, role)))),
				...(gear.legs === 'loin' ? [] : one(s.leg).map(([d, role]) => front(d, role)))
			];
		}
		case 'balle': {
			const { grip } = s.arm;
			const c =
				gear.at === 'main'
					? add(grip, polar(s.arm.dir, 2.5))
					: gear.at === 'pied'
						? add(s.leg.end, add(polar(s.leg.dir, 6), polar(s.leg.dir - 90, 11)))
						: add(s.neck, add(polar(s.upperDir, -13), polar(s.upperDir + 90, 14.5)));
			return [front(circle(c, 4.4)), front(circle(c, 1.7), 'disc')];
		}
		case 'echelle': {
			const count = Math.max(1, Math.round((gear.to - gear.from) / 45));
			const width = (gear.to - gear.from) / count;
			return [
				back(box(gear.from, -3, gear.to, -1), 'disc'),
				...Array.from({ length: count + 1 }, (_, i) => back(box(gear.from + i * width - 2.2, -3.6, gear.from + i * width + 2.2, 0.6)))
			];
		}
		case 'obstacles':
			return gear.at.flatMap((x) => [back(box(x - 4.5, 0, x + 4.5, gear.y - 3), 'disc'), back(circle([x, gear.y - 1.5], 3))]);
		case 'carre':
			return [back(box(gear.from, -6, gear.to, 0)), back(box(gear.from, -3.6, gear.to, -2.4), 'disc')];
		case 'sangle': {
			const sole = add(s.leg.end, add(polar(s.leg.dir, 8), polar(s.leg.dir - 90, 7)));
			return [front(bar(sole, s.arm.grip, 2.2)), front(bar(add(sole, polar(s.leg.dir, -4)), add(sole, polar(s.leg.dir, 5)), 3))];
		}
		case 'brique': {
			const part = gear.y / 3;
			const half = gear.flat ? 13 : 8;
			return [0, 1, 2].map((i) => back(box(gear.x - half + (i % 2), i * part, gear.x + half - (i % 2), (i + 1) * part), i % 2 ? 'disc' : 'gear'));
		}
		case 'enrouleur': {
			// Le poignet monte, la corde s'enroule.
			const { grip, dir } = s.arm;
			const low: Point = [grip[0], grip[1] - 44 + dir * 0.45];
			const at = (down: number, x: number): Point => [low[0] + x, low[1] - down];
			return [
				front(bar(grip, low, 1.5)),
				front(circle(grip, 3.4), 'disc'),
				front(polygon([at(0, -1.8), at(0, 1.8), at(3, 1.8), at(7, 4.2), at(23, 4.2), at(23, -4.2), at(7, -4.2), at(3, -1.8)])),
				front(box(low[0] - 4.2, low[1] - 19, low[0] + 4.2, low[1] - 13), 'disc')
			];
		}
		case 'elliptique': {
			const wheel: Point = [-58, 32];
			const pivot: Point = [50, 86];
			const pedal = (limb: Skeleton['leg']) => add(limb.end, add(polar(limb.dir, 5), polar(limb.dir + 90, -9)));
			/** Bielle : du volant à la pédale, puis au bas du levier que tient la main. */
			const link = (leg: Skeleton['leg'], arm: Skeleton['arm']): string[] => {
				const foot = pedal(leg);
				const turn = angleOf(gear.center, [foot[0], gear.center[1] + ((foot[1] - gear.center[1]) * gear.wide) / gear.high]);
				const crank = add(wheel, polar(turn, 13));
				const low = add(pivot, polar(angleOf(arm.grip, pivot), 54));
				return [
					bar(crank, foot, 3.4),
					bar(foot, low, 3.4),
					bar(low, arm.grip, 3.4),
					bar(add(foot, polar(leg.dir, -14)), add(foot, polar(leg.dir, 14)), 4.5)
				];
			};
			return [
				...link(s.leg2, s.arm2).map((d) => back(d)),
				back(circle(wheel, 24), 'disc'),
				back(circle(wheel, 15), 'rim'),
				back(circle(wheel, 4)),
				back(box(wheel[0] - 18, 0, 76, 4)),
				back(bar([62, 4], [54, 136], 5)),
				back(bar([47, 132], [59, 142], 5)),
				...link(s.leg, s.arm).map((d) => front(d))
			];
		}
		case 'batons': {
			// La pointe touche le sol derrière la main, d'autant plus loin que le bras est en arrière.
			const pole = ({ grip }: Skeleton['arm']) => {
				const tip: Point = [grip[0] - 34 + Math.min(0, grip[0]) * 0.5, 0];
				const dir = angleOf(tip, grip);
				return [bar(tip, add(grip, polar(dir, 5)), 2), bar(add(tip, polar(dir, 4)), add(tip, polar(dir, 7)), 6)];
			};
			return [...pole(s.arm2).map((d) => back(d)), ...pole(s.arm).map((d) => front(d))];
		}
		case 'pente': {
			const at = (x: number, drop = 0): Point => [x, gear.y + x * gear.slope - drop];
			return [
				back(polygon([at(-64), at(64), [64, -11.5], [-64, -11.5]]), 'disc'),
				back(polygon([at(-64), at(64), at(64, 2), at(-64, 2)]))
			];
		}
		case 'chien': {
			const x = 80;
			// Le trot suit les pas de la personne : diagonales en alternance.
			const step = Math.max(-1, Math.min(1, (s.leg.end[0] - s.leg2.end[0]) / 50));
			const paw = (top: Point, way: number, hind: boolean) => {
				const end: Point = [top[0] + way * 11, 2.5 + 3 * (1 - Math.abs(way))];
				const mid: Point = [(top[0] + end[0]) / 2 + (hind ? -4 : 1.5), top[1] * 0.45];
				return blob([
					add(top, [-6, 3]), add(top, [6, 3]), add(mid, [3, 0]), add(end, [2.4, 1]), add(end, [6, -2.2]), add(end, [-2.4, -2.2]), add(mid, [-2.6, 0])
				], 0.7);
			};
			const [fore, rear]: Point[] = [[x + 19, 34], [x - 19, 36]];
			const collar: Point = [x + 27, 51];
			const from = gear.to === 'main' ? s.arm2.grip : add(s.waist, [7, 0]);
			return [
				back(paw(fore!, -step, false), 'disc'),
				back(paw(rear!, step, true), 'disc'),
				back(blob([[x - 23, 44], [x - 33, 53], [x - 41, 64], [x - 37, 54], [x - 26, 39]], 0.8)),
				back(paw(fore!, step, false)),
				back(paw(rear!, -step, true)),
				back(blob([[x - 27, 40], [x - 18, 48], [x, 46], [x + 16, 48], [x + 27, 44], [x + 27, 33], [x + 14, 27], [x - 6, 32], [x - 22, 32]])),
				back(blob([[x + 14, 47], [x + 24, 59], [x + 32, 67], [x + 40, 65], [x + 52, 58], [x + 52, 53], [x + 40, 53], [x + 34, 46], [x + 27, 36]], 0.8)),
				back(blob([[x + 31, 68], [x + 25, 60], [x + 28, 53], [x + 34, 60]], 0.8), 'disc'),
				back(bar(from, gear.to === 'main' ? collar : [x + 4, 47], 1.5))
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
