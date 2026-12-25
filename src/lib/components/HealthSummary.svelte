<script lang="ts">
	import { assess } from '#lib/engine/assess.ts';
	import type { Profile } from '#lib/engine/types.ts';
	import { healthText } from '#lib/i18n/health.ts';
	import { pathTo } from '#lib/path.ts';
	import { today } from '#lib/state/profiles.svelte.ts';
	import { settings } from '#lib/state/settings.svelte.ts';

	interface Props {
		person: Pick<Profile, 'birth' | 'sex' | 'health'>;
		/** Lien vers les réponses santé quand un blocage peut être levé. */
		link?: boolean;
	}
	let { person, link = false }: Props = $props();
	const t = $derived(healthText());
	const result = $derived(assess(person, today()));
</script>

{#each result.blocks as block (block)}
	<div class="card border-danger p-5" role="note">
		<h2 class="text-danger">{t.blocks[block].title}</h2>
		<p class="mt-2">{t.blocks[block].text}</p>
	</div>
{/each}
{#if link && result.blocks.length > 0}
	<a href={pathTo('/questionnaire?partie=sante')} class="btn btn-primary">{t.summary.update}</a>
{/if}
{#if settings.advanced && result.blocks.length === 0}
	<dl class="card grid grid-cols-3 divide-x divide-line py-4 text-center">
		{#each [[t.summary.maxIntensity, t.summary.intensities[result.maxIntensity]], [t.summary.reserve, t.summary.reserveValue(result.minReserve)], [t.summary.loads, t.summary.loadValues[result.loads]]] as [term, value] (term)}
			<div class="flex min-w-0 flex-col-reverse justify-end gap-1 px-2">
				<dt class="text-sm text-muted">{term}</dt>
				<dd class="font-semibold">{value}</dd>
			</div>
		{/each}
	</dl>
{/if}
{#if result.advice.length > 0}
	<section class="card p-5">
		<h2>{t.summary.advice}</h2>
		<ul class="mt-3 list-disc space-y-2 pl-5 marker:text-mark">
			{#each result.advice as item (item)}<li>{t.advice[item]}</li>{/each}
		</ul>
	</section>
{/if}
