<script lang="ts">
	import type { Reason } from '#lib/engine/health.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { reasonText } from '#lib/i18n/reason.ts';

	/** Explique pourquoi un exercice est écarté ou doit être adapté. */
	let { reasons }: { reasons: Reason[] } = $props();
	const t = $derived(profileText());
	const origin = (reason: Reason) =>
		reason.from === 'age' || reason.from === 'limite' ? undefined : t.conditions[reason.from];
</script>

<ul class="space-y-1">
	{#each reasons as reason, i (i)}
		<li>
			{#if origin(reason)}<strong class="text-mark">{origin(reason)}{i18n.t.colon}</strong>{/if}
			{reasonText(reason)}
		</li>
	{/each}
</ul>
