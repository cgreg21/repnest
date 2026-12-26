<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { findExercise } from '#lib/data/catalog.ts';
	import { isLoaded } from '#lib/engine/dose.ts';
	import { atTempo, paceOf, stepAt } from '#lib/engine/tempo.ts';
	import { suggestLoad } from '#lib/engine/load.ts';
	import { checkExercise, onlySideFor } from '#lib/engine/health.ts';
	import { withPain, type Alarm } from '#lib/engine/pain.ts';
	import { flows, isEffortFlow } from '#lib/data/flows.ts';
	import { clock, countsReps, current, fillOf, FIRST_GUESS, flowOf, isRecorded, isStopwatch, isTimed, spanOf, upcoming, type Run } from '#lib/engine/player.ts';
	import type { Place, Profile } from '#lib/engine/types.ts';
	import { exerciseText } from '#lib/i18n/catalog.ts';
	import { flowsText } from '#lib/i18n/flows.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { playerText } from '#lib/i18n/player.ts';
	import { programText } from '#lib/i18n/program.ts';
	import { reasonText } from '#lib/i18n/reason.ts';
	import { sideText } from '#lib/i18n/side.ts';
	import { voiceText } from '#lib/i18n/voice.ts';
	import { catalogText } from '#lib/i18n/catalog.ts';
	import { pathTo } from '#lib/path.ts';
	import { announce, lastSeconds, type Spoken } from '#lib/player/announce.ts';
	import { cue, keepAwake, unlock } from '#lib/player/cues.ts';
	import { voice } from '#lib/player/voice.svelte.ts';
	import Silhouette from '#lib/silhouette/Silhouette.svelte';
	import { cycleDuration } from '#lib/silhouette/skeleton.ts';
	import { player } from '#lib/state/player.svelte.ts';
	import { current as saved } from '#lib/state/run.svelte.ts';
	import { today } from '#lib/state/profiles.svelte.ts';
	import { settings } from '#lib/state/settings.svelte.ts';
	import { units } from '#lib/state/units.svelte.ts';
	import Describe from './Describe.svelte';
	import Icon from './Icon.svelte';
	import PainDialog from './PainDialog.svelte';
	import Reasons from './Reasons.svelte';
	import Stepper from './Stepper.svelte';
	import Tempo from './Tempo.svelte';

	interface Props {
		run: Run;
		profile: Profile;
		place: Place;
		week: number;
		onalarm: (alarm: Alarm | 'grossesse') => void;
	}
	let { run, profile, place, week, onalarm }: Props = $props();
	const t = $derived(playerText());
	/** Écart entre deux charges courantes : petit geste, puis grand mouvement. */
	const LOAD_STEPS = { metrique: [1, 2.5], imperial: [2.5, 5] } as const;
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
	/** Une douleur d'un seul côté pendant la séance change la façon de faire la suite. */
	const able = $derived(run.pains.reduce((person, { zone, side }) => (side ? withPain(person, zone, side) : person), profile));
	const reasons = $derived(checkExercise(exercise, able, today()).reasons);
	const item = $derived(shown.item.item);
	const changes = $derived(resting && shown.item !== current(run));
	const weights = $derived(shown.item.part === 'main' && !item.ramp && isLoaded(exercise) && item.unit === 'reps');
	/** Poids proposé, tant que la personne n'en a noté aucun. */
	const start = $derived((shown.item.part === 'main' || (flow && flows[flow].kind === 'muscu')) && !shown.item.load ? suggestLoad(exercise, item, profile, today(), units.system) : undefined);
	/** Ni les bilans, ni la montée en charge n'ont de tempo. */
	const pace = $derived(item.most || item.ramp ? undefined : paceOf(exercise, item, findExercise));
	/** La silhouette suit le tempo demandé, et dit où elle en est. */
	const paced = $derived(pace && atTempo(exercise.illustration, pace));
	let step = $state<number>();
	const follow = (time: number) => {
		if (pace?.kind === 'tempo') step = stepAt(pace.steps, time);
	};
	/** Un mouvement en plusieurs étapes garde son dessin : seule sa vitesse change. */
	const speed = $derived(
		item.tempo && !paced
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
			// La séance finie affiche un autre écran : c'est le moment de le dire.
			if (saved.latest?.phase === 'fin') say(saved.latest);
			else voice.stop();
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

	const calm = (entry: Run['items'][number]) => flow !== undefined && (!isEffortFlow(flow) || entry.item.effort === 'leger');
	const words = $derived<Spoken>({
		t: voiceText(),
		name: (id) => exerciseText(id).name,
		steps: (id) => exerciseText(id).steps,
		notes: (id) => checkExercise(findExercise(id)!, able, today()).reasons.map(reasonText),
		side: (id) => {
			const one = findExercise(id)!;
			const only = onlySideFor(one, able, today());
			return only ? voiceText().onlySide[only] : one.unilateral ? voiceText().perSide : '';
		},
		load: (kilos) => String(units.loadValue(kilos)).replace('.', i18n.t.decimal),
		imperial: units.system === 'imperial',
		calm
	});
	/** Dernier état annoncé. */
	let told: Run | undefined;
	let second: number | undefined;
	function say(next: Run) {
		if (!settings.value.voice) return;
		const speech = announce(told, next, words);
		told = next;
		if (speech) voice.say(speech.lines, speech.after);
	}
	$effect(() => {
		const next = run;
		untrack(() => {
			if (next.paused !== undefined) voice.stop();
			else say(next);
		});
	});
	$effect(() => {
		const at = time;
		untrack(() => {
			if (settings.value.voice && run.paused === undefined && lastSeconds(run, second, at)) voice.say([voiceText().last], true);
			second = at;
		});
	});
	/** Réactivée, la voix reprend depuis le début de ce qui est à l'écran. */
	const toggleVoice = async () => {
		await settings.set('voice', !settings.value.voice);
		told = undefined;
		if (settings.value.voice) say(run);
		else voice.stop();
	};

	const fill = $derived(fillOf(run));
	/** Avancée de l'anneau : ce qui reste d'un minuteur, ce qui est fait d'un chronomètre. */
	const ring = $derived(running ? Math.min(1, (time ?? 0) / spanOf(run)) : 1);
	const digits = (seconds: number) => (seconds >= 60 ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}` : String(seconds));
	const stopping = $derived(run.phase === 'decompte' || run.phase === 'effort');
	const main = $derived.by((): { label: string; action: Parameters<typeof player.act>[0] } => {
		if (resting) return { label: t.next, action: { type: 'fin-repos' } };
		if (run.phase === 'saisie') return { label: t.save, action: { type: 'fait', amount: counted } };
		if (stopping) return { label: t.stopTime, action: { type: 'fait' } };
		if (isTimed(shown.item)) return { label: t.begin, action: { type: 'demarrer' } };
		return { label: countsReps(shown.item) ? t.finished : t.done, action: { type: 'fait', amount: made } };
	});
	/** Sous le nombre, quand rien ne tourne : jusqu'où pousser l'effort. */
	const hint = $derived(
		item.most ? (isStopwatch(shown.item) ? t.mostTime : isTimed(shown.item) ? t.mostMinute : t.mostReps)
		: item.ramp ? set.loadRamp
		: item.reserve !== undefined && item.unit === 'reps' ? set.reserveText(item.reserve)
		: item.effort ? `${set.effort}${i18n.t.colon} ${programText().efforts[item.effort].name.toLowerCase()}` : undefined
	);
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

<div class="mt-3 pb-44 short:mt-2 short:pb-28">
	<!-- Toujours au même endroit, de la même taille : le chrono, ou les répétitions à faire. -->
	<div class={['card dial-card relative px-3 text-center', { 'border-mark': run.phase === 'effort' }]}>
		{#if voice.available}
			<button class="glass absolute top-2 right-2 z-1 grid size-12 place-items-center rounded-full text-mark" aria-label={settings.value.voice ? voiceText().off : voiceText().on} onclick={toggleVoice}>
				<Icon name={settings.value.voice ? 'voice' : 'mute'} />
			</button>
		{/if}
		<p class={['font-semibold', { 'text-mark': running, 'px-12': voice.available }]}>
			{#if running}
				{run.phase === 'decompte' ? t.ready : run.phase === 'effort' ? (item.most ? t.most : calm(current(run)) ? t.breathe : t.work) : run.side < current(run).sides ? t.switchSide : flow ? t.settle : t.rest}
			{:else if item.most && run.phase !== 'saisie'}{t.most}
			{:else}{isTimed(shown.item) ? set.time : set.reps}{/if}
		</p>
		<div class={['dial', { wide: settings.value.large }]} style:--ring={ring}>
			{#if running}
				<p class="number" role="timer" aria-label={t.timer(duration(time ?? 0))}>{digits(time ?? 0)}</p>
			{:else}
				<p class="number">{run.phase === 'saisie' ? counted : item.most ? (isTimed(shown.item) && !isStopwatch(shown.item) ? digits(shown.item.goal) : t.max) : isTimed(shown.item) ? digits(shown.item.goal) : made}</p>
			{/if}
		</div>
		<div class="flex min-h-12 flex-wrap items-center justify-center gap-2">
			{#if running}
				<button class="btn btn-quiet" onclick={() => act({ type: run.paused === undefined ? 'pause' : 'reprendre' })}>
					{run.paused === undefined ? t.hold : t.resume}
				</button>
				{#if resting}<button class="btn btn-quiet" onclick={() => act({ type: 'plus-de-repos' })}>{t.more}</button>{/if}
			{:else if hint}<p class="text-sm text-balance text-muted">{hint}</p>{/if}
		</div>
	</div>

	{#if resting}<h2 class="mt-4 short:mt-3">{t.after}</h2>{/if}
	<!-- Nom et geste ensemble : ils se lisent sans défiler, même sur un petit téléphone. -->
	<div class={['stage exercise', resting ? 'mt-2' : 'mt-3']}>
		<div class="min-w-0">
			<p class="flex flex-wrap gap-1.5 text-sm">
				<span class="chip border-mark text-mark">{flow ? flowsText().names[flow].name : run.source.kind === 'mini' ? t.mini : run.source.kind === 'perso' && shown.item.part === 'main' ? run.source.name : t.parts[shown.item.part]}</span>
				{#if item.ramp}<span class="chip">{t.ramp}</span>
				{:else if item.sets > 1}<span class="chip">{t.set(shown.set, item.sets)}</span>{/if}
				{#if shown.item.sides === 2}<span class="chip">{t.side(shown.side)}</span>{/if}
			</p>
			<h1 class="mt-2">{text.name}</h1>
			{#if !item.most}
				<p class="mt-1 text-muted">{t.amount(shown.item, duration)}{` ${sideText(exercise, able, today())}`.trimEnd()}{shown.item.load ? ` · ${units.load(shown.item.load)}` : ''}</p>
			{/if}
		</div>
		<div class="player-stage" data-morph={exercise.id}>
			{#key exercise.id}
				<Silhouette
					illustration={paced ?? exercise.illustration}
					ontime={paced && follow}
					sex={profile.sex}
					highlight={{ primary: exercise.primary, secondary: exercise.secondary }}
					{speed}
					class={run.index === opened ? 'figure' : 'enter figure'}
					label={catalogText().animated(text.name)}
				/>
			{/key}
		</div>
	</div>

	{#if pace}
		<section class="mt-2">
			<h2 class="sr-only">{programText().pace.title}</h2>
			<Tempo {pace} step={paced && step} />
		</section>
	{/if}

	<div class="min-w-0">
		<div aria-live="polite" class="sr-only">
			{#if resting}{changes ? `${t.rest}. ${t.after}${i18n.t.colon} ${text.name}` : t.rest}{:else if run.phase === 'effort'}{t.work}{/if}
		</div>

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

		{#if run.phase === 'pret' && !isTimed(shown.item) && !item.most && (isRecorded(shown.item) || weights)}
			<div class="card mt-3 divide-y divide-line px-4 *:py-2">
				{#if isRecorded(shown.item)}<Stepper label={t.madeReps} value={made} onchange={(value) => (made = value)} />{/if}
				{#if weights}<Stepper
					label={t.load(units.mass)}
					value={shown.item.load === undefined ? undefined : units.loadValue(shown.item.load)}
					step={LOAD_STEPS[units.system][exercise.pattern === 'isolation' ? 0 : 1]}
					max={units.system === 'imperial' ? 1100 : 500}
					empty={t.noLoad}
					onchange={(value) => act({ type: 'charge', load: units.loadFrom(value) })}
				/>{/if}
			</div>
			{#if weights && !shown.item.load && !start}<p class="mt-2 text-sm text-muted">{set.loadFind(item.amount[0], item.reserve ?? 2)}</p>{/if}
		{/if}
		{#if start && (run.phase === 'pret' || changes)}
			<div class="mt-3" data-start>
				<p class="font-semibold">{set.loadStart(start.hold, units.load(start.load))}</p>
				<p class="mt-1 text-sm text-muted">
					{item.unit === 'reps' ? set.loadCheck(item.amount[0] + (item.reserve ?? 2)) : set.loadCarry}
					{#if start.hold === 'machine'}{set.loadMachine}{:else if start.hold.startsWith('bouteille')}{set.loadLight}{/if}
				</p>
				{#if weights && run.phase === 'pret'}
					<button class="btn btn-quiet mt-2" onclick={() => act({ type: 'charge', load: start.load })}>{set.loadUse(units.load(start.load))}</button>
				{/if}
			</div>
		{/if}

		{#if run.phase === 'pret' || resting}
			<p class="mt-3 text-muted empty:hidden">
				{#if resting && hint}{hint}{hint.endsWith('.') ? '' : '.'}{/if}
				{#if item.effort && item.reserve === undefined && !item.most && !item.ramp}{programText().efforts[item.effort].text}{/if}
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
		<div class="mt-3"><Describe {exercise} /></div>
	</div>
</div>

<div class="glass fixed inset-x-0 bottom-0 z-10 border-t border-line px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
	<div class="keep-cols mx-auto grid max-w-md grid-cols-2 gap-2 short:grid-cols-[1.5fr_1fr_1fr] short:*:px-0">
		<div class="col-span-2 short:col-span-1">
			<!-- Un seul bouton pour toutes les phases : le focus du clavier et du lecteur d'écran y reste. -->
			<button class={['btn min-h-16 w-full short:px-1', stopping ? 'btn-quiet' : 'btn-primary']} onclick={() => act(main.action)}>{main.label}</button>
		</div>
		<button class="btn min-h-14 short:min-h-16 border-2 border-danger text-danger" onclick={() => {
			voice.stop();
			pain.open();
		}}>{t.pain.button}</button>
		<button class="btn btn-quiet min-h-14 short:min-h-16" onclick={() => act({ type: 'passer' })}>{t.skip}</button>
	</div>
</div>
<PainDialog bind:this={pain} {run} profile={able} {place} {week} {onalarm} />

<style>
	.dial-card {
		padding-block: 0.75rem;
		background:
			radial-gradient(16rem 12rem at 50% 45%, var(--tint), transparent),
			linear-gradient(135deg, var(--surface), var(--surface-2));
	}
	/* L'anneau se vide avec le temps. Le nombre se règle sur sa largeur, pas sur la taille du texte. */
	.dial {
		position: relative;
		display: grid;
		width: min(9.5rem, 23dvh, 60vw);
		aspect-ratio: 1;
		margin: 0.5rem auto;
		place-items: center;
		container-type: size;
	}
	.dial::before {
		position: absolute;
		inset: 0;
		border-radius: 99rem;
		background: conic-gradient(var(--mark) calc(var(--ring) * 1turn), var(--control) 0);
		content: '';
		mask: radial-gradient(closest-side, transparent calc(100% - 0.5rem), #000 calc(100% - 0.45rem));
	}
	.number {
		font-size: 34cqw;
		font-weight: 750;
		font-variant-numeric: tabular-nums;
		letter-spacing: -0.03em;
		line-height: 1;
		white-space: nowrap;
	}
	/* Gros chiffres : toute la largeur de la carte, et une barre à la place de l'anneau. */
	.wide {
		width: 100%;
		height: clamp(5.5rem, 24dvh, 9rem);
		aspect-ratio: auto;
	}
	.wide::before {
		inset: auto 0 0;
		height: 0.5rem;
		background: linear-gradient(90deg, var(--mark) calc(var(--ring) * 100%), var(--control) 0);
		mask: none;
	}
	.wide .number {
		font-size: min(33cqw, 82cqh);
	}
	.exercise {
		display: grid;
		grid-template-columns: minmax(0, 1fr) min(46%, 27dvh);
		align-items: center;
		gap: 0.5rem;
		padding: 0.75rem 0.5rem 0.75rem 1rem;
	}
	.exercise h1 {
		font-family: var(--font-sans);
		font-size: 1.375rem;
		font-weight: 700;
		line-height: 1.2;
		letter-spacing: -0.02em;
		text-transform: none;
	}
	.player-stage {
		aspect-ratio: 1;
	}
	:global([data-big]) .exercise {
		grid-template-columns: minmax(0, 1fr);
		padding: 0.5rem;

		& h1 {
			font-size: 1.125rem;
		}
	}
	.player-stage > :global(.figure) {
		width: 100%;
		height: 100%;
	}
	@media (max-height: 700px) {
		.dial {
			width: min(6.5rem, 18dvh);
			margin-block: 0.25rem;
		}
		.wide {
			width: 100%;
			height: 5.5rem;
		}
		.dial-card {
			padding-block: 0.5rem;
		}
	}
</style>
