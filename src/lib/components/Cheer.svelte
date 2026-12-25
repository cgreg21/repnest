<!-- Fin de séance : une coche qui se dessine et quelques éclats. Décor seulement, le titre dit déjà tout. -->
<div class="cheer" aria-hidden="true">
	{#each { length: 12 } as _, i (i)}<i style:--turn="{i * 30}deg" style:--far={i % 2 ? '3.25rem' : '4.25rem'}></i>{/each}
	<svg viewBox="0 0 48 48" width="72" height="72" fill="none" stroke-linecap="round" stroke-linejoin="round">
		<circle cx="24" cy="24" r="21" pathLength="1" />
		<path d="M15 25l6.500 6.500L34 18" pathLength="1" />
	</svg>
</div>

<style>
	.cheer {
		position: relative;
		display: grid;
		height: 7rem;
		place-items: center;
	}
	svg {
		animation: land 0.5s var(--ease) backwards;
	}
	circle,
	path {
		stroke: var(--mark);
		stroke-width: 3;
		stroke-dasharray: 1;
		animation: draw 0.6s 0.1s ease-out backwards;
	}
	circle {
		fill: var(--tint);
	}
	path {
		stroke-width: 4;
		animation-delay: 0.45s;
		animation-duration: 0.3s;
	}
	/* Invisibles au repos : sans animation, il ne reste que la coche. */
	i {
		position: absolute;
		width: 0.375rem;
		height: 0.875rem;
		border-radius: 99px;
		background: var(--accent-2);
		opacity: 0;
		rotate: var(--turn);
		animation: burst 0.8s 0.5s ease-out;
	}
	i:nth-child(odd) {
		background: var(--mark);
	}
	@keyframes land {
		from {
			scale: 0.4;
		}
		60% {
			scale: 1.1;
		}
	}
	@keyframes draw {
		from {
			stroke-dashoffset: 1;
		}
	}
	@keyframes burst {
		from {
			opacity: 1;
			transform: translateY(-1.75rem) scaleY(0.3);
		}
		to {
			opacity: 0;
			transform: translateY(calc(var(--far) * -1));
		}
	}
</style>
