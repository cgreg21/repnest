<script lang="ts" module>
	/**
	 * Hauteur des lignes au moment de quitter la liste. Au retour, celles qui sont hors de l'écran
	 * gardent leur place sans être mises en page, et la liste s'ouvre au même endroit.
	 */
	const heights = new Map<string, number>();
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
	import { onNavigate } from '$app/navigation';
	import type { Exercise } from '#lib/data/types.ts';
	import type { Sex } from '#lib/engine/types.ts';
	import { catalogText, exerciseText } from '#lib/i18n/catalog.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { beforeShow } from '#lib/motion.ts';
	import Icon from './Icon.svelte';
	import { pathTo } from '#lib/path.ts';
	import Thumb from '#lib/silhouette/Thumb.svelte';

	let { items, sex }: { items: readonly Exercise[]; sex?: Sex } = $props();
	const t = $derived(catalogText());
	let list: HTMLUListElement;
	onNavigate(() => {
		const rows = [...list.children] as HTMLElement[];
		// Hauteur du contenu : le navigateur ajoute lui-même les marges intérieures.
		const { paddingTop, paddingBottom } = getComputedStyle(rows[0]!);
		const padding = parseFloat(paddingTop) + parseFloat(paddingBottom);
		for (const [i, item] of items.entries()) heights.set(item.id, rows[i]!.offsetHeight - padding);
	});
</script>

<ul bind:this={list} class="-my-1.5">
	{#each items as item (item.id)}
		{const height = $derived(heights.get(item.id))}
		<li class="row -mx-2 px-2 py-1.5" style:contain-intrinsic-height={height && `auto ${height}px`}>
			<a href={pathTo(`/exercices/${item.id}`)} class="card flex h-full items-center overflow-hidden">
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
						{item.equipment.map((name) => profileText().equipment[name]).join(', ') || t.noEquipment}
					</span>
				</span>
				<span class="pr-3 text-muted"><Icon name="next" size={20} /></span>
			</a>
		</li>
	{/each}
</ul>

<style>
	/* Le navigateur ne met en page que les lignes proches de l'écran. Les marges gardent ombre et contour. */
	.row {
		content-visibility: auto;
		contain-intrinsic-height: auto 8.625rem;
		/* La carte arrive de plus bas que sa ligne : elle ne doit pas y être coupée. */
		overflow-clip-margin: 4rem;
	}
</style>
