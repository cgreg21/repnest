import { expect, test, type Page } from '@playwright/test';
import { noOverflow } from './helpers.ts';
import { history, localDay } from './history.ts';

const PAGES = ['/', '/programme', '/programme/w17s1', '/exercices', '/exercices/pompe-declinee', '/exercices/pas-lateral-elastique', '/progres', '/profil', '/profil/sources', '/accessoires', '/accessoires/bouteilles', '/accessoires/glisseurs', '/mini', '/yoga', '/yoga/yoga-complet', '/perso', '/perso/force', '/perso/force/ajouter'];
const sheet = async (page: Page, name: string, label: string) => {
	await page.getByRole('button', { name, exact: true }).click();
	await expect(page.getByRole('dialog')).toBeVisible();
	await noOverflow(page, label);
	await page.keyboard.press('Escape');
};

// Le texte agrandi sur le téléphone, sans atteindre la disposition « très grand texte », est le cas le plus serré.
for (const [width, text, display] of [[320, 100, 'avance'], [320, 120, 'avance'], [320, 120, 'simple'], [360, 100, 'avance'], [360, 130, 'avance'], [360, 130, 'simple'], [412, 145, 'avance'], [430, 100, 'avance']] as const) {
	test(`aucun écran ne défile de côté à ${width} px, texte à ${text} %, affichage ${display}`, async ({ page }) => {
		test.setTimeout(45_000);
		await page.setViewportSize({ width, height: 740 });
		await page.emulateMedia({ reducedMotion: 'reduce' });
		await page.addInitScript((size) => document.addEventListener('DOMContentLoaded', () => (document.documentElement.style.fontSize = `${size}%`)), text);
		await page.goto('/profil');
		await page.getByLabel('Restaurer un fichier').setInputFiles({ name: 'a.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(history(localDay(), display))) });
		await page.getByRole('dialog').getByRole('button', { name: 'Remplacer', exact: true }).click();
		await expect(page.getByRole('heading', { name: 'Ta semaine' })).toBeVisible();
		for (const path of PAGES) {
			await page.goto(path);
			await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
			// Le contenu arrive après la lecture des données.
			await expect(page.locator('main .card').first()).toBeVisible();
			await page.evaluate(() => document.querySelectorAll('details').forEach((item) => (item.open = true)));
			await noOverflow(page, path);
		}
		await page.goto('/programme');
		await sheet(page, 'Ajouter à mon agenda', 'agenda');
		// Le volet fermé rend son entrée d'historique : recharger une page pendant ce recul l'annulerait.
		await expect.poll(() => page.evaluate(() => window.history.state.shell)).toBe(2);
		await page.goto('/programme/w17s1');
		await sheet(page, 'Déplacer', 'déplacer');
		await page.getByRole('button', { name: 'Commencer la séance' }).click();
		await expect(page.getByRole('button', { name: 'J’ai mal' })).toBeVisible();
		await noOverflow(page, 'séance');
		await sheet(page, 'J’ai mal', 'douleur');
	});
}
