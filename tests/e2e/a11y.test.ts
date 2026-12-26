import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { build, heading } from './helpers.ts';
import { history, localDay } from './history.ts';

const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name, exact: true });
/** « Réduire les animations » laisse passer une image avant le résultat final, au changement de thème aussi. */
const settled = (page: Page) =>
	page.evaluate(async () => {
		for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
	});
/** WCAG 2.2 AA, sur ce qui est affiché. */
async function audit(page: Page, label: string) {
	await settled(page);
	const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
	expect.soft(violations.flatMap(({ id, nodes }) => nodes.map((node) => `${id} : ${node.target} ${node.html.slice(0, 140)}`)), label).toEqual([]);
}
/** Texte à 200 % : rien ne dépasse de l'écran, et aucun bouton ne coupe son texte. */
async function enlarged(page: Page, label: string) {
	await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
	await expect(page.locator('html[data-big]')).toBeAttached();
	await settled(page);
	const faults = await page.evaluate(() => {
		const width = document.documentElement.clientWidth;
		const shown = (item: Element) => item.checkVisibility() && !item.closest('.sr-only, svg');
		const wide = document.documentElement.scrollWidth > width ? [`page : ${document.documentElement.scrollWidth} px`] : [];
		const cut = [...document.querySelectorAll('button, a, label, h1, h2, h3, p, dt, dd, li, summary')]
			.filter((item) => {
				if (!shown(item) || item.className.toString().includes('sr-only')) return false;
				const box = item.getBoundingClientRect();
				return box.right > width + 1 || box.left < -1 || (item.scrollWidth > item.clientWidth + 1 && getComputedStyle(item).display !== 'inline');
			})
			.map((item) => `${item.tagName} ${item.textContent!.trim().replaceAll(/\s+/g, ' ').slice(0, 50)}`);
		return [...wide, ...cut];
	});
	expect.soft(faults, `${label}, texte à 200 %`).toEqual([]);
	await page.evaluate(() => (document.documentElement.style.fontSize = ''));
	await expect(page.locator('html:not([data-big])')).toBeAttached();
}
const both = async (page: Page, label: string) => {
	await audit(page, label);
	await enlarged(page, label);
};
async function restore(page: Page, theme: 'dark' | 'light', display: 'simple' | 'avance' = 'avance') {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/profil');
	const data = { ...history(localDay()), settings: [{ key: 'display', value: display }, { key: 'theme', value: theme }, { key: 'activeProfile', value: 'p' }] };
	await page.getByLabel('Restaurer un fichier').setInputFiles({ name: 'a.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(data)) });
	await page.getByRole('dialog').getByRole('button', { name: 'Remplacer', exact: true }).click();
	await expect(page.getByRole('heading', { name: 'Ta semaine' })).toBeVisible();
	await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
}

for (const theme of ['dark', 'light'] as const) {
	test(`accessibilité des pages, thème ${theme}`, async ({ page }) => {
		test.setTimeout(90_000);
		await restore(page, theme);
		await both(page, 'accueil');
		for (const [path, wait] of [['/programme', 'Semaine'], ['/exercices', 'Exercices'], ['/exercices/squat', 'Squat'], ['/progres', 'Bilans'], ['/profil', 'Sauvegarde'], ['/profil/sources', 'Santé et sécurité'], ['/accessoires', 'Sac à dos lesté'], ['/accessoires/bidon', 'Fabrication'], ['/mini', 'Commencer'], ['/yoga', 'Haut du corps'], ['/yoga/yoga-complet', 'Commencer'], ['/perso', 'Force 1'], ['/perso/force', 'Commencer'], ['/perso/force/ajouter', 'C’est bon'], ['/programme/w17s1', 'Commencer']] as const) {
			await page.goto(path);
			await expect(page.getByText(wait).first()).toBeVisible();
			await both(page, path);
		}
	});
	test(`accessibilité de la séance et des dialogues, thème ${theme}`, async ({ page }) => {
		test.setTimeout(90_000);
		await restore(page, theme);
		await page.goto('/programme');
		await button(page, 'Ajouter à mon agenda').click();
		await both(page, 'agenda');
		await page.goto('/programme/w17s1');
		await button(page, 'Déplacer').click();
		await both(page, 'déplacer');
		await page.keyboard.press('Escape');
		await button(page, 'Commencer la séance').click();
		await expect(button(page, 'J’ai mal')).toBeVisible();
		await both(page, 'échauffement');
		const work = page.getByRole('main').getByText('Séance', { exact: true });
		for (let i = 0; i < 20 && !((await work.isVisible()) && (await button(page, 'Série faite').isVisible())); i++) {
			await button(page, 'Passer').click();
			await page.waitForTimeout(50);
		}
		await both(page, 'série');
		await button(page, 'Série faite').click();
		await both(page, 'repos');
		await button(page, 'J’ai mal').click();
		await both(page, 'douleur');
		await page.getByRole('dialog').getByRole('button', { name: 'Genou', exact: true }).click();
		await both(page, 'côté');
		await page.getByRole('dialog').getByRole('button', { name: 'Les deux', exact: true }).click();
		await both(page, 'remplaçants');
		await page.getByRole('dialog').getByRole('button', { name: 'Retour' }).click();
		await page.getByRole('dialog').getByRole('button', { name: /poitrine/ }).click();
		await expect(heading(page)).toHaveText('Arrête-toi maintenant');
		await both(page, 'urgence');
		await button(page, 'C’était une erreur').click();
		await button(page, 'Terminer').click();
		await both(page, 'fin de séance');
	});
}

test('accessibilité de l’affichage simple', async ({ page }) => {
	test.setTimeout(90_000);
	await restore(page, 'light', 'simple');
	await both(page, 'accueil');
	for (const [path, wait] of [['/programme', 'Semaine'], ['/exercices', 'Exercices'], ['/exercices/squat', 'Squat'], ['/progres', 'Records'], ['/programme/w17s1', 'Commencer']] as const) {
		await page.goto(path);
		await expect(page.getByText(wait).first()).toBeVisible();
		await both(page, path);
	}
});

for (const language of ['English', 'Español']) {
	test(`accessibilité en ${language}`, async ({ page }) => {
		test.setTimeout(90_000);
		await restore(page, 'dark');
		await page.goto('/profil');
		await page.locator('#langue').getByText(language, { exact: true }).click();
		await expect(page.locator('html')).toHaveAttribute('lang', language === 'English' ? 'en' : 'es');
		for (const path of ['/', '/programme', '/programme/w17s1', '/exercices', '/exercices/squat', '/progres', '/profil', '/profil/sources', '/accessoires', '/accessoires/bidon', '/mini', '/yoga', '/yoga/yoga-complet', '/perso', '/perso/force', '/perso/force/ajouter']) {
			await page.goto(path);
			await expect(page.locator('main .card').first()).toBeVisible();
			await both(page, path);
		}
	});
}

test('accessibilité du premier lancement', async ({ page }) => {
	test.setTimeout(90_000);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/');
	await build(page, { onScreen: (title) => both(page, title) });
});

test('séance au clavier : le focus reste sur le bouton principal', async ({ page }) => {
	await restore(page, 'dark');
	await page.goto('/programme/w17s1');
	await button(page, 'Commencer la séance').press('Enter');
	const main = page.getByRole('button', { name: /^(Démarrer|Arrêter|Série faite|Continuer)$/ });
	await main.focus();
	for (let i = 0; i < 6; i++) {
		const before = await main.textContent();
		await page.keyboard.press('Enter');
		await expect(main).not.toHaveText(before!);
		await expect(main).toBeFocused();
	}
	// Une fenêtre fermée rend le focus au bouton qui l'a ouverte.
	await button(page, 'J’ai mal').press('Enter');
	await page.keyboard.press('Escape');
	await expect(page.getByRole('dialog')).toHaveCount(0);
	await expect(button(page, 'J’ai mal')).toBeFocused();
});
