<script lang="ts">
	import type { Session } from '#lib/engine/program-types.ts';
	import type { Day } from '#lib/engine/types.ts';
	import { formatDay } from '#lib/i18n/day.ts';
	import { catalogText } from '#lib/i18n/catalog.ts';
	import { homeText } from '#lib/i18n/home.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { pathTo } from '#lib/path.ts';
	import { findExercise } from '#lib/data/catalog.ts';
	import { craftedOf } from '#lib/engine/select.ts';
	import Thumb from '#lib/silhouette/Thumb.svelte';
	import { profiles } from '#lib/state/profiles.svelte.ts';
	import Icon from './Icon.svelte';

	/**
	 * Résumé d'une séance, avec un lien vers son détail. `lead` : son titre quand c'est l'action
	 * principale de l'accueil. `calm` : une autre action passe avant elle.
	 */
	let { session, now, lead, calm = false }: { session: Session; now: Day; lead?: string; calm?: boolean } = $props();
	const t = $derived(homeText());
	/** L'exercice principal donne son image à la séance. */
	const exercise = $derived(findExercise((session.main[0] ?? session.tests[0])?.exerciseId));
	const missed = $derived(!session.done && session.date < now);
	const equipment = $derived.by(() => {
		const items = [...session.warmup, ...(session.balance ?? []), ...session.tests, ...session.main, ...session.cooldown];
		const names = items.flatMap((item) => {
			const found = findExercise(item.exerciseId);
			const craft = found && craftedOf(found);
			return [...(found?.equipment ?? []).map((name) => profileText().equipment[name]), ...(craft ? [catalogText().props[craft]] : [])];
		});
		return [...new Set(names)].join(', ') || catalogText().noEquipment;
	});
</script>

{#snippet picture(className: string)}
	<span class={className}>
		<Thumb illustration={exercise!.illustration} sex={profiles.active?.sex} highlight={{ primary: exercise!.primary, secondary: exercise!.secondary }} />
	</span>
{/snippet}
{#snippet chips()}
	{#if session.done}<span class="chip border-mark text-mark">✓ {t.done}</span>
	{:else if missed && !lead}<span class="chip">{t.missed}</span>{/if}
	{#if session.tests.length}<span class="chip">{t.test}</span>{/if}
	{#if session.light}<span class="chip">{t.light}</span>{/if}
{/snippet}

{#if lead}
	<section class="card hero p-5" data-morph={session.id}>
		<div class="flex items-center gap-3">
			<div class="min-w-0 flex-1">
				<h2 class="text-mark">{lead}</h2>
				<p class="name mt-2">{t.focuses[session.focus]}</p>
				<p class="mt-1 text-sm text-muted">
					{#if session.date !== now}<span class="block first-letter:uppercase">{formatDay(session.date)}</span>{/if}
					{t.minutes(session.minutes)} · {t.exercises(session.main.length + session.tests.length)}
				</p>
				<p class="mt-1 text-sm text-muted">{equipment}</p>
				<p class="mt-2 flex flex-wrap gap-1 empty:hidden">{@render chips()}</p>
			</div>
			{#if exercise}{@render picture('w-28 max-w-[30vw] flex-none')}{/if}
		</div>
		<a href={pathTo(`/programme/${session.id}`)} class={['btn mt-4 min-h-14 w-full', calm ? 'btn-quiet' : 'btn-primary']}>{t.today.open}</a>
	</section>
{:else}
	<a
		href={pathTo(`/programme/${session.id}`)}
		data-morph={session.id}
		class={['card flex min-h-20 items-center gap-2 overflow-hidden pr-3', { 'border-mark': session.date === now && !session.done }]}
	>
		{#if exercise}{@render picture('thumb w-22')}{/if}
		<span class="min-w-0 flex-1 py-3 pl-2">
			<span class="block text-sm text-muted first-letter:uppercase">{formatDay(session.date)}</span>
			<strong class="block">{t.focuses[session.focus]}</strong>
			<span class="mt-1 block text-sm text-muted">
				{t.minutes(session.minutes)} · {t.exercises(session.main.length + session.tests.length)}
			</span>
			<span class="mt-2 flex flex-wrap gap-1 empty:hidden">{@render chips()}</span>
		</span>
		<span class="flex-none text-muted"><Icon name="next" size={20} /></span>
	</a>
{/if}
