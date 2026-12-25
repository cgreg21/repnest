import type { Condition } from '../engine/types.ts';
import type { Illustration } from './types.ts';

/** Remplace la chaise par le fauteuil roulant de la personne, quand la silhouette est assise dessus. */
export function withAid(illustration: Illustration, conditions: readonly Condition[] = []): Illustration {
	if (!conditions.includes('fauteuil')) return illustration;
	const [x, y] = illustration.poses[0]!.hip;
	const gear = illustration.gear?.map((item) =>
		item.type === 'chaise' && Math.abs(x - item.x) < 18 && y < item.y + 16 ? { ...item, type: 'fauteuil' as const } : item
	);
	return { ...illustration, gear };
}
