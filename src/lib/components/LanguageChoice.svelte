<script lang="ts">
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { LANGUAGES, LOCALES } from '#lib/languages.ts';
	import { settings } from '#lib/state/settings.svelte.ts';

	/** Sans « Auto », la langue affichée est déjà cochée : au premier lancement, un seul choix à faire. */
	let { auto = true }: { auto?: boolean } = $props();
	const checked = $derived(auto ? settings.value.language : i18n.locale);
</script>

<div class={['grid gap-2', auto ? 'grid-cols-2' : 'grid-cols-3']}>
	{#each auto ? (['auto', ...LOCALES] as const) : LOCALES as value (value)}
		<label class="tab" lang={value === 'auto' ? undefined : value}>
			<input type="radio" name="language" class="sr-only" {value} checked={checked === value} onchange={() => settings.set('language', value)} />
			{value === 'auto' ? profileText().settings.languageAuto : LANGUAGES[value]}
		</label>
	{/each}
</div>
