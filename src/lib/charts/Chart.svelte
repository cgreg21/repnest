<script lang="ts">
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { progressText } from '#lib/i18n/progress.ts';
	import { ticks } from './scale.ts';

	interface Point {
		/** Position dans le temps, pour la courbe. */
		at: number;
		value: number;
		/** « Semaine du 15 déc. » */
		label: string;
		/** Repère sous l'axe, sur quelques points seulement. */
		tick?: string;
	}
	interface Props {
		kind: 'colonnes' | 'courbe';
		points: Point[];
		title: string;
		format: (value: number) => string;
		/** Haut de l'axe, si la mesure a un maximum naturel. */
		max?: number;
		head: string;
		/** Colonnes : la valeur est écrite au-dessus de chacune. Pour quelques points seulement. */
		named?: boolean;
	}
	let { kind, points, title, format, max, head, named = false }: Props = $props();
	const t = $derived(progressText());

	const HEIGHT = 168;
	const TOP = $derived(named ? 22 : 10);
	const BOTTOM = 24;
	const LEFT = 30;
	const RIGHT = 10;
	/** Mesuré après la mise en page, sans la forcer. D'ici là : la largeur dans une carte, au réglage normal. */
	let box = $state.raw<DOMRectReadOnly>();
	const width = $derived(Math.floor(box?.width ?? Math.min(innerWidth, 448) - 74));
	/** Les nombres ne sont écrits que si on ouvre le volet. */
	let numbers = $state(false);
	/** Point lu au-dessus du graphique : le dernier, ou celui touché. */
	let picked = $state<number>();
	const index = $derived(picked !== undefined && picked < points.length ? picked : points.length - 1);
	const point = $derived(points[index]!);

	const values = $derived(points.map((item) => item.value));
	const marks = $derived(
		kind === 'colonnes' ? ticks(0, max ?? Math.max(1, ...values)) : ticks(Math.min(...values), Math.max(...values), values.every(Number.isInteger))
	);
	const low = $derived(marks[0]!);
	const high = $derived(max ?? marks.at(-1)!);
	const y = $derived((value: number) => TOP + (HEIGHT - TOP - BOTTOM) * (1 - (value - low) / (high - low)));
	const plot = $derived(width - LEFT - RIGHT);
	const slot = $derived(plot / points.length);
	const bar = $derived(Math.min(named ? 32 : 24, Math.max(3, slot - 2)));
	const x = $derived((i: number) => {
		if (kind === 'colonnes') return LEFT + slot * (i + 0.5);
		const [first, last] = [points[0]!.at, points.at(-1)!.at];
		return LEFT + 6 + (plot - 12) * (last > first ? (points[i]!.at - first) / (last - first) : 0.5);
	});
	/** Colonne arrondie en haut, droite à la base. */
	const column = (center: number, value: number) => {
		const [base, top] = [y(0), y(value)];
		const r = Math.min(4, bar / 2, base - top);
		const [a, b] = [center - bar / 2, center + bar / 2];
		return `M${a} ${base}V${top + r}Q${a} ${top} ${a + r} ${top}H${b - r}Q${b} ${top} ${b} ${top + r}V${base}Z`;
	};
	const line = $derived(points.map((item, i) => `${i === 0 ? 'M' : 'L'}${x(i)} ${y(item.value)}`).join(''));

	/** Le doigt n'a pas besoin de viser : le point le plus proche est choisi. */
	const pick = (event: PointerEvent) => {
		if (event.type === 'pointermove' && event.pointerType === 'touch' && event.pressure === 0) return;
		const at = event.clientX - (event.currentTarget as Element).getBoundingClientRect().left;
		let best = 0;
		for (let i = 1; i < points.length; i++) if (Math.abs(x(i) - at) < Math.abs(x(best) - at)) best = i;
		picked = best;
	};
</script>

<p class="mt-2" aria-live="polite">
	<span class="block text-lg font-semibold">{format(point.value)}</span>
	<span class="text-sm text-muted">{point.label}</span>
</p>
<div class="mt-2" bind:contentRect={box}>
	<svg {width} height={HEIGHT} role="img" aria-label="{title}. {point.label}{i18n.t.colon} {format(point.value)}" onpointerdown={pick} onpointermove={pick}>
		{#each marks as mark (mark)}
			<line class="grid" x1={LEFT} x2={width - RIGHT} y1={y(mark)} y2={y(mark)} />
			<text class="axis" x={LEFT - 8} y={y(mark)} dy="0.32em" text-anchor="end">{t.number(mark)}</text>
		{/each}
		{#if kind === 'colonnes'}
			{#each points as item, i (item.at)}
				{#if item.value > 0}<path class={['column', { on: i === index }]} d={column(x(i), item.value)} />{/if}
				{#if named}<text class={['value', { on: i === index }]} x={x(i)} y={y(item.value) - 6} text-anchor="middle">{t.number(item.value)}</text>{/if}
			{/each}
			<path class="cursor" d="M{x(index) - 3} {HEIGHT - BOTTOM + 3}h6" />
		{:else}
			<path class="wash" d="{line}L{x(points.length - 1)} {y(low)}L{x(0)} {y(low)}Z" />
			<path class="line" d={line} />
			<line class="grid" x1={x(index)} x2={x(index)} y1={TOP} y2={HEIGHT - BOTTOM} />
			{#each points as item, i (item.at)}
				{#if i === index || points.length <= 12}<circle class="dot" cx={x(i)} cy={y(item.value)} r={i === index ? 6 : 4} />{/if}
			{/each}
		{/if}
		{#each points as item, i (item.at)}
			{#if item.tick}
				<text class="axis" x={x(i)} y={HEIGHT - 4} text-anchor={named ? 'middle' : x(i) > width - 40 ? 'end' : x(i) < 50 ? 'start' : 'middle'}>{item.tick}</text>
			{/if}
		{/each}
	</svg>
</div>
<details class="mt-1 text-sm" bind:open={numbers}>
	<summary class="flex min-h-12 cursor-pointer items-center text-mark">{t.numbers}</summary>
	<table class="w-full">
		<thead class="text-left text-muted"><tr><th class="py-1 font-normal">{head}</th><th class="py-1 text-right font-normal">{t.value}</th></tr></thead>
		<tbody>
			{#each numbers ? points.toReversed() : [] as item (item.at)}
				<tr class="border-t border-line"><td class="py-1.5">{item.label}</td><td class="py-1.5 text-right">{format(item.value)}</td></tr>
			{/each}
		</tbody>
	</table>
</details>

<style>
	svg {
		display: block;
		touch-action: pan-y;
		cursor: pointer;
	}
	.grid {
		stroke: var(--line);
	}
	.axis {
		fill: var(--muted);
		font-size: 0.75rem;
	}
	.value {
		fill: var(--ink);
		/* Lisible même posée sur une ligne de repère. */
		stroke: var(--surface);
		stroke-width: 4;
		paint-order: stroke;
		font-size: 0.8125rem;
	}
	.value.on {
		font-weight: 700;
	}
	.column {
		fill: color-mix(in oklab, var(--mark) 65%, var(--surface));
	}
	.column.on {
		fill: var(--mark);
	}
	.cursor {
		stroke: var(--mark);
		stroke-width: 3;
	}
	.line {
		fill: none;
		stroke: var(--mark);
		stroke-width: 2;
		stroke-linejoin: round;
		stroke-linecap: round;
	}
	.wash {
		fill: var(--mark);
		opacity: 0.1;
	}
	.dot {
		fill: var(--mark);
		stroke: var(--surface);
		stroke-width: 2;
	}
	/* Les colonnes poussent et la courbe se trace quand le graphique entre dans l'écran. */
	@media (prefers-reduced-motion: no-preference) {
		@supports (animation-timeline: view()) {
			svg {
				view-timeline: --chart;
			}
			.column,
			.line,
			.wash {
				transform-box: fill-box;
				transform-origin: bottom;
				animation: grow linear backwards;
				animation-timeline: --chart;
				animation-range: entry 20% entry 100%;
			}
			.line,
			.wash {
				animation-name: trace;
			}
		}
	}
	@keyframes grow {
		from {
			transform: scaleY(0);
		}
	}
	@keyframes trace {
		from {
			clip-path: inset(-8px 100% -8px -8px);
		}
		to {
			clip-path: inset(-8px);
		}
	}
</style>
