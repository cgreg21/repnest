import { chromium, expect, test, type Page } from '@playwright/test';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { heading, next } from './helpers.ts';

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
		for (const name of ['Turquoise', 'Bleu', 'Violet', 'Rose', 'Orange', 'Vert']) {
			await page.getByText(name, { exact: true }).click();
			await expect(page.locator('html')).toHaveAttribute('data-palette', name.toLowerCase());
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
	expect(seen.size).toBe(12);
	await page.reload();
	await expect(page.locator('html')).toHaveAttribute('data-palette', 'vert');
	await expect(page.getByRole('radio', { name: 'Vert' })).toBeChecked();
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

test('premier lancement léger : moins de 80 Ko de JavaScript, base de données chargée au premier pas', async ({ browser, baseURL }) => {
	const context = await browser.newContext({ baseURL, serviceWorkers: 'block', viewport: { width: 390, height: 844 } });
	const page = await context.newPage();
	const sizes: Promise<number>[] = [];
	let counting = true;
	page.on('response', (response) => {
		if (counting && /\.js(\?|$)/.test(response.url())) sizes.push(response.body().then((body) => gzipSync(body).length));
	});
	const bases = () => page.evaluate(async () => (await indexedDB.databases()).map(({ name }) => name));
	await page.goto('/');
	await expect(heading(page)).toHaveText('Avant de commencer');
	await page.waitForLoadState('networkidle');
	counting = false;
	expect((await Promise.all(sizes)).reduce((sum, size) => sum + size, 0)).toBeLessThan(80_000);
	expect(await bases()).toEqual([]);

	// La première réponse est gardée, même si on ferme tout de suite après.
	await next(page);
	await page.getByLabel('Prénom ou surnom').fill('Lou');
	await next(page);
	await expect(page.getByLabel('Année')).toBeVisible();
	await expect.poll(bases).toEqual(['repnest']);
	await page.goto('/');
	await expect(page.getByLabel('Année')).toBeVisible();
	await context.close();
});
