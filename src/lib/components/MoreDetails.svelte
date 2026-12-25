<script lang="ts">
	import { profileText } from '#lib/i18n/profile.ts';
	import { pathTo } from '#lib/path.ts';
	import { settings } from '#lib/state/settings.svelte.ts';

	/** En affichage simple : dit ce que cette page cache, et où l'activer. */
	let { text }: { text: string } = $props();
</script>

{#if !settings.advanced}
	<p class="mt-8 text-sm text-muted">
		{text}
		<a href={pathTo('/profil#affichage')} class="flex min-h-12 w-fit items-center text-mark underline underline-offset-4">{profileText().display.change}</a>
	</p>
{/if}
