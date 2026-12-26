import { chromium, expect, test, type Page } from '@playwright/test';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PALETTES } from '../../src/lib/palettes.ts';
import { build, heading, next } from './helpers.ts';

const routes: [string, string][] = [
	['/', 'Avant de commencer'],
	['/programme', 'Programme'],
	['/seance', 'Séance'],
	['/mini', 'Mini-séance du jour'],
	['/exercices', 'Exercices'],
	['/progres', 'Progrès'],
	['/profil', 'Profil et réglages'],
	['/questionnaire', 'Avant de commencer'],
	['/exercices/inconnu', 'Cet exercice n’existe pas.'],
	['/dev/silhouettes', 'Silhouettes']
];

const swReady = (page: Page) =>
	page.evaluate(async () => {
		await navigator.serviceWorker.ready;
	});

test('toutes les pages s’ouvrent hors ligne, même après redémarrage du navigateur', async ({
	baseURL
}) => {
	const dir = await mkdtemp(join(tmpdir(), 'repnest-'));
	try {
		const first = await chromium.launchPersistentContext(dir, { baseURL });
		const page = await first.newPage();
		await page.goto('/');
		await swReady(page);
		await first.close();

		const second = await chromium.launchPersistentContext(dir, { baseURL, offline: true });
		const offline = await second.newPage();
		for (const [path, title] of routes) {
			await offline.goto(path);
			await expect(offline.getByRole('heading', { level: 1 })).toHaveText(title);
		}
		await second.close();
	} finally {
		await rm(dir, { recursive: true, force: true });
	}
});

test('le mode hors ligne s’installe aussi depuis une page imbriquée', async ({ page }) => {
	await page.goto('/dev/silhouettes');
	const scope = await page.evaluate(async () => (await navigator.serviceWorker.ready).scope);
	expect(new URL(scope).pathname).toBe('/');
});

test('aucune requête vers un domaine externe ni violation de sécurité', async ({ page, baseURL }) => {
	const external: string[] = [];
	const errors: string[] = [];
	page.on('request', (request) => {
		const url = request.url();
		if (!url.startsWith(baseURL!) && !/^(data|blob):/.test(url)) external.push(url);
	});
	page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
	page.on('pageerror', (error) => errors.push(error.message));
	for (const [path] of routes) {
		await page.goto(path);
		await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
	}
	expect(external).toEqual([]);
	expect(errors).toEqual([]);
	const blocked = await page.evaluate(() =>
		fetch('https://example.com').then(
			() => false,
			() => true
		)
	);
	expect(blocked).toBe(true);
});

test('le thème choisi est conservé', async ({ page }) => {
	await page.goto('/profil');
	await page.getByText('Sombre').click();
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
	await page.reload();
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
	await expect(page.getByRole('radio', { name: 'Sombre' })).toBeChecked();
});

for (const [width, height] of [
	[360, 640],
	[360, 800],
	[430, 932]
] as const) {
	test(`aucun débordement horizontal à ${width} × ${height}`, async ({ page }) => {
		await page.setViewportSize({ width, height });
		for (const [path] of routes) {
			await page.goto(path);
			await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
			const overflow = await page.evaluate(
				() => document.documentElement.scrollWidth - document.documentElement.clientWidth
			);
			expect(overflow, path).toBeLessThanOrEqual(0);
		}
	});
}

test('téléphone couché : l’application demande de le redresser, sans rien perdre', async ({ browser, baseURL }) => {
	const context = await browser.newContext({ baseURL, viewport: { width: 360, height: 800 }, hasTouch: true, isMobile: true });
	const page = await context.newPage();
	await page.goto('/questionnaire');
	await page.getByRole('button', { name: 'C’est parti' }).click();
	await page.getByLabel('Prénom ou surnom').fill('Sam');
	const notice = page.getByRole('dialog', { name: 'Redresse ton téléphone' });
	await expect(notice).toBeHidden();
	await page.setViewportSize({ width: 800, height: 360 });
	await expect(notice).toBeVisible();
	await page.keyboard.press('Escape');
	await page.keyboard.press('Escape');
	await expect(notice).toBeVisible();
	await page.setViewportSize({ width: 360, height: 800 });
	await expect(notice).toBeHidden();
	await expect(page.getByLabel('Prénom ou surnom')).toHaveValue('Sam');
	const manifest = await (await page.request.get('/manifest.webmanifest')).json();
	expect(manifest.orientation).toBe('portrait');
	await context.close();
});

test('les palettes changent toute l’application, silhouettes comprises, et restent lisibles', async ({ page }) => {
	await page.goto('/profil');
	await page.getByRole('radio', { name: 'Turquoise' }).waitFor({ state: 'attached' });
	const seen = new Set<string>();
	for (const theme of ['Sombre', 'Clair']) {
		await page.getByText(theme, { exact: true }).click();
		for (const name of PALETTES) {
			await page.locator('label.tab', { has: page.locator(`[name=palette][value=${name}]`) }).click();
			await expect(page.locator('html')).toHaveAttribute('data-palette', name);
			const { ratios, muscle } = await page.evaluate(() => {
				const canvas = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true })!;
				const probe = document.body.appendChild(document.createElement('i'));
				/** Luminance d'une couleur posée sur un fond opaque. */
				const light = (value: string) => {
					probe.style.color = `var(--${value})`;
					canvas.fillStyle = getComputedStyle(probe).color;
					canvas.fillRect(0, 0, 1, 1);
					const [r, g, b] = [...canvas.getImageData(0, 0, 1, 1).data].map((n) => (n / 255 <= 0.04045 ? n / 255 / 12.92 : ((n / 255 + 0.055) / 1.055) ** 2.4)) as [number, number, number];
					return 0.2126 * r + 0.7152 * g + 0.0722 * b;
				};
				const ratio = (a: string, b: string) => {
					const [x, y] = [light(a), light(b)].sort((m, n) => n - m) as [number, number];
					return (x + 0.05) / (y + 0.05);
				};
				const texts = [['ink', 'bg'], ['ink', 'surface'], ['ink', 'control'], ['muted', 'bg'], ['muted', 'surface'], ['muted', 'surface-2'], ['muted', 'control'], ['mark', 'bg'], ['mark', 'surface'], ['mark', 'surface-2'], ['danger', 'surface'], ['on-accent', 'accent-1'], ['on-accent', 'accent-2']];
				const shapes = [['muscle-1', 'stage-1'], ['muscle-1', 'stage-2'], ['muscle-1b', 'stage-2'], ['plate', 'cut'], ['gear', 'stage-1']];
				const steps = [['muscle-1', 'muscle-2'], ['muscle-1b', 'muscle-2']];
				const list = [...texts.map((pair) => [...pair, 4.5]), ...shapes.map((pair) => [...pair, 2.4]), ...steps.map((pair) => [...pair, 1.5])] as [string, string, number][];
				const ratios = list.map(([a, b, least]) => ({ pair: `${a} / ${b}`, value: Math.round(ratio(a, b) * 100) / 100, least }));
				probe.remove();
				return { ratios, muscle: getComputedStyle(document.querySelector('main svg stop.to')!).stopColor };
			});
			expect.soft(ratios.filter(({ value, least }) => value < least), `${theme} ${name}`).toEqual([]);
			seen.add(muscle);
		}
	}
	// Chaque palette donne sa propre couleur aux muscles, en sombre comme en clair.
	expect(seen.size).toBe(PALETTES.length * 2);
	await page.reload();
	await expect(page.locator('html')).toHaveAttribute('data-palette', 'argent');
	await expect(page.getByRole('radio', { name: 'Argent' })).toBeChecked();
});

test('barre du bas : aucun nom coupé, quelles que soient la largeur et la taille du texte', async ({ page }) => {
	await page.goto('/programme');
	const nav = page.getByRole('navigation');
	for (const width of [320, 360, 390, 430]) {
		await page.setViewportSize({ width, height: 740 });
		for (const size of [100, 115, 130, 150, 200]) {
			await page.evaluate((value) => (document.documentElement.style.fontSize = `${value}%`), size);
			await expect(async () => {
				const faults = await nav.evaluate((bar) => {
					const { right } = bar.getBoundingClientRect();
					const names = [...bar.querySelectorAll('span')].filter((name) => name.clientWidth > 1);
					const boxes = names.map((name) => name.getBoundingClientRect());
					return [
						...(names.length === 3 || names.length === 1 ? [] : [`${names.length} noms`]),
						...names.filter((name) => name.scrollWidth > name.clientWidth).map((name) => `${name.textContent} coupé`),
						...boxes.filter((box, i) => box.right > (boxes[i + 1]?.left ?? right)).map((_, i) => `nom ${i} trop large`)
					];
				});
				expect(faults, `${width} px, ${size} %`).toEqual([]);
			}).toPass({ timeout: 2_000 });
			// Caché ou non, chaque nom reste lu, et chaque bouton reste assez grand pour le doigt.
			for (const name of ['Aujourd’hui', 'Programme', 'Exercices']) {
				const box = await nav.getByRole('link', { name, exact: true }).boundingBox();
				expect(Math.min(box!.width, box!.height), `${name}, ${width} px, ${size} %`).toBeGreaterThanOrEqual(32);
			}
		}
	}
	await page.setViewportSize({ width: 320, height: 740 });
	await page.evaluate(() => (document.documentElement.style.fontSize = ''));
	await expect.poll(() => nav.locator('span').evaluateAll((names) => names.filter((name) => name.clientWidth > 1).length)).toBe(3);
});

test('dès la première page, toute l’application est là : elle marche réseau coupé, sans cache', async ({ browser, baseURL }) => {
	// Sans service worker : seul ce que la première page a chargé peut servir.
	const context = await browser.newContext({ baseURL, serviceWorkers: 'block', viewport: { width: 390, height: 844 } });
	const page = await context.newPage();
	const files: string[] = [];
	const lost: string[] = [];
	page.on('response', (response) => void files.push(new URL(response.url()).pathname));
	page.on('requestfailed', (request) => void lost.push(request.url()));
	page.on('pageerror', (error) => void lost.push(error.message));
	await page.goto('/');
	await expect(heading(page)).toHaveText('Avant de commencer');
	await page.waitForLoadState('networkidle');
	// Un seul fichier de code et un seul de styles. `theme.js` pose les couleurs avant le premier affichage.
	expect(files.filter((name) => name.endsWith('.js') && name !== '/theme.js')).toHaveLength(1);
	expect(files.filter((name) => name.endsWith('.css'))).toHaveLength(1);
	expect(files.filter((name) => /woff/.test(name))).toEqual([]);

	await context.setOffline(true);
	await build(page);
	await page.getByRole('navigation').getByRole('link', { name: 'Programme' }).click();
	await page.getByRole('button', { name: 'Créer mon programme' }).click();
	await expect(page.getByText('Semaine 1 sur 26')).toBeVisible();
	await page.getByRole('main').getByRole('listitem').getByRole('link').first().click();
	await page.getByRole('button', { name: 'Commencer la séance' }).click();
	await expect(page.locator('.player-stage svg')).toBeVisible();
	await page.getByRole('main').getByText('Quitter').click();
	await page.getByRole('navigation').getByRole('link', { name: 'Exercices' }).click();
	await page.getByRole('main').getByRole('listitem').first().getByRole('link').click();
	await expect(page.getByRole('heading', { name: 'Comment faire' })).toBeVisible();
	await page.getByRole('link', { name: 'Progrès', exact: true }).click();
	await expect(page.getByRole('heading', { level: 1, name: 'Progrès' })).toBeVisible();
	await page.getByRole('link', { name: 'Profil et réglages' }).click();
	const saved = page.waitForEvent('download');
	await page.getByRole('button', { name: /sauvegarde/i }).first().click();
	expect((await saved).suggestedFilename()).toContain('repnest-sauvegarde');
	expect(lost.filter((item) => !/\/icons\/|manifest/.test(item))).toEqual([]);
	await context.close();
});

test('la première réponse est gardée, même si on ferme tout de suite après', async ({ page }) => {
	await page.goto('/');
	await next(page);
	await page.getByLabel('Prénom ou surnom').fill('Lou');
	await next(page);
	await expect(page.getByLabel('Année')).toBeVisible();
	await page.goto('/');
	await expect(page.getByLabel('Année')).toBeVisible();
});

test('les écrans à bannière ont chacun leur image, cachée aux lecteurs d’écran', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('.crew svg').first()).toBeVisible();
	const images = new Set<string>();
	for (const path of ['/programme', '/mini', '/yoga', '/profil']) {
		await page.goto(path);
		const banner = page.locator('main .banner');
		await expect(banner.getByRole('heading', { level: 1 })).toBeVisible();
		await expect(banner.locator('[aria-hidden=true] svg').last()).toBeVisible();
		images.add(await banner.locator('svg').last().evaluate((svg) => [...svg.querySelectorAll('path')].map((part) => part.getAttribute('d')).join()));
	}
	expect(images.size).toBe(4);
});
