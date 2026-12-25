<script lang="ts">
	import { goto } from '$app/navigation';
	import AlarmScreen from '#lib/components/AlarmScreen.svelte';
	import HealthSummary from '#lib/components/HealthSummary.svelte';
	import Player from '#lib/components/Player.svelte';
	import RunEnd from '#lib/components/RunEnd.svelte';
	import SessionCard from '#lib/components/SessionCard.svelte';
	import { findExercise } from '#lib/data/catalog.ts';
	import { assess } from '#lib/engine/assess.ts';
	import { checkExercise } from '#lib/engine/health.ts';
	import type { Alarm } from '#lib/engine/pain.ts';
	import type { Profile } from '#lib/engine/types.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { dailyText } from '#lib/i18n/daily.ts';
	import { playerText } from '#lib/i18n/player.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { pathTo } from '#lib/path.ts';
	import { player } from '#lib/state/player.svelte.ts';
	import { current } from '#lib/state/run.svelte.ts';
	import { profiles, today } from '#lib/state/profiles.svelte.ts';
	import { plan } from '#lib/state/program.svelte.ts';

	const t = $derived(playerText());
	const now = today();
	const profile = $derived(profiles.active);
	const blocked = $derived(profile ? assess(profile, now).blocks.length > 0 : false);
	const run = $derived(profile && current.ready(profile) ? current.run : undefined);
	const session = $derived.by(() => {
		const source = run?.source;
		return source?.kind === 'seance'
			? plan.sessions.find((item) => item.programId === source.programId && item.id === source.sessionId)
			: undefined;
	});
	const next = $derived(plan.sessions.find((item) => !item.done && item.date >= now));
	let loaded = $state(false);
	$effect(() => {
		const person = profile;
		if (!person) return;
		void Promise.all([plan.load(person), current.load(person)]).then(() => {
			player.settle();
			// Le profil a pu changer depuis le début. Une alerte bloque tout : rien à trier.
			if (assess(person, today()).blocks.length === 0) player.keepSafe((id) => {
				const exercise = findExercise(id);
				return exercise !== undefined && checkExercise(exercise, person, today()).status !== 'interdit';
			});
			loaded = true;
		});
	});

	/** Réponses de santé d'avant l'alerte, pour annuler une erreur. */
	let alarm = $state<{ kind: Alarm | 'grossesse'; health: Profile['health'] }>();
	const raise = async (kind: Alarm | 'grossesse') => {
		if (!profile) return;
		alarm = { kind, health: $state.snapshot(profile.health) };
		// Enregistré tout de suite : fermer l'application pour téléphoner ne doit rien effacer.
		await player.alarm(profile, kind);
	};
</script>

<svelte:head><title>{t.title} · {i18n.t.app.name}</title></svelte:head>
{#if profile && alarm}
	<AlarmScreen
		alarm={alarm.kind}
		onclose={async () => {
			await player.abandon();
			await goto(pathTo('/'), { replaceState: true });
		}}
		onmistake={async () => {
			await player.restore(profile, alarm!.health);
			alarm = undefined;
			player.act({ type: 'reprendre' });
		}}
	/>
{:else if profile && blocked}
	<h1>{t.title}</h1>
	<div class="mt-6 space-y-4"><HealthSummary person={profile} link /></div>
	<a href={pathTo('/')} class="btn btn-quiet mt-6">{t.quit}</a>
{:else if profile && run && loaded}
	{#if run.phase === 'fin'}<RunEnd {run} {profile} />
	{:else}
		<Player
			{run}
			{profile}
			place={session?.place ?? (run.source.kind === 'mini' ? run.source.place : profile.places[0]!)}
			week={session?.week ?? 1}
			onalarm={raise}
		/>
	{/if}
{:else if loaded}
	<h1>{t.title}</h1>
	<p class="mt-4">{dailyText().idle.none}</p>
	{#if next}<div class="mt-4"><SessionCard session={next} {now} /></div>{/if}
	<a href={pathTo('/')} class="btn btn-quiet mt-6">{i18n.t.nav.today}</a>
{:else if profiles.ready && !profile}
	<h1>{t.title}</h1>
	<a href={pathTo('/questionnaire')} class="btn btn-primary mt-6">{profileText().manage.create}</a>
{/if}
