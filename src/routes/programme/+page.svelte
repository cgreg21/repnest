<script lang="ts" module>
	/** Semaine affichée, retrouvée en revenant d'une séance. */
	let kept: number | undefined;
</script>

<script lang="ts">
	import Banner from '#lib/components/Banner.svelte';
	import AbsenceCard from '#lib/components/AbsenceCard.svelte';
	import CalendarExport from '#lib/components/CalendarExport.svelte';
	import HealthSummary from '#lib/components/HealthSummary.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import MoreDetails from '#lib/components/MoreDetails.svelte';
	import SessionCard from '#lib/components/SessionCard.svelte';
	import { addDays, weekday } from '#lib/engine/dates.ts';
	import { assess } from '#lib/engine/assess.ts';
	import { isLight, phaseOf, PHASES, TEST_WEEKS, WEEKS } from '#lib/engine/program-types.ts';
	import { formatDay } from '#lib/i18n/day.ts';
	import { homeText } from '#lib/i18n/home.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { programText } from '#lib/i18n/program.ts';
	import { pathTo } from '#lib/path.ts';
	import { last } from '#lib/motion.ts';
	import { profiles, today } from '#lib/state/profiles.svelte.ts';
	import { plan } from '#lib/state/program.svelte.ts';
	import { settings } from '#lib/state/settings.svelte.ts';

	const t = $derived(programText());
	const home = $derived(homeText());
	const labels = $derived(profileText());
	const profile = $derived(profiles.active);
	const now = today();
	const blocked = $derived(profile ? assess(profile, now).blocks.length > 0 : false);
	const program = $derived(profile && plan.ready(profile) ? plan.program : undefined);
	$effect(() => {
		if (profile) void plan.load(profile);
	});

	const all = Array.from({ length: WEEKS }, (_, i) => i + 1);
	const byPhase = PHASES.map((phase) => ({ phase, weeks: all.filter((week) => phaseOf(week) === phase) }));
	const current = $derived(
		program ? Math.max(1, program.weeks.findLastIndex((week) => week.start <= now) + 1) : 1
	);
	const before = last.route === '/programme/[id]' ? kept : undefined;
	let selected = $derived(before ?? current);
	$effect(() => {
		kept = selected;
	});
	const phase = $derived(phaseOf(selected));
	const shown = $derived(plan.sessions.filter((item) => item.week === selected));
	const count = $derived(plan.sessions.filter((item) => item.done).length);
	/** Plus rien à faire : on peut en commencer un autre, même en affichage simple. */
	const over = $derived(!plan.sessions.some((item) => !item.done && item.date >= now));
	/** Avancement de chaque semaine, de 0 à 1. */
	const filled = $derived(
		all.map((week) => {
			const list = plan.sessions.filter((item) => item.week === week);
			return list.length === 0 ? 0 : list.filter((item) => item.done).length / list.length;
		})
	);

	const starts = $derived([
		{ label: t.create.today, day: now },
		{ label: t.create.tomorrow, day: addDays(now, 1) },
		...(weekday(now) > 1 && weekday(now) < 7 ? [{ label: t.create.monday, day: addDays(now, 8 - weekday(now)) }] : [])
	]);
	let start = $state(now);
	let busy = $state(false);
	let dialog = $state<HTMLDialogElement>();
	const create = async (day: string) => {
		if (!profile) return;
		busy = true;
		await plan.create(profile, day).finally(() => (busy = false));
		window.scrollTo(0, 0);
	};
</script>

<svelte:head><title>{home.program} · {i18n.t.app.name}</title></svelte:head>
<Banner scene="programme"><h1>{home.program}</h1></Banner>

{#if profile && blocked}
	<div class="mt-6 space-y-4"><HealthSummary person={profile} link /></div>
{:else if profile && program}
	<div class="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 text-muted">
		<p>{t.weekOf(current)}</p>
		<p>{t.doneCount(count, plan.sessions.length)}</p>
	</div>
	<div class="mt-5 space-y-4">
		{#if plan.adapted}
			<div class="card border-mark p-5" role="status">
				<p>{t.adapted}</p>
				<button class="btn btn-quiet mt-3" onclick={() => plan.dismiss()}>{t.ok}</button>
			</div>
		{/if}
		<AbsenceCard {profile} />
	</div>

	{#if settings.advanced}
		<fieldset class="mt-6">
			<legend class="sr-only">{t.weeks}</legend>
			<div class="grid gap-4">
				{#each byPhase as group (group.phase)}
					<div>
						<h2 class="text-xs text-muted">{t.phases[group.phase].name}</h2>
						<div class="mt-2 grid grid-cols-6 gap-1.5">
							{#each group.weeks as week (week)}
								<label
									class={[
										'week',
										{
											light: isLight(week) || program.weeks[week - 1]?.comeback,
											test: TEST_WEEKS.includes(week),
											now: week === current
										}
									]}
									style:--fill={filled[week - 1]}
								>
									<input
										type="radio"
										name="week"
										class="sr-only"
										value={week}
										bind:group={selected}
										aria-label={[
											t.week(week),
											...(week === current ? [t.current] : []),
											...(isLight(week) ? [home.light] : []),
											...(TEST_WEEKS.includes(week) ? [home.test] : [])
										].join(', ')}
									/>{week}
								</label>
							{/each}
						</div>
					</div>
				{/each}
			</div>
			<p class="mt-3 text-sm text-muted" aria-hidden="true">{t.legend}</p>
		</fieldset>
	{/if}

	<section class="mt-8" aria-live="polite">
		{#if settings.advanced}<h2>{t.week(selected)} · {t.phases[phase].name}</h2>
		{:else}
			<div class="keep-cols grid grid-cols-[3rem_1fr_3rem] items-center gap-2 text-center">
				<button class="btn btn-quiet rotate-180 px-0 disabled:opacity-40" aria-label={t.before} disabled={selected <= 1} onclick={() => selected--}><Icon name="next" size={20} /></button>
				<h2>{t.week(selected)}</h2>
				<button class="btn btn-quiet px-0 disabled:opacity-40" aria-label={t.after} disabled={selected >= WEEKS} onclick={() => selected++}><Icon name="next" size={20} /></button>
			</div>
		{/if}
		<p class="mt-1 text-sm text-muted empty:hidden">
			{#if settings.advanced}{t.phases[phase].text}{/if}
			{#if isLight(selected)}{t.lightText}{/if}
			{#if TEST_WEEKS.includes(selected)}{t.testText}{/if}
		</p>
		{#key selected}
			<ul class="enter mt-4 grid gap-3">
				{#each shown as session (session.id)}
					<li><SessionCard {session} {now} /></li>
				{:else}
					<li>{t.noSession}</li>
				{/each}
			</ul>
		{/key}
	</section>

	{#if program.notices.length}
		<section class="card mt-8 p-5">
			<h2>{t.notices.title}</h2>
			<ul class="mt-3 list-disc space-y-2 pl-5 text-sm marker:text-mark">
				{#each program.notices as notice, i (i)}
					<li>{notice.code === 'sans-mouvement' ? t.notices[notice.why](notice.pattern) : t.notices[notice.code]}</li>
				{/each}
			</ul>
		</section>
	{/if}
	<div class="mt-8 flex flex-col items-start gap-2">
		<CalendarExport {now} />
		{#if settings.advanced || over}<button class="btn btn-quiet" onclick={() => dialog?.showModal()}>{t.restart}</button>{/if}
	</div>
	<MoreDetails text={labels.display.program} />
	<dialog
		bind:this={dialog}
		aria-labelledby="restart-title"
		class="sheet"
	>
		<h2 id="restart-title">{t.restartTitle}</h2>
		<p class="mt-3">{t.restartText}</p>
		<div class="mt-5 flex flex-wrap justify-end gap-2">
			<button class="btn btn-quiet" onclick={() => dialog?.close()}>{t.cancel}</button>
			<button
				class="btn btn-primary"
				onclick={() => {
					dialog?.close();
					void create(now);
				}}>{t.restart}</button
			>
		</div>
	</dialog>
{:else if profile && plan.ready(profile)}
	<section class="card mt-6 p-5">
		<h2>{home.create}</h2>
		<p class="mt-2">{t.create.text}</p>
		<p class="mt-3 flex flex-wrap gap-2">
			<span class="chip">{labels.goals[profile.goal].label}</span>
			<span class="chip">{t.create.frame(profile.sessions, profile.minutes)}</span>
		</p>
		<fieldset class="mt-5">
			<legend class="mb-2 font-semibold">{t.create.start}</legend>
			<div class="flex gap-2">
				{#each starts as { label, day } (day)}
					<label class="tab flex-1 flex-col text-center">
						<input type="radio" name="start" class="sr-only" value={day} bind:group={start} />{label}
						<span class="font-sans text-xs normal-case">{formatDay(day, 'day')}</span>
					</label>
				{/each}
			</div>
		</fieldset>
		<button class="btn btn-primary mt-5 w-full" disabled={busy} onclick={() => create(start)}>
			{busy ? t.create.busy : t.create.button}
		</button>
	</section>
	{#if settings.advanced}<ol class="mt-6 grid gap-3">
		{#each byPhase as { phase: name, weeks } (name)}
			<li class="card p-4">
				<p class="text-sm text-muted">{t.create.weeks(weeks[0]!, weeks.at(-1)!)}</p>
				<h3 class="mt-1 text-sm">{t.phases[name].name}</h3>
				<p class="mt-1 text-sm">{t.phases[name].text}</p>
			</li>
		{/each}
	</ol>{/if}
{:else if profiles.ready && !profile}
	<a href={pathTo('/questionnaire')} class="btn btn-primary mt-6">{labels.manage.create}</a>
{/if}

<style>
	/* Une case par semaine : le fond se remplit avec les séances faites. */
	.week {
		position: relative;
		display: flex;
		min-height: 3rem;
		align-items: center;
		justify-content: center;
		border: 1px solid var(--line);
		border-radius: 0.75rem;
		overflow: hidden;
		background: linear-gradient(100deg, var(--accent-2), var(--accent-1)) 0 100% / 100%
			calc(var(--fill) * 0.375rem) no-repeat var(--surface);
		font-weight: 600;
		cursor: pointer;
	}
	.week.now {
		border-color: var(--muted);
		color: var(--mark);
	}
	.week:has(:checked) {
		border-color: var(--mark);
		box-shadow: inset 0 0 0 1px var(--mark);
	}
	.week:has(:focus-visible) {
		outline: 2px solid var(--mark);
		outline-offset: 3px;
	}
	.week.light::before,
	.week.test::before {
		position: absolute;
		top: 0.3125rem;
		height: 0.1875rem;
		width: 0.875rem;
		border-radius: 99px;
		background: var(--muted);
		content: '';
	}
	.week.test::before {
		height: 0.3125rem;
		width: 0.3125rem;
		background: var(--mark);
	}
</style>
