<script lang="ts">
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { playerText } from '#lib/i18n/player.ts';

	interface Props {
		label: string;
		value: number | undefined;
		step?: number;
		min?: number;
		max?: number;
		/** Première valeur donnée par « + » ou « − », quand rien n'est choisi. */
		start?: number;
		/** Affiché quand la valeur est vide. */
		empty?: string;
		onchange: (value: number) => void;
	}
	let { label, value, step = 1, min = 0, max = 999, start = 0, empty = '', onchange }: Props = $props();
	const t = $derived(playerText());
	const shown = $derived(value === undefined ? '' : String(value).replace('.', i18n.t.decimal));
	const set = (next: number) => onchange(Math.min(max, Math.max(min, Math.round(next * 100) / 100)));
</script>

<div class="flex items-center justify-between gap-3">
	<span class="min-w-0 text-sm text-muted">{label}</span>
	<div class="flex flex-none items-center gap-1">
		<button class="round" aria-label={t.less(label)} onclick={() => set((value ?? start) - (value === undefined && start ? 0 : step))}>−</button>
		<input
			class="h-14 w-20 rounded-md border border-line bg-transparent text-center text-2xl font-semibold"
			inputmode="decimal"
			aria-label={label}
			placeholder={empty}
			value={shown}
			onfocus={(event) => event.currentTarget.select()}
			onchange={(event) => {
				const next = Number(event.currentTarget.value.replace(',', '.'));
				if (Number.isFinite(next)) set(next);
				event.currentTarget.value = shown;
			}}
		/>
		<button class="round" aria-label={t.plus(label)} onclick={() => set((value ?? start) + (value === undefined && start ? 0 : step))}>+</button>
	</div>
</div>

<style>
	.round {
		/* Assez grand pour le pouce : inutile de suivre un texte agrandi. */
		width: min(3.5rem, 64px);
		height: min(3.5rem, 64px);
		border-radius: 1rem;
		background: var(--control);
		font-size: 1.5rem;
		cursor: pointer;
	}
	input::placeholder {
		color: var(--muted);
		font-size: 1rem;
		font-weight: 400;
	}
</style>
