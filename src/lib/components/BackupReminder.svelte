<script lang="ts">
	import { dataText } from '#lib/i18n/data.ts';
	import { exportBackup } from '#lib/state/data.ts';
	import { today } from '#lib/state/profiles.svelte.ts';
	import { settings } from '#lib/state/settings.svelte.ts';

	const t = $derived(dataText());
	let failed = $state(false);
	const save = async () => {
		try {
			await exportBackup();
		} catch {
			failed = true;
		}
	};
</script>

<section class="card p-5">
	<h2>{t.reminder.title}</h2>
	<p class="mt-2">{t.reminder.text}</p>
	<p class="mt-2 text-sm text-muted">{t.private}</p>
	{#if failed}<p class="mt-2 text-danger" role="alert">{t.failed}</p>{/if}
	<div class="mt-4 flex flex-wrap gap-2">
		<button class="btn btn-primary" onclick={save}>{t.save}</button>
		<button class="btn btn-quiet" onclick={() => settings.set('backupLaterOn', today())}>{t.reminder.later}</button>
	</div>
</section>
