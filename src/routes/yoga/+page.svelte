<script lang="ts">
	import Banner from '#lib/components/Banner.svelte';
	import HealthSummary from '#lib/components/HealthSummary.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { catalog, findExercise } from '#lib/data/catalog.ts';
	import { flows } from '#lib/data/flows.ts';
	import { assess } from '#lib/engine/assess.ts';
	import { flowsFor, type FlowChoice } from '#lib/engine/flow.ts';
	import { flowsText } from '#lib/i18n/flows.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { pathTo } from '#lib/path.ts';
	import Thumb from '#lib/silhouette/Thumb.svelte';
	import { profiles, today } from '#lib/state/profiles.svelte.ts';

	const t = $derived(flowsText());
	const now = today();
	const profile = $derived(profiles.active);
	const blocked = $derived(profile ? assess(profile, now).blocks.length > 0 : false);
	const choices = $derived(profile && !blocked ? flowsFor(profile, catalog, now) : []);
	const groups = $derived(
		(['yoga', 'souplesse'] as const)
			.map((kind) => ({ kind, items: choices.filter(({ id }) => flows[id].yoga === (kind === 'yoga')) }))
			.filter(({ items }) => items.length > 0)
	);
	/** Image de la séance : une posture du milieu, plus parlante que la mise en route. */
	const cover = ({ versions }: FlowChoice) => findExercise(versions[0]!.items[Math.floor(versions[0]!.items.length / 2)]!.exerciseId)!;
</script>

<svelte:head><title>{t.title} · {i18n.t.app.name}</title></svelte:head>
<Banner scene="yoga"><h1 data-morph="/yoga">{t.title}</h1></Banner>
{#if profile && blocked}
	<div class="mt-6 space-y-4"><HealthSummary person={profile} link /></div>
{:else if profile}
	<p class="mt-2 text-muted">{t.lead}</p>
	{#each groups as { kind, items } (kind)}
		<h2 class="mt-6">{t.kinds[kind]}</h2>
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
								{flows[choice.id].positions.map((item) => t.positions[item]).join(' · ')} · {t.minutes(choice.versions.map((item) => item.minutes))}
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
