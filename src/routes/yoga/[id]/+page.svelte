<script lang="ts">
	import { page } from '$app/state';
	import HealthSummary from '#lib/components/HealthSummary.svelte';
	import { catalog, findExercise } from '#lib/data/catalog.ts';
	import { FLOWS, flows, isEffortFlow } from '#lib/data/flows.ts';
	import { assess } from '#lib/engine/assess.ts';
	import { flowPlaces, flowsFor, positionsOf, type FlowMinutes } from '#lib/engine/flow.ts';
	import { suggestLoad } from '#lib/engine/load.ts';
	import { catalogText, exerciseText } from '#lib/i18n/catalog.ts';
	import { dailyText } from '#lib/i18n/daily.ts';
	import { flowsText } from '#lib/i18n/flows.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { programText } from '#lib/i18n/program.ts';
	import { sideText } from '#lib/i18n/side.ts';
	import { contextFor } from '#lib/engine/player.ts';
	import { pathTo } from '#lib/path.ts';
	import { go } from '#lib/shell.svelte.ts';
	import { unlock } from '#lib/player/cues.ts';
	import Thumb from '#lib/silhouette/Thumb.svelte';
	import { player } from '#lib/state/player.svelte.ts';
	import { flowView } from '#lib/state/flows.svelte.ts';
	import { profiles, today } from '#lib/state/profiles.svelte.ts';
	import { current } from '#lib/state/run.svelte.ts';
	import { units } from '#lib/state/units.svelte.ts';

	const t = $derived(flowsText());
	const now = today();
	const profile = $derived(profiles.active);
	const blocked = $derived(profile ? assess(profile, now).blocks.length > 0 : false);
	$effect(() => {
		if (profile) void current.load(profile);
	});
	const ready = $derived(profile && current.ready(profile));
	const id = $derived(FLOWS.find((one) => one === page.params.id));
	/** Musculation : à la maison ou en salle, les exercices changent. */
	const places = $derived(profile && id && flows[id].kind === 'muscu' ? flowPlaces(profile) : []);
	const place = $derived(flowView.place && places.includes(flowView.place) ? flowView.place : places.at(-1));
	const choice = $derived(profile && !blocked && id ? flowsFor(profile, catalog, now, place, id)[0] : undefined);
	const text = $derived(choice && t.names[choice.id]);

	let wanted = $state<FlowMinutes>(20);
	/** La durée voulue, sinon la plus longue possible. */
	const flow = $derived(choice && (choice.versions.find(({ minutes }) => minutes === wanted) ?? choice.versions.at(-1)));
	const rows = $derived(flow?.items.map((item) => ({ item, exercise: findExercise(item.exerciseId)! })) ?? []);
	/** Poids proposé pour commencer, sur les exercices qui en demandent un. */
	const loads = $derived(
		new Map(
			rows.flatMap(({ item, exercise }) => {
				const start = profile && suggestLoad(exercise, item, profile, now, units.system);
				return start ? [[exercise.id, programText().set.loadStart(start.hold, units.load(start.load))] as const] : [];
			})
		)
	);
	const needs = $derived.by(() => {
		const wheelchair = profile?.health.conditions.includes('fauteuil');
		const names = catalogText();
		return [...new Set(rows.flatMap(({ exercise }) => exercise.props))].map((item) => (item === 'chaise' && wheelchair ? names.wheelchair : names.props[item])).concat(
			[...new Set(rows.flatMap(({ exercise }) => exercise.equipment))].map((item) => profileText().equipment[item])
		);
	});
	const start = async () => {
		if (!profile || !choice || !flow) return;
		unlock();
		await player.startMini(profile, { place: 'maison', minutes: flow.minutes, items: flow.items, flow: choice.id }, contextFor(profile, now, findExercise));
		await go('/seance');
	};
</script>

<svelte:head><title>{text?.name ?? t.title} · {i18n.t.app.name}</title></svelte:head>

{#snippet where()}
	<fieldset class="mt-4">
		<legend class="mb-2 font-semibold">{t.where}</legend>
		<div class="grid grid-cols-2 gap-2">
			{#each places as value (value)}
				<label class="tab"><input type="radio" name="place" class="sr-only" {value} checked={value === place} onchange={() => (flowView.place = value)} />{t.places[value]}</label>
			{/each}
		</div>
	</fieldset>
{/snippet}

{#if profile && blocked}
	<h1 class="mt-2">{t.title}</h1>
	<div class="mt-6 space-y-4"><HealthSummary person={profile} link /></div>
{:else if profile && choice && flow && text}
	<header class="card hero mt-3 p-5" data-morph={choice.id}>
		<h1>{text.name}</h1>
		<p class="mt-2 text-muted">{text.text}</p>
		<p class="mt-3 flex flex-wrap gap-2">
			{#each positionsOf(choice, findExercise) as item (item)}<span class="chip">{t.positions[item]}</span>{/each}
			<span class="chip">{isEffortFlow(choice.id) ? t.exercises(flow.items.length) : t.poses(flow.items.length)}</span>
		</p>
		{#if places.length > 1}{@render where()}{/if}
		{#if choice.versions.length > 1}
			<fieldset class="mt-4">
				<legend class="mb-2 font-semibold">{t.time}</legend>
				<div class={['grid gap-2', choice.versions.length > 2 ? 'grid-cols-3' : 'grid-cols-2']}>
					{#each choice.versions as { minutes } (minutes)}
						<label class="tab">
							<input type="radio" name="minutes" class="sr-only" value={minutes} checked={minutes === flow.minutes} onchange={() => (wanted = minutes)} />{t.minutes([minutes])}
						</label>
					{/each}
				</div>
			</fieldset>
		{:else}<p class="mt-3">{t.minutes([flow.minutes])}</p>{/if}
		{#if ready && current.run}
			<p class="mt-4">{dailyText().idle.busy}</p>
			<a href={pathTo('/seance')} class="btn btn-primary mt-4 min-h-14 w-full">{dailyText().idle.resume}</a>
		{:else}
			<button class="btn btn-primary mt-4 min-h-14 w-full" disabled={!ready} onclick={start}>{t.start}</button>
		{/if}
	</header>

	{#if choice.replaced + choice.removed > 0}<p class="mt-4 text-sm text-mark">{t.adapted(choice.replaced, choice.removed)}</p>{/if}
	{#if needs.length}
		<h2 class="mt-5">{t.needs}</h2>
		<ul class="mt-2 list-disc pl-5 text-sm marker:text-mark">{#each needs as item (item)}<li>{item}</li>{/each}</ul>
	{/if}
	<details class="card mt-5 p-4">
		<summary class="cursor-pointer font-semibold">{t.how}</summary>
		<ul class="mt-3 list-disc space-y-2 pl-5 text-sm marker:text-mark">
			{#each flows[choice.id].kind === 'muscu' ? t.howMuscu : isEffortFlow(choice.id) ? t.howEffort : t.howText as line (line)}<li>{line}</li>{/each}
		</ul>
	</details>

	<ol class="mt-5 grid gap-3" aria-label={t.list}>
		{#each rows as { item, exercise } (exercise.id)}
			<li>
				<a href={pathTo(`/exercices/${exercise.id}`)} class="card flex min-h-20 items-center overflow-hidden">
					<span class="thumb w-20" data-morph={exercise.id}>
						<Thumb illustration={exercise.illustration} sex={profile.sex} highlight={{ primary: exercise.primary, secondary: exercise.secondary }} />
					</span>
					<span class="min-w-0 flex-1 px-4 py-2">
						<strong class="block leading-snug">{exerciseText(exercise.id).name}</strong>
						<span class="text-sm text-mark">{programText().set.line(item)}{` ${sideText(exercise, profile, now)}`}</span>
						{#if item.effort && loads.has(exercise.id)}<span class="mt-0.5 block text-sm text-muted">{loads.get(exercise.id)}</span>{/if}
					</span>
				</a>
			</li>
		{/each}
	</ol>
{:else if profile}
	{#if places.length > 1}{@render where()}{/if}
	<h1 class="mt-2">{t.title}</h1>
	<p class="mt-4">{t.unknown}</p>
{:else if profiles.ready}
	<h1 class="mt-2">{t.title}</h1>
	<a href={pathTo('/questionnaire')} class="btn btn-primary mt-6">{profileText().manage.create}</a>
{/if}
