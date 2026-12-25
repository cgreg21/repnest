<script lang="ts">
	import { MAP_FRAME, MAP_POSE } from './map.ts';
	import Silhouette from './Silhouette.svelte';
	import type { Frame, Highlight } from './render.ts';
	import type { Illustration, Sex } from './types.ts';

	interface Props {
		side: 'face' | 'dos';
		label: string;
		sex?: Sex;
		highlight?: Highlight;
		/** Gros plan sur une moitié du corps. */
		zoom?: 'haut' | 'bas';
		class?: string;
	}
	let { side, label, sex, highlight, zoom, class: className }: Props = $props();

	const frames: Record<'haut' | 'bas' | 'tout', Frame> = {
		haut: { x: -46, y: -164, size: 92 },
		bas: { x: -50, y: -102, size: 100 },
		tout: MAP_FRAME
	};
	const illustration = $derived<Illustration>({
		view: side,
		poses: [MAP_POSE],
		cycle: [{ pose: 0, move: 1 }]
	});
</script>

<Silhouette
	{illustration}
	{label}
	{sex}
	{highlight}
	pose={0}
	crop={frames[zoom ?? 'tout']}
	class={className}
/>
