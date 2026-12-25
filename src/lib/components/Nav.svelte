<script lang="ts">
	import { flushSync } from 'svelte';
	import { page } from '$app/state';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { pathTo } from '#lib/path.ts';
	import Icon from './Icon.svelte';

	const links = [
		{ href: '/', key: 'today' },
		{ href: '/programme', key: 'program' },
		{ href: '/exercices', key: 'exercises' }
	] as const;
	/** Onglet déjà ouvert : on remonte en haut, comme dans une application du téléphone. */
	const toTop = (event: MouseEvent & { currentTarget: HTMLAnchorElement }) => {
		if (event.currentTarget.pathname !== location.pathname) return;
		event.preventDefault();
		scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
	};
	const active = $derived(
		links.findIndex(({ href }) => (href === '/' ? page.route.id === '/' : page.route.id?.startsWith(href)))
	);

	/** Espace libre minimal autour d'un nom, en pixels. */
	const GAP = 6;
	let list: HTMLUListElement;
	/** Les trois noms ne tiennent pas en entier : seul celui de la page ouverte reste affiché. */
	let tight = $state(false);
	let pill = $state.raw<{ left: number; width: number }>();
	$effect(() => {
		const at = active;
		const measure = () => {
			const names = [...list.querySelectorAll('span')];
			const need = names.reduce((sum, name) => sum + name.scrollWidth + GAP, 0);
			// Tout de suite, pour placer le repère d'après la bonne disposition.
			flushSync(() => (tight = need > list.clientWidth));
			const item = list.children[at] as HTMLElement | undefined;
			pill = item && { left: item.offsetLeft, width: item.offsetWidth };
		};
		// Suit la largeur de l'écran, la taille du texte et l'arrivée de la police.
		const observer = new ResizeObserver(measure);
		for (const item of [list, ...list.children]) observer.observe(item);
		return () => observer.disconnect();
	});
</script>

<nav
	aria-label={i18n.t.nav.label}
	class="nav glass fixed inset-x-3 bottom-3 z-10 mx-auto mb-[env(safe-area-inset-bottom)] max-w-md rounded-[1.75rem] p-1.5"
>
	{#if pill}<div class="pill" style:width="{pill.width}px" style:translate="{pill.left}px"></div>{/if}
	<ul bind:this={list} class={['relative flex', { tight }]}>
		{#each links as link, i (link.href)}
			<li class="relative flex-auto">
				<a
					href={pathTo(link.href)}
					aria-current={i === active ? 'page' : undefined}
					onclick={toTop}
					class="flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-[1.375rem] text-[0.6875rem] text-muted transition-colors aria-[current=page]:font-semibold aria-[current=page]:text-ink [&[aria-current=page]_svg]:text-mark"
				>
					<Icon name={link.key} size={22} />
					<span class="whitespace-nowrap">{i18n.t.nav[link.key]}</span>
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
	.nav {
		border: 1px solid var(--line);
		box-shadow: 0 0.75rem 2rem -0.5rem var(--shade);
		view-transition-name: nav;
	}
	/* Fond de l'onglet ouvert : il glisse d'un onglet à l'autre. */
	.pill {
		position: absolute;
		inset: 0.375rem auto 0.375rem 0.375rem;
		border-radius: 1.375rem;
		background: var(--tint);
		transition:
			translate 0.35s var(--ease),
			width 0.35s var(--ease);
	}
	/* L'icône rebondit quand son onglet s'ouvre. */
	[aria-current] :global(svg) {
		animation: hop 0.45s var(--ease);
	}
	@keyframes hop {
		40% {
			scale: 1.2;
			translate: 0 -0.25rem;
		}
	}
	.tight {
		& li {
			flex: 1 1 0;
			min-width: 0;
		}
		& li:has([aria-current]) {
			flex: none;
		}
		& [aria-current] {
			padding: 0.25rem 8px;
		}
		/* Caché à l'œil, toujours lu par un lecteur d'écran. */
		& a:not([aria-current]) span {
			position: absolute;
			width: 1px;
			overflow: hidden;
			clip-path: inset(50%);
		}
	}
</style>
