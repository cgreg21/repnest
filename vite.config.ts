import adapter from '@sveltejs/adapter-static';
import tailwindcss from '@tailwindcss/vite';
import { withPwa } from '@vite-pwa/sveltekit';
import { defineConfig } from 'vitest/config';

/**
 * Sous-dossier où l'application est servie : vide à la racine d'un domaine, `/nom-du-depot` sur
 * GitHub Pages. Il commence par « / » et ne finit pas par « / ».
 */
const base = (process.env.BASE_PATH ?? '') as '' | `/${string}`;

export default defineConfig({
	// La version moderne de Dexie, sans le code ajouté pour les navigateurs d'avant 2020.
	resolve: { alias: { dexie: 'dexie/dist/modern/dexie.min.mjs' } },
	define: { __BASE__: JSON.stringify(base) },
	// Polices écrites dans la feuille de style : un seul fichier là aussi.
	build: { assetsInlineLimit: Number.MAX_SAFE_INTEGER },
	plugins: [
		tailwindcss(),
		withPwa(
			{
				compilerOptions: {
					runes: ({ filename }) =>
						filename.split(/[/\\]/).includes('node_modules') ? undefined : true
				},
				paths: { base },
				adapter: adapter({ fallback: 'index.html' }),
				// Tout le code dans un seul fichier : la première ouverture reçoit déjà toute l'application.
				output: { bundleStrategy: 'single' },
				csp: {
					mode: 'hash',
					directives: {
						'default-src': ['self'],
						'script-src': ['self'],
						// Les attributs style="" générés par Svelte exigent unsafe-inline.
						'style-src': ['self', 'unsafe-inline'],
						'img-src': ['self', 'data:', 'blob:'],
						'font-src': ['self', 'data:'],
						'connect-src': ['self'],
						'worker-src': ['self'],
						'manifest-src': ['self'],
						'object-src': ['none'],
						'base-uri': ['self'],
						'form-action': ['none']
					}
				}
			},
			{
				registerType: 'prompt',
				injectRegister: false,
				// Adresse absolue : sinon l'enregistrement échoue depuis une page imbriquée.
				base: `${base}/`,
				scope: `${base}/`,
				generateSW: { globStrict: false, globPatterns: ['client/**/*.{js,css,svg,png,webmanifest}'] },
				kit: { adapterFallback: 'index.html', spa: true },
				manifest: {
					id: `${base}/`,
					name: 'RepNest, sport hors ligne',
					short_name: 'RepNest',
					description:
						'Musculation, renforcement, cardio et mobilité, adaptés à ton corps. Tout reste sur ton appareil.',
					lang: 'fr',
					start_url: `${base}/`,
					scope: `${base}/`,
					display: 'standalone',
					orientation: 'portrait',
					background_color: '#070b16',
					theme_color: '#070b16',
					categories: ['fitness', 'health', 'sports'],
					shortcuts: [
						{ name: 'Séance du jour', url: `${base}/seance`, icons: [{ src: 'icons/icon-192.png', sizes: '192x192' }] },
						{ name: 'Mini-séance', url: `${base}/mini`, icons: [{ src: 'icons/icon-192.png', sizes: '192x192' }] }
					],
					icons: [
						{ src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
						{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
						{
							src: 'icons/maskable-512.png',
							sizes: '512x512',
							type: 'image/png',
							purpose: 'maskable'
						}
					]
				}
			}
		)
	],
	test: {
		include: ['tests/unit/**/*.test.ts'],
		environment: 'node',
		// Longues simulations : 5 s ne suffisent pas sur une machine occupée.
		testTimeout: 20_000
	}
});
