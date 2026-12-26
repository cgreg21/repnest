<script lang="ts">
	import { untrack } from 'svelte';
	import { isEffortFlow } from '#lib/data/flows.ts';
	import { act, flowOf, tally, type Run } from '#lib/engine/player.ts';
	import { RATINGS, type Rating } from '#lib/engine/program-types.ts';
	import type { Profile } from '#lib/engine/types.ts';
	import { exerciseText } from '#lib/i18n/catalog.ts';
	import { playerText } from '#lib/i18n/player.ts';
	import { programText } from '#lib/i18n/program.ts';
	import { pathTo } from '#lib/path.ts';
	import Cheer from './Cheer.svelte';
	import { go } from '#lib/shell.svelte.ts';
	import { player } from '#lib/state/player.svelte.ts';
	import { plan } from '#lib/state/program.svelte.ts';

	let { run, profile }: { run: Run; profile: Profile } = $props();
	const all = $derived(playerText());
	const t = $derived(all.end);
	const mini = $derived(run.source.kind === 'mini');
	const flow = $derived(flowOf(run));
	const count = $derived(tally(run));
	const ended = Date.now();
	const minutes = $derived(Math.max(1, Math.round((ended - run.startedAt) / 60_000)));
	/** « Terminer » touché trop tôt : il reste de quoi continuer. */
	const unfinished = $derived(act(run, { type: 'continuer' }, 0).phase !== 'fin');
	const empty = $derived(run.results.length === 0);
	/** Un exercice déjà prévu dans la séance n'est pas un remplaçant. */
	const inProgram = (id: string) => {
		const { source } = run;
		if (source.kind !== 'seance') return true;
		const session = plan.sessions.find((item) => item.programId === source.programId && item.id === source.sessionId);
		return session?.main.some((item) => item.exerciseId === id) ?? true;
	};
	/** Remplaçants choisis pendant la séance, relevés à l'arrivée : accepter modifie le programme. */
	const swaps = untrack(() =>
		run.items.flatMap((entry, i) => {
			const to = run.items[i + 1];
			return entry.left === 'douleur' && entry.part === 'main' && to?.part === 'main' && !inProgram(to.item.exerciseId)
				? [{ from: entry.item.exerciseId, to: to.item.exerciseId }]
				: [];
		})
	);
	let swapped = $state<string[]>([]);
	let busy = $state(false);
	const save = async (rating?: Rating) => {
		busy = true;
		await player.finish(rating);
		await go('/');
	};
</script>

<!-- Ni pour un simple échauffement, ni après une douleur. -->
{#if count.done > 0 && !run.pains.length}<Cheer />{/if}
<h1 class="mt-4">{mini && !flow ? t.mini : t.title}</h1>
{#if empty}
	<p class="mt-4">{t.empty}</p>
	<button class="btn btn-primary mt-5 min-h-14" disabled={busy} onclick={() => save()}>{t.leave}</button>
{:else}
	<dl class="card mt-5 grid grid-cols-2 divide-x divide-line py-5 text-center">
		<div class="flex flex-col-reverse gap-1">
			<dt class="text-sm text-muted">{flow && !isEffortFlow(flow) ? t.poses : t.sets}</dt>
			<dd class="font-display text-2xl">{count.done}<span class="text-base text-muted">{` / ${count.total}`}</span></dd>
		</div>
		<div class="flex flex-col-reverse gap-1">
			<dt class="text-sm text-muted">{t.minutes}</dt>
			<dd class="font-display text-2xl">{minutes}</dd>
		</div>
	</dl>
{/if}
{#if run.pains.length}
	<section class="card mt-4 border-danger p-5">
		<h2 class="text-danger">{t.painTitle}</h2>
		<p class="mt-2">{t.painText}</p>
		<div class="mt-3 flex flex-col items-start gap-2">
			{#each swaps as { from, to } (from)}
				{#if swapped.includes(from)}<p role="status" class="text-mark">✓ {t.swapped}</p>
				{:else}
					<button
						class="min-h-12 text-left text-mark underline underline-offset-4"
						onclick={async () => {
							await plan.replace(profile, from, to);
							swapped = [...swapped, from];
						}}>{t.swap(exerciseText(from).name, exerciseText(to).name)}</button
					>
				{/if}
			{/each}
			{#if run.pains.some((pain) => pain.zone !== 'autre')}
				<a href={pathTo('/questionnaire?partie=sante')} class="inline-flex min-h-12 items-center text-mark underline underline-offset-4">{t.painProfile}</a>
			{/if}
		</div>
	</section>
{/if}
{#if !empty}
	{#if mini}
		<button class="btn btn-primary mt-5 min-h-16 w-full" disabled={busy} onclick={() => save()}>{t.save}</button>
	{:else}
		<section class="card mt-4 p-5">
			<h2>{t.how}</h2>
			<p class="mt-1 text-sm text-muted">{t.howText}</p>
			<div class="mt-4 grid grid-cols-3 gap-2">
				{#each RATINGS as rating (rating)}
					<button class="btn min-h-16 px-2 {rating === 'bien' ? 'btn-primary font-sans text-[0.9375rem] font-semibold normal-case' : 'btn-quiet'}" disabled={busy} onclick={() => save(rating)}>
						{programText().ratings[rating]}
					</button>
				{/each}
			</div>
		</section>
	{/if}
{/if}
{#if unfinished}
	<button class="btn btn-quiet mt-4 min-h-14" disabled={busy} onclick={() => player.act({ type: 'continuer' })}>{t.goOn}</button>
{/if}
