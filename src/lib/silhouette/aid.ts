import type { Health } from '../engine/types.ts';
import { angleOf, buildSkeleton, type Limb } from './skeleton.ts';
import type { Gear, Illustration } from './types.ts';

type Situation = Pick<Health, 'conditions' | 'details'>;
const none: Situation = { conditions: [], details: {} };

/** Vrai si la personne ne tient qu'avec une main : un seul poids, un seul bout d'élastique. */
const oneHanded = ({ conditions, details }: Situation) =>
	conditions.includes('un-bras') || (conditions.includes('hemiplegie') && details['main-active'] !== true);

export type LimbName = 'arm' | 'arm2' | 'leg' | 'leg2';

const SUPPORTS: readonly Gear['type'][] = ['plan', 'mur', 'bureau', 'banc', 'canne'];

/** De combien de degrés un membre tourne pendant tout le mouvement. */
function motion({ poses, view }: Illustration, name: LimbName): number {
	const limbs = poses.map((pose): Limb => buildSkeleton(pose, view, 'neutre')[name]);
	const turn = (from: Limb, to: Limb) =>
		(['root', 'mid'] as const).reduce((sum, joint, i) => {
			const next = (['mid', 'end'] as const)[i]!;
			const gap = angleOf(to[joint], to[next]) - angleOf(from[joint], from[next]);
			return sum + Math.abs(((gap % 360) + 540) % 360 - 180);
		}, 0);
	return limbs.slice(1).reduce((sum, limb, i) => sum + turn(limbs[i]!, limb), 0);
}

/**
 * Membres à estomper : ceux que la personne n'a pas, sauf la jambe quand elle porte sa prothèse. Le
 * dessin ne dit pas de quel côté : on estompe le second, sauf si le premier est au repos pendant que le second travaille.
 */
export function unusedLimbs(illustration: Illustration, { conditions, details }: Situation = none): LimbName[] {
	// Une main posée sur un appui ne bouge pas non plus, mais elle sert.
	const holds = illustration.poses.every(({ arm }) => 'to' in arm) || illustration.gear?.some(({ type }) => SUPPORTS.includes(type));
	const idle = (near: LimbName, far: LimbName) =>
		motion(illustration, near) < 5 && motion(illustration, far) > 5 && !(near === 'arm' && holds) ? near : far;
	return [
		...(conditions.includes('un-bras') ? [idle('arm', 'arm2')] : []),
		...(conditions.includes('amputation-jambe') && details['prothese-jambe'] !== true ? [idle('leg', 'leg2')] : [])
	];
}

/** Adapte le dessin à la personne : son fauteuil à la place de la chaise, et un seul poids dans une main. */
export function withAid(illustration: Illustration, health: Situation = none): Illustration {
	const [wheelchair, single] = [health.conditions.includes('fauteuil'), oneHanded(health)];
	if (!illustration.gear || (!wheelchair && !single)) return illustration;
	const [x, y] = illustration.poses[0]!.hip;
	const gear = illustration.gear.map((item): Gear => {
		if (wheelchair && item.type === 'chaise' && Math.abs(x - item.x) < 18 && y < item.y + 16) return { ...item, type: 'fauteuil' };
		if (single && (item.type === 'halteres' || item.type === 'kettlebell' || (item.type === 'elastique' && item.from !== 'mains'))) return { ...item, single };
		return item;
	});
	return { ...illustration, gear };
}
