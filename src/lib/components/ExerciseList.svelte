<script lang="ts" module>
	/**
	 * Hauteur des lignes au moment de quitter la liste. Au retour, celles qui sont hors de l'écran
	 * gardent leur place sans être mises en page, et la liste s'ouvre au même endroit.
	 */
	const heights = new Map<string, number>();
	/** Lignes ajoutées à la page à chaque fois : mille d'un coup la bloqueraient. */
	const PART = 60;
	/** Lignes présentes au moment de quitter chaque page, remises telles quelles au retour. */
	const reached = new Map<string, number>();
	// Le navigateur attendrait une image de plus pour afficher les lignes visibles : trop tard pour la
	// vignette qui revient à sa place.
	beforeShow(() => {
		const seen = [...document.querySelectorAll<HTMLElement>('.row')].filter((row) => {
			const { top, bottom } = row.getBoundingClientRect();
			return top < innerHeight && bottom > 0;
		});
		for (const row of seen) row.style.contentVisibility = 'visible';
	});
</script>

<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { onNavigate } from '$app/navigation';
	import type { Exercise } from '#lib/data/types.ts';
	import type { Sex } from '#lib/engine/types.ts';
	import { catalogText, exerciseText } from '#lib/i18n/catalog.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { craftedOf } from '#lib/engine/select.ts';
	import { beforeShow } from '#lib/motion.ts';
	import Icon from './Icon.svelte';
	import { pathTo } from '#lib/path.ts';
	import Thumb from '#lib/silhouette/Thumb.svelte';

	interface Props {
		items: readonly Exercise[];
		sex?: Sex;
		/** Mode choix : un appui coche l'exercice au lieu d'ouvrir sa fiche. */
		onpick?: (id: string) => void;
		picked?: ReadonlySet<string>;
		/** Plus rien à ajouter : seuls les exercices cochés répondent. */
		full?: boolean;
	}
	let { items, sex, onpick, picked, full = false }: Props = $props();
	const t = $derived(catalogText());
	let list: HTMLUListElement;
	let limit = $state(reached.get(location.pathname) ?? PART);
	const rows = $derived(items.slice(0, limit));
	/** Bien avant d'arriver en bas, la suite se prépare. Un appareil lent livre plusieurs états d'un coup : le dernier compte. */
	const more: Attachment = (end) => {
		const observer = new IntersectionObserver((entries) => entries.at(-1)!.isIntersecting && (limit += PART), { rootMargin: '1500px' });
		observer.observe(end);
		return () => observer.disconnect();
	};
	const path = location.pathname;
	onNavigate(() => {
		reached.set(path, limit);
		const lines = [...list.children] as HTMLElement[];
		// Hauteur du contenu : le navigateur ajoute lui-même les marges intérieures.
		if (!lines[0]) return;
		const { paddingTop, paddingBottom } = getComputedStyle(lines[0]);
		const padding = parseFloat(paddingTop) + parseFloat(paddingBottom);
		for (const [i, item] of rows.entries()) heights.set(item.id, lines[i]!.offsetHeight - padding);
	});
</script>

<ul bind:this={list} class="-my-1.5">
	{#each rows as item (item.id)}
		{const height = $derived(heights.get(item.id))}
		{const craft = $derived(craftedOf(item))}
		<li class="row -mx-2 px-2 py-1.5" style:contain-intrinsic-height={height && `auto ${height}px`}>
			{#snippet content()}
				<span class="thumb w-28" data-morph={item.id}>
					<Thumb
						illustration={item.illustration}
						{sex}
						highlight={{ primary: item.primary, secondary: item.secondary }}
					/>
				</span>
				<span class="min-w-0 flex-1 px-4 py-3">
					<strong class="block leading-snug">{exerciseText(item.id).name}</strong>
					<span class="mt-1 block text-sm text-muted">
						{item.primary.map((muscle) => t.muscles[muscle]).join(', ')}
					</span>
					<span class="mt-1 block text-sm text-muted">
						{item.equipment.map((name) => profileText().equipment[name]).join(', ') || (craft ? t.props[craft] : t.noEquipment)}
					</span>
				</span>
			{/snippet}
			{#if onpick}
				{const on = $derived(picked?.has(item.id) ?? false)}
				<button class={['card flex h-full w-full items-center overflow-hidden text-left', { 'border-mark': on }]} aria-pressed={on} disabled={full && !on} onclick={() => onpick(item.id)}>
					{@render content()}
					<span class={['mr-3 grid size-8 flex-none place-items-center rounded-full border-2', on ? 'border-mark bg-mark text-surface' : 'border-muted']}>
						{#if on}<Icon name="check" size={18} />{/if}
					</span>
				</button>
			{:else}
				<a href={pathTo(`/exercices/${item.id}`)} class="card flex h-full items-center overflow-hidden">
					{@render content()}
					<span class="pr-3 text-muted"><Icon name="next" size={20} /></span>
				</a>
			{/if}
		</li>
	{/each}
</ul>
{#key limit}{#if limit < items.length}<div {@attach more}></div>{/if}{/key}

<style>
	/* Le navigateur ne met en page que les lignes proches de l'écran. Les marges gardent ombre et contour. */
	.row {
		content-visibility: auto;
		contain-intrinsic-height: auto 8.625rem;
		/* La carte arrive de plus bas que sa ligne : elle ne doit pas y être coupée. */
		overflow-clip-margin: 4rem;
	}
</style>
