import { expect, test, type Page } from '@playwright/test';
import { announced, build, counter, exercises, heading, noOverflow, wholeList } from './helpers.ts';
import { history, localDay } from './history.ts';

const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name, exact: true });
async function restore(page: Page, change?: (data: ReturnType<typeof history>) => void) {
	const data = history(localDay());
	change?.(data);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/profil');
	await page.locator('input[type=file]').setInputFiles({ name: 'a.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(data)) });
	await page.getByRole('dialog').locator('button.btn-primary').click();
	await expect(page.locator('main .card').first()).toBeVisible();
	await expect(heading(page)).toHaveText(/Sam$/);
}
/** Démarre la séance composée et s'arrête à la première série, d'échauffement ou de travail. */
async function start(page: Page, ready = button(page, 'Série faite')) {
	await page.goto('/perso/force');
	await button(page, 'Commencer').click();
	await expect(button(page, 'J’ai mal')).toBeVisible();
	for (let i = 0; i < 12 && !(await ready.isVisible()); i++) {
		const before = (await page.getByText(/^Exercice \d+ sur \d+$/).textContent())!;
		await button(page, 'Passer').click();
		await expect(page.getByText(before, { exact: true })).toBeHidden();
	}
}

test('Aujourd’hui : une seule action principale, et la reprise montre où on en est', async ({ page }) => {
	await restore(page);
	const main = page.getByRole('main');
	await expect(main.locator('.btn-primary')).toHaveCount(1);
	await start(page);
	await button(page, 'Série faite').click();
	const place = (await page.getByText(/^Exercice \d+ sur \d+$/).textContent())!;
	await page.goto('/');
	const card = main.locator('section').filter({ has: page.getByRole('heading', { name: 'Séance en cours' }) });
	await expect(card).toContainText('Force 1');
	await expect(card).toContainText(place);
	await expect(card).toContainText(/environ \d+ min restantes/);
	await expect(main.locator('.btn-primary')).toHaveCount(1);
	// La reprise d'abord, les séances courtes ensuite.
	const short = main.getByRole('heading', { name: 'Séances courtes' });
	expect((await card.boundingBox())!.y).toBeLessThan((await short.boundingBox())!.y);
	await card.getByRole('link', { name: 'Reprendre la séance' }).click();
	await expect(page.getByText(place, { exact: true })).toBeVisible();
});

test('séance : le chrono ne change ni de place ni de taille, et le repos annonce la suite', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 640 });
	await restore(page);
	await start(page, page.getByText(/^Série 1 sur \d+$/));
	const dial = page.locator('.dial');
	const place = async () => {
		await page.evaluate(() => scrollTo(0, 0));
		const { x, y, width, height } = (await dial.boundingBox())!;
		return [x, y, width, height].map(Math.round);
	};
	const working = await place();
	const name = (await heading(page).textContent())!;
	await expect(page.getByRole('heading', { name: 'À suivre' })).toHaveCount(0);
	await button(page, 'Série faite').click();
	expect(await place()).toEqual(working);
	await expect(page.getByRole('heading', { name: 'À suivre' })).toBeInViewport();
	await expect(heading(page)).toHaveText(name);
	await expect(heading(page)).toBeInViewport();
	await expect(page.locator('.player-stage svg')).toBeInViewport();
	// L'action principale et « J'ai mal » restent sous le pouce.
	for (const label of ['Continuer', 'J’ai mal']) await expect(button(page, label)).toBeInViewport({ ratio: 1 });
	await button(page, 'Continuer').click();
	expect(await place()).toEqual(working);
	// Dernière série : la suite est l'exercice d'après.
	for (let i = 0; i < 6 && (await heading(page).textContent()) === name; i++) await page.getByRole('button', { name: /^(Série faite|Continuer)$/ }).click();
	await expect(heading(page)).not.toHaveText(name);
	await expect(page.getByRole('heading', { name: 'À suivre' })).toBeVisible();
});

test('exercices : les raccourcis s’ajoutent, comptent, et se retirent d’un geste', async ({ page }) => {
	// Des centaines d'exercices à faire défiler.
	test.setTimeout(60_000);
	await page.goto('/');
	await build(page, { conditions: ['Genou'], equipment: ['Haltères'] });
	await page.goto('/exercices');
	const list = page.getByRole('main').getByRole('listitem');
	const count = counter(page);
	await expect(list.first()).toBeVisible();
	const total = await announced(page);
	expect(total).toBeGreaterThan(400);
	await wholeList(page);
	await expect(page.getByRole('searchbox')).toHaveCount(0);
	let before = total;
	for (const name of ['Sans matériel', 'Assis', 'Mobilité']) {
		await button(page, name).click();
		await expect(button(page, name)).toHaveAttribute('aria-pressed', 'true');
		await expect(count).not.toHaveText(exercises(before));
		before = await announced(page);
		await wholeList(page);
	}
	expect(before).toBeGreaterThan(0);
	// Un raccourci ne ramène jamais un exercice écarté pour la santé.
	await expect(page.getByRole('main').getByRole('list')).not.toContainText('Squat sauté');
	await noOverflow(page, 'raccourcis');
	for (const name of ['Sans matériel', 'Assis', 'Mobilité']) await button(page, name).click();
	await expect(count).toHaveText(exercises(total));
	// Un filtre du volet se retire sans rouvrir le volet.
	await page.getByText('Filtres', { exact: true }).click();
	await page.getByText('Cardio', { exact: true }).click();
	await page.getByText('Filtres', { exact: true }).click();
	await expect(count).not.toHaveText(exercises(total));
	await button(page, 'Retirer le filtre Cardio').click();
	await expect(count).toHaveText(exercises(total));
});

test('progrès : la semaine d’abord, puis l’exercice choisi ou une explication', async ({ page }) => {
	await restore(page);
	const main = page.getByRole('main');
	await page.getByRole('banner').getByRole('link', { name: 'Progrès' }).click();
	await expect(main.getByRole('heading', { level: 2 }).first()).toHaveText('Cette semaine');
	await expect(main.getByRole('heading', { level: 2 }).nth(1)).toHaveText('Évolution par exercice');
	const pick = page.getByRole('combobox', { name: 'Exercice' });
	await expect(pick).toBeVisible();
	const names = await pick.locator('option').allTextContents();
	expect(names.length).toBeGreaterThan(1);
	await pick.selectOption({ index: 1 });
	await expect(page.getByRole('img', { name: `Dernières fois, ${names[1]}` })).toBeVisible();

	// Un exercice fait une seule fois ne dessine pas une évolution.
	await restore(page, (data) => (data.logs = data.logs.slice(0, 1)));
	await page.goto('/progres');
	await expect(main.getByText('La courbe apparaît quand un exercice a été fait deux fois')).toBeVisible();
	await expect(pick).toHaveCount(0);
});

test('petit écran : la barre flottante ne cache jamais la fin de la page', async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 568 });
	await restore(page);
	for (const zoom of [100, 200]) {
		for (const path of ['/', '/programme', '/exercices', '/progres', '/profil']) {
			await page.goto(path);
			await expect(page.locator('main .card').first()).toBeVisible();
			await page.evaluate((value) => (document.documentElement.style.fontSize = `${value}%`), zoom);
			await noOverflow(page, `${path} à ${zoom} %`);
			// Le contenu peut arriver après, et les listes prennent leur vraie hauteur en défilant : on redescend à chaque essai.
			await expect.poll(() => page.evaluate(async () => {
				for (let same = 0, before = -1; same < 5; before = scrollY) {
					scrollTo(0, document.documentElement.scrollHeight);
					await new Promise(requestAnimationFrame);
					same = scrollY === before ? same + 1 : 0;
				}
				const items = [...document.querySelectorAll('main :is(a, button, p, li, h2)')].filter((item) => item.checkVisibility());
				return document.querySelector('nav')!.getBoundingClientRect().top - Math.max(...items.map((item) => item.getBoundingClientRect().bottom));
			}), `${path} à ${zoom} %`).toBeGreaterThanOrEqual(0);
		}
	}
	// Progrès et Profil restent accessibles depuis l'en-tête.
	const bar = page.getByRole('banner');
	await page.goto('/');
	await bar.getByRole('link', { name: 'Progrès' }).click();
	await expect(heading(page)).toHaveText('Progrès');
	await bar.getByRole('link', { name: 'Profil et réglages' }).click();
	await expect(heading(page)).toHaveText('Profil et réglages');
});
