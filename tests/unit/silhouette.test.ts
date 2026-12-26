import { describe, expect, it } from 'vitest';
import { catalog } from '../../src/lib/data/catalog.ts';
import { isVisible } from '../../src/lib/silhouette/anatomy.ts';
import { contraction } from '../../src/lib/silhouette/flex.ts';
import { lowestPoint } from '../../src/lib/silhouette/render.ts';
import {
	angleOf,
	buildSkeleton,
	cycleDuration,
	partnerOf,
	poseAt,
	type Limb
} from '../../src/lib/silhouette/skeleton.ts';

const turn = (from: number, to: number) => ((((to - from) % 360) + 540) % 360) - 180;
/** Flexion en degrés, 0 = membre tendu. */
const elbow = (l: Limb) => turn(angleOf(l.root, l.mid), angleOf(l.mid, l.end));
const knee = (l: Limb) => -elbow(l);

describe.each([...catalog])('$id', ({ id, pattern, illustration, primary, secondary, category, strains, unilateral, variantOf }) => {
	const total = cycleDuration(illustration);
	const times = Array.from({ length: 60 }, (_, i) => (total * i) / 60);
	const at = (time: number) => buildSkeleton(poseAt(illustration, time), illustration.view, 'neutre');

	it('atteint tous ses appuis et toutes ses prises', () => {
		expect(Math.max(...times.map((time) => at(time).miss))).toBeLessThan(1);
	});

	it('ne traverse pas le sol', () => {
		expect(Math.min(...times.map((time) => lowestPoint(at(time))))).toBeGreaterThan(-1.2);
	});

	it.runIf(illustration.view === 'profil')('garde des articulations plausibles', () => {
		// Un membre raccourci par la perspective n'a pas d'angle lisible dans le plan du dessin.
		const flatArms = !illustration.poses.some((pose) =>
			[pose.arm, pose.arm2].some((limb) => limb && 'scale' in limb)
		);
		for (const time of times) {
			const s = at(time);
			for (const l of [s.leg, s.leg2]) {
				expect(knee(l)).toBeGreaterThan(-6);
				expect(knee(l)).toBeLessThan(155);
			}
			for (const l of flatArms ? [s.arm, s.arm2] : []) {
				expect(elbow(l)).toBeGreaterThan(-6);
				expect(elbow(l)).toBeLessThan(155);
			}
		}
	});

	const partner = partnerOf(illustration);
	it.runIf(partner)('dessine aussi la seconde personne : appuis atteints, au-dessus du sol, articulations plausibles', () => {
		const flat = !partner!.poses.some((pose) => [pose.arm, pose.arm2].some((limb) => limb && 'scale' in limb));
		// Les deux dessins avancent ensemble : même nombre de poses, même cycle.
		expect([partner!.poses.length, partner!.cycle]).toEqual([illustration.poses.length, illustration.cycle]);
		for (const time of times) {
			const s = buildSkeleton(poseAt(partner!, time), partner!.view, 'neutre');
			expect(s.miss).toBeLessThan(1);
			expect(lowestPoint(s)).toBeGreaterThan(-1.2);
			for (const angle of [knee(s.leg), knee(s.leg2), ...(flat ? [elbow(s.arm), elbow(s.arm2)] : [])]) {
				expect(angle).toBeGreaterThan(-6);
				expect(angle).toBeLessThan(155);
			}
		}
	});

	it('montre au moins un muscle principal', () => {
		expect(primary.some((muscle) => isVisible(muscle, illustration.view))).toBe(true);
	});

	// Une position tenue ou un étirement ne demande pas de grande contraction.
	const still =
		category === 'mobilite' ||
		pattern === 'gainage' ||
		(pattern === 'equilibre' && unilateral) ||
		strains.includes('statique') ||
		// La tête et le bras bougent, les jambes tiennent l'équilibre.
		id === 'balle-des-yeux' ||
		// Demi-amplitude d'un exercice déjà vérifié en entier.
		id.endsWith('-demi') ||
		// Rotation de l'humérus sur lui-même : invisible de face.
		(variantOf ?? id) === 'rotation-externe-elastique' ||
		// Petit geste par nature : la cuisse décolle à peine, le coussin s'écrase sans que les genoux bougent,
		// ou bien tout se passe dans les poignets ou les épaules, que le dessin ne déforme pas.
		['extension-hanche-ventre', 'serrage-coussin', 'genou-leve-assis'].includes(variantOf ?? id) ||
		['curl-poignets-halteres', 'essorage-serviette', 'corde-assise', 'haussement-epaules-halteres', 'curl-poignets-bouteilles', 'haussement-cabas', 'serrage-balle', 'enroule-poignets'].includes(variantOf ?? id);
	it.skipIf(still)('contracte et étire au moins un muscle principal', () => {
		const ranges = primary.map((muscle) => {
			const range = (side: 1 | 2) => {
				const values = times.map((time) => contraction(at(time), muscle, side));
				return Math.max(...values) - Math.min(...values);
			};
			return Math.max(range(1), range(2));
		});
		expect(Math.max(...ranges)).toBeGreaterThan(0.4);
	});

	it('boucle sans saut', () => {
		const a = at(total - 0.0001);
		const b = at(0);
		expect(Math.hypot(a.head[0] - b.head[0], a.head[1] - b.head[1])).toBeLessThan(0.5);
	});
});
