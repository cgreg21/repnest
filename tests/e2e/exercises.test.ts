import { expect, test } from '@playwright/test';
import { advanced, announced, build, counter, exercises, heading, noOverflow, wholeList } from './helpers.ts';

test('trouve un exercice, le filtre et ouvre sa fiche', async ({ page }) => {
	await page.goto('/');
	await build(page);
	await advanced(page, '/exercices');
	const list = page.getByRole('main').getByRole('listitem');
	await expect(list.first()).toBeVisible();
	const total = await announced(page);
	expect(total).toBeGreaterThan(400);

	await expect(page.getByRole('searchbox')).toHaveCount(0);
	await page.getByText('Filtres', { exact: true }).click();
	await page.getByLabel('Muscle').selectOption('mollets');
	await expect(counter(page)).not.toHaveText(exercises(total));
	expect(await announced(page)).toBeLessThan(total);
	await expect(list.first()).toBeVisible();

	await page.getByRole('button', { name: 'Effacer les filtres' }).click();
	await expect(counter(page)).toHaveText(exercises(total));
	await page.getByText('Renfo', { exact: true }).click();
	await expect(counter(page)).not.toHaveText(exercises(total));
	const some = await announced(page);
	await list.getByRole('link', { name: /^Assis-debout/ }).first().click();
	await expect(heading(page)).toHaveText('Assis-debout');
	await expect(page.getByRole('heading', { name: 'Comment faire' })).toBeVisible();
	await expect(page.getByRole('img', { name: 'Assis-debout, mouvement complet' })).toBeVisible();
	await page.getByText('Arrivée', { exact: true }).click();
	await expect(page.getByRole('img', { name: 'Assis-debout, arrivée du mouvement' })).toBeVisible();
	await noOverflow(page, 'fiche');

	await page.getByRole('button', { name: 'Retour' }).click();
	// Le filtre choisi est resté, et se retire d'un geste sans rouvrir le volet.
	await expect(page.getByRole('button', { name: 'Retirer le filtre Renfo' })).toBeVisible();
	await expect(counter(page)).toHaveText(exercises(some));
	await page.getByRole('button', { name: 'Retirer le filtre Renfo' }).click();
	await expect(counter(page)).toHaveText(exercises(total));
});

test('la fiche d’un exercice écarté explique pourquoi et propose des remplaçants sûrs', async ({ page }) => {
	await page.goto('/');
	await build(page, { conditions: ['Genou'] });
	await page.goto('/exercices/squat');
	await expect(page.getByText('n’est pas pour toi en ce moment')).toBeVisible();
	await expect(page.getByRole('note')).toContainText('Genou');
	const swaps = page.locator('h2:has-text("Pour le remplacer") + ul');
	await expect(swaps).toContainText('Assis-debout');
	await expect(swaps).not.toContainText('Squat sauté');
	await page.goto('/exercices/inconnu');
	await expect(heading(page)).toHaveText('Cet exercice n’existe pas.');
});

test('téléphone lent : la liste et ses dessins arrivent même si le navigateur regroupe ses annonces', async ({ page }) => {
	// Des centaines d'exercices à faire défiler.
	test.setTimeout(60_000);
	// « Pas encore visible », puis « visible », livrés ensemble : seul le dernier état compte.
	await page.addInitScript(() => {
		const Native = window.IntersectionObserver;
		window.IntersectionObserver = class extends Native {
			constructor(callback: IntersectionObserverCallback, options?: IntersectionObserverInit) {
				super((entries, observer) => {
					const last = entries.at(-1)!;
					const before = { isIntersecting: false, boundingClientRect: last.boundingClientRect, target: last.target };
					callback([before as IntersectionObserverEntry, ...entries], observer);
				}, options);
			}
		};
	});
	await page.goto('/');
	await build(page);
	await advanced(page, '/exercices');
	await expect(page.getByRole('main').getByRole('listitem').first().locator('.thumb svg')).toBeVisible();
	await wholeList(page);
});
