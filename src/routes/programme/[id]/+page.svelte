<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import BackLink from '#lib/components/BackLink.svelte';
	import HealthSummary from '#lib/components/HealthSummary.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Reasons from '#lib/components/Reasons.svelte';
	import SetDetail from '#lib/components/SetDetail.svelte';
	import { catalog, findExercise } from '#lib/data/catalog.ts';
	import type { Exercise } from '#lib/data/types.ts';
	import { addDays } from '#lib/engine/dates.ts';
	import { assess } from '#lib/engine/assess.ts';
	import { checkExercise, safeExercises, type Reason } from '#lib/engine/health.ts';
	import { RATINGS, type Item, type Rating } from '#lib/engine/program-types.ts';
	import { checkMove, nextTarget, type Target } from '#lib/engine/progress.ts';
	import { alternatives, isAvailable } from '#lib/engine/select.ts';
	import { catalogText, exerciseText } from '#lib/i18n/catalog.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { dailyText } from '#lib/i18n/daily.ts';
	import { formatDay } from '#lib/i18n/day.ts';
	import { homeText } from '#lib/i18n/home.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { programText } from '#lib/i18n/program.ts';
	import { pathTo } from '#lib/path.ts';
	import { unlock } from '#lib/player/cues.ts';
	import Thumb from '#lib/silhouette/Thumb.svelte';
	import { player } from '#lib/state/player.svelte.ts';
	import { current } from '#lib/state/run.svelte.ts';
	import { profiles, today } from '#lib/state/profiles.svelte.ts';
	import { plan } from '#lib/state/program.svelte.ts';
	import { settings } from '#lib/state/settings.svelte.ts';

	const PARTS = ['warmup', 'balance', 'tests', 'main', 'cooldown'] as const;
	const t = $derived(programText());
	const home = $derived(homeText());
	const profile = $derived(profiles.active);
	const now = today();
	$effect(() => {
		if (!profile) return;
		void plan.load(profile);
		void current.load(profile);
	});
	const loaded = $derived(profile && plan.ready(profile));
	const blocked = $derived(profile ? assess(profile, now).blocks.length > 0 : false);
	const session = $derived(loaded ? plan.sessions.find((item) => item.id === page.params.id) : undefined);
	const parts = $derived(
		session && profile
			? PARTS.map((part) => ({
					part,
					rows: (session[part] ?? []).flatMap((item) => {
						const exercise = findExercise(item.exerciseId);
						if (!exercise) return [];
						const { reasons } = checkExercise(exercise, profile, now);
						// L'objectif chiffré n'a de sens que pour les séries de travail.
						const target = part === 'main' && !session.done && item.amount[0] !== item.amount[1] && exercise.category !== 'mobilite'
							? nextTarget(item, exercise, plan.logs, session.light) : undefined;
						return [{ item, exercise, reasons, target }];
					})
				})).filter(({ rows }) => rows.length > 0)
			: []
	);

	let mover = $state<HTMLDialogElement>();
	let swapper = $state<HTMLDialogElement>();
	let from = $state<Exercise>();
	/** Les jours autour de la séance, sans remonter dans le passé. */
	const days = $derived.by(() => {
		if (!session) return [];
		const early = addDays(session.date, -4);
		const first = early > now ? early : now;
		return Array.from({ length: 10 }, (_, i) => addDays(first, i)).map((day) => ({
			day,
			refusal: day === session.date ? undefined : checkMove(plan.sessions, session.id, day, now)
		}));
	});
	const movable = $derived(days.some(({ day, refusal }) => !refusal && day !== session?.date));
	const options = $derived.by(() => {
		if (!from || !profile || !session) return [];
		const used = PARTS.flatMap((part) => (session[part] ?? []).map((item) => item.exerciseId));
		const pool = safeExercises(catalog, profile, session.date < now ? now : session.date)
			.map(({ exercise }) => exercise)
			.filter((item) => isAvailable(item, { equipment: profile.equipment, places: [session.place] }))
			.filter((item) => item.id === from!.id || !used.includes(item.id))
			.filter((item) => (item.category === 'mobilite') === (from!.category === 'mobilite'));
		// Les variantes directes d'abord, puis les exercices proches.
		const near = [from.harderId, from.easierId].flatMap((id) => pool.filter((item) => item.id === id));
		return [...new Set([...near, ...alternatives(from, pool, 6)])].slice(0, 6);
	});

	const running = $derived.by(() => {
		const source = profile && current.ready(profile) ? current.run?.source : undefined;
		if (!source) return undefined;
		return source.kind === 'seance' && source.programId === session?.programId && source.sessionId === session.id ? 'celle-ci' : 'autre';
	});
	const start = async () => {
		if (!session || !profile) return;
		unlock();
		const { noMax } = assess(profile, now);
		await player.startSession(profile, session, { find: findExercise, logs: plan.logs, longest: noMax ? 60 : 180 });
		await goto(pathTo('/seance'));
	};
	const finish = (rating: Rating) => {
		if (!session) return;
		const results = parts
			.filter(({ part }) => part === 'main')
			.flatMap(({ rows }) => rows)
			.map(({ item, exercise, target }) => ({
				exerciseId: exercise.id,
				unit: item.unit,
				assumed: true as const,
				sets: Array.from({ length: item.sets }, () => ({
					amount: target?.amount ?? item.amount[0],
					...(target?.load ? { load: target.load } : {})
				}))
			}));
		void plan.finish({ programId: session.programId, sessionId: session.id }, rating, results);
	};
</script>

{#snippet row(item: Item, exercise: Exercise, reasons: Reason[], target?: Target)}
	<li class="card overflow-hidden">
		<details class="group">
			<summary class="flex min-h-20 cursor-pointer list-none items-center">
				<span class="thumb w-24" data-morph={exercise.id}>
					<Thumb
						illustration={exercise.illustration}
						sex={profile?.sex}
						highlight={{ primary: exercise.primary, secondary: exercise.secondary }}
					/>
				</span>
				<span class="min-w-0 flex-1 px-4 py-3">
					<strong class="block leading-snug">{exerciseText(exercise.id).name}</strong>
					<span class="mt-1 block text-sm text-mark">
						{t.set.line(item)}{exercise.unilateral ? ` ${t.set.perSide}` : ''}
					</span>
					<span class="mt-0.5 block text-sm text-muted empty:hidden">
						{#if !settings.advanced}{#if item.ramp}{t.set.ramp}{/if}
						{:else if item.ramp}{t.set.ramp}
						{:else if item.sets > 1}{t.set.rest} {t.duration(item.rest)}
						{:else if item.effort}{t.set.effort} {t.efforts[item.effort].name.toLowerCase()}{/if}
					</span>
				</span>
				<span class="pr-4 text-muted transition-transform group-open:rotate-90"><Icon name="next" size={20} /></span>
			</summary>
			<div class="border-t border-line p-4">
				<h3 class="sr-only">{t.session.details}</h3>
				<SetDetail {item} {exercise} {target} />
				{#if reasons.length}<div class="mt-3 text-sm"><Reasons {reasons} /></div>{/if}
				<div class="mt-4 flex flex-wrap gap-2">
					<a href={pathTo(`/exercices/${exercise.id}`)} class="btn btn-quiet">{t.session.see}</a>
					{#if !session?.done && !item.most}
						<button
							class="btn btn-quiet"
							onclick={() => {
								from = exercise;
								swapper?.showModal();
							}}>{t.session.swap}</button
						>
					{/if}
				</div>
			</div>
		</details>
	</li>
{/snippet}

{#snippet list(part: string, rows: (typeof parts)[number]['rows'])}
	<ul class="mt-3 grid items-start gap-3">
		{#each rows as { item, exercise, reasons, target }, i (`${part}${i}${exercise.id}`)}
			{@render row(item, exercise, reasons, target)}
		{/each}
	</ul>
{/snippet}

<svelte:head><title>{session ? home.focuses[session.focus] : home.program} · {i18n.t.app.name}</title></svelte:head>
<BackLink href={pathTo('/programme')} label={t.session.back} />

{#if profile && blocked}
	<h1 class="mt-2">{home.program}</h1>
	<div class="mt-6 space-y-4"><HealthSummary person={profile} link /></div>
{:else if session}
	<header class="card hero mt-3 p-5" data-morph={session.id}>
		<h1>{home.focuses[session.focus]}</h1>
		<p class="mt-2 text-muted first-letter:uppercase">
			{formatDay(session.date)} · {t.week(session.week)}
		</p>
		<p class="mt-3 flex flex-wrap items-center gap-2">
			<span class="chip">{home.minutes(session.minutes)}</span>
			<span class="chip">{profileText().places[session.place]}</span>
			{#if session.light}<span class="chip">{home.light}</span>{/if}
			{#if session.tests.length}<span class="chip">{home.test}</span>{/if}
		</p>
		{#if session.short}<p class="mt-3 text-sm">{t.session.short}</p>{/if}
		{#if session.done}
			<div class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4" role="status">
				<p>{t.session.doneOn(formatDay(session.done.date), t.ratings[session.done.rating])}</p>
				<button class="btn btn-quiet" onclick={() => plan.undo($state.snapshot(session))}>{t.session.undo}</button>
			</div>
		{:else}
			{#if running === 'autre'}<p class="mt-4">{dailyText().idle.busy}</p>{/if}
			<div class="mt-4 flex flex-wrap gap-2">
				{#if running}
					<a href={pathTo('/seance')} class="btn btn-primary min-h-14 flex-auto">{dailyText().idle.resume}</a>
				{:else}
					<button class="btn btn-primary min-h-14 flex-auto" onclick={start}>{dailyText().idle.open}</button>
				{/if}
				<button class="btn btn-quiet min-h-14 flex-auto" onclick={() => mover?.showModal()}>{t.session.move}</button>
			</div>
		{/if}
	</header>

	<details class="card mt-5 p-4">
		<summary class="cursor-pointer font-semibold">{t.session.guide}</summary>
		<ul class="mt-3 list-disc space-y-2 pl-5 text-sm marker:text-mark">
			{#each t.session.guideText as line (line)}<li>{line}</li>{/each}
		</ul>
	</details>

	{#each parts as { part, rows } (part)}
		<section class="mt-8">
			{#if !settings.advanced && (part === 'warmup' || part === 'cooldown')}
				<!-- La séance guidée les montre un par un : ici, un résumé suffit. -->
				<details class="card p-4">
					<summary class="cursor-pointer">
						<span class="min-w-0"><span class="title text-sm">{t.session[part]}</span>
							<span class="mt-0.5 block text-sm text-muted">{t.session.count(rows.length)}</span></span>
					</summary>
					{@render list(part, rows)}
				</details>
			{:else}
				<h2>{t.session[part]}</h2>
				{#if part === 'tests'}<p class="mt-1 text-sm text-muted">{t.testText}</p>{:else if part === 'balance'}<p class="mt-1 text-sm text-muted">{t.session.balanceText}</p>{/if}
				{@render list(part, rows)}
			{/if}
		</section>
	{/each}

	{#if settings.advanced && !session.done && !running}
		<details class="card mt-8 p-5">
			<summary class="cursor-pointer font-semibold">{dailyText().idle.offline}</summary>
			<p class="mt-2 text-sm text-muted">{t.session.finishText}</p>
			<div class="mt-4 grid grid-cols-3 gap-2">
				{#each RATINGS as rating (rating)}
					<button class="btn px-2 {rating === 'bien' ? 'btn-primary font-sans text-[0.9375rem] font-semibold normal-case' : 'btn-quiet'}" onclick={() => finish(rating)}>
						{t.ratings[rating]}
					</button>
				{/each}
			</div>
		</details>
	{/if}

	<dialog bind:this={mover} aria-labelledby="move-title" class="sheet">
		<h2 id="move-title">{t.session.moveTitle}</h2>
		<p class="mt-2 text-sm text-muted">{t.session.moveText}</p>
		{#if !movable}<p class="mt-2 text-sm">{t.session.noDay}</p>{/if}
		<ul class="mt-4 space-y-2">
			{#each days as { day, refusal } (day)}
				<li>
					<button
						class="flex min-h-12 w-full items-center justify-between gap-3 rounded-md border px-4 text-left disabled:opacity-60 {day === session.date ? 'border-mark' : 'border-line'}"
						disabled={refusal !== undefined || day === session.date}
						onclick={() => {
							mover?.close();
							void plan.move(session.id, day);
						}}
					>
						<span class="first-letter:uppercase">{formatDay(day)}</span>
						{#if refusal}<span class="text-right text-sm text-muted">{t.refusals[refusal]}</span>{/if}
					</button>
				</li>
			{/each}
		</ul>
		<button class="btn btn-quiet mt-4" onclick={() => mover?.close()}>{t.session.close}</button>
	</dialog>

	<dialog bind:this={swapper} aria-labelledby="swap-title" class="sheet">
		{#if from}
			<h2 id="swap-title">{t.session.swapTitle(exerciseText(from.id).name)}</h2>
			<p class="mt-2 text-sm text-muted">{options.length ? t.session.swapText : t.session.noSwap}</p>
			<ul class="mt-4 space-y-2">
				{#each options as option (option.id)}
					<li>
						<button
							class="card flex min-h-16 w-full items-center overflow-hidden text-left"
							onclick={() => {
								swapper?.close();
								void plan.replace(profile!, from!.id, option.id);
							}}
						>
							<span class="thumb w-16">
								<Thumb illustration={option.illustration} sex={profile?.sex} highlight={{ primary: option.primary, secondary: option.secondary }} />
							</span>
							<span class="min-w-0 flex-1 px-4 py-2">
								<strong class="block leading-snug">{exerciseText(option.id).name}</strong>
								<span class="text-sm text-muted">
									{option.id === from.harderId ? catalogText().harder : option.id === from.easierId ? catalogText().easier : option.primary.map((muscle) => catalogText().muscles[muscle]).join(', ')}
								</span>
							</span>
						</button>
					</li>
				{/each}
			</ul>
		{/if}
		<button class="btn btn-quiet mt-4" onclick={() => swapper?.close()}>{t.session.close}</button>
	</dialog>
{:else if loaded}
	<h1 class="mt-2">{t.session.unknown}</h1>
{:else if profiles.ready && !profile}
	<h1 class="mt-2">{home.program}</h1>
	<a href={pathTo('/questionnaire')} class="btn btn-primary mt-6">{profileText().manage.create}</a>
{/if}
