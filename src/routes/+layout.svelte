<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import AppBar from '#lib/components/AppBar.svelte';
	import Nav from '#lib/components/Nav.svelte';
	import LargeText from '#lib/components/LargeText.svelte';
	import PortraitOnly from '#lib/components/PortraitOnly.svelte';
	import PwaPrompt from '#lib/components/PwaPrompt.svelte';
	import { transition } from '#lib/motion.ts';
	import { dragSheets } from '#lib/sheet.ts';
	import { manageBack, shell } from '#lib/shell.svelte.ts';
	import { FULL } from '#lib/stack.ts';
	import { applyTheme, settings } from '#lib/state/settings.svelte.ts';
	import { install } from '#lib/state/install.svelte.ts';
	import { profiles } from '#lib/state/profiles.svelte.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	/** Le questionnaire et la séance occupent tout l'écran, avec leurs propres boutons. */
	const focused = $derived(FULL.includes(page.route.id ?? ''));
	/** Rien ne recouvre la séance, et aucune mise à jour n'y est proposée. */
	const training = $derived(page.route.id === '/seance');

	manageBack();
	onNavigate((navigation) => transition(navigation, navigation.to !== null && shell.returnsTo(navigation.to.url), shell.instant));
	onMount(() => {
		void settings.load();
		void profiles.load();
		const media = ['(prefers-color-scheme: dark)', '(prefers-contrast: more)'].map((query) => matchMedia(query));
		const onChange = () => applyTheme();
		for (const item of media) item.addEventListener('change', onChange);
		const stop = install.listen();
		const release = dragSheets();
		return () => {
			for (const item of media) item.removeEventListener('change', onChange);
			stop();
			release();
		};
	});
</script>

<svelte:head><title>{i18n.t.app.name}</title></svelte:head>

{#if !focused}<AppBar /><Nav />{/if}
<main
	class={['mx-auto max-w-md px-4 pb-[calc(var(--spacing)*32+env(safe-area-inset-bottom))]', focused ? 'pt-[max(1.5rem,env(safe-area-inset-top))]' : 'page pt-[calc(4rem+env(safe-area-inset-top))]']}
>
	{@render children()}
</main>
<div role="status">{#if shell.leaving}<p class="snack">{i18n.t.leave}</p>{/if}</div>
<PortraitOnly />
<LargeText />
<PwaPrompt quiet={training} />
