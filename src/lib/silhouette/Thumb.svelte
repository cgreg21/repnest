<script lang="ts" module>
	/**
	 * Vignettes à dessiner, celles à l'écran d'abord. Quelques-unes par image seulement : une longue
	 * liste ne bloque ni l'animation d'ouverture, ni le défilement.
	 */
	const waiting: (() => void)[] = [];
	/** Vignettes pas encore dessinées, avec leur place dans la page. */
	const blank = new Map<() => void, HTMLElement>();
	let handle = 0;
	const start = () => (handle ||= requestAnimationFrame(work));
	function work() {
		const end = performance.now() + 3;
		do {
			waiting.shift()?.();
			flushSync();
		} while (waiting.length && performance.now() < end);
		handle = waiting.length ? requestAnimationFrame(work) : 0;
	}
	function queue(draw: () => void, first: boolean) {
		if (first) waiting.unshift(draw);
		else waiting.push(draw);
		const busy = settled();
		if (busy) void busy.then(start);
		else start();
		return () => {
			const at = waiting.indexOf(draw);
			if (at >= 0) waiting.splice(at, 1);
		};
	}
	// Changement de page animé : ce qui est à l'écran est dessiné avant, le reste après.
	beforeShow(() => {
		const seen = [...blank].filter(([, box]) => {
			// La ligne, et non son contenu : le navigateur ne l'a pas encore mis en page.
			const { top, bottom } = (box.closest('li') ?? box).getBoundingClientRect();
			return top < innerHeight && bottom > 0;
		});
		for (const [draw] of seen) draw();
		flushSync();
	});
</script>

<script lang="ts">
	import { flushSync } from 'svelte';
	import { beforeShow, settled } from '../motion.ts';
	import Silhouette from './Silhouette.svelte';
	import { endPose } from './skeleton.ts';
	import type { Highlight } from './render.ts';
	import type { Illustration, Sex } from './types.ts';

	/** Vignette fixe, dessinée seulement quand elle approche de l'écran. */
	let { illustration, sex, highlight }: { illustration: Illustration; sex?: Sex; highlight?: Highlight } =
		$props();
	let box: HTMLElement;
	let near = $state(false);

	$effect(() => {
		let cancel = () => {};
		const draw = () => {
			near = true;
			blank.delete(draw);
			observer.disconnect();
		};
		blank.set(draw, box);
		const observer = new IntersectionObserver(
			(entries) => {
				// Plusieurs états livrés d'un coup : le dernier compte.
				const entry = entries.at(-1)!;
				if (!entry.isIntersecting) return;
				const { top, bottom } = entry.boundingClientRect;
				cancel = queue(draw, top < innerHeight && bottom > 0);
				observer.disconnect();
			},
			{ rootMargin: '300px' }
		);
		observer.observe(box);
		return () => {
			blank.delete(draw);
			observer.disconnect();
			cancel();
		};
	});
</script>

<span bind:this={box} class="block aspect-square w-full" aria-hidden="true">
	{#if near}<Silhouette {illustration} {sex} {highlight} pose={endPose(illustration)} label="" />{/if}
</span>
