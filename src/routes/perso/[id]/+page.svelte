<script lang="ts">
	import { tick } from 'svelte';
	import { flip } from 'svelte/animate';
	import { page } from '$app/state';
	import HealthSummary from '#lib/components/HealthSummary.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Reasons from '#lib/components/Reasons.svelte';
	import Stepper from '#lib/components/Stepper.svelte';
	import { catalog, findExercise } from '#lib/data/catalog.ts';
	import { assess } from '#lib/engine/assess.ts';
	import { CUSTOM_ITEMS, CUSTOM_NAME, planCustom, type CustomItem, type CustomRow } from '#lib/engine/custom.ts';
	import { busyZones } from '#lib/engine/mini.ts';
	import { zoneOf } from '#lib/engine/split.ts';
	import { exerciseText } from '#lib/i18n/catalog.ts';
	import { customText } from '#lib/i18n/custom.ts';
	import { dailyText } from '#lib/i18n/daily.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { programText } from '#lib/i18n/program.ts';
	import { sideText } from '#lib/i18n/side.ts';
	import { contextFor } from '#lib/engine/player.ts';
	import { pathTo } from '#lib/path.ts';
	import { unlock } from '#lib/player/cues.ts';
	import { go } from '#lib/shell.svelte.ts';
	import Thumb from '#lib/silhouette/Thumb.svelte';
	import { customs } from '#lib/state/customs.svelte.ts';
	import { player } from '#lib/state/player.svelte.ts';
	import { profiles, today } from '#lib/state/profiles.svelte.ts';
	import { plan } from '#lib/state/program.svelte.ts';
	import { current } from '#lib/state/run.svelte.ts';

	const t = $derived(customText());
	const set = $derived(programText().set);
	const now = today();
	const profile = $derived(profiles.active);
	const blocked = $derived(profile ? assess(profile, now).blocks.length > 0 : false);
	const ready = $derived(profile && customs.ready(profile) && plan.ready(profile) && current.ready(profile));
	$effect(() => {
		if (!profile) return;
		void customs.load(profile);
		void plan.load(profile);
		void current.load(profile);
	});
	const custom = $derived(ready ? customs.find(page.params.id) : undefined);
	const week = $derived(plan.sessions.find((item) => !item.done && item.date >= now)?.week ?? 1);
	const built = $derived(profile && custom && !blocked ? planCustom(custom, profile, catalog, now, week) : undefined);
	/** Muscles déjà sollicités par le programme, hier, aujourd'hui ou demain. */
	const tired = $derived.by(() => {
		const busy = busyZones(plan.sessions, now);
		return built?.rows.some(({ exercise, item }) => item.reserve !== undefined && exercise.primary.some((muscle) => busy.has(zoneOf(muscle))));
	});

	const items = $derived(custom?.items ?? []);
	const save = (next: CustomItem[]) => custom && customs.change(custom.id, { items: next });
	const chosen = (id: string) => items.find((item) => item.exerciseId === id);
	const adjust = (id: string, changes: Partial<CustomItem>) => save(items.map((item) => (item.exerciseId === id ? { ...item, ...changes } : item)));
	/** Retire les nombres choisis : le conseil reprend. */
	const reset = (exerciseId: string) => save(items.map((item) => (item.exerciseId === exerciseId ? { exerciseId } : item)));

	/** Exercice dont le réglage est déplié. */
	let open = $state<string>();
	let list = $state<HTMLOListElement>();
	let said = $state('');
	/** Échange avec le voisin affiché : un exercice écarté, invisible ici, garde sa place. */
	const move = async (rows: CustomRow[], from: number, to: number) => {
		const [a, b] = [rows[from]!.exercise.id, rows[to]!.exercise.id];
		const [one, two] = [chosen(a)!, chosen(b)!];
		save(items.map((item) => (item === one ? two : item === two ? one : item)));
		said = t.moved(exerciseText(a).name, to + 1);
		await tick();
		// Déplacée dans la page, la ligne a perdu le focus. Au bout de la liste, il passe au bouton voisin.
		const buttons = [...(list?.children[to]?.querySelectorAll<HTMLButtonElement>('.order button') ?? [])];
		(buttons.find((button, i) => !button.disabled && i === (to < from ? 0 : 1)) ?? buttons.find((button) => !button.disabled))?.focus();
	};
	const calm = matchMedia('(prefers-reduced-motion: reduce)');
	/** Une longue durée se règle en minutes. */
	const unitOf = ({ bounds, item }: CustomRow) => (item.unit === 'secondes' && bounds.amount.step >= 60 ? 60 : 1);

	const start = async () => {
		if (!profile || !custom || !built) return;
		unlock();
		await player.startCustom(profile, custom, built.content, contextFor(profile, now, findExercise, plan.logs));
		await go('/seance');
	};
	let dialog = $state<HTMLDialogElement>();
	const remove = async () => {
		if (!custom) return;
		const { id } = custom;
		dialog?.close();
		await go('/perso');
		await customs.remove(id);
	};
</script>

<svelte:head><title>{custom?.name ?? t.title} · {i18n.t.app.name}</title></svelte:head>

{#if profile && blocked}
	<h1 class="mt-2">{t.title}</h1>
	<div class="mt-6 space-y-4"><HealthSummary person={profile} link /></div>
{:else if profile && custom && built}
	{const rows = $derived(built.rows)}
	<header class="card hero mt-3 p-5" data-morph={custom.id}>
		<h1 class="sr-only">{custom.name}</h1>
		<label>
			<span class="mb-1 block text-sm text-muted">{t.name}</span>
			<input
				class="field font-semibold"
				maxlength={CUSTOM_NAME}
				autocomplete="off"
				enterkeyhint="done"
				value={custom.name}
				onkeydown={(event) => event.key === 'Enter' && event.currentTarget.blur()}
				onchange={(event) => {
					const name = event.currentTarget.value.trim();
					if (name) customs.change(custom.id, { name });
					else event.currentTarget.value = custom.name;
				}}
			/>
		</label>
		{#if rows.length}
			<p class="mt-3 flex flex-wrap gap-2">
				<span class="chip">{t.exercises(rows.length)}</span>
				<span class="chip">{t.minutes(built.minutes)}</span>
			</p>
		{:else}<p class="mt-3 text-muted">{t.none}</p>{/if}
		{#if current.run}
			<p class="mt-4">{dailyText().idle.busy}</p>
			<a href={pathTo('/seance')} class="btn btn-primary mt-4 min-h-14 w-full">{dailyText().idle.resume}</a>
		{:else if rows.length}
			<button class="btn btn-primary mt-4 min-h-14 w-full" onclick={start}>{t.start}</button>
		{/if}
	</header>

	{#if tired}<p class="card mt-4 border-mark p-4 text-sm" role="note">{t.busy}</p>{/if}
	{#if built.dropped.length}
		<section class="card mt-4 border-danger p-4">
			<h2 class="text-danger">{t.dropped}</h2>
			<p class="mt-2 text-sm">{t.droppedText}</p>
			<ul class="mt-2">
				{#each built.dropped as id (id)}
					<li class="flex items-center justify-between gap-3">
						<a href={pathTo(`/exercices/${id}`)} class="flex min-h-12 min-w-0 items-center underline underline-offset-4">{exerciseText(id).name}</a>
						<button class="tool" aria-label={t.remove(exerciseText(id).name)} onclick={() => save(items.filter((item) => item.exerciseId !== id))}><Icon name="close" size={20} /></button>
					</li>
				{/each}
			</ul>
		</section>
	{/if}

	<p class="sr-only" role="status">{said}</p>
	<ol bind:this={list} class="mt-5 grid gap-3">
		{#each rows as row, i (row.exercise.id)}
			{const { exercise, item, advice, bounds } = $derived(row)}
			{const name = $derived(exerciseText(exercise.id).name)}
			{const mine = $derived(chosen(exercise.id))}
			{const unit = $derived(unitOf(row))}
			<li class="card overflow-hidden" animate:flip={{ duration: calm.matches ? 0 : 220 }}>
				<a href={pathTo(`/exercices/${exercise.id}`)} class="flex min-h-20 items-center">
					<span class="thumb w-20" data-morph={exercise.id}>
						<Thumb illustration={exercise.illustration} sex={profile.sex} highlight={{ primary: exercise.primary, secondary: exercise.secondary }} />
					</span>
					<span class="min-w-0 flex-1 px-4 py-2">
						<strong class="block leading-snug">{name}</strong>
						<span class="text-sm text-mark">{set.line(item)}{` ${sideText(exercise, profile, now)}`}</span>
					</span>
				</a>
				{#if row.reasons.length}<div class="px-4 pb-2 text-sm"><Reasons reasons={row.reasons} /></div>{/if}
				<div class="flex flex-wrap items-center gap-1 border-t border-line px-2 py-1">
					<button class="relative min-h-12 flex-auto px-2 text-left font-semibold text-mark" aria-expanded={open === exercise.id} aria-controls={`reglage-${i}`} onclick={() => (open = open === exercise.id ? undefined : exercise.id)}>
						{t.adjust}<span class="sr-only">{i18n.t.colon} {name}</span>
					</button>
					<div class="order ml-auto flex flex-none gap-1">
						<button class="tool" aria-label={t.up(name)} disabled={i === 0} onclick={() => move(rows, i, i - 1)}><Icon name="up" size={20} /></button>
						<button class="tool" aria-label={t.down(name)} disabled={i === rows.length - 1} onclick={() => move(rows, i, i + 1)}><Icon name="down" size={20} /></button>
						<button class="tool" aria-label={t.remove(name)} onclick={() => save(items.filter((one) => one.exerciseId !== exercise.id))}><Icon name="close" size={20} /></button>
					</div>
				</div>
				<div id={`reglage-${i}`} hidden={open !== exercise.id}>
					{#if open === exercise.id}
						<div class="enter space-y-3 px-4 pt-2 pb-3">
							<Stepper label={t.sets} value={item.sets} min={bounds.sets.min} max={bounds.sets.max} onchange={(sets) => adjust(exercise.id, { sets })} />
							<Stepper
								label={item.unit === 'reps' ? t.reps : unit > 1 ? t.minutesLabel : t.seconds}
								value={mine?.amount === undefined && item.amount[0] !== item.amount[1] ? undefined : item.amount[0] / unit}
								start={item.amount[1] / unit}
								step={bounds.amount.step / unit}
								min={bounds.amount.min / unit}
								max={bounds.amount.max / unit}
								empty={`${advice.amount[0] / unit}–${advice.amount[1] / unit}`}
								onchange={(value) => adjust(exercise.id, { amount: value * unit })}
							/>
							{#if mine?.sets !== undefined || mine?.amount !== undefined}
								<button class="min-h-12 text-left text-sm text-mark underline underline-offset-4" onclick={() => reset(exercise.id)}>{t.advice}</button>
							{:else}<p class="text-sm text-muted">{t.adviceText}</p>{/if}
						</div>
					{/if}
				</div>
			</li>
		{/each}
	</ol>
	{#if items.length < CUSTOM_ITEMS}
		<a href={pathTo(`/perso/${custom.id}/ajouter`)} class={['btn mt-4 min-h-14 w-full', rows.length ? 'btn-quiet' : 'btn-primary']}>{t.add}</a>
	{:else}<p class="mt-4 text-sm text-muted">{t.full(CUSTOM_ITEMS)}</p>{/if}

	{#if built.content.warmup.length + built.content.cooldown.length}
		<details class="card mt-5 p-4">
			<summary class="cursor-pointer font-semibold">{t.around}</summary>
			{#each [[t.before, built.content.warmup], [t.after, built.content.cooldown]] as const as [title, moves] (title)}
				{#if moves.length}
					<h3 class="mt-4 text-sm">{title}</h3>
					<ul class="mt-2 space-y-1 text-sm">
						{#each moves as move, i (i)}
							<li>{exerciseText(move.exerciseId).name} <span class="text-muted">· {move.ramp ? set.ramp : set.line(move)}</span></li>
						{/each}
					</ul>
				{/if}
			{/each}
		</details>
	{/if}
	<button class="mt-6 min-h-12 text-danger underline underline-offset-4" onclick={() => dialog?.showModal()}>{t.delete}</button>
	<dialog bind:this={dialog} aria-labelledby="delete-title" class="sheet">
		<h2 id="delete-title">{t.deleteTitle}</h2>
		<p class="mt-3">{t.deleteText}</p>
		<div class="mt-5 flex flex-wrap justify-end gap-2">
			<button class="btn btn-quiet" onclick={() => dialog?.close()}>{t.cancel}</button>
			<button class="btn bg-danger text-on-danger" onclick={remove}>{t.confirm}</button>
		</div>
	</dialog>
{:else if profile && ready}
	<h1 class="mt-2">{t.title}</h1>
	<p class="mt-4">{t.unknown}</p>
	<a href={pathTo('/perso')} class="btn btn-quiet mt-5">{t.title}</a>
{:else if profiles.ready && !profile}
	<h1 class="mt-2">{t.title}</h1>
	<a href={pathTo('/questionnaire')} class="btn btn-primary mt-6">{profileText().manage.create}</a>
{/if}

<style>
	.tool {
		display: grid;
		width: 3rem;
		height: 3rem;
		flex: none;
		place-items: center;
		border-radius: 0.875rem;
		color: var(--ink);
		cursor: pointer;
	}
	.tool:disabled {
		opacity: 0.3;
	}
</style>
