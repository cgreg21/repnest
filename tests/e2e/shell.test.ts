import { chromium, expect, test, type Page } from '@playwright/test';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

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
