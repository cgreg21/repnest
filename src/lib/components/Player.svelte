<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { findExercise } from '#lib/data/catalog.ts';
	import { isLoaded } from '#lib/engine/dose.ts';
	import { checkExercise } from '#lib/engine/health.ts';
	import type { Alarm } from '#lib/engine/pain.ts';
	import { isEffortFlow } from '#lib/data/flows.ts';
	import { clock, countsReps, current, FIRST_GUESS, flowOf, isRecorded, isStopwatch, isTimed, upcoming, type Run } from '#lib/engine/player.ts';
	import type { Place, Profile } from '#lib/engine/types.ts';
	import { exerciseText } from '#lib/i18n/catalog.ts';
	import { flowsText } from '#lib/i18n/flows.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { playerText } from '#lib/i18n/player.ts';
	import { programText } from '#lib/i18n/program.ts';
	import { catalogText } from '#lib/i18n/catalog.ts';
	import { pathTo } from '#lib/path.ts';
	import { cue, keepAwake, unlock } from '#lib/player/cues.ts';
	import Silhouette from '#lib/silhouette/Silhouette.svelte';
	import { cycleDuration } from '#lib/silhouette/skeleton.ts';
	import { player } from '#lib/state/player.svelte.ts';
	import { today } from '#lib/state/profiles.svelte.ts';
	import { settings } from '#lib/state/settings.svelte.ts';
	import PainDialog from './PainDialog.svelte';
	import Reasons from './Reasons.svelte';
	import Stepper from './Stepper.svelte';

	interface Props {
		run: Run;
		profile: Profile;
		place: Place;
		week: number;
		onalarm: (alarm: Alarm | 'grossesse') => void;
	}
	let { run, profile, place, week, onalarm }: Props = $props();
	const t = $derived(playerText());
	/** Le premier exercice arrive avec la page : sa silhouette n'a pas à apparaître une seconde fois. */
	const opened = untrack(() => run.index);
	const set = $derived(programText().set);
	const duration = $derived(programText().duration);

	/** Enchaînement de yoga ou de souplesse. */
	const flow = $derived(flowOf(run));
	const resting = $derived(run.phase === 'repos');
	/** Ce qu'on montre : l'exercice en cours, ou le prochain pendant le repos. */
	const shown = $derived(resting ? upcoming(run)! : { item: current(run), set: run.set, side: run.side });
	const exercise = $derived(findExercise(shown.item.item.exerciseId)!);
	const text = $derived(exerciseText(exercise.id));
	const reasons = $derived(checkExercise(exercise, profile, today()).reasons);
	const item = $derived(shown.item.item);
	const changes = $derived(resting && shown.item !== current(run));
	const weights = $derived(shown.item.part === 'main' && !item.ramp && isLoaded(exercise) && item.unit === 'reps');
	/** La silhouette suit le tempo demandé. */
	const speed = $derived(
		item.tempo
			? Math.min(2, Math.max(0.4, cycleDuration(exercise.illustration) / item.tempo.reduce((sum, value) => sum + value, 0)))
			: 1
	);

	let now = $state(Date.now());
	const time = $derived(clock(run, now));
	const running = $derived(run.endsAt !== undefined || run.since !== undefined);
	const up = $derived(run.since !== undefined);

	/** Répétitions saisies avant de valider la série. */
	let made = $derived(shown.item.goal);
	let counted = $derived(run.phase === 'saisie' ? (shown.item.guess ?? FIRST_GUESS) : 0);
	let pain: PainDialog;

	onMount(() => {
		const refresh = () => {
			now = Date.now();
			player.tick();
		};
		const timer = setInterval(refresh, 200);
		document.addEventListener('visibilitychange', refresh);
		const release = keepAwake();
		return () => {
			clearInterval(timer);
			document.removeEventListener('visibilitychange', refresh);
			release();
			player.settle();
		};
	});

	// Sons : trois bips avant la fin, puis un signal au changement.
	let before: { phase: Run['phase']; time?: number } | undefined;
	$effect(() => {
		const { phase } = run;
		if (before && before.phase !== phase) {
			if (phase === 'effort') cue('depart');
			else if (before.phase === 'effort' || before.phase === 'repos') cue('fin');
		} else if (!up && time !== before?.time && time !== undefined && time > 0 && time <= 3) cue('bip');
		before = { phase, time };
	});

	const fill = $derived(
		run.items.map((entry, index) => {
			if (index < run.index || entry.left) return 1;
			if (index > run.index) return 0;
			return (run.set - 1 + (resting ? 1 : 0)) / entry.item.sets;
		})
	);
	const stopping = $derived(run.phase === 'decompte' || run.phase === 'effort');
	const main = $derived.by((): { label: string; action: Parameters<typeof player.act>[0] } => {
		if (resting) return { label: t.next, action: { type: 'fin-repos' } };
		if (run.phase === 'saisie') return { label: t.save, action: { type: 'fait', amount: counted } };
		if (stopping) return { label: t.stopTime, action: { type: 'fait' } };
		if (isTimed(shown.item)) return { label: t.begin, action: { type: 'demarrer' } };
		return { label: countsReps(shown.item) ? t.finished : t.done, action: { type: 'fait', amount: made } };
	});
	const act = (action: Parameters<typeof player.act>[0]) => {
		unlock();
		now = Date.now();
		player.act(action);
	};
</script>

<div class="player-top flex items-center justify-between gap-3">
	<a href={pathTo('/')} class="inline-flex min-h-12 items-center gap-2 text-mark" title={t.quitHint}><span aria-hidden="true">←</span>{t.quit}</a>
	<p class="text-sm text-muted">{t.exercise(run.items.indexOf(shown.item) + 1, run.items.length)}</p>
	<button class="min-h-12 text-mark" onclick={() => act({ type: 'terminer' })}>{t.stop}</button>
</div>
<div class="steps mt-1" aria-hidden="true">
	{#each fill as part, i (i)}<i data-part style:--fill={part}></i>{/each}
</div>

<div class="mt-3 grid gap-3 pb-44 short:gap-2 short:pb-28">
	<div class="player-stage stage h-[30dvh] short:h-[22dvh]" data-morph={exercise.id}>
		{#key exercise.id}
			<Silhouette
				illustration={exercise.illustration}
				sex={profile.sex}
				highlight={{ primary: exercise.primary, secondary: exercise.secondary }}
				{speed}
				class={run.index === opened ? 'size-full' : 'enter size-full'}
				label={catalogText().animated(text.name)}
			/>
		{/key}
	</div>

	<div class="min-w-0">
		<p class="flex flex-wrap gap-2 text-sm">
			<span class="chip border-mark text-mark">{resting ? t.after : flow ? flowsText().names[flow].name : run.source.kind === 'mini' ? t.mini : t.parts[shown.item.part]}</span>
			{#if item.ramp}<span class="chip">{t.ramp}</span>
			{:else if item.sets > 1}<span class="chip">{t.set(shown.set, item.sets)}</span>{/if}
			{#if shown.item.sides === 2}<span class="chip">{t.side(shown.side)}</span>{/if}
		</p>
		<h1 class="mt-2">{text.name}</h1>

		<div aria-live="polite" class="sr-only">
			{#if resting}{changes ? `${t.rest}. ${t.after}${i18n.t.colon} ${text.name}` : t.rest}{:else if run.phase === 'effort'}{t.work}{/if}
		</div>

		{#if running}
			<div class={['card mt-3 p-4 text-center', { 'border-mark': run.phase === 'effort' }]}>
				<p class="text-muted">
					{run.phase === 'decompte' ? t.ready : run.phase === 'effort' ? (item.most ? t.most : flow && (!isEffortFlow(flow) || item.effort === 'leger') ? t.breathe : t.work) : run.side < current(run).sides ? t.switchSide : flow ? t.settle : t.rest}
				</p>
				<p class="font-display text-6xl leading-tight tabular-nums" role="timer" aria-label={t.timer(duration(time ?? 0))}>
					{(time ?? 0) >= 60 ? `${Math.floor(time! / 60)}:${String(time! % 60).padStart(2, '0')}` : time}
				</p>
				<div class="mt-3 flex flex-wrap justify-center gap-2">
					{#if resting}<button class="btn btn-quiet" onclick={() => act({ type: 'plus-de-repos' })}>{t.more}</button>{/if}
					<button class="btn btn-quiet" onclick={() => act({ type: run.paused === undefined ? 'pause' : 'reprendre' })}>
						{run.paused === undefined ? t.hold : t.resume}
					</button>
				</div>
			</div>
		{/if}

		{#if resting && isRecorded(current(run))}
			<div class="card mt-3 p-4">
				<Stepper label={t.madeRepsDone} value={run.results.at(-1)?.amount} onchange={(amount) => act({ type: 'corriger', amount })} />
			</div>
		{:else if run.phase === 'saisie'}
			<div class="card mt-4 border-mark p-4">
				<h2>{t.count}</h2>
				<div class="mt-3"><Stepper label={t.madeReps} value={counted} onchange={(value) => (counted = value)} /></div>
			</div>
		{/if}

		{#if run.phase === 'pret' || resting}
			<p class="mt-2 text-3xl font-semibold">
				{#if item.most}{t.most}{:else}{t.amount(shown.item, duration)}{exercise.unilateral ? ` ${t.perSide}` : ''}{/if}
			</p>
		{/if}
		{#if run.phase === 'pret' && !isTimed(shown.item) && !item.most && (isRecorded(shown.item) || weights)}
			<div class="card mt-3 divide-y divide-line px-4 *:py-2">
				{#if isRecorded(shown.item)}<Stepper label={t.madeReps} value={made} onchange={(value) => (made = value)} />{/if}
				{#if weights}<Stepper label={t.load} value={shown.item.load} step={exercise.pattern === 'isolation' ? 1 : 2.5} max={500} empty={t.noLoad} onchange={(load) => act({ type: 'charge', load })} />{/if}
			</div>
			{#if weights && !shown.item.load}<p class="mt-2 text-sm text-muted">{set.loadFind(item.amount[0], item.reserve ?? 2)}</p>{/if}
		{/if}

		{#if run.phase === 'pret' || resting}
			<p class="mt-3 text-muted">
				{#if item.most}{isStopwatch(shown.item) ? t.mostTime : isTimed(shown.item) ? t.mostMinute : t.mostReps}
				{:else if item.ramp}{set.loadRamp}
				{:else}
					{#if item.tempo && settings.advanced}{set.tempo}{i18n.t.colon} {set.tempoText(item.tempo)}.{/if}
					{#if item.reserve !== undefined && item.unit === 'reps'}{set.reserveText(item.reserve)}
					{:else if item.effort}{set.effort}{i18n.t.colon} {programText().efforts[item.effort].name.toLowerCase()}. {programText().efforts[item.effort].text}{/if}
				{/if}
			</p>
		{/if}

		{#if reasons.length}<div class="mt-4 text-sm"><Reasons {reasons} /></div>{/if}
		<details class="card mt-4 p-4" open={flow !== undefined}>
			<summary class="cursor-pointer font-semibold">{t.how}</summary>
			<ol class="mt-3 list-decimal space-y-2 pl-5 text-sm marker:text-mark">
				{#each text.steps as step (step)}<li>{step}</li>{/each}
			</ol>
			<p class="mt-3 text-sm text-muted">{text.breathing}</p>
		</details>
	</div>
</div>

<div class="glass fixed inset-x-0 bottom-0 z-10 border-t border-line px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
	<div class="keep-cols mx-auto grid max-w-md grid-cols-2 gap-2 short:grid-cols-[1.5fr_1fr_1fr] short:*:px-0">
		<div class="col-span-2 short:col-span-1">
			<!-- Un seul bouton pour toutes les phases : le focus du clavier et du lecteur d'écran y reste. -->
			<button class={['btn min-h-16 w-full short:px-1', stopping ? 'btn-quiet' : 'btn-primary']} onclick={() => act(main.action)}>{main.label}</button>
		</div>
		<button class="btn min-h-14 short:min-h-16 border-2 border-danger text-danger" onclick={() => pain.open()}>{t.pain.button}</button>
		<button class="btn btn-quiet min-h-14 short:min-h-16" onclick={() => act({ type: 'passer' })}>{t.skip}</button>
	</div>
</div>
<PainDialog bind:this={pain} {run} {profile} {place} {week} {onalarm} />
