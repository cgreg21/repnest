<script lang="ts">
	import type { Condition } from '../engine/types.ts';
	import { jointSpots } from './map.ts';
	import MuscleMap from './MuscleMap.svelte';
	import type { Sex } from './types.ts';

	interface Props {
		label: string;
		selected: readonly Condition[];
		sex?: Sex;
		/** Préfixe des cases à cocher : toucher un point coche la case correspondante. */
		inputs: string;
	}
	let { label, selected, sex = 'neutre', inputs }: Props = $props();
	const spots = $derived(jointSpots(sex));
</script>

<div class="relative">
	<MuscleMap side="dos" {sex} {label} />
	{#each spots as spot, i (i)}
		<label
			for="{inputs}{spot.joint}"
			aria-hidden="true"
			class="spot"
			data-on={selected.includes(spot.joint) ? '' : undefined}
			style:left="{spot.left}%"
			style:top="{spot.top}%"
		></label>
	{/each}
</div>

<style>
	.spot {
		position: absolute;
		width: 2rem;
		height: 2rem;
		translate: -50% -50%;
		cursor: pointer;
	}
	.spot::before {
		position: absolute;
		inset: 0.5rem;
		border: 2px solid var(--gear);
		border-radius: 99px;
		background: var(--stage-1);
		content: '';
	}
	.spot[data-on]::before {
		inset: 0.25rem;
		border-color: var(--on-accent);
		background: linear-gradient(135deg, var(--accent-2), var(--accent-1));
		box-shadow: 0 0 0.75rem var(--accent-1);
	}
</style>
