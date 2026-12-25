<script lang="ts">
	import type { Exercise } from '#lib/data/types.ts';
	import type { Sex } from '#lib/engine/types.ts';
	import { catalogText, exerciseText } from '#lib/i18n/catalog.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import Icon from './Icon.svelte';
	import { pathTo } from '#lib/path.ts';
	import Thumb from '#lib/silhouette/Thumb.svelte';

	let { items, sex }: { items: readonly Exercise[]; sex?: Sex } = $props();
	const t = $derived(catalogText());
</script>

<ul class="grid gap-3">
	{#each items as item (item.id)}
		<li>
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
						{item.equipment.map((name) => i18n.t.profile.equipment[name]).join(', ') || t.noEquipment}
					</span>
				</span>
				<span class="pr-3 text-muted"><Icon name="next" size={20} /></span>
			</a>
		</li>
	{/each}
</ul>
