<script lang="ts">
	import Banner from '#lib/components/Banner.svelte';
	import HealthSummary from '#lib/components/HealthSummary.svelte';
	import { core as catalog, findExercise } from '#lib/data/catalog.ts';
	import { assess } from '#lib/engine/assess.ts';
	import { MINI_MINUTES, MINI_PLACES, isSession, miniSession, type MiniMinutes, type MiniPlace } from '#lib/engine/mini.ts';
	import { exerciseText } from '#lib/i18n/catalog.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { dailyText } from '#lib/i18n/daily.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { programText } from '#lib/i18n/program.ts';
	import { sideText } from '#lib/i18n/side.ts';
	import { contextFor } from '#lib/engine/player.ts';
	import { pathTo } from '#lib/path.ts';
	import { go } from '#lib/shell.svelte.ts';
	import { unlock } from '#lib/player/cues.ts';
	import Thumb from '#lib/silhouette/Thumb.svelte';
	import { player } from '#lib/state/player.svelte.ts';
	import { current } from '#lib/state/run.svelte.ts';
	import { profiles, today } from '#lib/state/profiles.svelte.ts';
	import { plan } from '#lib/state/program.svelte.ts';

	const all = $derived(dailyText());
	const t = $derived(all.daily);
	const now = today();
	const profile = $derived(profiles.active);
	const blocked = $derived(profile ? assess(profile, now).blocks.length > 0 : false);
	const ready = $derived(profile && plan.ready(profile) && current.ready(profile));
	$effect(() => {
		if (!profile) return;
		void plan.load(profile);
		void current.load(profile);
	});

	let place = $derived<MiniPlace>(
		profile?.places.includes('travail') && !profile.places.includes('maison') ? 'travail' : 'maison'
	);
	let minutes = $state<MiniMinutes>(5);
	let attempt = $state(0);
	/** Sans les séances guidées ou composées, qui se choisissent à part. */
	const minis = $derived(current.minis.filter((item) => !isSession(item)));
	const mini = $derived(
		profile && ready && !blocked
			? miniSession(profile, catalog, {
					place, minutes, attempt, day: now, seed: Math.floor(profile.createdAt) | 0, recent: minis, sessions: plan.sessions
				})
			: undefined
	);
	const rows = $derived(mini?.items.map((item) => ({ item, exercise: findExercise(item.exerciseId)! })) ?? []);
	const doneToday = $derived(minis.some((item) => item.date === now));
	const start = async () => {
		if (!profile || !mini) return;
		unlock();
		await player.startMini(profile, mini, contextFor(profile, now, findExercise));
		await go('/seance');
	};
</script>

<svelte:head><title>{t.title} · {i18n.t.app.name}</title></svelte:head>
<Banner scene="mini"><h1 data-morph="/mini">{t.title}</h1></Banner>
{#if profile && blocked}
	<div class="mt-6 space-y-4"><HealthSummary person={profile} link /></div>
{:else if profile && ready}
	<p class="mt-2 text-muted">{doneToday ? t.done : t.text}</p>
	{#if current.run}
		<div class="card mt-5 border-mark p-5">
			<p>{all.idle.busy}</p>
			<a href={pathTo('/seance')} class="btn btn-primary mt-4">{all.idle.resume}</a>
		</div>
	{/if}
	<div class="mt-5 grid gap-5">
		<fieldset>
			<legend class="mb-2 font-semibold">{t.place}</legend>
			<div class="grid grid-cols-2 gap-2">
				{#each MINI_PLACES as value (value)}
					<label class="tab"><input type="radio" name="place" class="sr-only" {value} bind:group={place} />{t.places[value].name}</label>
				{/each}
			</div>
		</fieldset>
		<fieldset>
			<legend class="mb-2 font-semibold">{t.time}</legend>
			<div class="grid grid-cols-3 gap-2">
				{#each MINI_MINUTES as value (value)}
					<label class="tab"><input type="radio" name="minutes" class="sr-only" {value} bind:group={minutes} />{t.minutes(value)}</label>
				{/each}
			</div>
		</fieldset>
	</div>
	<p class="mt-3 text-sm text-muted">{t.places[place].text}</p>
	{#if mini}
		<ul class="mt-4 grid gap-3" aria-label={t.listLabel}>
			{#each rows as { item, exercise } (exercise.id)}
				<li>
					<a href={pathTo(`/exercices/${exercise.id}`)} class="card flex min-h-20 items-center overflow-hidden">
						<span class="thumb w-20" data-morph={exercise.id}>
							<Thumb illustration={exercise.illustration} sex={profile.sex} highlight={{ primary: exercise.primary, secondary: exercise.secondary }} />
						</span>
						<span class="min-w-0 flex-1 px-4 py-2">
							<strong class="block leading-snug">{exerciseText(exercise.id).name}</strong>
							<span class="text-sm text-mark">{programText().set.line(item)}{` ${sideText(exercise, profile, now)}`}</span>
						</span>
					</a>
				</li>
			{/each}
		</ul>
		<div class="mt-5 flex flex-wrap gap-2">
			{#if !current.run}<button class="btn btn-primary min-h-14 flex-1" onclick={start}>{t.start}</button>{/if}
			<button class="btn btn-quiet min-h-14" onclick={() => attempt++}>{t.other}</button>
		</div>
	{:else}<p class="mt-5">{t.none}</p>{/if}
	{#if place === 'travail'}<p class="mt-6 text-sm text-muted">{t.why}</p>{/if}
{:else if profiles.ready && !profile}
	<a href={pathTo('/questionnaire')} class="btn btn-primary mt-6">{profileText().manage.create}</a>
{/if}
