<script lang="ts">
	import type { Session } from '#lib/engine/program-types.ts';
	import type { Day } from '#lib/engine/types.ts';
	import { formatDay } from '#lib/i18n/day.ts';
	import { homeText } from '#lib/i18n/home.ts';
	import { pathTo } from '#lib/path.ts';
	import { findExercise } from '#lib/data/catalog.ts';
	import Thumb from '#lib/silhouette/Thumb.svelte';
	import { profiles } from '#lib/state/profiles.svelte.ts';
	import Icon from './Icon.svelte';

	/** Résumé d'une séance, avec un lien vers son détail. `hero` : la carte principale de l'accueil. */
	let { session, now, hero = false }: { session: Session; now: Day; hero?: boolean } = $props();
	const t = $derived(homeText());
	/** L'exercice principal donne son image à la séance. */
	const exercise = $derived(findExercise((session.main[0] ?? session.tests[0])?.exerciseId));
	const missed = $derived(!session.done && session.date < now);
</script>

{#snippet picture(className: string)}
	<span class={className}>
		<Thumb illustration={exercise!.illustration} sex={profiles.active?.sex} highlight={{ primary: exercise!.primary, secondary: exercise!.secondary }} />
	</span>
{/snippet}

<a
	href={pathTo(`/programme/${session.id}`)}
	data-morph={session.id}
	class={['card flex items-center', hero ? 'hero gap-3 p-5' : 'min-h-20 gap-2 overflow-hidden pr-3', { 'border-mark': !hero && session.date === now && !session.done }]}
>
	{#if exercise && !hero}{@render picture('thumb w-22')}{/if}
	<span class={['min-w-0 flex-1', { 'py-3 pl-2': !hero }]}>
		<span class="block text-sm text-muted first-letter:uppercase">{formatDay(session.date)}</span>
		<strong class={hero ? 'title mt-1 block text-lg' : 'block'}>{t.focuses[session.focus]}</strong>
		<span class="mt-1 block text-sm text-muted">
			{t.minutes(session.minutes)} · {t.exercises(session.main.length + session.tests.length)}
		</span>
		<span class="mt-2 flex flex-wrap gap-1 empty:hidden">
			{#if session.done}<span class="chip border-mark text-mark">✓ {t.done}</span>
			{:else if missed}<span class="chip">{t.missed}</span>{/if}
			{#if session.tests.length}<span class="chip">{t.test}</span>{/if}
			{#if session.light}<span class="chip">{t.light}</span>{/if}
		</span>
	</span>
	{#if hero}
		<span class="relative w-28 max-w-[27vw] flex-none pb-6">
			{#if exercise}{@render picture('block')}{/if}
			<span class="accent absolute right-0 bottom-0 flex size-10 items-center justify-center rounded-full"><Icon name="next" size={22} /></span>
		</span>
	{:else}<span class="flex-none text-muted"><Icon name="next" size={20} /></span>{/if}
</a>
