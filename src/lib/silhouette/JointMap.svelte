<script lang="ts">
	import { isPaired, type Condition, type Health, type Joint, type Side } from '../engine/types.ts';
	import { jointSpots } from './map.ts';
	import MuscleMap from './MuscleMap.svelte';
	import type { Sex } from './types.ts';

	interface Props {
		label: string;
		selected: readonly Condition[];
		sex?: Sex;
		sides: Health['sides'];
		/** Lettres posées de chaque côté du dessin. */
		marks: Record<Side, string>;
		/** Un point touché. Les cases de la page font la même chose au clavier et au lecteur d'écran. */
		onpick: (joint: Joint, side: Side | undefined) => void;
	}
	let { label, selected, sex = 'neutre', sides, marks, onpick }: Props = $props();
	const spots = $derived(jointSpots(sex));
	const isOn = (joint: Joint, side: Side | undefined) => {
		const known = isPaired(joint) ? sides?.[joint] : undefined;
		return selected.includes(joint) && (!known || known === side);
	};
</script>

<div class="relative">
	<MuscleMap side="dos" {sex} {label} />
	{#each spots as spot, i (i)}
		<button
			type="button"
			tabindex="-1"
			aria-hidden="true"
			data-joint={spot.joint}
			data-side={spot.side}
			onclick={() => onpick(spot.joint, spot.side)}
			class="spot"
			data-on={isOn(spot.joint, spot.side) ? '' : undefined}
			style:left="{spot.left}%"
			style:top="{spot.top}%"
		></button>
	{/each}
	<p aria-hidden="true" class="pointer-events-none absolute inset-x-1 bottom-0 flex justify-between text-xs text-muted"><span>{marks.gauche}</span><span>{marks.droite}</span></p>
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
