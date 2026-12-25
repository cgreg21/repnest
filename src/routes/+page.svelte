<script lang="ts">
	import Banner from '#lib/components/Banner.svelte';
	import Today from '#lib/components/Today.svelte';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { go } from '#lib/shell.svelte.ts';
	import { profiles } from '#lib/state/profiles.svelte.ts';

	const profile = $derived(profiles.active);
	// Premier lancement : on construit d'abord le profil.
	$effect(() => {
		if (profiles.ready && !profiles.active) void go('/questionnaire');
	});
</script>

<svelte:head><title>{i18n.t.nav.today} · {i18n.t.app.name}</title></svelte:head>
{#if profile}
	<Banner scene="accueil">
		<p class="text-muted">{i18n.t.home.hello(profile.name)}</p>
		<h1>{i18n.t.nav.today}</h1>
	</Banner>
	<Today {profile} />
{/if}
