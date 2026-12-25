<script lang="ts">
	import { onMount } from 'svelte';
	import { registerSW } from 'virtual:pwa-register';
	import { i18n } from '#lib/i18n/index.svelte.ts';

	/** Garde le message pour plus tard, par exemple pendant une séance. */
	let { quiet = false }: { quiet?: boolean } = $props();
	let needRefresh = $state(false);
	let offlineReady = $state(false);
	let update: ((reload?: boolean) => Promise<void>) | undefined;

	onMount(() => {
		update = registerSW({
			// Dès l'ouverture, sans attendre la fin du chargement : l'application est vite prête hors ligne.
			immediate: true,
			onNeedRefresh: () => (needRefresh = true),
			onOfflineReady: () => (offlineReady = true)
		});
	});
</script>

<div role="status" class="fixed inset-x-4 bottom-24 z-20 mx-auto max-w-md">
	{#if !quiet && (needRefresh || offlineReady)}
		<div class="toast card p-4 shadow-lg">
			<p>{needRefresh ? i18n.t.update.ready : i18n.t.offline.ready}</p>
			<div class="mt-3 flex gap-2">
				{#if needRefresh}
					<button class="btn btn-primary" onclick={() => update?.(true)}>
						{i18n.t.update.apply}
					</button>
					<button class="btn btn-quiet" onclick={() => (needRefresh = false)}>{i18n.t.update.later}</button>
				{:else}
					<button class="btn btn-primary" onclick={() => (offlineReady = false)}>
						{i18n.t.offline.ok}
					</button>
				{/if}
			</div>
		</div>
	{/if}
</div>
