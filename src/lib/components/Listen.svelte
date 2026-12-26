<script lang="ts">
	import { onDestroy } from 'svelte';
	import { voiceText } from '#lib/i18n/voice.ts';
	import { voice } from '#lib/player/voice.svelte.ts';
	import Icon from './Icon.svelte';

	/** Lit un texte avec la voix du téléphone. Sans voix installée, le bouton n'existe pas. */
	let { lines }: { lines: string[] } = $props();
	const t = $derived(voiceText());
	onDestroy(() => voice.stop());
</script>

{#if voice.available}
	<button class="btn btn-quiet w-full" onclick={() => (voice.speaking ? voice.stop() : voice.say(lines))}>
		<Icon name={voice.speaking ? 'mute' : 'voice'} />{voice.speaking ? t.stop : t.listen}
	</button>
{/if}
