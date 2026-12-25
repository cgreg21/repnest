<script lang="ts">
	/**
	 * Repère un texte agrandi dans les réglages du téléphone ou du navigateur : moins de 16 lettres
	 * « M » sur la largeur de l'écran. Une requête média ne voit pas tous ces réglages.
	 */
	let screen = $state(0);
	let ruler = $state(0);
	$effect(() => {
		document.documentElement.toggleAttribute('data-big', ruler > 0 && screen / ruler < 16);
	});
</script>

<svelte:window bind:innerWidth={screen} />
<div class="invisible fixed top-0 left-0 h-px w-[1rem]" aria-hidden="true" bind:clientWidth={ruler}></div>
