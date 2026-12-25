<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import BackLink from '#lib/components/BackLink.svelte';
	import HealthSummary from '#lib/components/HealthSummary.svelte';
	import { catalog, findExercise } from '#lib/data/catalog.ts';
	import { flows } from '#lib/data/flows.ts';
	import { assess } from '#lib/engine/assess.ts';
	import { flowsFor, type FlowMinutes } from '#lib/engine/flow.ts';
	import { catalogText, exerciseText } from '#lib/i18n/catalog.ts';
	import { dailyText } from '#lib/i18n/daily.ts';
	import { flowsText } from '#lib/i18n/flows.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { programText } from '#lib/i18n/program.ts';
	import { pathTo } from '#lib/path.ts';
	import { unlock } from '#lib/player/cues.ts';
	import Thumb from '#lib/silhouette/Thumb.svelte';
	import { player } from '#lib/state/player.svelte.ts';
	import { profiles, today } from '#lib/state/profiles.svelte.ts';
	import { current } from '#lib/state/run.svelte.ts';

	const t = $derived(flowsText());
	const now = today();
	const profile = $derived(profiles.active);
	const blocked = $derived(profile ? assess(profile, now).blocks.length > 0 : false);
	$effect(() => {
		if (profile) void current.load(profile);
	});
	const ready = $derived(profile && current.ready(profile));
	const choice = $derived(profile && !blocked ? flowsFor(profile, catalog, now).find(({ id }) => id === page.params.id) : undefined);
	const text = $derived(choice && t.names[choice.id]);

	let wanted = $state<FlowMinutes>(20);
	/** La durée voulue, sinon la plus longue possible. */
	const flow = $derived(choice && (choice.versions.find(({ minutes }) => minutes === wanted) ?? choice.versions.at(-1)));
	const rows = $derived(flow?.items.map((item) => ({ item, exercise: findExercise(item.exerciseId)! })) ?? []);
	const needs = $derived.by(() => {
		const wheelchair = profile?.health.conditions.includes('fauteuil');
		const names = catalogText();
		return [...new Set(rows.flatMap(({ exercise }) => exercise.props))].map((item) => (item === 'chaise' && wheelchair ? names.wheelchair : names.props[item]));
	});
	const start = async () => {
		if (!profile || !choice || !flow) return;
		unlock();
		await player.startMini(profile, { place: 'maison', minutes: flow.minutes, items: flow.items, flow: choice.id }, { find: findExercise, logs: [], longest: 60 });
		await goto(pathTo('/seance'));
	};
</script>

<svelte:head><title>{text?.name ?? t.title} · {i18n.t.app.name}</title></svelte:head>
<BackLink href={pathTo('/yoga')} label={t.back} />

{#if profile && blocked}
	<h1 class="mt-2">{t.title}</h1>
	<div class="mt-6 space-y-4"><HealthSummary person={profile} link /></div>
{:else if profile && choice && flow && text}
	<header class="card hero mt-3 p-5" data-morph={choice.id}>
		<h1>{text.name}</h1>
		<p class="mt-2 text-muted">{text.text}</p>
		<p class="mt-3 flex flex-wrap gap-2">
			{#each flows[choice.id].positions as item (item)}<span class="chip">{t.positions[item]}</span>{/each}
			<span class="chip">{t.poses(flow.items.length)}</span>
		</p>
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
			{#each t.howText as line (line)}<li>{line}</li>{/each}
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
						<span class="text-sm text-mark">{programText().set.line(item)}{exercise.unilateral ? ` ${programText().set.perSide}` : ''}</span>
					</span>
				</a>
			</li>
		{/each}
	</ol>
{:else if profile}
	<h1 class="mt-2">{t.title}</h1>
	<p class="mt-4">{t.unknown}</p>
{:else if profiles.ready}
	<h1 class="mt-2">{t.title}</h1>
	<a href={pathTo('/questionnaire')} class="btn btn-primary mt-6">{profileText().manage.create}</a>
{/if}
