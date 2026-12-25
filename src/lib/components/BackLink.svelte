<script lang="ts">
	import { goBack } from '#lib/motion.ts';
	import Icon from './Icon.svelte';

	let { href, label }: { href: string; label: string } = $props();
</script>

<a {href} class="inline-flex min-h-12 items-center gap-3 font-semibold" onclick={goBack}>
	<span class="flex size-10 flex-none items-center justify-center rounded-full bg-control text-mark"><Icon name="back" size={20} /></span>{label}
</a>
