import { expect, test, type Page } from '@playwright/test';
import { history, localDay } from '../e2e/history.ts';

const base = process.env.BASE_PATH ?? '';
const path = (page: Page) => new URL(page.url()).pathname;

async function restore(page: Page) {
	// Ouvert directement : GitHub Pages répond par 404.html, qui doit contenir l'application.
	await page.goto(`${base}/profil`);
	await page.getByLabel('Restaurer un fichier').setInputFiles({ name: 'a.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(history(localDay()))) });
	await page.getByRole('dialog').getByRole('button', { name: 'Remplacer', exact: true }).click();
	await expect(page.getByRole('heading', { name: 'Ta semaine' })).toBeVisible();
}

test('premier lancement, puis toute la navigation reste dans le sous-dossier', async ({ page }) => {
	const lost: string[] = [];
	page.on('request', (request) => {
		const url = new URL(request.url());
		if (url.protocol.startsWith('http') && !url.pathname.startsWith(`${base}/`)) lost.push(request.url());
	});
	page.on('response', (response) => {
		if (response.status() >= 400 && response.request().resourceType() !== 'document') lost.push(`${response.status()} ${response.url()}`);
	});
	page.on('pageerror', (error) => lost.push(error.message));
	await page.goto(`${base}/`);
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Avant de commencer');
	expect(path(page)).toBe(`${base}/questionnaire`);

	await restore(page);
	expect(path(page)).toBe(`${base}/`);
	for (const [name, to] of [['Programme', '/programme'], ['Exercices', '/exercices'], ['Progrès', '/progres'], ['Profil', '/profil'], ['Aujourd’hui', '/']] as const) {
		await page.getByRole('navigation').getByRole('link', { name }).click();
		await expect(page.getByRole('navigation').getByRole('link', { name })).toHaveAttribute('aria-current', 'page');
		expect(path(page)).toBe(base + to);
		const outside = await page.locator('a[href^="/"]').evaluateAll((links, root) => links.map((link) => link.getAttribute('href')!).filter((href) => !href.startsWith(`${root}/`)), base);
		expect(outside, to).toEqual([]);
	}
	await page.getByRole('navigation').getByRole('link', { name: 'Exercices' }).click();
	await page.getByRole('main').getByRole('listitem').first().getByRole('link').click();
	await expect(page.getByRole('heading', { name: 'Comment faire' })).toBeVisible();
	await page.getByRole('link', { name: 'Tous les exercices' }).click();
	await expect(page.getByRole('searchbox')).toBeVisible();
	await page.goto(`${base}/programme/w17s1`);
	await page.getByRole('button', { name: 'Commencer la séance' }).click();
	await expect(page.getByRole('button', { name: 'J’ai mal' })).toBeVisible();
	expect(path(page)).toBe(`${base}/seance`);
	await expect(page.getByRole('navigation')).toHaveCount(0);
	expect(lost).toEqual([]);
});

test('l’application s’installe et s’ouvre hors ligne', async ({ page, context, request }) => {
	await page.goto(`${base}/`);
	const scope = await page.evaluate(async () => (await navigator.serviceWorker.ready).scope);
	expect(new URL(scope).pathname).toBe(`${base}/`);

	const address = await page.locator('link[rel=manifest]').getAttribute('href');
	const manifest = await (await request.get(address!)).json();
	expect(manifest).toMatchObject({ id: `${base}/`, start_url: `${base}/`, scope: `${base}/` });
	for (const icon of [...manifest.icons, ...manifest.shortcuts.flatMap((item: { icons: { src: string }[] }) => item.icons)]) {
		const url = new URL(icon.src, new URL(address!, page.url()));
		expect((await request.get(url.href)).status(), url.pathname).toBe(200);
	}

	await context.setOffline(true);
	for (const shortcut of manifest.shortcuts) {
		await page.goto(shortcut.url);
		await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
	}
	await page.goto(`${base}/exercices`);
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Exercices');
});
