<script lang="ts">
	import { toCalendar, upcomingSessions } from '#lib/engine/calendar.ts';
	import { addDays } from '#lib/engine/dates.ts';
	import type { Day } from '#lib/engine/types.ts';
	import { saveFile } from '#lib/files.ts';
	import { dataText } from '#lib/i18n/data.ts';
	import { plan } from '#lib/state/program.svelte.ts';
	import { settings } from '#lib/state/settings.svelte.ts';

	let { now }: { now: Day } = $props();
	const t = $derived(dataText().calendar);
	const reminders = { none: undefined, short: 30, long: 120 } as const;
	let period = $state<'month' | 'all'>('month');
	let reminder = $state<keyof typeof reminders>('short');
	let created = $state(false);
	let dialog: HTMLDialogElement;
	const sessions = $derived(upcomingSessions(plan.sessions, now, period === 'month' ? addDays(now, 27) : undefined));
	const create = async () => {
		const content = toCalendar(sessions, {
			time: settings.value.calendarTime, reminder: reminders[reminder], title: t.event, now: Date.now()
		});
		created = await saveFile('repnest-seances.ics', 'text/calendar', content);
	};
</script>

<button
	class="btn btn-quiet"
	onclick={() => {
		created = false;
		dialog.showModal();
	}}>{t.open}</button
>
<dialog bind:this={dialog} aria-labelledby="calendar-title" class="sheet">
	<h2 id="calendar-title">{t.title}</h2>
	<p class="mt-2 text-sm">{t.text}</p>
	<fieldset class="mt-4">
		<legend class="mb-2 font-semibold">{t.period}</legend>
		<div class="grid grid-cols-2 gap-2">
			{#each ['month', 'all'] as const as value (value)}
				<label class="tab"><input type="radio" name="period" class="sr-only" {value} bind:group={period} />{t[value]}</label>
			{/each}
		</div>
	</fieldset>
	<label class="mt-4 block">
		<span class="mb-2 block font-semibold">{t.time}</span>
		<input
			type="time"
			class="field"
			required
			value={settings.value.calendarTime}
			onchange={(event) => event.currentTarget.value && settings.set('calendarTime', event.currentTarget.value.slice(0, 5))}
		/>
	</label>
	<fieldset class="mt-4">
		<legend class="mb-2 font-semibold">{t.reminder}</legend>
		<div class="grid grid-cols-3 gap-2">
			{#each ['none', 'short', 'long'] as const as value (value)}
				<label class="tab text-center"><input type="radio" name="reminder" class="sr-only" {value} bind:group={reminder} />{t.reminders[value]}</label>
			{/each}
		</div>
	</fieldset>
	<p class="mt-4 text-sm text-muted">{t.private} {t.again}</p>
	{#if created}<p class="mt-3 text-mark" role="status">{t.created}</p>{/if}
	<div class="mt-4 grid gap-2">
		{#if sessions.length}<button class="btn btn-primary" onclick={create}>{t.create(sessions.length)}</button>
		{:else}<p>{t.none}</p>{/if}
		<button class="btn btn-quiet" onclick={() => dialog.close()}>{created ? dataText().close : dataText().cancel}</button>
	</div>
</dialog>
