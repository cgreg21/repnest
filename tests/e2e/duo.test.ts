import { expect, test } from '@playwright/test';
import { build, heading, noOverflow } from './helpers.ts';

test('exercices à deux : raccourci, partenaire ajouté sur place, fiche à deux silhouettes, séance guidée', async ({ page }) => {
	await page.goto('/');
	await build(page);
	await page.goto('/yoga');
	await page.getByText('Renfo', { exact: true }).click();
	await expect(page.getByRole('link', { name: /^Abdos Ventre/ })).toBeVisible();
	await expect(page.getByRole('link', { name: /^À deux/ })).toHaveCount(0);

	await page.goto('/exercices');
	const list = page.getByRole('main').getByRole('listitem');
	await expect(list.first()).toBeVisible();
	await page.getByRole('button', { name: 'À deux', exact: true }).click();
	await expect(page.getByText('Tu t’entraînes avec quelqu’un ?')).toBeVisible();
	await expect(list).toHaveCount(0);
	await page.getByRole('button', { name: 'J’ai un partenaire' }).click();
	await expect(list.first()).toBeVisible();
	expect(await list.count()).toBeGreaterThan(10);
	await noOverflow(page, 'à deux');
	// Sans autre matériel que l'autre personne : ils restent avec « Sans matériel ».
	const pairs = await list.count();
	await page.getByRole('button', { name: 'Sans matériel', exact: true }).click();
	await expect(list).toHaveCount(pairs);

	await list.getByRole('link', { name: /^Squat face à face/ }).click();
	await expect(heading(page)).toHaveText('Squat face à face');
	await expect(page.getByRole('heading', { name: 'À deux', exact: true })).toBeVisible();
	await expect(page.getByText('Les règles de santé portent sur toi')).toBeVisible();
	await page.getByText('Décrire le dessin').click();
	await expect(page.getByText('Une seconde personne, en face, fait le même geste')).toBeVisible();
	await noOverflow(page, 'fiche à deux');

	// Le choix est enregistré dans le profil, et le programme n'a pas besoin d'être refait.
	await page.goto('/profil');
	await expect(page.getByText('Un partenaire')).toHaveCount(1);
	await page.goto('/yoga');
	await page.getByText('Renfo', { exact: true }).click();
	await page.getByRole('link', { name: /^À deux/ }).click();
	await expect(heading(page)).toHaveText('À deux');
	await expect(page.getByRole('list', { name: 'Contenu de la séance' })).toContainText('Squat face à face');
});
