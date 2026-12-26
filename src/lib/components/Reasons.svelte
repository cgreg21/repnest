<script lang="ts">
	import type { Reason } from '#lib/engine/health.ts';
	import { catalogText } from '#lib/i18n/catalog.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { profileText } from '#lib/i18n/profile.ts';

	/** Explique pourquoi un exercice est écarté ou doit être adapté. */
	let { reasons }: { reasons: Reason[] } = $props();
	const t = $derived(profileText());
	const origin = (reason: Reason) =>
		reason.from === 'age' || reason.from === 'limite' ? undefined : t.conditions[reason.from];
	const text = (reason: Reason) =>
		// « Pas avant l'âge » vaut pour les plus jeunes ; les règles des 65 ans ont leur propre consigne.
		reason.from === 'age' && reason.note === 'pas-pour-toi' ? t.catalog.young : catalogText().notes[reason.note];
</script>

<ul class="space-y-1">
	{#each reasons as reason, i (i)}
		<li>
			{#if origin(reason)}<strong class="text-mark">{origin(reason)}{i18n.t.colon}</strong>{/if}
			{text(reason)}
		</li>
	{/each}
</ul>
