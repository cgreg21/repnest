<script lang="ts">
	import { goto } from '$app/navigation';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { pathTo } from '#lib/path.ts';
	import { profiles } from '#lib/state/profiles.svelte.ts';

	const profile = $derived(profiles.active);
	/** Chargé seulement s'il y a un profil : le premier lancement reste léger. */
	const content = $derived(profile && import('#lib/components/Today.svelte'));
	// Premier lancement : on construit d'abord le profil.
	$effect(() => {
		if (profiles.ready && !profiles.active) void goto(pathTo('/questionnaire'), { replaceState: true });
	});
</script>

<svelte:head><title>{i18n.t.nav.today} · {i18n.t.app.name}</title></svelte:head>
{#if profile && content}
	<p class="text-muted">{i18n.t.home.hello(profile.name)}</p>
	<h1>{i18n.t.nav.today}</h1>
	{#await content then { default: Today }}<Today {profile} />{/await}
{/if}
