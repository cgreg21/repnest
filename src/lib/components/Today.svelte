<script lang="ts">
	import AbsenceCard from '#lib/components/AbsenceCard.svelte';
	import BackupReminder from '#lib/components/BackupReminder.svelte';
	import HealthSummary from '#lib/components/HealthSummary.svelte';
	import SessionCard from '#lib/components/SessionCard.svelte';
	import ResumeCard from '#lib/components/ResumeCard.svelte';
	import WeekStrip from '#lib/components/WeekStrip.svelte';
	import { absence } from '#lib/engine/absence.ts';
	import Art from '#lib/silhouette/Art.svelte';
	import { backupDue } from '#lib/engine/backup-due.ts';
	import { assess } from '#lib/engine/assess.ts';
	import { FLOW_MINUTES } from '#lib/engine/flow.ts';
	import { isSession, MINI_MINUTES } from '#lib/engine/mini.ts';
	import { activeDays } from '#lib/engine/week.ts';
	import type { Profile } from '#lib/engine/types.ts';
	import { accessoriesText } from '#lib/i18n/accessories.ts';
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
		const source = current.run?.source;
		// Déjà en cours : la carte du haut la reprend, celle-ci annonce la suite.
		const started = source?.kind === 'seance' ? source.sessionId : undefined;
		const open = plan.sessions.filter((item) => !item.done && item.id !== started);
		const lastDone = plan.sessions.findLast((item) => item.done)?.date ?? '';
		return (
			open.find((item) => item.date === now) ??
			(doneToday ? undefined : open.find((item) => item.date < now && item.date > lastDone)) ??
			open.find((item) => item.date > now)
		);
	});
	/** Après une absence, choisir comment reprendre passe avant la séance. */
	const away = $derived(ready && plan.program && absence(plan.sessions, now).kind !== 'aucune');
	const minutesOf = (values: readonly number[]) => t.span(Math.min(...values), Math.max(...values));
	const shorts = $derived([
		{ path: '/mini', scene: 'mini', title: p.daily.title, text: minutesOf(MINI_MINUTES), done: current.minis.some((item) => item.date === now && !isSession(item)) },
		{ path: '/yoga', scene: 'yoga', title: p.yoga.title, text: minutesOf(FLOW_MINUTES), done: false }
	] as const);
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
	{#if ready && current.run}<ResumeCard run={current.run} />{/if}
	{#if ready && plan.program}
		{#if away}<AbsenceCard {profile} quiet={current.run !== undefined} />{/if}
		{#if doneToday}<p class="card border-mark p-5" role="status">{t.done}</p>{/if}
		{#if next && current.run}
			<section>
				<h2>{t.planned}</h2>
				<div class="mt-3"><SessionCard session={next} {now} /></div>
			</section>
		{:else if next}
			<SessionCard session={next} {now} lead={next.date === now ? t.session : next.date < now ? t.missed : t.next} calm={away} />
		{:else if !doneToday && !current.run}
			<div class="card p-5">
				<p>{t.over}</p>
				<a href={pathTo('/programme')} class="btn btn-primary mt-4">{homeText().program}</a>
			</div>
		{/if}
	{:else if ready}
		<div class="card hero p-5">
			<h2>{homeText().create}</h2>
			<p class="mt-2">{t.none}</p>
			<a href={pathTo('/programme')} class={['btn mt-4 min-h-14 w-full', current.run ? 'btn-quiet' : 'btn-primary']}>{t.create}</a>
		</div>
	{/if}
	{#if ready}
		<section>
			<h2>{t.short}</h2>
			<div class="mt-3 grid grid-cols-2 gap-3">
				{#each shorts as { path, scene, title, text, done } (path)}
					<a href={pathTo(path)} class="card tile">
						<Art {scene} />
						<h3 data-morph={path}>{title}</h3>
						<span class="text-sm text-muted">{text}</span>
						{#if done}<span class="text-sm text-mark">✓ {homeText().done}</span>{/if}
					</a>
				{/each}
				<a href={pathTo('/perso')} class="card tile wide col-span-2">
					<Art scene="perso" />
					<h3 data-morph="/perso">{t.custom.title}</h3>
					<span class="text-sm text-muted">{t.custom.text}</span>
				</a>
			</div>
		</section>
		<a href={pathTo('/accessoires')} class="card tile wide">
			<Art scene="accessoires" />
			<h3 data-morph="/accessoires">{accessoriesText().title}</h3>
			<span class="text-sm text-muted">{accessoriesText().home}</span>
		</a>
		<WeekStrip {now} />
		{#if due}<BackupReminder />{/if}
	{/if}
	<!-- Avec le reste : affichée seule d'abord, elle sauterait vers le bas. -->
	{#if ready}<HealthSummary person={profile} />{/if}
</div>

<style>
	/* Silhouette en haut, texte en bas : deux cartes tiennent côte à côte. */
	.tile {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		justify-content: flex-end;
		padding: 0.875rem;
		overflow: hidden;
	}
	.tile > :global(.art) {
		width: min(100%, 6rem);
		margin: -0.25rem 0 0.25rem auto;
	}
	h3 {
		font-family: var(--font-sans);
		font-size: 1rem;
		font-weight: 650;
		line-height: 1.25;
		text-transform: none;
	}
	.wide {
		position: relative;
		min-height: 5rem;
		padding-right: 7rem;
	}
	.wide > :global(.art) {
		position: absolute;
		right: 0.5rem;
		bottom: -0.25rem;
		width: 5.5rem;
	}
	:global([data-big]) .tile {
		padding-right: 0.875rem;
	}
	:global([data-big]) .tile > :global(.art) {
		display: none;
	}
</style>
