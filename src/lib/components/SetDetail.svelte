<script lang="ts">
	import type { Exercise } from '#lib/data/types.ts';
	import { isLoaded } from '#lib/engine/dose.ts';
	import type { Item } from '#lib/engine/program-types.ts';
	import type { Target } from '#lib/engine/progress.ts';
	import { programText } from '#lib/i18n/program.ts';
	import { settings } from '#lib/state/settings.svelte.ts';

	interface Props {
		item: Item;
		exercise: Exercise;
		/** Objectif du jour, d'après l'historique. */
		target?: Target;
	}
	let { item, exercise, target }: Props = $props();
	const all = $derived(programText());
	const t = $derived(all.set);
	const weights = $derived(isLoaded(exercise));
	const band = $derived(exercise.equipment.includes('elastiques'));
	const value = (amount: number) => (item.unit === 'reps' ? t.repsValue(amount) : all.duration(amount));
	const load = $derived(target?.load ? t.kilos(target.load) : undefined);

	const numbers = $derived([
		[t.sets, String(item.sets), ''],
		[
			item.unit === 'reps' ? t.reps : t.time,
			item.most && item.unit === 'reps' ? t.most : t.amount(item),
			exercise.unilateral ? t.perSide : ''
		],
		[t.rest, all.duration(item.rest), '']
	]);
	const lines = $derived.by(() => {
		const list: [string, string][] = [];
		if (item.ramp) list.push([t.load, t.loadRamp]);
		else if (weights && item.unit === 'reps') {
			const text = !load
				? t.loadFind(item.amount[0], item.reserve ?? 2)
				: target!.step === 'charge' || target!.step === 'baisse' ? t.loadNew(load) : t.loadLast(load);
			list.push([t.load, text]);
		} else if (band && item.unit === 'reps') list.push([t.band, t.bandText]);
		if (item.tempo && settings.advanced) list.push([t.tempo, t.tempoText(item.tempo)]);
		if (item.reserve !== undefined) {
			list.push([t.reserve, item.unit === 'reps' || exercise.measure === 'repetitions' ? t.reserveText(item.reserve) : t.reserveTime]);
		} else if (item.effort) list.push([t.effort, `${all.efforts[item.effort].name}. ${all.efforts[item.effort].text}`]);
		if (target?.last && settings.advanced) {
			const { sets, rating } = target.last;
			list.push([t.last, t.lastText(sets.length, value(Math.min(...sets.map((set) => set.amount))), rating)]);
		}
		if (target) list.push([t.target, t.step(target.step, value(target.amount), load)]);
		return list;
	});
</script>

<dl class="grid grid-cols-3 divide-x divide-line rounded-md border border-line py-3 text-center">
	{#each numbers as [term, number, note] (term)}
		<div class="flex min-w-0 flex-col-reverse justify-end px-1">
			<dt class="text-xs text-muted">{term}{#if note}<span class="block">{note}</span>{/if}</dt>
			<dd class="text-lg leading-tight font-semibold">{number}</dd>
		</div>
	{/each}
</dl>
<dl class="mt-3 space-y-2 text-sm">
	{#each lines as [term, text] (term)}
		<div class="grid grid-cols-[6.5rem_1fr] gap-2">
			<dt class="text-muted">{term}</dt>
			<dd>{text}</dd>
		</div>
	{/each}
</dl>
