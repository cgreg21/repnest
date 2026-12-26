import { expect, test } from '@playwright/test';
import { advanced, build, heading, noOverflow } from './helpers.ts';

test('trouve un exercice, le filtre et ouvre sa fiche', async ({ page }) => {
	await page.goto('/');
	await build(page);
	await advanced(page, '/exercices');
	const list = page.getByRole('main').getByRole('listitem');
	await expect(list.first()).toBeVisible();
	const total = await list.count();
	expect(total).toBeGreaterThan(40);

	await expect(page.getByRole('searchbox')).toHaveCount(0);
	await page.getByText('Filtres', { exact: true }).click();
	await page.getByLabel('Muscle').selectOption('mollets');
	expect(await list.count()).toBeLessThan(total);
	await expect(list.first()).toBeVisible();

	await page.getByRole('button', { name: 'Effacer les filtres' }).click();
	await expect(list).toHaveCount(total);
	await page.getByText('Renfo', { exact: true }).click();
	await expect(list).not.toHaveCount(total);
	const some = await list.count();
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
	await expect(list).toHaveCount(some);
	await page.getByRole('button', { name: 'Retirer le filtre Renfo' }).click();
	await expect(list).toHaveCount(total);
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
