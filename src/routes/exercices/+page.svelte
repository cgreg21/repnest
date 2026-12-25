<script lang="ts">
	import ExerciseList from '#lib/components/ExerciseList.svelte';
	import HealthSummary from '#lib/components/HealthSummary.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import MoreDetails from '#lib/components/MoreDetails.svelte';
	import { catalog } from '#lib/data/catalog.ts';
	import { CATEGORIES, type Exercise } from '#lib/data/types.ts';
	import { assess } from '#lib/engine/assess.ts';
	import { checkExercise } from '#lib/engine/health.ts';
	import { isAvailable } from '#lib/engine/select.ts';
	import { EQUIPMENT, LEVELS, PLACES } from '#lib/engine/types.ts';
	import { catalogText, exerciseText } from '#lib/i18n/catalog.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { pathTo } from '#lib/path.ts';
	import { MUSCLES } from '#lib/silhouette/types.ts';
	import { filters, type Kind } from '#lib/state/filters.svelte.ts';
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

	const plain = (text: string) =>
		text
			.toLowerCase()
			.normalize('NFD')
			.replace(/[\u0300-\u036f]/g, '');
	const KINDS: readonly Kind[] = [...CATEGORIES, 'yoga', 'assis'];
	const isKind = (item: Exercise, kind: Kind) =>
		kind === 'yoga' ? item.yoga === true : kind === 'assis' ? item.posture.startsWith('assis') : item.category === kind;
	const matches = (item: Exercise) => {
		const { search, category, muscle, equipment, place, level } = filters.values;
		const words = plain(search).split(/\s+/).filter(Boolean);
		const text = plain(
			[exerciseText(item.id).name, ...item.primary.map((name) => t.muscles[name]), t.patterns[item.pattern], ...KINDS.filter((kind) => isKind(item, kind)).map((kind) => t.words[kind])].join(' ')
		);
		return (
			words.every((word) => text.includes(word)) &&
			(!category || isKind(item, category)) &&
			// Des filtres laissés par l'affichage avancé ne doivent rien cacher en affichage simple.
			(!settings.advanced ||
				((!muscle || item.primary.includes(muscle) || item.secondary.includes(muscle)) &&
					(!equipment ||
						(equipment === 'aucun' ? item.equipment.length === 0 : item.equipment.includes(equipment))) &&
					(!place || item.places.includes(place)) &&
					(!level || item.level === Number(level))))
		);
	};
	const group = $derived(settings.advanced ? filters.group : 'ok');
	/** Un nom qui contient tous les mots passe avant un muscle ou une catégorie. */
	const named = (item: Exercise) => plain(filters.values.search).split(/\s+/).every((word) => plain(exerciseText(item.id).name).includes(word));
	const shown = $derived(sorted[group].filter(matches).sort((a, b) => Number(named(b)) - Number(named(a))));
</script>

<svelte:head><title>{i18n.t.nav.exercises} · {i18n.t.app.name}</title></svelte:head>
<h1>{i18n.t.nav.exercises}</h1>

{#if profiles.ready && !profile}
	<a href={pathTo('/questionnaire')} class="btn btn-primary mt-6">{labels.manage.create}</a>
{:else if profile && blocked}
	<div class="mt-6 space-y-4"><HealthSummary person={profile} link /></div>
{:else if profile}
	<p class="mt-2 text-muted">{t.lead}</p>
	<label class="relative mt-5 block">
		<span class="sr-only">{t.search}</span>
		<span class="pointer-events-none absolute inset-y-0 left-4 flex items-center text-muted"><Icon name="search" size={20} /></span>
		<input type="search" class="field pl-12" placeholder={t.search} bind:value={filters.values.search} />
	</label>

	<fieldset class="chips mt-3">
		<legend class="sr-only">{t.category}</legend>
		{#each ['', ...KINDS] as const as value (value)}
			<label class="tab">
				<input type="radio" name="category" class="sr-only" {value} bind:group={filters.values.category} />
				{value ? t.kinds[value] : t.all}
			</label>
		{/each}
	</fieldset>

	{#if settings.advanced}
		<details class="card mt-3" open={filters.active > 0}>
			<summary class="flex min-h-12 cursor-pointer items-center justify-between px-4 font-semibold">
				{t.filters}{#if filters.active}<span class="chip text-mark">{filters.active}</span>{/if}
			</summary>
			<div class="grid gap-3 px-4 pt-1 pb-4">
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
				<button class="btn btn-quiet self-end" onclick={() => filters.reset()}>{t.reset}</button>
			</div>
		</details>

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
	{#if filters.values.category === 'yoga'}
		<a href={pathTo('/yoga')} class="card mt-3 flex min-h-14 items-center justify-between gap-3 px-4 py-3">{t.flows}<span class="text-mark"><Icon name="next" size={20} /></span></a>
	{/if}
	<p class="mt-3 text-sm text-muted">{t.leads[group]}</p>
	<p class="sr-only" role="status">{t.count(shown.length)}</p>

	{#if settings.advanced && group === 'ok' && noPull}
		<div class="card mt-4 p-4" role="note">
			<h2>{t.pullTitle}</h2>
			<p class="mt-1 text-sm">{t.pull}</p>
		</div>
	{/if}

	<h2 class="sr-only">{t.groups[group]}</h2>
	{#if shown.length}
		<div class="mt-4"><ExerciseList items={shown} sex={profile.sex} /></div>
	{:else}
		<p class="mt-6">{t.none}</p>
	{/if}
	<MoreDetails text={labels.display.exercises} />
{/if}
