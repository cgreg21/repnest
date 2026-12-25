<script lang="ts" module>
	/**
	 * Vignettes à dessiner, celles à l'écran d'abord. Quelques-unes par image seulement : une longue
	 * liste ne bloque ni l'animation d'ouverture, ni le défilement.
	 */
	const waiting: (() => void)[] = [];
	let handle = 0;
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
		handle ||= requestAnimationFrame(work);
		return () => {
			const at = waiting.indexOf(draw);
			if (at >= 0) waiting.splice(at, 1);
		};
	}
</script>

<script lang="ts">
	import { flushSync } from 'svelte';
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
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry!.isIntersecting) return;
				const { top, bottom } = entry!.boundingClientRect;
				cancel = queue(() => (near = true), top < innerHeight && bottom > 0);
				observer.disconnect();
			},
			{ rootMargin: '300px' }
		);
		observer.observe(box);
		return () => {
			observer.disconnect();
			cancel();
		};
	});
</script>

<span bind:this={box} class="block aspect-square w-full" aria-hidden="true">
	{#if near}<Silhouette {illustration} {sex} {highlight} pose={endPose(illustration)} label="" />{/if}
</span>
