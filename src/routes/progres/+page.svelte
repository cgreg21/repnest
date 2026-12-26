<script lang="ts">
	import Chart from '#lib/charts/Chart.svelte';
	import WeekDays from '#lib/components/WeekDays.svelte';
	import MoreDetails from '#lib/components/MoreDetails.svelte';
	import { findExercise } from '#lib/data/catalog.ts';
	import { addDays } from '#lib/engine/dates.ts';
	import { isSession } from '#lib/engine/mini.ts';
	import { curve, levelOf, monday, musclesSince, pointsOf, records, testTracks, tracks, weekly, weekReview, type Best, type PersonalBest } from '#lib/engine/stats.ts';
	import type { Day } from '#lib/engine/types.ts';
	import { activeDays } from '#lib/engine/week.ts';
	import { catalogText, exerciseText } from '#lib/i18n/catalog.ts';
	import { dataText } from '#lib/i18n/data.ts';
	import { formatDay } from '#lib/i18n/day.ts';
	import { homeText } from '#lib/i18n/home.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { programText } from '#lib/i18n/program.ts';
	import { progressText } from '#lib/i18n/progress.ts';
	import { pathTo } from '#lib/path.ts';
	import MuscleMap from '#lib/silhouette/MuscleMap.svelte';
	import Thumb from '#lib/silhouette/Thumb.svelte';
	import { profiles, today } from '#lib/state/profiles.svelte.ts';
	import { plan } from '#lib/state/program.svelte.ts';
	import { current } from '#lib/state/run.svelte.ts';
	import { settings } from '#lib/state/settings.svelte.ts';
	import { units } from '#lib/state/units.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const t = $derived(progressText());
	const now = today();
	const profile = $derived(profiles.active);
	const past = $derived(data.past);
	const ready = $derived(profile && past && plan.ready(profile) && current.ready(profile));

	const sessions = $derived([...(past ?? []), ...plan.sessions].filter((item) => item.done));
	const minis = $derived(current.minis);
	/** Les séances guidées et celles composées par la personne comptent avec les séances. */
	const full = $derived(minis.filter(isSession).length);
	const logs = $derived(plan.logs.filter((log) => findExercise(log.exerciseId)));
	const empty = $derived(sessions.length + minis.length + logs.length === 0);

	const review = $derived(weekReview(sessions, minis, now));
	const active = $derived(activeDays(sessions, [...minis, ...plan.logs]));
	const points = $derived(pointsOf(sessions, minis));
	const level = $derived(levelOf(points));
	const minutes = $derived(
		sessions.reduce((sum, item) => sum + (item.done!.minutes ?? item.minutes), 0) + minis.reduce((sum, item) => sum + item.minutes, 0)
	);
	const muscles = $derived(musclesSince(logs, minis, findExercise, addDays(now, -6)));
	const most = $derived(muscles.worked[0]?.sets ?? 1);
	const highlight = $derived({ primary: muscles.worked.map((item) => item.muscle), secondary: muscles.helped });

	let chosenRange = $state<13 | 26>(13);
	const range = $derived(settings.advanced ? chosenRange : 13);
	let measure = $state<'sets' | 'minutes'>('sets');
	const at = (day: Day) => Date.parse(day);
	const month = (day: Day) => formatDay(day, 'month');
	const weeks = $derived(
		weekly({ sessions, minis, logs }, findExercise, now, range).map((week, i, all) => ({
			...week,
			at: at(week.start),
			label: week.start === monday(now) ? t.thisWeek : t.weekOf(formatDay(week.start, 'day')),
			// Un repère au premier lundi de chaque mois, sans serrer les deux premiers.
			tick: i > 0 && month(week.start) !== month(all[i - 1]!.start) ? month(week.start) : undefined
		}))
	);

	const followed = $derived(tracks(logs).filter((track) => track.points.length >= 2));
	const keyOf = ({ exerciseId, unit }: { exerciseId: string; unit: string }) => `${exerciseId} ${unit}`;
	let chosen = $state<string>();
	const track = $derived(followed.find((item) => keyOf(item) === chosen) ?? followed[0]);
	const line = $derived.by(() => {
		const found = track && curve(track);
		if (found?.metric !== 'charge') return found;
		return { ...found, points: found.points.map((point) => ({ ...point, value: units.loadValue(point.value) })) };
	});
	/** Autant de colonnes que l'écran en montre avec leur date. */
	const RECENT = 4;
	const recent = $derived(line?.points.slice(-RECENT) ?? []);
	const from = $derived(addDays(monday(now), -7 * (range - 1)));
	const measured = $derived.by(() => {
		const inRange = line?.points.filter((point) => point.date >= from) ?? [];
		return inRange.length >= 2 ? inRange : (line?.points ?? []);
	});
	const lineFormat = (value: number) =>
		line?.metric === 'charge' ? `${t.number(value)} ${units.mass}` : track?.unit === 'secondes' ? programText().duration(value) : t.exercise.reps(value);

	const best = ({ amount, load }: Best, unit: PersonalBest['unit']) => t.best({ amount, ...(load ? { load: units.load(load) } : {}) }, unit, programText().duration);
	const won = $derived(records(logs));
	const tests = $derived(testTracks(logs));
	const signed = (value: number, unit: PersonalBest['unit']) =>
		`${value > 0 ? '+' : '−'} ${unit === 'reps' ? t.exercise.reps(Math.abs(value)) : programText().duration(Math.abs(value))}`;
</script>

<svelte:head><title>{i18n.t.nav.progress} · {i18n.t.app.name}</title></svelte:head>
<h1 class="mt-2">{i18n.t.nav.progress}</h1>
<p class="mt-1 text-muted">{t.review.span(formatDay(monday(now), 'day'), formatDay(addDays(monday(now), 6), 'day'))}</p>

{#snippet picture(id: string)}
	{const exercise = $derived(findExercise(id)!)}
	<span class="thumb w-16">
		<Thumb illustration={exercise.illustration} sex={profile?.sex} highlight={{ primary: exercise.primary, secondary: exercise.secondary }} />
	</span>
{/snippet}
{#snippet record(item: PersonalBest)}
	<li class="card flex min-h-20 items-center overflow-hidden">
		{@render picture(item.exerciseId)}
		<div class="min-w-0 flex-1 px-4 py-2">
			<strong class="block leading-snug">{exerciseText(item.exerciseId).name}</strong>
			<span class="block text-lg text-mark">{best(item.best, item.unit)}</span>
			<span class="block text-sm text-muted">{t.records.before(best(item.previous, item.unit))} · {formatDay(item.best.date, 'day')}</span>
		</div>
	</li>
{/snippet}

{#if ready && empty}
	<div class="card mt-6 p-5">
		<p>{t.empty}</p>
		<a href={pathTo('/')} class="btn btn-primary mt-4">{t.emptyAction}</a>
	</div>
{:else if ready}
	<section class="card hero mt-5 p-5">
		<h2>{t.thisWeek}</h2>
		<dl class="keep-cols mt-3 grid grid-cols-2 divide-x divide-line">
			<div class="flex flex-col-reverse justify-end pr-3">
				<dt class="text-sm text-muted">{t.review.done(review.sessions)}{#if review.minis}<span class="block">{t.review.minis(review.minis)}</span>{/if}</dt>
				<dd class="text-3xl font-bold text-mark">{review.sessions}</dd>
			</div>
			<div class="flex flex-col-reverse justify-end pl-4">
				<dt class="text-sm text-muted">{t.review.time}</dt>
				<dd class="text-3xl font-bold text-mark">{homeText().minutes(review.minutes)}</dd>
			</div>
		</dl>
		<WeekDays {now} {active} />
	</section>

	<section class="card mt-4 p-5">
		<h2>{t.exercise.title}</h2>
		{#if track && line}
			<label class="mt-3 block">
				<span class="sr-only">{t.exercise.choose}</span>
				<select class="field" value={keyOf(track)} onchange={(event) => (chosen = event.currentTarget.value)}>
					{#each followed as item (keyOf(item))}<option value={keyOf(item)}>{exerciseText(item.exerciseId).name}</option>{/each}
				</select>
			</label>
			{#key keyOf(track)}
				<Chart
					kind="colonnes"
					named
					title={t.exercise.recent(exerciseText(track.exerciseId).name)}
					head={t.date}
					format={lineFormat}
					points={recent.map(({ date, value }) => ({ at: at(date), value, label: formatDay(date), tick: formatDay(date, 'day') }))}
				/>
			{/key}
			<p class="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 border-t border-line pt-3 text-sm text-muted">
				{t.exercise.last}<strong class="text-lg text-mark">{best(track.points.at(-1)!, track.unit)}</strong>
			</p>
			<p class="text-sm text-muted">{t.exercise.since(lineFormat(line.points[0]!.value))}</p>
			{#if settings.advanced && line.points.length > RECENT}
				<h3 class="mt-5">{t.exercise.curve}</h3>
				{#key keyOf(track)}
					<Chart
						kind="courbe"
						title={t.exercise.chart(exerciseText(track.exerciseId).name)}
						head={t.date}
						format={lineFormat}
						points={measured.map(({ date, value }, i) => ({
							at: at(date), value, label: formatDay(date),
							tick: i === 0 || i === measured.length - 1 ? formatDay(date, 'day') : undefined
						}))}
					/>
				{/key}
			{/if}
		{:else}<p class="mt-2 text-muted">{t.exercise.none}</p>{/if}
	</section>

	<section class="card mt-4 p-5">
		<div class="flex items-baseline justify-between gap-3">
			<h2 class="text-xl">{t.level(level.level)}</h2>
			<p class="text-sm text-muted">{t.points(points, level.to)}</p>
		</div>
		<div class="steps mt-3" aria-hidden="true">
			{#each Array.from({ length: 10 }, (_, i) => i) as i (i)}
				<i data-part style:--fill={Math.min(1, Math.max(0, ((points - level.from) / (level.to - level.from)) * 10 - i))}></i>
			{/each}
		</div>
		<p class="mt-3 text-sm text-muted">{t.levelText}</p>
		<dl class="mt-4 grid grid-cols-3 divide-x divide-line border-t border-line pt-4 text-center">
			{#each [[t.totals.sessions, sessions.length + full], [t.totals.minis, minis.length - full], [t.totals.hours, t.number(minutes / 60)]] as [label, value] (label)}
				<div class="flex flex-col-reverse px-1">
					<dt class="text-xs text-muted">{label}</dt>
					<dd class="text-2xl font-semibold">{value}</dd>
				</div>
			{/each}
		</dl>
	</section>

	<section class="card mt-4 p-5">
		<h2>{t.muscles.title}</h2>
		<p class="mt-1 text-sm text-muted">{muscles.worked.length ? t.muscles.text : t.muscles.none}</p>
		<!-- Le corps n’occupe que le milieu du cadre carré : on l’agrandit. -->
		<div class="keep-cols stage mt-3 grid grid-cols-2 *:overflow-hidden">
			<div><MuscleMap side="face" sex={profile!.sex} {highlight} label={t.muscles.front} class="-ml-[30%] w-[160%] max-w-none" /></div>
			<div><MuscleMap side="dos" sex={profile!.sex} {highlight} label={t.muscles.back} class="-ml-[30%] w-[160%] max-w-none" /></div>
		</div>
		{#if settings.advanced && muscles.worked.length}
			<p class="mt-2 text-sm text-muted">{t.muscles.legend}</p>
			<ul class="bars mt-3 space-y-2 text-sm">
				{#each muscles.worked as { muscle, sets } (muscle)}
					<li class="grid grid-cols-[8.5rem_1fr_1.75rem] items-center gap-2">
						<span class="leading-tight">{catalogText().muscles[muscle]}</span>
						<span class="h-3 rounded-r bg-mark" style:width="{(sets / most) * 100}%"></span>
						<span class="text-right font-semibold">{sets}</span>
					</li>
				{/each}
			</ul>
		{/if}
	</section>

	{#if settings.advanced}<fieldset class="mt-8">
		<legend class="sr-only">{t.range}</legend>
		<div class="grid grid-cols-2 gap-2">
			{#each [13, 26] as const as value (value)}
				<label class="tab"><input type="radio" name="range" class="sr-only" {value} bind:group={chosenRange} />{t.ranges[value]}</label>
			{/each}
		</div>
	</fieldset>{/if}
	<section class={['card p-5', settings.advanced ? 'mt-3' : 'mt-4']}>
		<h2>{t.regularity}</h2>
		<Chart kind="colonnes" title={t.regularity} head={t.week} format={t.activeDays} max={7} points={weeks.map((week) => ({ ...week, value: week.days }))} />
	</section>
	{#if settings.advanced}<section class="card mt-4 p-5">
		<h2>{t.volume}</h2>
		<fieldset class="mt-3">
			<legend class="sr-only">{t.volumeBy}</legend>
			<div class="grid grid-cols-2 gap-2">
				{#each ['sets', 'minutes'] as const as value (value)}
					<label class="tab"><input type="radio" name="measure" class="sr-only" {value} bind:group={measure} />{t[value]}</label>
				{/each}
			</div>
		</fieldset>
		<Chart
			kind="colonnes"
			title={t.volume}
			head={t.week}
			format={measure === 'sets' ? t.setsValue : t.minutesValue}
			points={weeks.map((week) => ({ ...week, value: week[measure] }))}
		/>
	</section>{/if}

	<section class="mt-8">
		<h2>{t.records.title}</h2>
		{#if won.length}
			<ul class="mt-3 space-y-3">{#each won.slice(0, 3) as item (keyOf(item))}{@render record(item)}{/each}</ul>
			{#if settings.advanced && won.length > 3}
				<details class="mt-2">
					<summary class="flex min-h-12 cursor-pointer items-center text-mark">{t.records.more(won.length - 3)}</summary>
					<ul class="mt-1 space-y-3">{#each won.slice(3) as item (keyOf(item))}{@render record(item)}{/each}</ul>
				</details>
			{/if}
		{:else}<p class="mt-2 text-muted">{t.records.none}</p>{/if}
	</section>

	{#if settings.advanced}<section class="mt-8">
		<h2>{t.tests.title}</h2>
		<p class="mt-1 text-sm text-muted">{tests.length ? t.tests.text : t.tests.none}</p>
		<ul class="mt-3 space-y-3">
			{#each tests as item (keyOf(item))}
				{const change = $derived(item.points.at(-1)!.amount - item.points[0]!.amount)}
				<li class="card flex min-h-20 items-center overflow-hidden">
					{@render picture(item.exerciseId)}
					<div class="min-w-0 flex-1 px-4 py-2">
						<strong class="block leading-snug">{exerciseText(item.exerciseId).name}</strong>
						<ol class="mt-1 flex flex-wrap gap-x-4 gap-y-1">
							{#each item.points as point (point.date)}
								<li>
									<span class="block font-semibold">{best(point, item.unit)}</span>
									<span class="block text-xs text-muted">{formatDay(point.date, 'day')}</span>
								</li>
							{/each}
						</ol>
						{#if item.points.length > 1}
							<p class="mt-1 text-sm">{change === 0 ? t.tests.same : t.tests.change(signed(change, item.unit))}</p>
						{/if}
					</div>
				</li>
			{/each}
		</ul>
	</section>{/if}
	<MoreDetails text={profileText().display.progress} />
	<a href={pathTo('/profil#donnees')} class="btn btn-quiet mt-8">{dataText().backup}</a>
{:else if profiles.ready && !profile}
	<a href={pathTo('/questionnaire')} class="btn btn-primary mt-6">{profileText().manage.create}</a>
{/if}
