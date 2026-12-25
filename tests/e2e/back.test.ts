import { expect, test, type Page } from '@playwright/test';
import { history as past, localDay } from './history.ts';

async function start(page: Page) {
	await page.goto('/profil');
	await page.getByLabel('Restaurer un fichier').setInputFiles({ name: 'a.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(past(localDay()))) });
	await page.getByRole('dialog').getByRole('button', { name: 'Remplacer', exact: true }).click();
	await expect(page.getByRole('heading', { name: 'Ta semaine' })).toBeVisible();
	await calm(page);
}
const calm = (page: Page) => expect(page.locator('html:not([data-move])')).toBeAttached();
/** Le bouton ou le geste du téléphone. */
const phoneBack = (page: Page) => page.evaluate(() => history.back());
const tab = (page: Page, name: string) => page.getByRole('navigation').getByRole('link', { name }).click();
const at = (page: Page, path: string) => expect.poll(() => new URL(page.url()).pathname).toBe(path);
const entries = (page: Page) => page.evaluate(() => history.length);

test('le bouton du téléphone suit les écrans de l’application, pas l’historique du navigateur', async ({ page }) => {
	const errors: string[] = [];
	page.on('pageerror', (error) => errors.push(error.message));
	await start(page);
	await tab(page, 'Programme');
	await at(page, '/programme');
	const before = await entries(page);
	await tab(page, 'Aujourd’hui');
	await at(page, '/');
	await tab(page, 'Exercices');
	await page.getByRole('main').getByRole('listitem').first().getByRole('link').click();
	await expect(page.getByRole('heading', { name: 'Comment faire' })).toBeVisible();
	await calm(page);
	expect(await entries(page)).toBe(before);

	await phoneBack(page);
	await at(page, '/exercices');
	await expect(page.getByRole('radio', { name: 'Musculation' })).toBeVisible();
	await calm(page);
	// Les onglets ouverts avant ne reviennent pas : on rentre à l'accueil.
	await phoneBack(page);
	await at(page, '/');
	await calm(page);
	// « Avancer » n'a rien à rouvrir.
	await page.evaluate(() => history.forward());
	await page.waitForTimeout(200);
	await at(page, '/');
	expect(await entries(page)).toBe(before);
	expect(errors).toEqual([]);
});

test('le bouton du téléphone ferme d’abord le volet ouvert', async ({ page }) => {
	await start(page);
	await tab(page, 'Programme');
	await page.getByRole('button', { name: /agenda/i }).click();
	const dialog = page.getByRole('dialog');
	await expect(dialog).toBeVisible();
	await phoneBack(page);
	await expect(dialog).toBeHidden();
	await at(page, '/programme');
	await phoneBack(page);
	await at(page, '/');
});

test('dans le questionnaire, le retour recule d’une question', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('button', { name: 'C’est parti' }).click();
	await page.getByLabel('Prénom ou surnom').fill('Sam');
	await page.getByRole('button', { name: 'Continuer' }).click();
	await expect(page.getByLabel('Mois')).toBeVisible();
	await phoneBack(page);
	await expect(page.getByLabel('Prénom ou surnom')).toHaveValue('Sam');
	await at(page, '/questionnaire');
});

test('une séance quittée avec le retour reste en cours', async ({ page }) => {
	await start(page);
	await page.goto('/programme/w17s1');
	await page.getByRole('button', { name: 'Commencer la séance' }).click();
	await expect(page.getByRole('button', { name: 'J’ai mal' })).toBeVisible();
	await calm(page);
	await page.getByRole('button', { name: 'J’ai mal' }).click();
	await expect(page.getByRole('dialog')).toBeVisible();
	await phoneBack(page);
	await expect(page.getByRole('dialog')).toBeHidden();
	await at(page, '/seance');
	await phoneBack(page);
	await at(page, '/programme/w17s1');
	await page.goto('/seance');
	await expect(page.getByRole('button', { name: 'J’ai mal' })).toBeVisible();
});

test('sur l’accueil, il faut deux appuis pour quitter', async ({ page }) => {
	await page.goto('about:blank');
	await start(page);
	await tab(page, 'Aujourd’hui');
	const hint = page.getByText('Appuie encore une fois sur Retour pour quitter.');
	await phoneBack(page);
	await expect(hint).toBeVisible();
	await at(page, '/');
	// Sans second appui, l'application se remet en place.
	await expect(hint).toBeHidden({ timeout: 4000 });
	await page.getByRole('banner').getByRole('link', { name: 'Progrès' }).click();
	await at(page, '/progres');
	await phoneBack(page);
	await at(page, '/');
	await calm(page);
	await phoneBack(page);
	await expect(hint).toBeVisible();
	await phoneBack(page).catch(() => {});
	await expect.poll(() => page.url()).toBe('about:blank');
});

test('après un rechargement, le retour et la place dans la liste sont gardés', async ({ page }) => {
	await start(page);
	await tab(page, 'Exercices');
	const card = page.getByRole('main').getByRole('listitem').nth(12).getByRole('link');
	await card.scrollIntoViewIfNeeded();
	await calm(page);
	await card.click();
	await expect(page.getByRole('heading', { name: 'Comment faire' })).toBeVisible();
	await calm(page);
	await page.reload();
	await expect(page.getByRole('heading', { name: 'Comment faire' })).toBeVisible();
	await phoneBack(page);
	await at(page, '/exercices');
	await expect(card).toBeInViewport();
});

test('la barre du haut mène au profil et affiche le titre une fois la page défilée', async ({ page }) => {
	await start(page);
	const bar = page.getByRole('banner');
	await expect(bar.getByRole('button', { name: 'Retour' })).toHaveCount(0);
	await tab(page, 'Exercices');
	await expect(page.getByRole('radio', { name: 'Musculation' })).toBeVisible();
	await calm(page);
	await page.evaluate(() => scrollTo(0, 600));
	await expect(bar.getByText('Exercices')).toBeVisible();
	// Progrès, puis profil à sa droite.
	const [progress, profile] = [bar.getByRole('link', { name: 'Progrès' }), bar.getByRole('link', { name: 'Profil et réglages' })];
	expect((await progress.boundingBox())!.x).toBeLessThan((await profile.boundingBox())!.x);
	await progress.click();
	await at(page, '/progres');
	await calm(page);
	await bar.getByRole('button', { name: 'Retour' }).click();
	await at(page, '/exercices');
	await calm(page);
	await profile.click();
	await at(page, '/profil');
	await expect(bar.getByRole('link', { name: 'Profil et réglages' })).toHaveAttribute('aria-current', 'page');
	await calm(page);
	await bar.getByRole('button', { name: 'Retour' }).click();
	await at(page, '/exercices');
	await expect.poll(() => page.evaluate(() => scrollY)).toBe(600);
});

test('un volet se ferme en le tirant vers le bas', async ({ page }) => {
	await start(page);
	await tab(page, 'Programme');
	await page.getByRole('button', { name: /agenda/i }).click();
	const dialog = page.getByRole('dialog');
	await expect(dialog).toBeVisible();
	await page.waitForTimeout(400);
	const drag = (by: number) =>
		dialog.evaluate(async (sheet, down) => {
			const x = innerWidth / 2;
			const y = sheet.getBoundingClientRect().top + 12;
			const send = (type: string, clientY: number) => {
				const touch = new Touch({ identifier: 1, target: sheet, clientX: x, clientY });
				sheet.dispatchEvent(new TouchEvent(type, { bubbles: true, touches: type === 'touchend' ? [] : [touch], changedTouches: [touch] }));
			};
			send('touchstart', y);
			for (let i = 1; i <= 10; i++) {
				send('touchmove', y + (down * i) / 10);
				await new Promise((done) => setTimeout(done, 30));
			}
			send('touchend', y + down);
		}, by);
	await drag(35);
	await expect(dialog).toBeVisible();
	await drag(400);
	await expect(dialog).toBeHidden();
});

test('chaque écran retrouvé avec le retour est à la même hauteur', async ({ page }) => {
	await start(page);
	const height = () => page.evaluate(() => Math.round(scrollY));
	for (const name of ['Aujourd’hui', 'Programme', 'Exercices']) {
		await tab(page, name);
		await expect(page.getByRole('heading', { level: 1, name })).toBeAttached();
		await calm(page);
		await page.evaluate(() => scrollTo(0, 300));
		await expect.poll(height, name).toBe(300);
		await page.getByRole('link', { name: 'Profil et réglages' }).click();
		await at(page, '/profil');
		await calm(page);
		await phoneBack(page);
		await expect(page.getByRole('heading', { level: 1, name })).toBeAttached();
		await calm(page);
		await expect.poll(height, name).toBe(300);
	}
});

test('deux retours rapprochés remontent de deux écrans sans quitter', async ({ page }) => {
	await start(page);
	await tab(page, 'Exercices');
	await page.getByRole('main').getByRole('listitem').first().getByRole('link').click();
	await expect(page.getByRole('heading', { name: 'Comment faire' })).toBeVisible();
	await calm(page);
	await phoneBack(page);
	await page.waitForTimeout(150);
	await phoneBack(page);
	await at(page, '/');
	await expect(page.getByText('Appuie encore une fois sur Retour pour quitter.')).toBeHidden();
});

test('sur l’écran d’alerte, le retour ferme la séance arrêtée', async ({ page }) => {
	await start(page);
	await page.goto('/programme/w17s1');
	await page.getByRole('button', { name: 'Commencer la séance' }).click();
	await page.getByRole('button', { name: 'J’ai mal' }).click();
	await page.getByRole('dialog').getByRole('button', { name: /poitrine/i }).click();
	await expect(page.getByRole('link', { name: /15/ })).toBeVisible();
	await phoneBack(page);
	await at(page, '/');
	await expect(page.getByRole('heading', { name: 'Séance en cours' })).toHaveCount(0);
});
