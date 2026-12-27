<script lang="ts">
	import AccessoryArt from '#lib/components/AccessoryArt.svelte';
	import Banner from '#lib/components/Banner.svelte';
	import HealthSummary from '#lib/components/HealthSummary.svelte';
	import Weigh from '#lib/components/Weigh.svelte';
	import { ACCESSORIES, ACCESSORY_IDS, fitsAccessory, NEVER } from '#lib/data/accessories.ts';
	import { core } from '#lib/data/catalog.ts';
	import { CRAFTED } from '#lib/data/types.ts';
	import { assess } from '#lib/engine/assess.ts';
	import { safeExercises } from '#lib/engine/health.ts';
	import { isAvailable } from '#lib/engine/select.ts';
	import { accessoriesText } from '#lib/i18n/accessories.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { pathTo } from '#lib/path.ts';
	import { profiles, today } from '#lib/state/profiles.svelte.ts';

	const t = $derived(accessoriesText());
	const profile = $derived(profiles.active);
	const health = $derived(profile && assess(profile, today()));
	const blocked = $derived(health !== undefined && health.blocks.length > 0);
	const adult = $derived(health !== undefined && health.age >= 16);
	const usable = $derived(
		profile ? safeExercises(core, profile, today()).flatMap(({ exercise }) => (isAvailable(exercise, profile) ? [exercise] : [])) : []
	);
	const list = $derived(
		ACCESSORY_IDS.filter((id) => adult || !ACCESSORIES[id].loaded).map((id) => ({ id, made: CRAFTED.some((item) => ACCESSORIES[id].props?.includes(item) && profile?.made?.includes(item)), count: usable.filter((exercise) => fitsAccessory(id, exercise)).length }))
	);
</script>

<svelte:head><title>{t.title} · {i18n.t.app.name}</title></svelte:head>
<Banner scene="accessoires"><h1 data-morph="/accessoires">{t.title}</h1></Banner>

{#if profile}
	<p class="mt-4">{t.lead}</p>
	{#if !adult}<p class="mt-2 text-sm text-muted" role="note">{t.young}</p>{/if}
	{#if blocked}<div class="mt-4"><HealthSummary person={profile} link /></div>{/if}
	<ul class="mt-4 space-y-3">
		{#each list as { id, count, made } (id)}
			<li>
				<a href={pathTo(`/accessoires/${id}`)} data-morph={id} class="card flex min-h-24 items-center gap-3 overflow-hidden py-2 pr-4 pl-3">
					<AccessoryArt {id} class="size-20 flex-none" />
					<span class="min-w-0 flex-1">
						<strong class="block leading-snug">{t.items[id].name}</strong>
						<span class="mt-1 block text-sm text-muted">{t.minutes(ACCESSORIES[id].minutes)}{#if !blocked}{` · ${t.exercises(count)}`}{/if}</span>
						{#if made}<span class="chip mt-2 border-mark text-mark">✓ {t.ready}</span>{/if}
					</span>
				</a>
			</li>
		{/each}
	</ul>
	{#if adult}<div class="mt-8"><Weigh /></div>{/if}

	<section class="card mt-8 border-danger p-5">
		<h2 class="text-danger">{t.never}</h2>
		<p class="mt-2">{t.neverText}</p>
		<ul class="mt-3 divide-y divide-line">
			{#each NEVER as id (id)}
				{const item = $derived(t.nevers[id])}
				<li class="py-3">
					<strong>{item.name}</strong>
					<p class="mt-1 text-sm">{item.why}</p>
					<p class="mt-1 text-sm text-muted">{t.instead}{i18n.t.colon} {item.instead}</p>
				</li>
			{/each}
		</ul>
	</section>
{/if}
