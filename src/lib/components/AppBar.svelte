<script lang="ts">
	import { page } from '$app/state';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { pathTo } from '#lib/path.ts';
	import { shell } from '#lib/shell.svelte.ts';
	import { TABS } from '#lib/stack.ts';
	import { profiles } from '#lib/state/profiles.svelte.ts';
	import Icon from './Icon.svelte';
	import Logo from './Logo.svelte';

	const root = $derived(TABS.includes(page.route.id ?? ''));
	const at = (path: string) => (page.route.id === path ? 'page' : undefined);
	const initial = $derived([...(profiles.active?.name.trim() ?? '')][0]?.toUpperCase());
	let bar: HTMLElement;
	let scrolled = $state(false);
	/** Titre de l'écran, une fois passé sous la barre. */
	let title = $state('');
	const follow = () => {
		scrolled = scrollY > 4;
		const heading = document.querySelector('main h1');
		title = heading && heading.getBoundingClientRect().bottom < bar.offsetHeight ? (heading.textContent ?? '').trim() : '';
	};
	$effect(() => {
		void page.url.pathname;
		follow();
	});
</script>

<svelte:window onscroll={follow} />
<header bind:this={bar} class={['bar fixed inset-x-0 top-0 z-10', { scrolled }]}>
	<div class="mx-auto flex h-14 max-w-md items-center gap-1 px-3">
		{#if !root && shell.deep}
			<button class="round pop" aria-label={i18n.t.nav.back} onclick={() => shell.back()}><Icon name="back" size={22} /></button>
		{/if}
		<!-- Le même titre est déjà lu dans la page. -->
		<p class="title relative min-w-0 flex-1 text-xs" aria-hidden="true">
			<span class={['brand', { gone: title || !root }]}><Logo />{i18n.t.app.name}</span>
			<span class={['now', { gone: !title }]}>{title}</span>
		</p>
		<a href={pathTo('/progres')} class="round tool" aria-label={i18n.t.nav.progress} aria-current={at('/progres')}><Icon name="progress" size={22} /></a>
		<a href={pathTo('/profil')} class="round me" aria-label={i18n.t.nav.profile} aria-current={at('/profil')}>
			{#if initial}<span aria-hidden="true">{initial}</span>{:else}<Icon name="profile" size={22} />{/if}
		</a>
	</div>
</header>

<style>
	.bar {
		padding-top: env(safe-area-inset-top);
		border-bottom: 1px solid transparent;
		/* Neutre en haut de page : même sans couleur, un flou dessinerait une bande. Il monte en fondu ensuite. */
		backdrop-filter: blur(0) saturate(1);
		transition:
			backdrop-filter 0.25s,
			background-color 0.25s,
			border-color 0.25s;
		view-transition-name: bar;
	}
	/* En haut de page la barre se fond dans l'écran ; le contenu passe ensuite dessous. */
	.scrolled {
		border-color: var(--line);
		background: color-mix(in srgb, var(--bg) 60%, transparent);
		backdrop-filter: blur(20px) saturate(1.6);
	}
	:global([data-contrast]) .scrolled {
		background: var(--bg);
		backdrop-filter: none;
	}
	.title > span {
		display: block;
		overflow: hidden;
		padding-block: 0.25rem;
		text-overflow: ellipsis;
		white-space: nowrap;
		transition:
			opacity 0.25s,
			translate 0.35s var(--ease);
	}
	.title > .brand {
		display: flex;
		align-items: center;
		gap: 0.375rem;
		padding-block: 0;
		color: var(--ink);
		font-family: var(--font-sans);
		font-size: 1rem;
		font-weight: 700;
		text-transform: none;
	}
	/* Texte très agrandi : le logo seul, plutôt qu'un nom coupé. */
	:global([data-big]) .title > .brand {
		font-size: 0;
	}
	.brand > :global(svg) {
		flex: none;
	}
	.now {
		position: absolute;
		/* Plus haut que le logo : un titre agrandi garde ses accents. */
		inset: -0.5rem 0;
		align-content: center;
		font-size: min(0.75rem, 18px);
	}
	.brand.gone {
		opacity: 0;
		translate: 0 -0.75rem;
	}
	.now.gone {
		opacity: 0;
		translate: 0 0.75rem;
	}
	.round {
		display: flex;
		/* Assez grand pour le doigt : inutile de suivre un texte agrandi, la barre n'a pas la place. */
		width: min(3rem, 56px);
		height: min(3rem, 56px);
		flex: none;
		align-items: center;
		justify-content: center;
		border-radius: 99px;
		color: var(--mark);
		cursor: pointer;
		transition: scale 0.2s var(--ease);
	}
	.round:active {
		scale: 0.88;
	}
	:is(.me, .tool) > :global(*) {
		display: flex;
		width: min(2.25rem, 44px);
		height: min(2.25rem, 44px);
		align-items: center;
		justify-content: center;
		border-radius: 99px;
	}
	.tool > :global(*) {
		border: 1px solid var(--line);
		background: var(--control);
	}
	.me > :global(*) {
		background: linear-gradient(120deg, var(--accent-2), var(--accent-1));
		color: var(--on-accent);
		font-weight: 700;
	}
	:is(.me, .tool) > :global(svg) {
		padding: 0.4rem;
	}
	:is(.me, .tool)[aria-current] > :global(*) {
		outline: 2px solid var(--mark);
		outline-offset: 2px;
	}
	.pop {
		animation: pop 0.3s var(--ease);
	}
	@keyframes pop {
		from {
			opacity: 0;
			translate: 0.75rem;
		}
	}
</style>
