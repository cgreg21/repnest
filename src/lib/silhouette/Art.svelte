<script lang="ts">
	import { findExercise } from '../data/catalog.ts';
	import { profiles } from '../state/profiles.svelte.ts';
	import { SCENES, type Scene } from './scenes.ts';
	import Silhouette from './Silhouette.svelte';
	import { endPose } from './skeleton.ts';

	/** Décor : une silhouette en plein mouvement, suivie de son écho. Il n'apporte aucune information. */
	let { scene, seated = profiles.active?.health.conditions.includes('fauteuil'), class: className = '' }: { scene: Scene; seated?: boolean; class?: string } = $props();
	const { illustration, primary, secondary } = $derived(findExercise(SCENES[scene][seated ? 1 : 0])!);
	const sex = $derived(profiles.active?.sex);
	const end = $derived(endPose(illustration));
	/** L'écho montre une autre étape du geste, s'il y en a une. */
	const other = $derived(illustration.poses.length > 1 ? (end === 0 ? 1 : 0) : 0);
</script>

<div class={['art', className]} aria-hidden="true">
	<div class="echo far"><Silhouette {illustration} {sex} pose={other} label="" class="size-full" /></div>
	<div class="echo"><Silhouette {illustration} {sex} pose={end} label="" class="size-full" /></div>
	<div><Silhouette {illustration} {sex} highlight={{ primary, secondary }} pose={end} label="" class="size-full" /></div>
</div>

<style>
	.art {
		display: grid;
		aspect-ratio: 1;
		pointer-events: none;

		& > * {
			grid-area: 1 / 1;
			min-width: 0;
		}
	}
	.echo {
		opacity: 0.3;
		translate: -9% 0;
	}
	.far {
		opacity: 0.13;
		translate: -18% 0;
	}
</style>
