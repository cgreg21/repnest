import { expect, test } from '@playwright/test';
import { build, heading } from './helpers.ts';

test('fabriquer un accessoire depuis l’accueil ou le profil, puis faire un exercice avec', async ({ page }) => {
	await page.goto('/');
	await build(page);
	const main = page.getByRole('main');
	await main.getByRole('link', { name: /Accessoires maison/ }).click();
	await expect(heading(page)).toHaveText('Accessoires maison');
	await expect(main.getByRole('heading', { name: 'À ne pas fabriquer' })).toBeVisible();

	// Un litre de sable pèse plus qu'un litre d'eau.
	const litre = main.locator('dl > div').filter({ hasText: /^1 L/ });
	await expect(litre).toContainText('1 kg');
	await main.getByText('Sable sec', { exact: true }).click();
	await expect(litre).toContainText('1,5 kg');

	await main.getByRole('link', { name: /Haltères en bouteilles/ }).click();
	await expect(heading(page)).toHaveText('Haltères en bouteilles');
	await expect(main.getByRole('heading', { name: 'Vérifie avant de t’en servir' })).toBeVisible();
	await main.getByRole('listitem').getByRole('link').first().click();
	await expect(main.getByRole('heading', { name: 'Comment faire' })).toBeVisible();
	// La fiche ramène à la fabrication, et le retour suit le chemin inverse.
	await expect(main.getByRole('link', { name: /Haltères en bouteilles/ })).toBeVisible();
	const back = page.getByRole('button', { name: 'Retour' });
	await back.click();
	await expect(heading(page)).toHaveText('Haltères en bouteilles');
	await back.click();
	await expect(heading(page)).toHaveText('Accessoires maison');
	await back.click();
	await expect(heading(page)).toHaveText(/^Salut /);

	await page.goto('/profil');
	await main.getByRole('link', { name: 'Voir les accessoires' }).click();
	await expect(heading(page)).toHaveText('Accessoires maison');
	await back.click();
	await expect(heading(page)).toHaveText('Profil et réglages');
	await page.goto('/accessoires/inconnu');
	await expect(heading(page)).toHaveText('Cet accessoire n’existe pas.');
});

test('« Je l’ai fabriqué » : retenu, et sa séance rejoint les séances guidées', async ({ page }) => {
	await page.goto('/');
	await build(page);
	const main = page.getByRole('main');
	const session = main.getByRole('link', { name: /Séance échelle au sol/ });
	const open = async (path: string, title: RegExp) => {
		await page.goto(path);
		await expect(heading(page)).toHaveText(title);
	};
	await open('/yoga', /./);
	await main.getByText('Cardio', { exact: true }).first().click();
	await expect(main.getByRole('radio', { name: 'Cardio' })).toBeChecked();
	await expect(session).toHaveCount(0);

	await open('/accessoires/echelle', /chelle/);
	const button = main.getByRole('button', { name: 'Je l’ai fabriqué' });
	await expect(button).toHaveAttribute('aria-pressed', 'false');
	await expect(session).toBeVisible();
	await button.click();
	await expect(button).toHaveAttribute('aria-pressed', 'true');
	await open('/accessoires', /Accessoires maison/);
	await expect(main.getByRole('link', { name: /chelle/ })).toContainText('Fabriqué');
	await open('/yoga', /./);
	await main.getByText('Cardio', { exact: true }).first().click();
	await session.click();
	await expect(heading(page)).toHaveText('Séance échelle au sol');

	await open('/accessoires/echelle', /chelle/);
	await button.click();
	await expect(button).toHaveAttribute('aria-pressed', 'false');
	// Un objet qu'on a déjà n'a pas de bouton.
	await open('/accessoires/sac', /./);
	await expect(session.or(main.getByRole('link', { name: /Séance sac à dos/ }))).toBeVisible();
	await expect(button).toHaveCount(0);
});

test('avant 16 ans : aucun accessoire qui sert de poids', async ({ page }) => {
	await page.goto('/');
	await build(page, { age: 14 });
	await page.goto('/accessoires');
	const main = page.getByRole('main');
	await expect(main.getByRole('note')).toContainText('16 ans');
	await expect(main.getByRole('link', { name: /Patins glissants/ })).toBeVisible();
	await expect(main.getByRole('link', { name: /Haltères|Bidon|lest|Sacs de courses|Boudin|Enrouleur/ })).toHaveCount(0);
	await expect(main.getByRole('heading', { name: 'Combien ça pèse ?' })).toHaveCount(0);
	await page.goto('/accessoires/sac');
	await expect(main.getByRole('note')).toContainText('16 ans');
	await expect(main.getByRole('heading', { name: 'Fabrication' })).toHaveCount(0);
});
