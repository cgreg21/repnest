<script lang="ts" module>
	const paths = {
		today: 'M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z',
		program: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
		exercises: 'M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12',
		progress: 'M4 20V11M10 20V5M16 20v-7M21 20H3',
		back: 'M19 12H5M11 6l-6 6 6 6',
		next: 'M9 6l6 6-6 6',
		search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM16 16l4.5 4.5',
		profile: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21c.6-4 3.700-6 8-6s7.400 2 8 6'
	};
	export type IconName = keyof typeof paths;
</script>

<script lang="ts">
	let { name, size = 24 }: { name: IconName; size?: number } = $props();
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"><path d={paths[name]} /></svg
>
