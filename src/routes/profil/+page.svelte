<script lang="ts">
	import { onMount } from 'svelte';
	import DataCard from '#lib/components/DataCard.svelte';
	import ProfileCard from '#lib/components/ProfileCard.svelte';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { pathTo } from '#lib/path.ts';
	import { install, isIos } from '#lib/state/install.svelte.ts';
	import { profiles } from '#lib/state/profiles.svelte.ts';
	import { settings, type Theme } from '#lib/state/settings.svelte.ts';

	const t = $derived(i18n.t.settings);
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

<svelte:head><title>{t.title} · {i18n.t.app.name}</title></svelte:head>
<h1>{t.title}</h1>

<div class="mt-6">
	{#if profiles.active}
		{#key profiles.active.id}<ProfileCard profile={profiles.active} />{/key}
	{:else if profiles.ready}
		<a href={pathTo('/questionnaire')} class="btn btn-primary">{i18n.t.profile.manage.create}</a>
	{/if}
</div>

<h2 class="mt-10">{t.heading}</h2>
<div class="card mt-3 divide-y divide-line px-5">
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
	<section class="scroll-mt-4 py-5" id="donnees">
		<h2>{t.data}</h2>
		<p class="mt-1 text-muted">{t.dataLocal}</p>
		{#if persisted !== null}
			<p class="mt-2">{persisted ? t.persisted : t.notPersisted}</p>
		{/if}
		{#if persisted === false}
			<button class="btn btn-quiet mt-3" onclick={persist}>{t.persist}</button>
		{/if}
		{#if refused}<p role="status" class="mt-2">{t.persistRefused}</p>{/if}
		<div class="mt-5"><DataCard /></div>
	</section>
	<section class="py-5">
		<h2>{i18n.t.install.title}</h2>
		{#if install.installed}
			<p class="mt-1 text-muted">{i18n.t.install.done}</p>
		{:else}
			<p class="mt-1 text-muted">{i18n.t.install.why}</p>
			{#if install.canPrompt}
				<button class="btn btn-primary mt-3" onclick={() => install.prompt()}>
					{i18n.t.install.button}
				</button>
			{:else}
				<p class="mt-2">{isIos ? i18n.t.install.ios : i18n.t.install.android}</p>
			{/if}
		{/if}
	</section>
	<section class="py-5">
		<h2>{i18n.t.medical.title}</h2>
		<p class="mt-1 text-muted">{i18n.t.medical.text}</p>
	</section>
</div>
