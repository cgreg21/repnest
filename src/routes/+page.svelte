<script lang="ts">
	import Today from '#lib/components/Today.svelte';
	import { formatDay } from '#lib/i18n/day.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { go } from '#lib/shell.svelte.ts';
	import { profiles, today } from '#lib/state/profiles.svelte.ts';

	const profile = $derived(profiles.active);
	// Premier lancement : on construit d'abord le profil.
	$effect(() => {
		if (profiles.ready && !profiles.active) void go('/questionnaire');
	});
</script>

<svelte:head><title>{i18n.t.nav.today} · {i18n.t.app.name}</title></svelte:head>
{#if profile}
	<h1 class="mt-2">{i18n.t.home.hello(profile.name)}</h1>
	<p class="mt-1 text-muted first-letter:uppercase">{formatDay(today())}</p>
	<Today {profile} />
{/if}
