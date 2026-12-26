<script lang="ts">
	import { activeDays, streak, weekDays } from '#lib/engine/week.ts';
	import type { Day } from '#lib/engine/types.ts';
	import { dailyText } from '#lib/i18n/daily.ts';
	import { current } from '#lib/state/run.svelte.ts';
	import { plan } from '#lib/state/program.svelte.ts';

	import WeekDays from './WeekDays.svelte';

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
	<WeekDays {now} {active} />
	{#if run > 1}<p class="mt-3 text-sm text-mark">{t.streak(run)}</p>{/if}
</section>
