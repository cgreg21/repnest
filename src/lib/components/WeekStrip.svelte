<script lang="ts">
	import { activeDays, streak, weekDays } from '#lib/engine/week.ts';
	import type { Day } from '#lib/engine/types.ts';
	import { dailyText } from '#lib/i18n/daily.ts';
	import { formatDay } from '#lib/i18n/program.ts';
	import { current } from '#lib/state/run.svelte.ts';
	import { plan } from '#lib/state/program.svelte.ts';

	/** Jours actifs de la semaine. Un jour vide n'est jamais présenté comme un échec. */
	let { now }: { now: Day } = $props();
	const t = $derived(dailyText().week);
	const days = $derived(weekDays(now));
	const active = $derived(activeDays(plan.sessions, [...current.minis, ...plan.logs]));
	const run = $derived(streak(active, now));
	const planned = $derived(plan.sessions.filter((item) => days.includes(item.done?.date ?? item.date)));
</script>

<section class="card p-5">
	<div class="flex flex-wrap items-baseline justify-between gap-2">
		<h2>{t.title}</h2>
		<p class="text-sm text-muted">
			{#if planned.length}{t.sessions(planned.filter((item) => item.done).length, planned.length)}{/if}
		</p>
	</div>
	<ol class="mt-3 grid grid-cols-7 gap-1.5 text-center text-sm">
		{#each days as day, i (day)}
			<li class="rounded-md border py-2 {active.has(day) ? 'border-transparent bg-linear-to-r from-(--accent-2) to-(--accent-1) font-semibold text-on-accent' : day === now ? 'border-mark' : 'border-line text-muted'}">
				<span aria-hidden="true">{active.has(day) ? '✓' : t.days[i]}</span>
				<span class="sr-only">{formatDay(day)}{active.has(day) ? `, ${t.active}` : ''}</span>
			</li>
		{/each}
	</ol>
	{#if run > 1}<p class="mt-3 text-sm text-mark">{t.streak(run)}</p>{/if}
</section>
