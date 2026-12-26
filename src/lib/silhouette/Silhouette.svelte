<script lang="ts">
	import { untrack } from 'svelte';
	import { settled } from '../motion.ts';
	import { profiles } from '../state/profiles.svelte.ts';
	import { unusedLimbs, withAid } from './aid.ts';
	import { drawFigure, frameOf, type Frame, type Highlight, type Layer } from './render.ts';
	import { buildSkeleton, partnerOf, poseAt } from './skeleton.ts';
	import type { Illustration, Sex } from './types.ts';

	interface Props {
		illustration: Illustration;
		label: string;
		sex?: Sex;
		highlight?: Highlight;
		/** Pose fixe à afficher ; sans valeur, le mouvement est animé. */
		pose?: number;
		speed?: number;
		/** Appelé à chaque image avec le temps écoulé dans le mouvement, en secondes. */
		ontime?: (time: number) => void;
		/** Cadre imposé, pour un gros plan. */
		crop?: Frame;
		class?: string;
	}
	let {
		illustration: original,
		label,
		sex = 'neutre',
		highlight,
		pose,
		speed = 1,
		ontime,
		crop,
		class: className = ''
	}: Props = $props();

	const illustration = $derived(withAid(original, profiles.active?.health));
	const unused = $derived(unusedLimbs(original, profiles.active?.health));
	const id = $props.id();
	let svg: SVGSVGElement;
	let time = $state(0);
	const frame = $derived(crop ?? frameOf(illustration));
	/** Second personnage, dans son propre repère. S'il ne fait qu'aider, ses muscles ne s'allument pas. */
	const other = $derived(partnerOf(illustration));
	const otherLayers = $derived(
		other && drawFigure(buildSkeleton(pose === undefined ? poseAt(other, time) : other.poses[pose]!, other.view, sex), sex, other.gear, illustration.partner!.way === 'aide' ? undefined : highlight)
	);
	const layers = $derived(
		drawFigure(
			buildSkeleton(
				pose === undefined ? poseAt(illustration, time) : illustration.poses[pose]!,
				illustration.view,
				sex
			),
			sex,
			illustration.gear,
			highlight,
			unused
		)
	);

	$effect(() => {
		if (pose !== undefined) return;
		const reduced = matchMedia('(prefers-reduced-motion: reduce)');
		let handle = 0;
		let visible = false;
		let last = 0;
		const tick = (now: number) => {
			if (last) time += (Math.min(now - last, 100) / 1000) * speed;
			last = now;
			ontime?.(untrack(() => time));
			handle = requestAnimationFrame(tick);
		};
		const sync = () => {
			cancelAnimationFrame(handle);
			last = 0;
			if (visible && !reduced.matches) handle = requestAnimationFrame(tick);
		};
		const observer = new IntersectionObserver((entries) => {
			// Plusieurs états livrés d'un coup : le dernier compte.
			visible = entries.at(-1)!.isIntersecting;
			// Le mouvement commence quand la page a fini d'arriver.
			const busy = settled();
			if (busy) void busy.then(sync);
			else sync();
		});
		observer.observe(svg);
		reduced.addEventListener('change', sync);
		return () => {
			visible = false;
			observer.disconnect();
			reduced.removeEventListener('change', sync);
			cancelAnimationFrame(handle);
		};
	});
</script>

{#snippet shapes(list: Layer[])}
	{#each list as layer, i (i)}
		<path
			class={[layer.role, layer.faint && 'faint']}
			d={layer.d}
			fill={layer.role === 'm1'
				? `url(#${id}-glow)`
				: layer.role === 'plate'
					? `url(#${id}-plate)`
					: undefined}
		/>
	{/each}
{/snippet}

<svg
	bind:this={svg}
	class={className}
	viewBox="{frame.x} {frame.y} {frame.size} {frame.size}"
	role="img"
	aria-label={label}
>
	<defs>
		<linearGradient id="{id}-glow" x1="0" y1="0" x2="1" y2="1">
			<stop class="from" offset="0" />
			<stop class="to" offset="1" />
		</linearGradient>
		<linearGradient id="{id}-plate" x1="0" y1="0" x2="0.6" y2="1">
			<stop class="light" offset="0" />
			<stop class="shade" offset="1" />
		</linearGradient>
	</defs>
	{#if otherLayers}
		<g transform="translate({illustration.partner!.at} 0){illustration.partner!.mirror ? ' scale(-1 1)' : ''}">{@render shapes(otherLayers)}</g>
	{/if}
	{@render shapes(layers)}
</svg>

<style>
	svg {
		display: block;
	}
	.from {
		stop-color: var(--muscle-1b);
	}
	.to {
		stop-color: var(--muscle-1);
	}
	.light {
		stop-color: var(--plate-light);
	}
	.shade {
		stop-color: var(--plate);
	}
	.faint {
		opacity: 0.22;
	}
	.body {
		fill: var(--body);
	}
	.far {
		fill: var(--body-far);
	}
	.gap {
		fill: none;
		stroke: var(--cut);
		stroke-width: 3;
		stroke-linejoin: round;
	}
	.head,
	.hair,
	.plate,
	.sole,
	.m1,
	.m2 {
		stroke: var(--cut);
		stroke-width: 0.9;
		stroke-linejoin: round;
	}
	.far-plate {
		fill: var(--plate-far);
		stroke: var(--body-far);
		stroke-width: 0.9;
	}
	.far-muscle {
		fill: var(--muscle-far);
		stroke: var(--body-far);
		stroke-width: 0.9;
	}
	.halo,
	.glow {
		fill: none;
		stroke: var(--muscle-1);
		stroke-width: 6;
		stroke-linejoin: round;
		opacity: 0.07;
	}
	.glow {
		stroke-width: 3;
		opacity: 0.16;
	}
	.hair {
		fill: var(--hair);
	}
	.sole {
		fill: var(--gear);
	}
	.crease {
		fill: none;
		stroke: var(--cut);
		stroke-width: 0.8;
		stroke-linecap: round;
	}
	.head {
		fill: var(--head);
	}
	.m2 {
		fill: var(--muscle-2);
	}
	.gear {
		fill: var(--gear);
		stroke: var(--gear-line);
		stroke-width: 1.4;
		stroke-linejoin: round;
	}
	.disc {
		fill: var(--disc);
		stroke: var(--gear);
		stroke-width: 1.6;
	}
	.rim {
		fill: none;
		stroke: var(--plate);
		stroke-width: 1.2;
	}
	.gear-line {
		fill: none;
		stroke: var(--gear-line);
		stroke-width: 1.4;
	}
</style>
