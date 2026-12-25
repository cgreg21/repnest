<script lang="ts">
	import { catalog, findExercise } from '#lib/data/catalog.ts';
	import type { Exercise } from '#lib/data/types.ts';
	import { adviceDose } from '#lib/engine/dose.ts';
	import { assess } from '#lib/engine/assess.ts';
	import { ALARMS, painAlternatives, sparesZone, type Alarm } from '#lib/engine/pain.ts';
	import { current, toRunItem, type Run } from '#lib/engine/player.ts';
	import { JOINTS, type Joint, type Place, type Profile } from '#lib/engine/types.ts';
	import { exerciseText } from '#lib/i18n/catalog.ts';
	import { playerText } from '#lib/i18n/player.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import Thumb from '#lib/silhouette/Thumb.svelte';
	import { player } from '#lib/state/player.svelte.ts';
	import { today } from '#lib/state/profiles.svelte.ts';
	import { plan } from '#lib/state/program.svelte.ts';

	interface Props {
		run: Run;
		profile: Profile;
		place: Place;
		week: number;
		onalarm: (alarm: Alarm | 'grossesse') => void;
	}
	let { run, profile, place, week, onalarm }: Props = $props();
	const t = $derived(playerText().pain);
	const labels = $derived(profileText());
	let dialog: HTMLDialogElement;
	let zone = $state<Joint | 'autre'>();
	const sore = $derived(findExercise(current(run).item.exerciseId)!);
	const options = $derived(
		zone
			? painAlternatives(sore, zone, {
					profile, catalog, place, day: today(),
					taken: run.items.map((item) => item.item.exerciseId)
				})
			: []
	);

	/** Le temps s'arrête dès l'ouverture. */
	export function open() {
		zone = undefined;
		player.act({ type: 'pause' });
		dialog.showModal();
	}
	const cancel = () => {
		dialog.close();
		player.act({ type: 'reprendre' });
	};
	function leave(instead?: Exercise) {
		if (!zone) return;
		const { part, item } = current(run);
		const chosen = zone;
		const source = sore;
		const context = { find: findExercise, logs: plan.logs, longest: 60 };
		const next = instead && toRunItem(
			part,
			// Moins de séries : celles déjà faites comptent.
			{
				...adviceDose(instead, new Set(), { goal: profile.goal, level: profile.level, week, limits: assess(profile, today()) }),
				sets: Math.max(1, Math.min(item.sets, 1 + item.sets - run.set))
			},
			instead,
			context
		);
		dialog.close();
		player.pain(chosen, (id) => sparesZone(findExercise(id)!, source, chosen, profile, today()), next);
	}
</script>

<dialog
	bind:this={dialog}
	aria-labelledby="pain-title"
	class="sheet"
	oncancel={(event) => {
		event.preventDefault();
		cancel();
	}}
>
	{#if !zone}
		<h2 id="pain-title">{t.title}</h2>
		<section class="mt-4 rounded-md border border-danger p-4">
			<h3 class="text-sm text-danger">{t.urgent}</h3>
			<p class="mt-1 text-sm">{t.urgentText}</p>
			<div class="mt-3 space-y-2">
				{#each [...ALARMS, ...(profile.health.conditions.includes('grossesse') ? (['grossesse'] as const) : [])] as alarm (alarm)}
					<button
						class="min-h-14 w-full rounded-md border border-danger px-4 text-left font-semibold"
						onclick={() => {
							dialog.close();
							onalarm(alarm);
						}}>{alarm === 'grossesse' ? t.pregnancy : playerText().alarm.alarms[alarm]}</button
					>
				{/each}
			</div>
		</section>
		<section class="mt-5">
			<h3 class="text-sm">{t.where}</h3>
			<p class="mt-1 text-sm text-muted">{t.whereText}</p>
			<div class="mt-3 grid grid-cols-2 gap-2">
				{#each JOINTS.filter((item) => item !== 'hernie') as joint (joint)}
					<button class="min-h-12 rounded-md bg-control px-3" onclick={() => (zone = joint)}>{labels.conditions[joint]}</button>
				{/each}
				<button class="col-span-2 min-h-12 rounded-md bg-control px-3" onclick={() => (zone = 'autre')}>{t.other}</button>
			</div>
		</section>
		<button class="btn btn-quiet mt-5 w-full" onclick={cancel}>{t.cancel}</button>
	{:else}
		<h2 id="pain-title">{t.nextTitle}</h2>
		<p class="mt-2">{options.length ? t.nextText : t.none}</p>
		<ul class="mt-4 space-y-2">
			{#each options as option (option.id)}
				<li>
					<button class="card flex min-h-16 w-full items-center overflow-hidden text-left" onclick={() => leave(option)}>
						<span class="thumb w-16">
							<Thumb illustration={option.illustration} sex={profile.sex} highlight={{ primary: option.primary, secondary: option.secondary }} />
						</span>
						<strong class="min-w-0 flex-1 px-4 py-2 leading-snug">{exerciseText(option.id).name}</strong>
					</button>
				</li>
			{/each}
		</ul>
		<div class="mt-4 space-y-2">
			<button class="btn btn-quiet w-full" onclick={() => leave()}>{t.skip}</button>
			<p class="text-center text-sm text-muted">{t.skipText}</p>
			<button
				class="btn btn-quiet w-full"
				onclick={() => {
					leave();
					player.act({ type: 'terminer' });
				}}>{t.end}</button
			>
			<button class="btn w-full" onclick={() => (zone = undefined)}>{t.back}</button>
		</div>
	{/if}
</dialog>
