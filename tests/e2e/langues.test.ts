import { expect, test, type Page } from '@playwright/test';
import { heading, noOverflow } from './helpers.ts';
import { history as past, localDay } from './history.ts';

const PAGES = ['/', '/programme', '/programme/w17s1', '/exercices', '/exercices/squat', '/exercices/pas-lateral-elastique', '/progres', '/profil', '/profil/sources', '/accessoires', '/accessoires/bouteilles', '/accessoires/glisseurs', '/mini', '/yoga', '/yoga/yoga-complet', '/perso', '/perso/force', '/perso/force/ajouter'];
/** Mots français qui n'existent ni en anglais ni en espagnol. */
const FRENCH = /(?<!\p{L})(?:avec|dans|les|tes|ton|du|au|aux|séances?|semaines?|jours?|jambes?|genoux?|chaque|toutes?|faire|exercices|réglages?|retour|fermer|pour|poids|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|janvier|février|juillet|août|décembre)(?!\p{L})/giu;

const TEXTS = {
	en: { region: 'en-GB', start: 'Before you start', today: 'Today', program: 'Program', sources: 'Sources', pain: 'It hurts', begin: 'Start the session', stop: 'Stop now', number: '112' },
	es: { region: 'es-MX', start: 'Antes de empezar', today: 'Hoy', program: 'Programa', sources: 'Fuentes', pain: 'Me duele', begin: 'Empezar la sesión', stop: 'Para ahora mismo', number: '112' }
} as const;

/** Profil et historique déjà là, langue laissée à celle du téléphone. */
async function restore(page: Page, display: 'simple' | 'avance' = 'avance') {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/profil');
	await page.locator('input[type=file]').setInputFiles({ name: 'a.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(past(localDay(), display))) });
	await page.getByRole('dialog').locator('button.btn').first().click();
	await expect(page.getByRole('dialog')).toHaveCount(0);
	await expect.poll(() => new URL(page.url()).pathname).toBe('/');
	await expect(page.locator('main .card').first()).toBeVisible();
}
/** Textes affichés et noms lus par les lecteurs d'écran qui sont restés en français. */
const leftovers = async (page: Page) => {
	const text = await page.evaluate(() => {
		const names = [...document.querySelectorAll('[aria-label], [placeholder], [title], [alt]')].flatMap((item) => ['aria-label', 'placeholder', 'title', 'alt'].map((name) => item.getAttribute(name) ?? ''));
		return [document.title, document.body.innerText, ...names].join('\n');
	});
	return [...new Set(text.split('\n').filter((line) => line.match(FRENCH)))];
};

for (const locale of ['en', 'es'] as const) {
	const text = TEXTS[locale];
	test.describe(`téléphone en ${text.region}`, () => {
		test.use({ locale: text.region });
		test('le premier lancement est dans cette langue, et on peut en changer', async ({ page }) => {
			await page.goto('/');
			await expect(heading(page)).toHaveText(text.start);
			await expect(page.locator('html')).toHaveAttribute('lang', locale);
			expect(await leftovers(page)).toEqual([]);
			await page.getByText('Français', { exact: true }).click();
			await expect(heading(page)).toHaveText('Avant de commencer');
			await page.reload();
			await expect(heading(page)).toHaveText('Avant de commencer');
			await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
		});
		for (const [width, size, display] of [[320, 120, 'avance'], [360, 130, 'simple']] as const) {
			test(`tous les écrans traduits, sans défilement de côté, à ${width} px, texte à ${size} %`, async ({ page }) => {
				test.setTimeout(process.env.CI ? 90_000 : 40_000);
				await page.setViewportSize({ width, height: 740 });
				await page.addInitScript((value) => document.addEventListener('DOMContentLoaded', () => (document.documentElement.style.fontSize = `${value}%`)), size);
				await restore(page, display);
				const check = async (label: string) => {
					expect.soft(await leftovers(page), label).toEqual([]);
					await noOverflow(page, label);
				};
				for (const path of PAGES) {
					await page.goto(path);
					await expect(heading(page)).toBeVisible();
					await expect(page.locator('main .card').first()).toBeVisible();
					await page.evaluate(() => document.querySelectorAll('details').forEach((item) => (item.open = true)));
					await check(path);
				}
				await page.goto('/programme/w17s1');
				await page.getByRole('button', { name: text.begin }).click();
				await page.getByRole('button', { name: text.pain, exact: true }).click();
				await expect(page.getByRole('dialog')).toBeVisible();
				await check('douleur');
				await page.getByRole('dialog').getByRole('button').filter({ hasText: /chest|pecho/ }).click();
				await expect(heading(page)).toHaveText(text.stop);
				await check('urgence');
				// Le 15 n'existe qu'en France.
				await expect(page.locator('a[href="tel:112"]')).toBeVisible();
				await expect(page.locator('a[href="tel:15"]')).toHaveCount(0);
			});
		}
	});
}

test('changer de langue dans le profil agit tout de suite et reste après la fermeture', async ({ page }) => {
	const errors: string[] = [];
	page.on('pageerror', (error) => errors.push(error.message));
	await restore(page);
	await page.goto('/profil');
	await page.locator('#langue').getByText('Español', { exact: true }).click();
	await expect(heading(page)).toHaveText('Perfil y ajustes');
	await expect(page.locator('html')).toHaveAttribute('lang', 'es');
	await page.reload();
	await expect(heading(page)).toHaveText('Perfil y ajustes');
	await page.locator('#langue').getByText('Auto', { exact: true }).click();
	await expect(heading(page)).toHaveText('Profil et réglages');
	expect(errors).toEqual([]);
});

test('un téléphone dans une langue inconnue affiche l’anglais', async ({ browser, baseURL }) => {
	const context = await browser.newContext({ locale: 'de-DE', baseURL });
	const page = await context.newPage();
	await page.goto('/');
	await expect(heading(page)).toHaveText('Before you start');
	await context.close();
});

test('page des sources : chaque source a une description et un lien, et le retour mène au profil', async ({ page }) => {
	await restore(page, 'simple');
	await page.goto('/profil');
	await page.getByRole('link', { name: 'Voir les sources' }).click();
	await expect(heading(page)).toHaveText('Sources');
	const items = page.getByRole('main').getByRole('listitem');
	expect(await items.count()).toBeGreaterThan(40);
	for (const item of await items.all()) {
		await expect(item.getByRole('link')).toHaveAttribute('href', /^https:/);
		expect((await item.locator('p').first().textContent())!.length).toBeGreaterThan(30);
	}
	await page.evaluate(() => history.back());
	await expect(heading(page)).toHaveText('Profil et réglages');
	await expect.poll(() => new URL(page.url()).pathname).toBe('/profil');
});
