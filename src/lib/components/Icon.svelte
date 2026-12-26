<script lang="ts" module>
	const paths = {
		today: 'M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z',
		program: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
		exercises: 'M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12',
		progress: 'M4 20V11M10 20V5M16 20v-7M21 20H3',
		back: 'M19 12H5M11 6l-6 6 6 6',
		next: 'M9 6l6 6-6 6',
		voice: 'M4 9v6h4l5 4V5L8 9ZM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11',
		mute: 'M4 9v6h4l5 4V5L8 9ZM17 10l4 4M21 10l-4 4',
		up: 'M12 19V5M6 11l6-6 6 6',
		down: 'M12 5v14M6 13l6 6 6-6',
		close: 'M6 6l12 12M18 6 6 18',
		play: 'M8 5l11 7-11 7Z',
		check: 'M5 13l4 4L19 7',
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
