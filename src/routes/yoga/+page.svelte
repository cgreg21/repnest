<script lang="ts">
	import Banner from '#lib/components/Banner.svelte';
	import HealthSummary from '#lib/components/HealthSummary.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { catalog, findExercise } from '#lib/data/catalog.ts';
	import { FLOW_AREAS, FLOW_KINDS, flows, type FlowKind } from '#lib/data/flows.ts';
	import { assess } from '#lib/engine/assess.ts';
	import { flowPlaces, flowsFor, positionsOf, type FlowChoice } from '#lib/engine/flow.ts';
	import { LOADED, type Equipment } from '#lib/engine/types.ts';
	import { flowsText } from '#lib/i18n/flows.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { pathTo } from '#lib/path.ts';
	import Thumb from '#lib/silhouette/Thumb.svelte';
	import { flowView } from '#lib/state/flows.svelte.ts';
	import { profiles, today } from '#lib/state/profiles.svelte.ts';

	const t = $derived(flowsText());
	const now = today();
	const profile = $derived(profiles.active);
	const blocked = $derived(profile ? assess(profile, now).blocks.length > 0 : false);
	const places = $derived(profile ? flowPlaces(profile) : []);
	const place = $derived(flowView.place && places.includes(flowView.place) ? flowView.place : places.at(-1));
	const choices = $derived(profile && !blocked ? flowsFor(profile, catalog, now, place) : []);
	const kinds = $derived(FLOW_KINDS.filter((kind) => choices.some(({ id }) => flows[id].kind === kind)));
	const kind = $derived<FlowKind | undefined>(flowView.kind && kinds.includes(flowView.kind) ? flowView.kind : kinds[0]);
	const shown = $derived(choices.filter(({ id }) => flows[id].kind === kind));
	/** La musculation se range par partie du corps ; les autres familles tiennent en une liste. */
	const groups = $derived(
		kind === 'muscu'
			? FLOW_AREAS.map((area) => ({ title: t.areas[area], items: shown.filter(({ id }) => flows[id].area === area) })).filter(({ items }) => items.length > 0)
			: kind ? [{ title: t.kinds[kind], items: shown }] : []
	);
	const GEAR: readonly Equipment[] = [...LOADED, 'elastiques', 'barre-traction'];
	/** Image de la séance : une posture du milieu, plus parlante que la mise en route. */
	const cover = ({ versions }: FlowChoice) => findExercise(versions[0]!.items[Math.floor(versions[0]!.items.length / 2)]!.exerciseId)!;
</script>

<svelte:head><title>{t.title} · {i18n.t.app.name}</title></svelte:head>
<Banner scene="yoga"><h1 data-morph="/yoga">{t.title}</h1></Banner>
{#if profile && blocked}
	<div class="mt-6 space-y-4"><HealthSummary person={profile} link /></div>
{:else if profile}
	<p class="mt-2 text-muted">{t.lead(choices.length)}</p>
	<!-- Trois puis deux : aucun choix ne reste seul sur sa ligne. -->
	<fieldset class={['mt-4', kinds.length === 5 ? 'keep-cols grid grid-cols-6 gap-2 *:col-span-2 *:nth-[n+5]:col-span-3' : 'chips']}>
		<legend class="sr-only">{t.family}</legend>
		{#each kinds as value (value)}
			<label class="tab"><input type="radio" name="kind" class="sr-only" {value} checked={value === kind} onchange={() => (flowView.kind = value)} />{t.kinds[value]}</label>
		{/each}
	</fieldset>
	{#if kind === 'muscu'}
		{#if places.length > 1}
			<fieldset class="mt-4">
				<legend class="mb-2 font-semibold">{t.where}</legend>
				<div class="grid grid-cols-2 gap-2">
					{#each places as value (value)}
						<label class="tab"><input type="radio" name="place" class="sr-only" {value} checked={value === place} onchange={() => (flowView.place = value)} />{t.places[value]}</label>
					{/each}
				</div>
			</fieldset>
		{/if}
		{#if !profile.equipment.some((item) => GEAR.includes(item))}<p class="mt-4 text-sm text-mark">{t.kit}</p>{/if}
	{/if}
	{#each groups as { title, items } (title)}
		<h2 class="mt-6">{title}</h2>
		<ul class="mt-3 grid gap-3">
			{#each items as choice (choice.id)}
				{const exercise = $derived(cover(choice))}
				<li>
					<a href={pathTo(`/yoga/${choice.id}`)} data-morph={choice.id} class="card flex min-h-24 items-center overflow-hidden">
						<span class="thumb w-24">
							<Thumb illustration={exercise.illustration} sex={profile.sex} highlight={{ primary: exercise.primary, secondary: exercise.secondary }} />
						</span>
						<span class="min-w-0 flex-1 px-4 py-3">
							<strong class="block leading-snug">{t.names[choice.id].name}</strong>
							<span class="mt-1 block text-sm text-muted">{t.names[choice.id].text}</span>
							<span class="mt-1 block text-sm text-mark">
								{positionsOf(choice, findExercise).map((item) => t.positions[item]).join(' · ')} · {t.minutes(choice.versions.map((item) => item.minutes))}
							</span>
						</span>
						<span class="pr-3 text-muted"><Icon name="next" size={20} /></span>
					</a>
				</li>
			{/each}
		</ul>
	{/each}
{:else if profiles.ready}
	<a href={pathTo('/questionnaire')} class="btn btn-primary mt-6">{profileText().manage.create}</a>
{/if}
