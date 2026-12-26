<script lang="ts">
	import Banner from '#lib/components/Banner.svelte';
	import HealthSummary from '#lib/components/HealthSummary.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { catalog, findExercise } from '#lib/data/catalog.ts';
	import { assess } from '#lib/engine/assess.ts';
	import { planCustom } from '#lib/engine/custom.ts';
	import { customText } from '#lib/i18n/custom.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { pathTo } from '#lib/path.ts';
	import { go } from '#lib/shell.svelte.ts';
	import Thumb from '#lib/silhouette/Thumb.svelte';
	import { customs } from '#lib/state/customs.svelte.ts';
	import { profiles, today } from '#lib/state/profiles.svelte.ts';
	import { plan } from '#lib/state/program.svelte.ts';

	const t = $derived(customText());
	const now = today();
	const profile = $derived(profiles.active);
	const blocked = $derived(profile ? assess(profile, now).blocks.length > 0 : false);
	$effect(() => {
		if (!profile) return;
		void plan.load(profile);
		void customs.load(profile).then(() => customs.tidy());
	});
	const ready = $derived(profile && customs.ready(profile) && plan.ready(profile));
	const week = $derived(plan.sessions.find((item) => !item.done && item.date >= now)?.week ?? 1);
	const rows = $derived(
		profile && !blocked && ready
			? customs.list.flatMap((custom) => {
					const cover = findExercise(custom.items[0]?.exerciseId);
					return cover ? [{ custom, cover, minutes: planCustom(custom, profile, catalog, now, week).minutes }] : [];
				})
			: []
	);
	let busy = $state(false);
	const create = async () => {
		if (!profile || busy) return;
		busy = true;
		const id = await customs.create(profile, t.fresh(customs.list.length + 1));
		await go(`/perso/${id}`);
	};
</script>

<svelte:head><title>{t.title} · {i18n.t.app.name}</title></svelte:head>
<Banner scene="perso"><h1 data-morph="/perso">{t.title}</h1></Banner>
{#if profile && blocked}
	<div class="mt-6 space-y-4"><HealthSummary person={profile} link /></div>
{:else if profile && ready}
	<p class="mt-2 text-muted">{t.lead}</p>
	<button class="btn btn-primary mt-5 min-h-14 w-full" disabled={busy} onclick={create}>{t.create}</button>
	{#if rows.length}
		<ul class="mt-5 grid gap-3">
			{#each rows as { custom, cover, minutes } (custom.id)}
				<li>
					<a href={pathTo(`/perso/${custom.id}`)} data-morph={custom.id} class="card flex min-h-24 items-center overflow-hidden">
						<span class="thumb w-24">
							<Thumb illustration={cover.illustration} sex={profile.sex} highlight={{ primary: cover.primary, secondary: cover.secondary }} />
						</span>
						<span class="min-w-0 flex-1 px-4 py-3">
							<strong class="block leading-snug">{custom.name}</strong>
							<span class="mt-1 block text-sm text-mark">{[t.exercises(custom.items.length), ...(minutes ? [t.minutes(minutes)] : [])].join(' · ')}</span>
						</span>
						<span class="pr-3 text-muted"><Icon name="next" size={20} /></span>
					</a>
				</li>
			{/each}
		</ul>
	{:else}<p class="mt-5 text-muted">{t.empty}</p>{/if}
{:else if profiles.ready && !profile}
	<a href={pathTo('/questionnaire')} class="btn btn-primary mt-6">{profileText().manage.create}</a>
{/if}
