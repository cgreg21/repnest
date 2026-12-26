<script lang="ts">
	import { page } from '$app/state';
	import ExerciseList from '#lib/components/ExerciseList.svelte';
	import HealthSummary from '#lib/components/HealthSummary.svelte';
	import { catalog } from '#lib/data/catalog.ts';
	import { assess } from '#lib/engine/assess.ts';
	import { CUSTOM_ITEMS } from '#lib/engine/custom.ts';
	import { safeExercises } from '#lib/engine/health.ts';
	import { isAvailable } from '#lib/engine/select.ts';
	import { catalogText } from '#lib/i18n/catalog.ts';
	import { customText } from '#lib/i18n/custom.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { pathTo } from '#lib/path.ts';
	import { customs } from '#lib/state/customs.svelte.ts';
	import { isKind, KINDS, type Kind } from '#lib/state/filters.svelte.ts';
	import { profiles, today } from '#lib/state/profiles.svelte.ts';

	const t = $derived(customText());
	const names = $derived(catalogText());
	const profile = $derived(profiles.active);
	const blocked = $derived(profile ? assess(profile, today()).blocks.length > 0 : false);
	const ready = $derived(profile && customs.ready(profile));
	$effect(() => {
		if (profile) void customs.load(profile);
	});
	const custom = $derived(ready ? customs.find(page.params.id) : undefined);
	const picked = $derived(new Set(custom?.items.map(({ exerciseId }) => exerciseId)));
	const pool = $derived(
		profile ? safeExercises(catalog, profile, today()).flatMap(({ exercise }) => (isAvailable(exercise, profile) ? [exercise] : [])) : []
	);
	let kind = $state<Kind | ''>('');
	const shown = $derived(pool.filter((item) => !kind || isKind(item, kind)));
	const kinds = $derived(KINDS.filter((value) => pool.some((item) => isKind(item, value))));
	const full = $derived((custom?.items.length ?? 0) >= CUSTOM_ITEMS);
	const toggle = (exerciseId: string) => {
		if (!custom) return;
		const { id, items } = custom;
		if (picked.has(exerciseId)) customs.change(id, { items: items.filter((item) => item.exerciseId !== exerciseId) });
		else if (!full) customs.change(id, { items: [...items, { exerciseId }] });
	};
</script>

<svelte:head><title>{t.add} · {i18n.t.app.name}</title></svelte:head>
<h1 class="mt-2">{t.addTitle}</h1>
{#if profile && blocked}
	<div class="mt-6 space-y-4"><HealthSummary person={profile} link /></div>
{:else if profile && custom}
	<p class="mt-2 text-muted">{t.addLead}</p>
	<fieldset class="chips mt-5">
		<legend class="sr-only">{names.category}</legend>
		{#each ['', ...kinds] as const as value (value)}
			<label class="tab"><input type="radio" name="kind" class="sr-only" {value} bind:group={kind} />{value ? names.kinds[value] : names.all}</label>
		{/each}
	</fieldset>
	<div class="mt-4 pb-20"><ExerciseList items={shown} sex={profile.sex} {picked} {full} onpick={toggle} /></div>
	<!-- Toujours à portée du pouce, au-dessus des onglets. -->
	<div class="fixed inset-x-0 bottom-[calc(6.25rem+env(safe-area-inset-bottom))] z-5 mx-auto max-w-md px-4">
		<p class="sr-only" role="status">{t.exercises(picked.size)}</p>
		{#if full}<p class="card mb-2 p-3 text-center text-sm">{t.full(CUSTOM_ITEMS)}</p>{/if}
		<a href={pathTo(`/perso/${custom.id}`)} class="btn btn-primary min-h-14 w-full">{[t.ok, ...(picked.size ? [t.exercises(picked.size)] : [])].join(' · ')}</a>
	</div>
{:else if profile && ready}
	<p class="mt-4">{t.unknown}</p>
	<a href={pathTo('/perso')} class="btn btn-quiet mt-5">{t.title}</a>
{:else if profiles.ready && !profile}
	<a href={pathTo('/questionnaire')} class="btn btn-primary mt-6">{profileText().manage.create}</a>
{/if}
