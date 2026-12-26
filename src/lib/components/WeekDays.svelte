<script lang="ts">
	import { weekDays } from '#lib/engine/week.ts';
	import type { Day } from '#lib/engine/types.ts';
	import { dailyText } from '#lib/i18n/daily.ts';
	import { formatDay } from '#lib/i18n/day.ts';

	/** Les sept jours de la semaine, ceux où quelque chose a été fait cochés. */
	let { now, active }: { now: Day; active: ReadonlySet<Day> } = $props();
	const t = $derived(dailyText().week);
</script>

<ol class="mt-3 grid grid-cols-7 gap-1.5 text-center text-sm">
	{#each weekDays(now) as day, i (day)}
		<li class="rounded-md border py-2 {active.has(day) ? 'border-transparent bg-linear-to-r from-(--accent-2) to-(--accent-1) font-semibold text-on-accent' : day === now ? 'border-mark' : 'border-line text-muted'}">
			<span aria-hidden="true">{active.has(day) ? '✓' : t.days[i]}</span>
			<span class="sr-only">{formatDay(day)}{active.has(day) ? `, ${t.active}` : ''}</span>
		</li>
	{/each}
</ol>
