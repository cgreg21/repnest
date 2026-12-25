<script lang="ts">
	import AbsenceCard from '#lib/components/AbsenceCard.svelte';
	import BackupReminder from '#lib/components/BackupReminder.svelte';
	import HealthSummary from '#lib/components/HealthSummary.svelte';
	import SessionCard from '#lib/components/SessionCard.svelte';
	import WeekStrip from '#lib/components/WeekStrip.svelte';
	import Art from '#lib/silhouette/Art.svelte';
	import { backupDue } from '#lib/engine/backup-due.ts';
	import { assess } from '#lib/engine/assess.ts';
	import { activeDays } from '#lib/engine/week.ts';
	import type { Profile } from '#lib/engine/types.ts';
	import { dailyText } from '#lib/i18n/daily.ts';
	import { homeText } from '#lib/i18n/home.ts';
	import { pathTo } from '#lib/path.ts';
	import { current } from '#lib/state/run.svelte.ts';
	import { today } from '#lib/state/profiles.svelte.ts';
	import { settings } from '#lib/state/settings.svelte.ts';
	import { plan } from '#lib/state/program.svelte.ts';

	/** Accueil d'une personne qui a déjà un profil. */
	let { profile }: { profile: Profile } = $props();
	const t = $derived(homeText().today);
	const now = today();
	const blocked = $derived(assess(profile, now).blocks.length > 0);
	const ready = $derived(!blocked && plan.ready(profile) && current.ready(profile));
	const p = $derived(dailyText());
	const doneToday = $derived(plan.sessions.some((item) => item.done?.date === now));
	/** La séance d'aujourd'hui, sinon celle manquée depuis peu, sinon la prochaine. */
	const next = $derived.by(() => {
		const open = plan.sessions.filter((item) => !item.done);
		const lastDone = plan.sessions.findLast((item) => item.done)?.date ?? '';
		return (
			open.find((item) => item.date === now) ??
			(doneToday ? undefined : open.find((item) => item.date < now && item.date > lastDone)) ??
			open.find((item) => item.date > now)
		);
	});
	const due = $derived(
		ready &&
			backupDue(activeDays(plan.sessions, [...current.minis, ...plan.logs]), now, {
				last: settings.value.backedUpOn, later: settings.value.backupLaterOn
			})
	);
	$effect(() => {
		void plan.load(profile);
		void current.load(profile);
	});
</script>

<div class="mt-6 space-y-4">
	{#if blocked}<HealthSummary person={profile} link />{/if}
	{#if ready && current.run}
		<section class="card border-mark p-5">
			<h2>{p.idle.resumeTitle}</h2>
			<p class="mt-2">{p.idle.resumeText(current.run.index + 1, current.run.items.length)}</p>
			<a href={pathTo('/seance')} class="btn btn-primary mt-4 min-h-14">{p.idle.resume}</a>
		</section>
	{/if}
	{#if ready && plan.program}
		<AbsenceCard {profile} />
		{#if doneToday}<p class="card border-mark p-5" role="status">{t.done}</p>{/if}
		{#if next}
			<section>
				<h2>{next.date === now ? t.session : next.date < now ? t.missed : t.next}</h2>
				<div class="mt-3"><SessionCard session={next} {now} hero /></div>
			</section>
		{:else if !doneToday}
			<div class="card p-5">
				<p>{t.over}</p>
				<a href={pathTo('/programme')} class="btn btn-primary mt-4">{homeText().program}</a>
			</div>
		{/if}
	{:else if ready}
		<div class="card p-5">
			<h2>{homeText().create}</h2>
			<p class="mt-2">{t.none}</p>
			<a href={pathTo('/programme')} class="btn btn-primary mt-4">{t.create}</a>
		</div>
	{/if}
	{#if ready}
		<section class="card with-art p-5">
			<Art scene="mini" />
			<h2 data-morph="/mini">{p.daily.title}</h2>
			<p class="mt-2">{current.minis.some((item) => item.date === now && !item.flow) ? p.daily.done : p.daily.text}</p>
			<a href={pathTo('/mini')} class="btn btn-quiet mt-4">{p.daily.open}</a>
		</section>
		<section class="card with-art p-5">
			<Art scene="yoga" />
			<h2 data-morph="/yoga">{p.yoga.title}</h2>
			<p class="mt-2">{p.yoga.text}</p>
			<a href={pathTo('/yoga')} class="btn btn-quiet mt-4">{p.yoga.open}</a>
		</section>
		<WeekStrip {now} />
		{#if due}<BackupReminder />{/if}
	{/if}
	<!-- Avec le reste : affichée seule d'abord, elle sauterait vers le bas. -->
	{#if ready}<HealthSummary person={profile} />{/if}
</div>
