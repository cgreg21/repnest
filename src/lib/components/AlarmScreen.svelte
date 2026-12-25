<script lang="ts">
	import type { Alarm } from '#lib/engine/pain.ts';
	import { playerText } from '#lib/i18n/player.ts';
	import { onBack } from '#lib/shell.svelte.ts';

	/** Écran d'urgence : rien d'autre à l'écran que ce qu'il faut faire. */
	let { alarm, onclose, onmistake }: { alarm: Alarm | 'grossesse'; onclose: () => void; onmistake: () => void } = $props();
	const t = $derived(playerText().alarm);
	// Même effet que « Fermer » : la séance arrêtée ne doit pas rester en cours.
	onBack(() => onclose);
	const pregnancy = $derived(alarm === 'grossesse');
</script>

<div role="alert">
	<h1 class="mt-4 text-danger">{pregnancy ? t.pregnancyTitle : t.title}</h1>
	{#if pregnancy}
		<ul class="mt-4 list-disc space-y-1 pl-5">{#each t.pregnancySigns as sign (sign)}<li>{sign}</li>{/each}</ul>
	{/if}
	<ol class="mt-4 list-decimal space-y-2 pl-6 text-lg">
		{#each pregnancy ? t.pregnancySteps : t.steps as step (step)}<li>{step}</li>{/each}
	</ol>
</div>
<div class="mt-6 grid gap-3">
	<a href="tel:15" class="btn min-h-20 bg-danger text-xl! text-on-danger">{t.call15}</a>
	<a href="tel:112" class="btn min-h-20 border-2 border-danger text-xl! text-danger">{t.call112}</a>
</div>
<p class="mt-3"><a href="sms:114" class="underline underline-offset-4">{t.text114}</a></p>
<p class="card mt-8 p-4">{t.blocked}</p>
<div class="mt-4 flex flex-wrap gap-2">
	<button class="btn btn-quiet" onclick={onclose}>{t.close}</button>
	<button class="btn btn-quiet" onclick={onmistake}>{t.mistake}</button>
</div>
