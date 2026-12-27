<script lang="ts">
	import { page } from '$app/state';
	import AccessoryArt from '#lib/components/AccessoryArt.svelte';
	import ExerciseList from '#lib/components/ExerciseList.svelte';
	import HealthSummary from '#lib/components/HealthSummary.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Weigh from '#lib/components/Weigh.svelte';
	import { ACCESSORIES, findAccessory, fitsAccessory } from '#lib/data/accessories.ts';
	import { catalog, core } from '#lib/data/catalog.ts';
	import { FLOWS, flows } from '#lib/data/flows.ts';
	import { CRAFTED } from '#lib/data/types.ts';
	import { assess } from '#lib/engine/assess.ts';
	import { flowsFor } from '#lib/engine/flow.ts';
	import { safeExercises } from '#lib/engine/health.ts';
	import { isAvailable } from '#lib/engine/select.ts';
	import { accessoriesText } from '#lib/i18n/accessories.ts';
	import { flowsText } from '#lib/i18n/flows.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { pathTo } from '#lib/path.ts';
	import { profiles, today } from '#lib/state/profiles.svelte.ts';

	const t = $derived(accessoriesText());
	const profile = $derived(profiles.active);
	const id = $derived(findAccessory(page.params.id));
	const text = $derived(id && t.items[id]);
	const health = $derived(profile && assess(profile, today()));
	const young = $derived(id && ACCESSORIES[id].loaded && health && health.age < 16);
	const usable = $derived(
		profile && id
			? safeExercises(core, profile, today()).flatMap(({ exercise }) => (fitsAccessory(id, exercise) && isAvailable(exercise, profile) ? [exercise] : []))
			: []
	);
	/** À fabriquer avant de s'en servir. Les autres se trouvent déjà à la maison. */
	const object = $derived(CRAFTED.find((item) => id && ACCESSORIES[id].props?.includes(item)));
	const made = $derived(object !== undefined && (profile?.made?.includes(object) ?? false));
	const toggle = () => {
		const saved = $state.snapshot(profile);
		if (!saved || !object) return;
		const others = (saved.made ?? []).filter((item) => item !== object);
		void profiles.save({ ...saved, made: made ? others : [...others, object] });
	};
	const session = $derived.by(() => {
		const flow = id && FLOWS.find((one) => flows[one].object && ACCESSORIES[id].props?.includes(flows[one].object));
		return profile && flow ? flowsFor(profile, catalog, today(), undefined, flow)[0] : undefined;
	});
	/** Un contenant à remplir : son poids dépend de ce qu'on y met. */
	const fillable = $derived(id === 'bouteilles' || id === 'bidon');
</script>

<svelte:head><title>{text?.name ?? t.title} · {i18n.t.app.name}</title></svelte:head>

{#if !id || !text}
	<h1 class="mt-2">{t.unknown}</h1>
	<a href={pathTo('/accessoires')} class="btn btn-quiet mt-4">{t.open}</a>
{:else if profile}
	<header class="card hero mt-3 p-5" data-morph={id}>
		<AccessoryArt {id} class="mx-auto h-44 max-w-full" />
		<h1 class="mt-3">{text.name}</h1>
		<p class="mt-2">{text.use}</p>
		<p class="mt-3 flex flex-wrap gap-2">
			<span class="chip">{t.minutes(ACCESSORIES[id].minutes)}</span>
			{#if ACCESSORIES[id].loaded}<span class="chip">{t.loaded}</span>{/if}
		</p>
	</header>
	{#if young}
		<p class="card mt-4 border-mark p-5" role="note">{t.young}</p>
	{:else}
		<div class="mt-6 space-y-6">
			<section>
				<h2>{t.materials}</h2>
				<ul class="mt-2 list-disc space-y-1 pl-5 marker:text-mark">
					{#each text.materials as item (item)}<li>{item}</li>{/each}
				</ul>
			</section>
			<section>
				<h2>{t.steps}</h2>
				<ol class="mt-3 space-y-3">
					{#each text.steps as step, i (i)}
						<li class="flex gap-3"><span class="chip h-7 flex-none text-mark" aria-hidden="true">{i + 1}</span>{step}</li>
					{/each}
				</ol>
			</section>
			<section class="card border-mark p-5">
				<h2>{t.check}</h2>
				<ul class="mt-2 list-disc space-y-1 pl-5 marker:text-mark">
					{#each text.check as item (item)}<li>{item}</li>{/each}
				</ul>
			</section>
			{#if fillable}<Weigh />{/if}
			{#if object}
				<section>
					<button class="btn btn-quiet min-h-14 w-full" aria-pressed={made} onclick={toggle}>{#if made}<Icon name="check" size={20} />{/if}{t.made}</button>
					<p class="mt-2 text-sm text-muted" role="status">{made ? t.madeOn : t.madeOff}</p>
				</section>
			{/if}
			{#if session}
				<section>
					<h2 class="mb-3">{t.session}</h2>
					<a href={pathTo(`/yoga/${session.id}`)} data-morph={session.id} class="card flex min-h-20 items-center gap-3 px-4 py-3">
						<span class="min-w-0 flex-1">
							<strong class="block leading-snug">{flowsText().names[session.id].name}</strong>
							<span class="mt-1 block text-sm text-muted">{flowsText().names[session.id].text}</span>
							<span class="mt-1 block text-sm text-mark">{flowsText().minutes(session.versions.map(({ minutes }) => minutes))}</span>
						</span>
						<span class="text-muted"><Icon name="next" size={20} /></span>
					</a>
				</section>
			{/if}
			<section>
				<h2 class="mb-3">{t.uses}</h2>
				{#if health && health.blocks.length > 0}<HealthSummary person={profile} link />
				{:else if usable.length}<ExerciseList items={usable} sex={profile.sex} />
				{:else}<p>{t.exercises(0)}.</p>{/if}
			</section>
		</div>
	{/if}
{/if}
