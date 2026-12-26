<script lang="ts">
	import Banner from '#lib/components/Banner.svelte';
	import { onMount } from 'svelte';
	import DataCard from '#lib/components/DataCard.svelte';
	import LanguageChoice from '#lib/components/LanguageChoice.svelte';
	import ProfileCard from '#lib/components/ProfileCard.svelte';
	import UnitsChoice from '#lib/components/UnitsChoice.svelte';
	import { accessoriesText } from '#lib/i18n/accessories.ts';
	import { dataText } from '#lib/i18n/data.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { sourcesText } from '#lib/i18n/sources.ts';
	import { PALETTES } from '#lib/palettes.ts';
	import { pathTo } from '#lib/path.ts';
	import { voice } from '#lib/player/voice.svelte.ts';
	import MuscleMap from '#lib/silhouette/MuscleMap.svelte';
	import { install, isIos } from '#lib/state/install.svelte.ts';
	import { profiles } from '#lib/state/profiles.svelte.ts';
	import { settings, type Display, type Theme } from '#lib/state/settings.svelte.ts';

	const t = $derived(profileText().settings);
	const more = $derived(dataText());
	const display = $derived(profileText().display);
	const DISPLAYS: Display[] = ['simple', 'avance'];
	const themes = $derived<[Theme, string][]>([
		['dark', t.themeDark],
		['light', t.themeLight],
		['auto', t.themeAuto]
	]);
	let persisted = $state<boolean | null>(null);
	let refused = $state(false);

	onMount(async () => {
		persisted = (await navigator.storage?.persisted?.()) ?? null;
	});

	async function persist() {
		persisted = await navigator.storage.persist();
		refused = !persisted;
	}
</script>

{#snippet option(key: 'voice' | 'contrast' | 'large', checked: boolean, text: string, disabled = false)}
	<label class="block py-4">
		<span class="flex items-center justify-between gap-4">
			{t[key]}
			<input type="checkbox" class="switch" {checked} {disabled} aria-describedby="{key}-texte" onchange={(event) => settings.set(key, event.currentTarget.checked)} />
		</span>
		<span class="mt-1 block pr-16 text-sm text-muted" id="{key}-texte">{text}</span>
	</label>
{/snippet}

<svelte:head><title>{t.title} · {i18n.t.app.name}</title></svelte:head>
<Banner scene="profil"><h1>{t.title}</h1></Banner>

<div class="mt-6">
	{#if profiles.active}
		{#key profiles.active.id}<ProfileCard profile={profiles.active} />{/key}
	{:else if profiles.ready}
		<a href={pathTo('/questionnaire')} class="btn btn-primary">{profileText().manage.create}</a>
	{/if}
</div>

<h2 class="mt-10">{t.heading}</h2>
<div class="card mt-3 divide-y divide-line px-5">
	<fieldset class="scroll-mt-4 py-5" id="affichage" aria-describedby="affichage-texte">
		<legend class="float-left mb-3 w-full font-semibold">{display.title}</legend>
		<div class="clear-both grid grid-cols-2 gap-2">
			{#each DISPLAYS as value (value)}
				<label class="tab">
					<input
						type="radio"
						name="display"
						class="sr-only"
						{value}
						checked={settings.value.display === value}
						onchange={() => settings.set('display', value)}
					/>
					{display.names[value]}
				</label>
			{/each}
		</div>
		<p class="mt-3 text-sm text-muted" id="affichage-texte" aria-live="polite">{display.texts[settings.value.display]}</p>
	</fieldset>
	<fieldset class="py-5" id="langue">
		<legend class="float-left mb-3 w-full font-semibold">{t.language}</legend>
		<div class="clear-both"><LanguageChoice /></div>
	</fieldset>
	<fieldset class="py-5">
		<legend class="float-left mb-3 w-full font-semibold">{t.theme}</legend>
		<div class="clear-both grid grid-cols-3 gap-2">
			{#each themes as [value, label] (value)}
				<label
					class="tab"
				>
					<input
						type="radio"
						name="theme"
						class="sr-only"
						{value}
						checked={settings.value.theme === value}
						onchange={() => settings.set('theme', value)}
					/>
					{label}
				</label>
			{/each}
		</div>
	</fieldset>
	<fieldset class="py-5">
		<legend class="float-left w-full font-semibold">{more.palette}</legend>
		<p class="clear-both text-sm text-muted">{more.paletteText}</p>
		<div class="mt-3">
			<div class="stage mb-3">
				<MuscleMap
					side="face"
					zoom="haut"
					sex={profiles.active?.sex}
					label={more.preview}
					highlight={{ primary: ['pectoraux', 'biceps'], secondary: ['deltoides', 'abdominaux'] }}
					class="mx-auto h-40"
				/>
			</div>
			<div class="colors grid gap-1">
				{#each PALETTES as value (value)}
					<label class="tab min-h-16 flex-col gap-1 px-0 text-xs">
						<input
							type="radio"
							name="palette"
							class="sr-only"
							{value}
							checked={settings.value.palette === value}
							onchange={() => settings.set('palette', value)}
						/>
						<span class="swatch" data-palette={value}></span>
						{more.palettes[value]}
					</label>
				{/each}
			</div>
		</div>
	</fieldset>
	<fieldset class="py-5" id="mesures">
		<legend class="float-left mb-3 w-full font-semibold">{t.units}</legend>
		<div class="clear-both"><UnitsChoice /></div>
	</fieldset>
	{#each ['sound', 'vibration'] as const as key (key)}
		<label class="flex min-h-14 items-center justify-between gap-4 py-2">
			{t[key]}
			<input
				type="checkbox"
				class="switch"
				checked={settings.value[key]}
				onchange={(event) => settings.set(key, event.currentTarget.checked)}
			/>
		</label>
	{/each}
	{@render option('voice', settings.value.voice && voice.available, voice.available ? t.voiceText : t.voiceNone, !voice.available)}
	{@render option('contrast', settings.contrast, t.contrastText)}
	{@render option('large', settings.value.large, t.largeText)}
	<section class="scroll-mt-4 py-5" id="donnees">
		<h2>{t.data}</h2>
		<p class="mt-1 text-muted">{more.dataLocal}</p>
		{#if persisted !== null}
			<p class="mt-2">{persisted ? more.persisted : more.notPersisted}</p>
		{/if}
		{#if persisted === false}
			<button class="btn btn-quiet mt-3" onclick={persist}>{more.persist}</button>
		{/if}
		{#if refused}<p role="status" class="mt-2">{more.persistRefused}</p>{/if}
		<div class="mt-5"><DataCard /></div>
	</section>
	<section class="py-5">
		<h2>{profileText().install.title}</h2>
		{#if install.installed}
			<p class="mt-1 text-muted">{profileText().install.done}</p>
		{:else}
			<p class="mt-1 text-muted">{profileText().install.why}</p>
			{#if install.canPrompt}
				<button class="btn btn-primary mt-3" onclick={() => install.prompt()}>
					{profileText().install.button}
				</button>
			{:else}
				<p class="mt-2">{isIos ? profileText().install.ios : profileText().install.android}</p>
			{/if}
		{/if}
	</section>
	<section class="py-5">
		<h2>{accessoriesText().title}</h2>
		<p class="mt-1 text-muted">{accessoriesText().intro}</p>
		<a href={pathTo('/accessoires')} class="btn btn-quiet mt-3">{accessoriesText().open}</a>
	</section>
	<section class="py-5">
		<h2>{sourcesText().title}</h2>
		<p class="mt-1 text-muted">{sourcesText().intro}</p>
		<a href={pathTo('/profil/sources')} class="btn btn-quiet mt-3">{sourcesText().open}</a>
	</section>
	<section class="py-5">
		<h2>{profileText().medical.title}</h2>
		<p class="mt-1 text-muted">{profileText().medical.text}</p>
	</section>
</div>

<style>
	/* Autant de couleurs par ligne que le nom le plus long le permet. */
	.colors {
		grid-template-columns: repeat(auto-fill, minmax(4rem, 1fr));
	}
</style>
