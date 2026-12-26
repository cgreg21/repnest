<script lang="ts">
	/** « Haltère et nid ». Il prend les couleurs de la palette, foncées en thème clair pour rester net. */
	let { size = 32 }: { size?: number } = $props();
	const id = $props.id();
</script>

<!-- Cadre resserré sur le dessin : le fond de l'icône est celui de la page. -->
<svg width={size} height={size} viewBox="86 102 340 340" aria-hidden="true">
	<defs>
		<linearGradient id={`${id}-trait`} x1="88" y1="85" x2="425" y2="430" gradientUnits="userSpaceOnUse">
			<stop class="from" />
			<stop class="to" offset="1" />
		</linearGradient>
	</defs>
	<g fill="none" stroke={`url(#${id}-trait)`} stroke-linecap="round" stroke-linejoin="round">
		<path d="M183 208h146" stroke-width="23" />
		<path d="M148 183v50m216-50v50" stroke-width="26" />
		<path d="M183 161v94m146-94v94" stroke-width="32" />
		<path d="M126 277c30 40 77 63 130 63s100-23 130-63" stroke-width="26" />
		<path d="M166 349c26 23 57 34 90 34s64-11 90-34" stroke-width="21" />
	</g>
</svg>

<style>
	.from {
		stop-color: var(--muscle-1);
	}
	.to {
		stop-color: var(--muscle-1b);
	}
</style>
