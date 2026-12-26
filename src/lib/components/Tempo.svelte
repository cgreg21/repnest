<script lang="ts">
	import type { Pace } from '#lib/engine/tempo.ts';
	import { programText } from '#lib/i18n/program.ts';

	interface Props {
		pace: Pace;
		/** Temps en cours dans le dessin animé. */
		step?: number;
		/** Rappelle ce que « retiens » veut dire. */
		hint?: boolean;
	}
	let { pace, step, hint = false }: Props = $props();
	const t = $derived(programText().pace);
</script>

{#if pace.kind === 'tempo'}
	<dl class="flex flex-wrap gap-1.5 text-center text-sm" data-tempo>
		{#each pace.steps as { phase, time }, i (i)}
			<div class={['beat', { on: step === i }]} style:--time="{time}s">
				<dt class="inline">{t.phases[phase]}</dt>
				<dd class="inline font-semibold">{t.seconds(time)}</dd>
			</div>
		{/each}
	</dl>
	{#if hint}<p class="mt-2 text-sm text-muted">{t.hint}</p>{/if}
{:else}
	<p class="text-sm" data-tempo>{t[pace.kind]}</p>
{/if}

<style>
	.beat {
		position: relative;
		overflow: hidden;
		flex: 1 1 5rem;
		padding: 0.25rem 0.25rem 0.4rem;
		border: 1px solid var(--line);
		border-radius: 0.6rem;
	}
	.on {
		border-color: var(--mark);
	}
	/* La barre se remplit pendant ce temps de la répétition. */
	.beat::after {
		position: absolute;
		inset: auto 0 0;
		height: 0.25rem;
		background: var(--mark);
		content: '';
		transform: scaleX(0);
		transform-origin: left;
	}
	.on::after {
		animation: fill var(--time) linear forwards;
	}
	@keyframes fill {
		to {
			transform: scaleX(1);
		}
	}
</style>
