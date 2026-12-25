import { expect, test, type Page } from '@playwright/test';
import { history, localDay } from './history.ts';

/** Ouvre l'application avec un historique, et note chaque élément animé d'une page à l'autre. */
async function start(page: Page) {
	await page.addInitScript(() => {
		const seen: string[] = [];
		Object.assign(window, { seen });
		const native = document.startViewTransition.bind(document);
		document.startViewTransition = (callback) => {
			const result = native(callback);
			void result.ready.then(() => {
				seen.push(document.documentElement.dataset.move!);
				for (const { effect } of document.getAnimations()) seen.push((effect as KeyframeEffect).pseudoElement ?? '');
			});
			return result;
		};
	});
	await page.goto('/profil');
	await page.getByLabel('Restaurer un fichier').setInputFiles({ name: 'a.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(history(localDay()))) });
	await page.getByRole('dialog').getByRole('button', { name: 'Remplacer', exact: true }).click();
	await expect(page.getByRole('heading', { name: 'Ta semaine' })).toBeVisible();
	await still(page);
}
const still = (page: Page) => expect(page.locator('html:not([data-move])')).toBeAttached();
/** Ce qui a été animé depuis le dernier appel. */
const seen = (page: Page) => page.evaluate(() => (window as unknown as { seen: string[] }).seen.splice(0));

test('la vignette devient la silhouette, et le retour retrouve la liste au même endroit', async ({ page }) => {
	const errors: string[] = [];
	page.on('pageerror', (error) => errors.push(error.message));
	await start(page);
	await page.getByRole('link', { name: 'Exercices', exact: true }).click();
	await expect(page.getByRole('searchbox')).toBeVisible();
	await still(page);
	expect(await seen(page)).toContain('right');

	const card = page.getByRole('main').getByRole('listitem').nth(20).getByRole('link');
	await card.scrollIntoViewIfNeeded();
	const place = await page.evaluate(() => scrollY);
	expect(place).toBeGreaterThan(500);
	await card.click();
	await expect(page.getByRole('heading', { name: 'Comment faire' })).toBeVisible();
	await still(page);
	expect(await seen(page)).toEqual(expect.arrayContaining(['forward', '::view-transition-group(morph-image)']));

	await page.getByRole('link', { name: 'Tous les exercices' }).click();
	await expect(page.getByRole('searchbox')).toBeVisible();
	await still(page);
	expect(await seen(page)).toEqual(expect.arrayContaining(['back', '::view-transition-group(morph-image)']));
	expect(Math.abs((await page.evaluate(() => scrollY)) - place)).toBeLessThan(2);
	await expect(card).toBeInViewport();
	expect(await page.locator('[style*="view-transition-name"]').count()).toBe(0);
	expect(errors).toEqual([]);
});

test('la carte s’ouvre en séance, et le retour garde la semaine choisie', async ({ page }) => {
	await start(page);
	await page.getByRole('link', { name: 'Programme', exact: true }).click();
	await page.getByText('3', { exact: true }).click();
	await expect(page.getByRole('heading', { name: /Semaine 3/ })).toBeVisible();
	await still(page);
	await seen(page);
	await page.getByRole('main').getByRole('listitem').getByRole('link').first().click();
	await expect(page).toHaveURL(/w3s/);
	await still(page);
	expect(await seen(page)).toEqual(expect.arrayContaining(['forward', '::view-transition-group(morph-card)']));
	await page.getByRole('main').getByRole('link', { name: 'Programme' }).click();
	await expect(page.getByRole('radio', { name: /^Semaine 3(,|$)/ })).toBeChecked();
	await still(page);
	expect(await seen(page)).toEqual(expect.arrayContaining(['back', '::view-transition-group(morph-card)']));
});

test('le questionnaire avance et recule avec ses animations', async ({ page }) => {
	await page.goto('/');
	const title = page.getByRole('heading', { level: 1 });
	await page.getByRole('button', { name: 'C’est parti' }).click();
	await expect(title).toBeFocused();
	await page.getByLabel('Prénom ou surnom').fill('Sam');
	await page.getByRole('button', { name: 'Continuer' }).click();
	await expect(page.getByLabel('Mois')).toBeVisible();
	await page.getByRole('button', { name: 'Retour' }).click();
	await expect(page.getByLabel('Prénom ou surnom')).toHaveValue('Sam');
	await expect(title).toBeFocused();
});

test('ouvert directement, un détail revient quand même à sa liste', async ({ page }) => {
	await start(page);
	await page.goto('/exercices/squat');
	await page.getByRole('link', { name: 'Tous les exercices' }).click();
	await expect(page).toHaveURL(/\/exercices$/);
});

test('avec « réduire les animations », les pages changent sans mouvement', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await start(page);
	await page.getByRole('link', { name: 'Exercices', exact: true }).click();
	await page.getByRole('main').getByRole('listitem').first().getByRole('link').click();
	await expect(page.getByRole('heading', { name: 'Comment faire' })).toBeVisible();
	expect(await seen(page)).toEqual([]);
});
