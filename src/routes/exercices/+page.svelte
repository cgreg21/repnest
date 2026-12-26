<script lang="ts">
	import ExerciseList from '#lib/components/ExerciseList.svelte';
	import HealthSummary from '#lib/components/HealthSummary.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import MoreDetails from '#lib/components/MoreDetails.svelte';
	import { catalog } from '#lib/data/catalog.ts';
	import type { Exercise } from '#lib/data/types.ts';
	import { assess } from '#lib/engine/assess.ts';
	import { checkExercise } from '#lib/engine/health.ts';
	import { isAvailable, isBare } from '#lib/engine/select.ts';
	import { EQUIPMENT, LEVELS, PLACES } from '#lib/engine/types.ts';
	import { catalogText } from '#lib/i18n/catalog.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { pathTo } from '#lib/path.ts';
	import { MUSCLES } from '#lib/silhouette/types.ts';
	import { filters, isKind, KINDS, QUICK } from '#lib/state/filters.svelte.ts';
	import { profiles, today } from '#lib/state/profiles.svelte.ts';
	import { settings } from '#lib/state/settings.svelte.ts';

	const t = $derived(catalogText());
	const labels = $derived(profileText());
	const profile = $derived(profiles.active);
	const blocked = $derived(profile ? assess(profile, today()).blocks.length > 0 : true);
	const GROUPS = ['ok', 'autre', 'ecarte'] as const;

	const sorted = $derived.by(() => {
		const groups: Record<(typeof GROUPS)[number], Exercise[]> = { ok: [], autre: [], ecarte: [] };
		if (!profile || blocked) return groups;
		const mine: readonly string[] = profile.health.conditions;
		for (const exercise of catalog) {
			// Réservé à une aide que la personne n'utilise pas : ni proposé, ni « écarté ».
			if (exercise.aids && !exercise.aids.some((aid) => mine.includes(aid))) continue;
			const forbidden = checkExercise(exercise, profile, today()).status === 'interdit';
			groups[forbidden ? 'ecarte' : isAvailable(exercise, profile) ? 'ok' : 'autre'].push(exercise);
		}
		return groups;
	});
	const noPull = $derived(
		!sorted.ok.some((item) => item.pattern === 'tirer' && item.equipment.length > 0)
	);

	/** « Assis » et « Mobilité » ont déjà leur raccourci. */
	const kinds = KINDS.filter((value) => value !== 'assis' && value !== 'mobilite');
	const matches = (item: Exercise) => {
		const { category, muscle, equipment, place, level, version } = filters.values;
		return (
			filters.allows(item) &&
			(!category || isKind(item, category)) &&
			(!version || (version === 'variante') === (item.variantOf !== undefined)) &&
			// Des filtres laissés par l'affichage avancé ne doivent rien cacher en affichage simple.
			(!settings.advanced ||
				((!muscle || item.primary.includes(muscle) || item.secondary.includes(muscle)) &&
					(!equipment ||
						(equipment === 'aucun' ? isBare(item) : item.equipment.includes(equipment))) &&
					(!place || item.places.includes(place)) &&
					(!level || item.level === Number(level))))
		);
	};
	const group = $derived(settings.advanced ? filters.group : 'ok');
	const shown = $derived(sorted[group].filter(matches));
	/** Filtres du volet en service, chacun retiré d'un geste sans rouvrir le volet. */
	const chosen = $derived.by(() => {
		const { category, muscle, equipment, place, level, version } = filters.values;
		const list: [keyof typeof filters.values, string][] = [];
		if (category) list.push(['category', t.kinds[category]]);
		if (version) list.push(['version', t.versionNames[version]]);
		if (settings.advanced) {
			if (muscle) list.push(['muscle', t.muscles[muscle]]);
			if (equipment) list.push(['equipment', equipment === 'aucun' ? t.noEquipment : labels.equipment[equipment]]);
			if (place) list.push(['place', labels.places[place]]);
			if (level) list.push(['level', t.levels[Number(level) as 1 | 2 | 3]]);
		}
		return list;
	});
	let opened = $state(false);
	const addPartner = () => {
		const saved = $state.snapshot(profile);
		if (saved) void profiles.save({ ...saved, equipment: [...saved.equipment, 'partenaire'] });
	};
</script>

<svelte:head><title>{i18n.t.nav.exercises} · {i18n.t.app.name}</title></svelte:head>
<h1 class="mt-2">{i18n.t.nav.exercises}</h1>

{#if profiles.ready && !profile}
	<a href={pathTo('/questionnaire')} class="btn btn-primary mt-6">{labels.manage.create}</a>
{:else if profile && blocked}
	<div class="mt-6 space-y-4"><HealthSummary person={profile} link /></div>
{:else if profile}
	<p class="mt-1 text-muted">{t.lead}</p>
	<div class="quick mt-4" role="group" aria-label={t.shortcuts}>
		{#each QUICK as name (name)}
			<button aria-pressed={filters.quick.includes(name)} onclick={() => filters.toggle(name)}>{t.quick[name]}</button>
		{/each}
		{#each chosen as [key, name] (key)}
			<button class="on" aria-label={t.remove(name)} onclick={() => (filters.values = { ...filters.values, [key]: '' })}>{name}<Icon name="close" size={16} /></button>
		{/each}
	</div>

	<details class="card mt-3" bind:open={opened}>
		<summary class="min-h-12 cursor-pointer px-4 font-semibold">{t.filters}</summary>
		<div class="grid gap-3 px-4 pt-1 pb-4">
			<fieldset class="chips">
				<legend class="sr-only">{t.category}</legend>
				{#each ['', ...kinds] as const as value (value)}
					<label class="tab">
						<input type="radio" name="category" class="sr-only" {value} bind:group={filters.values.category} />
						{value ? t.kinds[value] : t.all}
					</label>
				{/each}
			</fieldset>
			<label>
				<span class="mb-1 block text-sm text-muted">{t.version}</span>
				<select class="field" bind:value={filters.values.version}>
					<option value="">{t.allVersions}</option>
					{#each ['base', 'variante'] as const as value (value)}<option {value}>{t.versionNames[value]}</option>{/each}
				</select>
			</label>
			{#if settings.advanced}
				<label>
					<span class="mb-1 block text-sm text-muted">{t.muscle}</span>
					<select class="field" bind:value={filters.values.muscle}>
						<option value="">{t.allMuscles}</option>
						{#each MUSCLES as value (value)}<option {value}>{t.muscles[value]}</option>{/each}
					</select>
				</label>
				<label>
					<span class="mb-1 block text-sm text-muted">{t.equipment}</span>
					<select class="field" bind:value={filters.values.equipment}>
						<option value="">{t.allEquipment}</option>
						<option value="aucun">{t.noEquipment}</option>
						{#each EQUIPMENT.filter((item) => item !== 'tapis') as value (value)}
							<option {value}>{labels.equipment[value]}</option>
						{/each}
					</select>
				</label>
				<label>
					<span class="mb-1 block text-sm text-muted">{t.place}</span>
					<select class="field" bind:value={filters.values.place}>
						<option value="">{t.allPlaces}</option>
						{#each PLACES as value (value)}<option {value}>{labels.places[value]}</option>{/each}
					</select>
				</label>
				<label>
					<span class="mb-1 block text-sm text-muted">{t.level}</span>
					<select class="field" bind:value={filters.values.level}>
						<option value="">{t.allLevels}</option>
						{#each LEVELS as value (value)}<option value={String(value)}>{t.levels[value]}</option>{/each}
					</select>
				</label>
			{/if}
			<button class="btn btn-quiet self-end" onclick={() => filters.reset()}>{t.reset}</button>
		</div>
	</details>

	{#if settings.advanced}
		<fieldset class="mt-6 grid grid-cols-3 gap-2">
			<legend class="sr-only">{t.group}</legend>
			{#each GROUPS as value (value)}
				<label class="tab flex-col gap-1 text-center">
					<input type="radio" name="group" class="sr-only" {value} bind:group={filters.group} />
					{t.groups[value]}
					<span class="font-sans text-base font-semibold">{sorted[value].filter(matches).length}</span>
				</label>
			{/each}
		</fieldset>
	{/if}
	{#if ['yoga', 'renforcement', 'cardio'].includes(filters.values.category) || filters.quick.includes('mobilite')}
		<a href={pathTo('/yoga')} class="card mt-3 flex min-h-14 items-center justify-between gap-3 px-4 py-3">{t.flows}<span class="text-mark"><Icon name="next" size={20} /></span></a>
	{/if}
	<p class="mt-4 text-sm text-muted"><strong class="font-semibold text-ink" role="status">{t.count(shown.length)}</strong><span class="block">{t.leads[group]}</span></p>

	{#if settings.advanced && group === 'ok' && noPull}
		<div class="card mt-4 p-4" role="note">
			<h2>{t.pullTitle}</h2>
			<p class="mt-1 text-sm">{t.pull}</p>
		</div>
	{/if}

	<h2 class="sr-only">{t.groups[group]}</h2>
	{#if filters.quick.includes('duo') && !profile.equipment.includes('partenaire')}
		<div class="card mt-4 p-5">
			<h2>{t.duo.askTitle}</h2>
			<p class="mt-1">{t.duo.ask}</p>
			<button class="btn btn-primary mt-4" onclick={addPartner}>{t.duo.add}</button>
		</div>
	{:else if shown.length}
		<div class="mt-4"><ExerciseList items={shown} sex={profile.sex} /></div>
	{:else}
		<div class="card mt-4 p-5">
			<p>{t.none}</p>
			<button class="btn btn-quiet mt-4" onclick={() => filters.reset()}>{t.reset}</button>
		</div>
	{/if}
	<MoreDetails text={labels.display.exercises} />
{/if}

<style>
	.quick {
		display: flex;
		flex-wrap: wrap;
		gap: 0.375rem;
	}
	.quick button {
		display: inline-flex;
		min-height: 2.75rem;
		align-items: center;
		gap: 0.375rem;
		border: 1px solid var(--line);
		border-radius: 99px;
		background: var(--control);
		padding: 0.25rem 0.75rem;
		color: var(--muted);
		font-size: 0.875rem;
		font-weight: 600;
		cursor: pointer;
	}
	.quick :is(.on, [aria-pressed='true']) {
		border-color: var(--mark);
		background: linear-gradient(var(--tint), var(--tint)) var(--surface);
		color: var(--ink);
	}
	:global([data-contrast]) .quick :is(.on, [aria-pressed='true']) {
		border-width: 2px;
	}
</style>
