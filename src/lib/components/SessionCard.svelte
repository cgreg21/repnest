<script lang="ts">
	import type { Session } from '#lib/engine/program-types.ts';
	import type { Day } from '#lib/engine/types.ts';
	import { formatDay, programText } from '#lib/i18n/program.ts';
	import { pathTo } from '#lib/path.ts';
	import Icon from './Icon.svelte';

	/** Résumé d'une séance, avec un lien vers son détail. `hero` : la carte principale de l'accueil. */
	let { session, now, hero = false }: { session: Session; now: Day; hero?: boolean } = $props();
	const t = $derived(programText());
	const missed = $derived(!session.done && session.date < now);
</script>

<a
	href={pathTo(`/programme/${session.id}`)}
	data-morph={session.id}
	class={['card flex items-center gap-4', hero ? 'hero p-5' : 'min-h-20 px-4 py-3', { 'border-mark': !hero && session.date === now && !session.done }]}
>
	<span class="min-w-0 flex-1">
		<span class="block text-sm text-muted first-letter:uppercase">{formatDay(session.date)}</span>
		<strong class={hero ? 'title mt-1 block text-lg' : 'block'}>{t.focuses[session.focus]}</strong>
		<span class="mt-1 block text-sm text-muted">
			{t.session.minutes(session.minutes)} · {t.session.exercises(session.main.length + session.tests.length)}
		</span>
		<span class="mt-2 flex flex-wrap gap-1 empty:hidden">
			{#if session.done}<span class="chip border-mark text-mark">✓ {t.session.done}</span>
			{:else if missed}<span class="chip">{t.session.missed}</span>{/if}
			{#if session.tests.length}<span class="chip">{t.test}</span>{/if}
			{#if session.light}<span class="chip">{t.light}</span>{/if}
		</span>
	</span>
	<span class={['flex flex-none items-center justify-center rounded-full', hero ? 'accent size-12' : 'text-muted']}><Icon name="next" size={hero ? 24 : 20} /></span>
</a>
