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

	await page.getByRole('searchbox').fill('etirement mollets');
	// Le nom exact d'abord, puis les autres étirements qui touchent les mollets.
	await expect(list.first()).toContainText('Étirement des mollets');
	expect(await list.count()).toBeLessThan(10);
	await page.getByRole('searchbox').fill('');
	await page.getByText('Filtres', { exact: true }).click();
	await page.getByLabel('Muscle').selectOption('mollets');
	expect(await list.count()).toBeLessThan(total);
	await expect(list.first()).toBeVisible();

	await page.getByRole('searchbox').fill('assis-debout');
	await page.getByRole('button', { name: 'Effacer les filtres' }).click();
	await expect(list).toHaveCount(total);
	await page.getByRole('searchbox').fill('assis-debout');
	await list.getByRole('link').click();
	await expect(heading(page)).toHaveText('Assis-debout');
	await expect(page.getByRole('heading', { name: 'Comment faire' })).toBeVisible();
	await expect(page.getByRole('img', { name: 'Assis-debout, mouvement complet' })).toBeVisible();
	await page.getByText('Arrivée', { exact: true }).click();
	await expect(page.getByRole('img', { name: 'Assis-debout, arrivée du mouvement' })).toBeVisible();
	await noOverflow(page, 'fiche');

	await page.getByRole('link', { name: 'Tous les exercices' }).click();
	await expect(page.getByRole('searchbox')).toHaveValue('assis-debout');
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
