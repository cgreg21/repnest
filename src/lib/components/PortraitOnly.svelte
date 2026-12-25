<script lang="ts">
	import { onMount } from 'svelte';
	import { i18n } from '#lib/i18n/index.svelte.ts';

	/**
	 * L'application installée reste en portrait grâce au manifeste. Dans un onglet, et sur iPhone,
	 * le web ne peut pas bloquer la rotation : on demande de redresser le téléphone.
	 */
	let dialog: HTMLDialogElement;
	let sideways = false;

	onMount(() => {
		const touch = matchMedia('(pointer: coarse)');
		const landscape = matchMedia('(orientation: landscape)');
		const check = () => {
			// L'orientation de l'écran, et non celle de la page : le clavier ne doit rien déclencher.
			sideways = touch.matches && (screen.orientation?.type.startsWith('landscape') ?? landscape.matches);
			if (sideways && !dialog.open) dialog.showModal();
			else if (!sideways && dialog.open) dialog.close();
		};
		check();
		landscape.addEventListener('change', check);
		screen.orientation?.addEventListener('change', check);
		return () => {
			landscape.removeEventListener('change', check);
			screen.orientation?.removeEventListener('change', check);
		};
	});
</script>

<dialog
	bind:this={dialog}
	aria-labelledby="portrait-title"
	class="h-dvh max-h-none w-dvw max-w-none bg-bg text-ink"
	oncancel={(event) => event.preventDefault()}
	onclose={() => sideways && dialog.showModal()}
>
	<div class="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
		<h2 id="portrait-title" class="text-xl">{i18n.t.portrait.title}</h2>
		<p class="text-muted">{i18n.t.portrait.text}</p>
	</div>
</dialog>
