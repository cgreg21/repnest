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
	await expect(page.getByRole('button', { name: 'Sans matériel' })).toBeVisible();
	await still(page);
	expect(await seen(page)).toContain('right');

	const card = page.getByRole('main').getByRole('listitem').nth(20).getByRole('link');
	await card.scrollIntoViewIfNeeded();
	// Les lignes découvertes prennent leur vraie hauteur : on attend que la page ne bouge plus.
	await page.evaluate(async () => {
		for (let same = 0, before = scrollY; same < 5; before = scrollY) {
			await new Promise(requestAnimationFrame);
			same = scrollY === before ? same + 1 : 0;
		}
	});
	const top = (await card.boundingBox())!.y;
	const place = await page.evaluate(() => scrollY);
	expect(place).toBeGreaterThan(500);
	await card.click();
	await expect(page.getByRole('heading', { name: 'Comment faire' })).toBeVisible();
	await still(page);
	expect(await seen(page)).toEqual(expect.arrayContaining(['forward', '::view-transition-group(morph-image)']));

	await page.getByRole('button', { name: 'Retour' }).click();
	await expect(page.getByRole('button', { name: 'Sans matériel' })).toBeVisible();
	await still(page);
	expect(await seen(page)).toEqual(expect.arrayContaining(['back', '::view-transition-group(morph-image)']));
	expect(Math.abs((await page.evaluate(() => scrollY)) - place)).toBeLessThan(2);
	await expect(card).toBeInViewport();
	expect(Math.abs((await card.boundingBox())!.y - top)).toBeLessThan(3);
	expect(await page.locator('[style*="view-transition-name"]').count()).toBe(0);
	expect(errors).toEqual([]);
});

test('les pages arrivent déjà dessinées, sans travail pendant l’animation', async ({ page }) => {
	await start(page);
	// Au moment où l'animation commence : vignettes visibles encore vides, et contenu présent ou non.
	await page.evaluate(() => {
		const native = document.startViewTransition.bind(document);
		document.startViewTransition = (callback) => {
			const result = native(callback);
			void result.ready.then(() => {
				const shown = [...document.querySelectorAll('main .thumb')].filter((item) => {
					const { top, bottom } = item.getBoundingClientRect();
					return top < innerHeight && bottom > 0;
				});
				Object.assign(window, { arrival: { shown: shown.length, blank: shown.filter((item) => !item.querySelector('svg')).length, charts: document.querySelectorAll('main svg[role=img]').length } });
			});
			return result;
		};
	});
	const arrival = () => page.evaluate(() => (window as unknown as { arrival: { shown: number; blank: number; charts: number } }).arrival);
	await page.getByRole('link', { name: 'Exercices', exact: true }).click();
	await expect(page.getByRole('button', { name: 'Sans matériel' })).toBeVisible();
	await still(page);
	const list = await arrival();
	expect(list.shown).toBeGreaterThan(0);
	expect(list.blank).toBe(0);
	await page.getByRole('link', { name: 'Progrès', exact: true }).click();
	await expect(page.getByRole('heading', { name: 'Régularité' })).toBeVisible();
	await still(page);
	expect((await arrival()).charts).toBeGreaterThanOrEqual(5);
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
	await page.getByRole('button', { name: 'Retour' }).click();
	await expect(page.getByRole('radio', { name: /^Semaine 3(,|$)/ })).toBeChecked();
	await still(page);
	expect(await seen(page)).toEqual(expect.arrayContaining(['back', '::view-transition-group(morph-card)']));
});

test('le titre d’une carte de l’accueil devient celui de sa page', async ({ page }) => {
	await start(page);
	for (const [link, title] of [[/^Mini-séance du jour/, 'Mini-séance du jour'], [/^Séances guidées/, 'Séances guidées']] as const) {
		await page.getByRole('link', { name: link }).click();
		await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
		await still(page);
		expect(await seen(page)).toEqual(expect.arrayContaining(['forward', '::view-transition-group(morph-title)']));
		await page.getByRole('button', { name: 'Retour' }).click();
		await expect(page.getByRole('heading', { name: 'Ta semaine' })).toBeAttached();
		await still(page);
		expect(await seen(page)).toEqual(expect.arrayContaining(['back', '::view-transition-group(morph-title)']));
	}
});

test('la vignette devient la silhouette de la séance, et y revient', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 1100 });
	await start(page);
	await page.goto('/mini');
	await page.getByRole('main').getByRole('button', { name: /Commencer/ }).click();
	await expect(page).toHaveURL(/seance/);
	await expect(page.locator('.player-stage')).toBeVisible();
	await still(page);
	const opened = await seen(page);
	expect(opened).toEqual(expect.arrayContaining(['open', '::view-transition-group(morph-image)', '::view-transition-new(morph-image)']));
	await page.goBack();
	await expect(page).toHaveURL(/mini/);
	await still(page);
	expect(await seen(page)).toEqual(expect.arrayContaining(['close', '::view-transition-new(morph-image)']));

	// « Quitter » mène à l'accueil, sans vignette : l'écran redescend.
	await page.getByRole('link', { name: 'Reprendre' }).click();
	await expect(page.locator('.player-stage')).toBeVisible();
	await still(page);
	await seen(page);
	await page.getByRole('main').getByText('Quitter').click();
	await expect(page.getByRole('heading', { name: 'Ta semaine' })).toBeAttached();
	await still(page);
	const left = await seen(page);
	expect(left).toContain('close');
	expect(left.filter((name) => name.includes('morph'))).toEqual([]);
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
	await page.getByRole('button', { name: 'Retour' }).click();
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

test('cartes et titre suivent le défilement, sauf avec « réduire les animations »', async ({ page }) => {
	await start(page);
	const moving = () => page.evaluate(() => document.getAnimations().filter(({ timeline }) => !(timeline instanceof DocumentTimeline)).length);
	expect(await moving()).toBeGreaterThan(3);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	expect(await moving()).toBe(0);
	// Une carte qui sort des onglets est encore pâle, et devient pleine en montant.
	const card = page.locator('main .card').last();
	const opacity = () => card.evaluate((item) => Number(getComputedStyle(item).opacity));
	await page.emulateMedia({ reducedMotion: 'no-preference' });
	await card.evaluate((item) => {
		// `offsetTop` ignore le décalage de l'effet.
		let top = 0;
		for (let at = item as HTMLElement | null; at; at = at.offsetParent as HTMLElement | null) top += at.offsetTop;
		scrollTo(0, top - innerHeight + 100);
	});
	await expect.poll(opacity).toBeLessThan(0.9);
	expect(await opacity()).toBeGreaterThan(0);
	// Même au bout de la page, le dernier bloc est entièrement visible et à sa place.
	await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
	await expect.poll(opacity).toBe(1);
	expect(await card.evaluate((item) => new DOMMatrix(getComputedStyle(item).transform).isIdentity)).toBe(true);
	await page.evaluate(() => scrollTo(0, 0));
	// Une fois en place, chaque carte a sa vraie taille.
	await page.emulateMedia({ reducedMotion: 'no-preference' });
	await expect.poll(() => page.locator('main .card').first().evaluate((card) => card.getBoundingClientRect().width / (card as HTMLElement).offsetWidth)).toBe(1);
});

test('aucun scintillement : pendant le changement, une page pleine reste toujours affichée', async ({ page }) => {
	await start(page);
	await page.evaluate(() => {
		const faint: string[] = [];
		Object.assign(window, { faint, changes: 0 });
		const native = document.startViewTransition.bind(document);
		document.startViewTransition = (callback) => {
			const result = native(callback);
			void result.ready.then(() => {
				(window as unknown as { changes: number }).changes++;
				const least = (name: string) =>
					Math.min(1, ...document.getAnimations().flatMap(({ effect }) => {
						const frames = effect as KeyframeEffect;
						return frames.pseudoElement === `::view-transition-${name}(root)` ? frames.getKeyframes().map(({ opacity }) => Number(opacity ?? 1)) : [];
					}));
				if (Math.max(least('old'), least('new')) < 1) faint.push(document.documentElement.dataset.move!);
			});
			return result;
		};
	});
	const arrive = async (name: string) => {
		await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
		await still(page);
	};
	const back = page.getByRole('button', { name: 'Retour' });
	await page.getByRole('link', { name: 'Exercices', exact: true }).click();
	await arrive('Exercices');
	await page.getByRole('main').getByRole('listitem').first().getByRole('link').click();
	await arrive('Comment faire');
	await back.click();
	await arrive('Exercices');
	await page.getByRole('link', { name: 'Profil et réglages' }).click();
	await arrive('Profil et réglages');
	await back.click();
	await arrive('Exercices');
	const { faint, changes } = await page.evaluate(() => ({ faint: (window as unknown as { faint: string[] }).faint, changes: (window as unknown as { changes: number }).changes }));
	expect(changes).toBe(5);
	expect(faint).toEqual([]);
});
