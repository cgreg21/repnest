<script lang="ts">
	import { ageOn } from '#lib/engine/dates.ts';
	import { isTeen } from '#lib/engine/assess.ts';
	import type { Phase } from '#lib/engine/questionnaire.ts';
	import type { Profile } from '#lib/engine/types.ts';
	import { catalogText } from '#lib/i18n/catalog.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { conditionText } from '#lib/i18n/side.ts';
	import { pathTo } from '#lib/path.ts';
	import { profiles, today } from '#lib/state/profiles.svelte.ts';
	import { units } from '#lib/state/units.svelte.ts';
	import HealthSummary from './HealthSummary.svelte';

	let { profile }: { profile: Profile } = $props();
	const t = $derived(profileText());
	const list = (items: string[]) => items.join(', ') || t.manage.none;
	const rows = $derived<[Phase, string[]][]>([
		['toi', [profile.name, t.manage.age(ageOn(profile.birth, today()))]],
		[
			'corps',
			[
				t.sexes[profile.sex],
				...(profile.height ? [units.height(profile.height)] : []),
				...(isTeen(profile, today()) ? [] : [t.builds[profile.build].label])
			]
		],
		[
			'objectif',
			[
				t.goals[profile.goal].label,
				t.levels[profile.level].label,
				t.manage.sessions(profile.sessions, profile.minutes)
			]
		],
		[
			'materiel',
			[
				...profile.places.map((item) => t.places[item]),
				list([...profile.equipment.map((item) => t.equipment[item]), ...(profile.made ?? []).map((item) => catalogText().props[item])])
			]
		],
		[
			'sante',
			[
				profile.health.conditions.map((item) => conditionText(item, profile.health)).join(', ') || t.manage.healthNone,
				...(profile.health.clearedOn ? [t.manage.cleared] : [])
			]
		]
	]);

	let dialog: HTMLDialogElement;
</script>

<div class="min-w-0 space-y-4">
	<ul class="card divide-y divide-line px-5">
		{#each rows as [phase, values] (phase)}
			<li class="flex items-center justify-between gap-3 py-3">
				<div class="min-w-0">
					<h2 class="text-xs text-muted">{t.phases[phase]}</h2>
					<p class="mt-1 break-words">{values.join(' · ')}</p>
				</div>
				<a
					href={pathTo(`/questionnaire?partie=${phase}`)}
					class="btn btn-quiet flex-none"
					aria-label="{t.manage.edit}{i18n.t.colon} {t.phases[phase]}">{t.manage.edit}</a
				>
			</li>
		{/each}
	</ul>
	<HealthSummary person={profile} link />
	{#if profiles.list.length > 1}
		<section class="card p-5">
			<h2>{t.manage.others}</h2>
			<ul class="mt-3 space-y-2">
				{#each profiles.list as item (item.id)}
					<li class="flex min-h-12 items-center justify-between gap-3">
						<span class="min-w-0 truncate">{item.name}</span>
						{#if item.id === profile.id}
							<span class="chip">{t.manage.current}</span>
						{:else}
							<button
								class="btn btn-quiet"
								aria-label="{t.manage.use} {item.name}"
								onclick={() => profiles.select(item.id)}>{t.manage.use}</button
							>
						{/if}
					</li>
				{/each}
			</ul>
		</section>
	{/if}
	<div class="flex flex-wrap gap-2">
		<a href={pathTo('/questionnaire')} class="btn btn-quiet">{t.manage.add}</a>
		<button class="btn btn-quiet text-danger" onclick={() => dialog.showModal()}>
			{t.manage.remove}
		</button>
	</div>
</div>

<dialog
	bind:this={dialog}
	aria-labelledby="remove-title"
	class="sheet"
>
	<h2 id="remove-title">{t.manage.removeTitle(profile.name)}</h2>
	<p class="mt-3">{t.manage.removeText}</p>
	<div class="mt-5 flex justify-end gap-2">
		<button class="btn btn-quiet" onclick={() => dialog.close()}>{t.manage.cancel}</button>
		<button
			class="btn btn-quiet text-danger"
			onclick={async () => {
				dialog.close();
				await profiles.remove(profile.id);
			}}>{t.manage.removeConfirm}</button
		>
	</div>
</dialog>
