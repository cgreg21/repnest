<script lang="ts" module>
	import type { Component } from 'svelte';
	import type { Profile } from '#lib/engine/types.ts';

	/** Gardé une fois chargé : au retour, l'accueil est complet dès la première image. */
	let Today = $state.raw<Component<{ profile: Profile }>>();
</script>

<script lang="ts">
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { go } from '#lib/shell.svelte.ts';
	import { profiles } from '#lib/state/profiles.svelte.ts';

	const profile = $derived(profiles.active);
	/** Chargé seulement s'il y a un profil : le premier lancement reste léger. */
	$effect(() => {
		if (profile && !Today) void import('#lib/components/Today.svelte').then((file) => (Today = file.default));
	});
	// Premier lancement : on construit d'abord le profil.
	$effect(() => {
		if (profiles.ready && !profiles.active) void go('/questionnaire');
	});
</script>

<svelte:head><title>{i18n.t.nav.today} · {i18n.t.app.name}</title></svelte:head>
{#if profile && Today}
	<p class="text-muted">{i18n.t.home.hello(profile.name)}</p>
	<h1>{i18n.t.nav.today}</h1>
	<Today {profile} />
{/if}
