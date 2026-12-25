<script lang="ts">
	import { catalog } from '#lib/data/catalog.ts';
	import { exerciseText } from '#lib/i18n/catalog.ts';
	import MuscleMap from '#lib/silhouette/MuscleMap.svelte';
	import Silhouette from '#lib/silhouette/Silhouette.svelte';
	import Thumb from '#lib/silhouette/Thumb.svelte';
	import type { Sex } from '#lib/silhouette/types.ts';

	const sexes: Sex[] = ['femme', 'homme', 'neutre'];
	const speeds = [0.5, 1];
	const sides = ['face', 'dos'] as const;
	let sex = $state<Sex>('neutre');
	let speed = $state(1);
	let side = $state<(typeof sides)[number]>('face');
	let index = $state(0);
	const samples = catalog.map((item) => ({ ...item, name: exerciseText(item.id).name }));
	const current = $derived(samples[index]!);
	const highlight = $derived({ primary: current.primary, secondary: current.secondary });
</script>

<svelte:head><title>Silhouettes</title></svelte:head>
<div class="flex items-center justify-between gap-4">
	<h1>Silhouettes</h1>
	<span class="chip">{index + 1}/{samples.length}</span>
</div>
<section class="mt-5 grid gap-4">
	<div class="min-w-0">
		<div class="stage relative">
			<Silhouette
				illustration={current.illustration}
				{sex}
				{highlight}
				{speed}
				label="{current.name}, mouvement complet"
			/>
			<fieldset class="absolute top-3 right-3 flex gap-1">
				<legend class="sr-only">Vitesse</legend>
				{#each speeds as value (value)}
					<label class="tab min-w-12">
						<input type="radio" name="speed" class="sr-only" {value} bind:group={speed} />{value}×
					</label>
				{/each}
			</fieldset>
		</div>
		<div class="mt-2 flex max-h-60 flex-wrap gap-2 overflow-y-auto p-1">
			{#each samples as sample, i (sample.id)}
				<button
					class="stage relative w-16 flex-none cursor-pointer aria-pressed:border-mark"
					aria-pressed={i === index}
					onclick={() => (index = i)}
				>
					<Thumb illustration={sample.illustration} {sex} />
					<span class="sr-only">{sample.name}</span>
				</button>
			{/each}
		</div>
		<h2 class="mt-3 text-xl">{current.name}</h2>
	</div>
	<div class="card min-w-0 p-4">
		<div class="flex items-center justify-between gap-3">
			<h2>Muscles</h2>
			<fieldset class="flex gap-1">
				<legend class="sr-only">Côté affiché</legend>
				{#each sides as value (value)}
					<label class="tab min-w-16">
						<input type="radio" name="side" class="sr-only" {value} bind:group={side} />{value}
					</label>
				{/each}
			</fieldset>
		</div>
		<div class="stage mx-auto mt-4 max-w-sm">
			<MuscleMap {side} {sex} {highlight} label="Carte des muscles, vue de {side}" />
		</div>
		<p class="mt-4 flex flex-wrap items-center gap-2">
			<span class="size-3 bg-linear-to-br from-(--accent-2) to-(--accent-1)"></span> Principaux
			{#each current.primary as muscle (muscle)}<span class="chip">{muscle}</span>{/each}
		</p>
		<p class="mt-2 flex flex-wrap items-center gap-2">
			<span class="size-3 bg-(--muscle-2)"></span> Secondaires
			{#each current.secondary as muscle (muscle)}<span class="chip">{muscle}</span>{/each}
		</p>
	</div>
</section>

<fieldset class="mt-8 grid grid-cols-3 gap-2">
	<legend class="sr-only">Corps affiché</legend>
	{#each sexes as value (value)}
		<label class="tab">
			<input type="radio" name="sex" class="sr-only" {value} bind:group={sex} />{value}
		</label>
	{/each}
</fieldset>

<ul id="poses" class="mt-4 grid grid-cols-2 gap-3">
	{#each samples as sample (sample.id)}
		<li class="min-w-0">
			<div class="stage">
				<Thumb
					illustration={sample.illustration}
					{sex}
					highlight={{ primary: sample.primary, secondary: sample.secondary }}
				/>
			</div>
			<p class="mt-1 text-sm">{sample.name}</p>
		</li>
	{/each}
</ul>
