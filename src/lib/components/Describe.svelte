<script lang="ts">
	import type { Exercise } from '#lib/data/types.ts';
	import { describeText } from '#lib/i18n/describe.ts';
	import { describe } from '#lib/silhouette/describe.ts';
	import { units } from '#lib/state/units.svelte.ts';
	import { inchesOf } from '#lib/units.ts';

	/** Le dessin, raconté : positions du corps au départ et à l'arrivée. */
	let { exercise }: { exercise: Exercise } = $props();
	const t = $derived(describeText());
	const length = $derived((centimeters: number) =>
		units.system === 'imperial' ? t.inches(Math.max(2, Math.round(inchesOf(centimeters)))) : t.centimeters(Math.round(centimeters / 5) * 5)
	);
	const parts = $derived(describe(exercise, t, length));
</script>

<details class="card p-4">
	<summary class="cursor-pointer font-semibold">{t.title}</summary>
	<dl class="mt-3 space-y-3">
		{#each parts as part (part.title)}
			<div>
				<dt class="font-semibold text-mark">{part.title}</dt>
				<dd class="mt-1">{part.text}</dd>
			</div>
		{/each}
	</dl>
</details>
