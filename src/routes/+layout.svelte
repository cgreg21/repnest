<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import Nav from '#lib/components/Nav.svelte';
	import LargeText from '#lib/components/LargeText.svelte';
	import PortraitOnly from '#lib/components/PortraitOnly.svelte';
	import PwaPrompt from '#lib/components/PwaPrompt.svelte';
	import { transition } from '#lib/motion.ts';
	import { applyTheme, settings } from '#lib/state/settings.svelte.ts';
	import { install } from '#lib/state/install.svelte.ts';
	import { profiles } from '#lib/state/profiles.svelte.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	/** Le questionnaire et la séance occupent tout l'écran, avec leurs propres boutons. */
	const focused = $derived(['/questionnaire', '/seance'].includes(page.route.id ?? ''));
	/** Rien ne recouvre la séance, et aucune mise à jour n'y est proposée. */
	const training = $derived(page.route.id === '/seance');

	onNavigate(transition);
	onMount(() => {
		void settings.load();
		void profiles.load();
		const media = matchMedia('(prefers-color-scheme: dark)');
		const onChange = () => applyTheme(settings.value.theme);
		media.addEventListener('change', onChange);
		const stop = install.listen();
		return () => {
			media.removeEventListener('change', onChange);
			stop();
		};
	});
</script>

<svelte:head><title>{i18n.t.app.name}</title></svelte:head>

{#if !focused}<Nav />{/if}
<main
	class="mx-auto max-w-md px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-32"
>
	{@render children()}
</main>
<PortraitOnly />
<LargeText />
<PwaPrompt quiet={training} />
