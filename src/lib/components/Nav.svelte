<script lang="ts">
	import { page } from '$app/state';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { pathTo } from '#lib/path.ts';
	import Icon from './Icon.svelte';

	const links = [
		{ href: '/', key: 'today' },
		{ href: '/programme', key: 'program' },
		{ href: '/exercices', key: 'exercises' },
		{ href: '/progres', key: 'progress' },
		{ href: '/profil', key: 'profile' }
	] as const;
	const active = $derived(
		links.findIndex(({ href }) => (href === '/' ? page.route.id === '/' : page.route.id?.startsWith(href)))
	);
</script>

<nav
	aria-label={i18n.t.nav.label}
	class="nav fixed inset-x-3 bottom-3 z-10 mx-auto mb-[env(safe-area-inset-bottom)] max-w-md rounded-[1.75rem] p-1.5"
>
	{#if active >= 0}<div class="pill" style:--at={active}></div>{/if}
	<ul class="relative flex">
		{#each links as link, i (link.href)}
			<li class="relative min-w-0 flex-1">
				<a
					href={pathTo(link.href)}
					aria-current={i === active ? 'page' : undefined}
					class="flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-[1.375rem] text-[0.6875rem] text-muted transition-colors aria-[current=page]:font-semibold aria-[current=page]:text-ink [&[aria-current=page]_svg]:text-mark"
				>
					<Icon name={link.key} size={22} />
					<span class="max-w-full truncate">{i18n.t.nav[link.key]}</span>
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
	.nav {
		border: 1px solid var(--line);
		background: color-mix(in srgb, var(--control) 90%, transparent);
		box-shadow: 0 0.75rem 2rem -0.5rem var(--shade);
		backdrop-filter: blur(16px) saturate(1.5);
		view-transition-name: nav;
	}
	/* Fond de l'onglet ouvert : il glisse d'un onglet à l'autre. */
	.pill {
		position: absolute;
		inset: 0.375rem auto 0.375rem 0.375rem;
		width: calc((100% - 0.75rem) / 5);
		border-radius: 1.375rem;
		background: var(--tint);
		translate: calc(var(--at) * 100%);
		transition: translate 0.35s var(--ease);
	}
	:global([data-big]) .pill {
		display: none;
	}
</style>
