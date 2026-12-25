<script lang="ts">
	import type { Backup } from '#lib/engine/backup.ts';
	import { dataText } from '#lib/i18n/data.ts';
	import { formatDay } from '#lib/i18n/program.ts';
	import { eraseAll, exportBackup, readBackup, restoreBackup } from '#lib/state/data.ts';
	import { profiles } from '#lib/state/profiles.svelte.ts';
	import { settings } from '#lib/state/settings.svelte.ts';

	const t = $derived(dataText());
	let message = $state<{ text: string; bad?: boolean }>();
	let busy = $state(false);
	let found = $state.raw<Backup>();
	let replacing: HTMLDialogElement;
	let erasing: HTMLDialogElement;

	/** Une seule opération à la fois, avec un message clair si elle échoue. */
	const attempt = async (task: () => Promise<{ text: string; bad?: boolean } | undefined>, failure: string) => {
		busy = true;
		message = undefined;
		try {
			message = await task();
		} catch {
			message = { text: failure, bad: true };
		}
		busy = false;
	};
	const save = () => attempt(async () => ((await exportBackup()) ? { text: t.saved } : undefined), t.failed);
	const open = (input: HTMLInputElement) =>
		attempt(async () => {
			const file = input.files?.[0];
			// Vidé tout de suite : le même fichier peut être choisi à nouveau.
			input.value = '';
			if (!file) return undefined;
			const result = await readBackup(file);
			if (typeof result === 'string') return { text: t.refusals[result], bad: true };
			found = result;
			replacing.showModal();
			return undefined;
		}, t.refusals.autre);
	const replace = () => {
		const data = found;
		replacing.close();
		if (data) void attempt(async () => void (await restoreBackup(data)), t.restoreFailed);
	};
</script>

<h3 class="text-sm">{t.backup}</h3>
<p class="mt-2">{t.text}</p>
<p class="mt-2 text-sm text-muted">{t.private}</p>
<p class="mt-2 text-sm">{settings.value.backedUpOn ? t.last(formatDay(settings.value.backedUpOn)) : t.never}</p>
<div class="mt-3 grid gap-2">
	{#if profiles.active}<button class="btn btn-primary" disabled={busy} onclick={save}>{t.save}</button>{/if}
	<label class="btn btn-quiet focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-mark">
		<input type="file" accept=".json,application/json" class="sr-only" disabled={busy} onchange={(event) => open(event.currentTarget)} />
		{t.restore}
	</label>
	{#if profiles.active}<button class="btn btn-quiet text-danger" disabled={busy} onclick={() => erasing.showModal()}>{t.erase}</button>{/if}
</div>
{#if message}<p class={['mt-3', { 'text-danger': message.bad }]} role={message.bad ? 'alert' : 'status'}>{message.text}</p>{/if}

<dialog bind:this={replacing} aria-labelledby="replace-title" class="sheet">
	<h2 id="replace-title">{t.restoreTitle}</h2>
	{#if found}
		<p class="mt-3">{t.restoreFrom(formatDay(found.date))}</p>
		<ul class="mt-1 list-disc pl-5 marker:text-mark">
			{#each t.contents(found.profiles.length, found.sessions.filter((item) => item.done).length, found.minis.length) as line (line)}<li>{line}</li>{/each}
		</ul>
	{/if}
	{#if profiles.active}<p class="mt-3">{t.restoreText}</p>{/if}
	<div class="mt-5 grid gap-2">
		{#if profiles.active}<button class="btn btn-quiet" onclick={() => exportBackup()}>{t.saveFirst}</button>{/if}
		<button class="btn btn-primary" onclick={replace}>{t.replace}</button>
		<button class="btn btn-quiet" onclick={() => replacing.close()}>{t.cancel}</button>
	</div>
</dialog>
<dialog bind:this={erasing} aria-labelledby="erase-title" class="sheet">
	<h2 id="erase-title">{t.eraseTitle}</h2>
	<p class="mt-3">{t.eraseText}</p>
	<div class="mt-5 grid gap-2">
		<button class="btn btn-quiet" onclick={() => exportBackup()}>{t.saveFirst}</button>
		<button class="btn btn-quiet text-danger" onclick={() => eraseAll()}>{t.erase}</button>
		<button class="btn btn-quiet" onclick={() => erasing.close()}>{t.cancel}</button>
	</div>
</dialog>
