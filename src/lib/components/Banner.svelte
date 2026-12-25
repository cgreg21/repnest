<script lang="ts">
	import type { Snippet } from 'svelte';
	import Art from '#lib/silhouette/Art.svelte';
	import type { Scene } from '#lib/silhouette/scenes.ts';

	/** Haut d'un écran : son titre devant une silhouette en mouvement. */
	let { scene, children }: { scene: Scene; children: Snippet } = $props();
</script>

<header class="card hero banner">
	<div class="art"><Art {scene} class="size-full" /></div>
	<div class="text">{@render children()}</div>
</header>

<style>
	.banner {
		position: relative;
		display: flex;
		align-items: flex-end;
		min-height: 9.5rem;
		overflow: hidden;
	}
	/* Bandes en biais, comme une piste, qui s'effacent vers le texte. */
	.banner::before {
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(115deg, var(--tint) 0 0.75rem, transparent 0.75rem 2.25rem);
		content: '';
		mask-image: linear-gradient(to left, #000, transparent 65%);
	}
	.art {
		position: absolute;
		top: -0.25rem;
		right: -1rem;
		/* Plus haute que la bannière : gros plan, les pieds hors du cadre. */
		height: 145%;
		aspect-ratio: 1;
		mask-image: linear-gradient(to right, transparent, #000 45%);
	}
	.text {
		position: relative;
		width: 100%;
		padding: 3rem 1.25rem 1.125rem;
		/* Là où le titre touche la silhouette, un halo de la couleur du fond le garde lisible. */
		text-shadow:
			0 0 0.375rem var(--surface),
			0 0 0.75rem var(--surface),
			0 0 0.75rem var(--surface);
	}
	/* Deux lignes plutôt que de traverser la silhouette, mais jamais un mot coupé. */
	.text :global(h1) {
		min-width: min-content;
		max-width: 70%;
		overflow-wrap: break-word;
	}
	:global([data-big]) .text :global(h1) {
		max-width: none;
		overflow-wrap: anywhere;
	}
	@media (max-height: 700px) {
		.banner {
			min-height: 7.5rem;
		}
	}
	/* Texte très agrandi : toute la place est pour lui. */
	:global([data-big]) .art {
		display: none;
	}
	:global([data-big]) .banner {
		min-height: 0;
	}
	/* La silhouette prend un peu de retard sur la page qui défile. */
	@media (prefers-reduced-motion: no-preference) {
		@supports (animation-timeline: scroll()) {
			.art {
				animation: lag linear both;
				animation-timeline: scroll(root);
				animation-range: 0 14rem;
			}
		}
	}
	@keyframes lag {
		to {
			transform: translateY(1.75rem) scale(1.06);
		}
	}
</style>
