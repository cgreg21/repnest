<script lang="ts">
	import { FILLING_IDS, VOLUMES, weightOf, type Filling } from '#lib/data/accessories.ts';
	import { accessoriesText } from '#lib/i18n/accessories.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { units } from '#lib/state/units.svelte.ts';

	/** Poids d'un récipient plein, selon ce qu'on met dedans. */
	const t = $derived(accessoriesText());
	const id = $props.id();
	let filling = $state<Filling>('eau');
</script>

<section class="card p-5">
	<h2>{t.weigh}</h2>
	<p class="mt-1 text-sm text-muted">{t.weighText}</p>
	<fieldset class="mt-3">
		<legend class="sr-only">{t.filling}</legend>
		<div class="grid grid-cols-3 gap-2">
			{#each FILLING_IDS as value (value)}
				<label class="tab text-center"><input type="radio" name="{id}-contenu" class="sr-only" {value} bind:group={filling} />{t.fillings[value]}</label>
			{/each}
		</div>
	</fieldset>
	<dl class="mt-3 divide-y divide-line" aria-live="polite">
		{#each VOLUMES as litres (litres)}
			<div class="flex justify-between gap-3 py-2">
				<dt>{t.litres(String(litres).replace('.', i18n.t.decimal))}</dt>
				<dd class="font-semibold">{units.load(weightOf(litres, filling))}</dd>
			</div>
		{/each}
	</dl>
</section>
