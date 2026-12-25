<script lang="ts">
	import type { Reason } from '#lib/engine/health.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';

	/** Explique pourquoi un exercice est écarté ou doit être adapté. */
	let { reasons }: { reasons: Reason[] } = $props();
	const t = $derived(i18n.t.profile);
	const origin = (reason: Reason) =>
		reason.from === 'age' || reason.from === 'limite' ? undefined : t.conditions[reason.from];
	const text = (reason: Reason) =>
		reason.text ??
		(reason.from === 'age' && reason.status === 'interdit'
			? t.catalog.young
			: t.notes[reason.note ?? 'pas-pour-toi']);
</script>

<ul class="space-y-1">
	{#each reasons as reason, i (i)}
		<li>
			{#if origin(reason)}<strong class="text-mark">{origin(reason)} :</strong>{/if}
			{text(reason)}
		</li>
	{/each}
</ul>
