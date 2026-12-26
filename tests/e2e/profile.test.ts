import { expect, test } from '@playwright/test';
import { advanced, build, heading, next, wholeList } from './helpers.ts';

test('le premier lancement ouvre le questionnaire, puis garde le profil', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 800 });
	await page.goto('/');
	await expect(page).toHaveURL('/questionnaire');
	await build(page);
	await page.reload();
	await expect(heading(page)).toHaveText(/^Salut /);
	await page.goto('/profil');
	await expect(page.getByText('Sam · 30 ans')).toBeVisible();
});

test('reprend le questionnaire au même endroit après une fermeture', async ({ page }) => {
	await page.goto('/');
	await next(page);
	await page.getByLabel('Prénom ou surnom').fill('Lou');
	await next(page);
	await expect(heading(page)).toHaveText('Quand es-tu né·e ?');
	await page.waitForTimeout(200);
	await page.reload();
	await expect(heading(page)).toHaveText('Quand es-tu né·e ?');
	await page.getByRole('button', { name: 'Retour' }).click();
	await expect(page.getByLabel('Prénom ou surnom')).toHaveValue('Lou');
});

test('refuse de continuer sans réponse et avant 13 ans', async ({ page }) => {
	await page.goto('/questionnaire');
	await next(page);
	await next(page);
	await expect(page.getByRole('alert')).toContainText('Réponds à cette question');
	await page.getByLabel('Prénom ou surnom').fill('Lou');
	await next(page);
	await page.getByLabel('Mois').selectOption('01');
	await page.getByLabel('Année').fill(String(new Date().getFullYear() - 10));
	await expect(page.getByRole('alert')).toContainText('Reviens un peu plus tard');
	await expect(page.getByRole('button', { name: 'Continuer' })).toHaveCount(0);
});

test('une douleur dans la poitrine bloque les exercices jusqu’à l’accord médical', async ({ page }) => {
	await page.goto('/');
	await build(page, { yes: ['dans la poitrine'] });
	await expect(page.getByText('Accord médical nécessaire')).toBeVisible();
	await page.goto('/exercices');
	await expect(page.getByText('Accord médical nécessaire')).toBeVisible();
	await expect(page.getByText('Squat au poids du corps')).toHaveCount(0);

	await page.getByRole('link', { name: 'Mettre à jour mes réponses' }).click();
	for (let i = 0; i < 6; i++) {
		const title = (await heading(page).textContent())!;
		await page.getByRole('button', { name: title.includes('dans la poitrine') ? 'Oui' : 'Non', exact: true }).click();
		await expect(heading(page)).not.toHaveText(title);
	}
	// Aide, bras et jambes, articulations, situations.
	for (let i = 0; i < 4; i++) await next(page);
	await page.getByText('J’ai l’accord').click();
	await next(page);
	await next(page);
	await expect(heading(page)).toHaveText('Profil et réglages');
	await expect(page.getByText('Accord médical confirmé')).toBeVisible();
	await page.goto('/exercices');
	await expect(page.getByText('Squat au poids du corps', { exact: true })).toBeVisible();
});

test('écarte les exercices contre-indiqués', async ({ page }) => {
	// Des centaines d'exercices à faire défiler.
	test.setTimeout(60_000);
	await page.goto('/');
	await build(page, { conditions: ['Genou'] });
	await advanced(page, '/exercices');
	const list = page.getByRole('main').getByRole('list');
	await wholeList(page);
	await expect(list).toContainText('Assis-debout');
	await expect(list).not.toContainText('Squat au poids du corps');
	await page.getByText('Écartés').click();
	await wholeList(page);
	await expect(list).toContainText('Squat au poids du corps');
	await expect(list).toContainText('Jumping jack');
});

test('un ado ne voit ni poids, ni corpulence, ni exercice avec charge', async ({ page }) => {
	// Des centaines d'exercices à faire défiler.
	test.setTimeout(60_000);
	await page.goto('/');
	await build(page, { age: 14 });
	await advanced(page, '/exercices');
	await page.getByText('Écartés').click();
	await wholeList(page);
	const list = page.getByRole('main').getByRole('list');
	await expect(list).toContainText('Développé couché');
	await expect(list).toContainText('Élévations latérales');
	await page.goto('/profil');
	await expect(page.getByText('Pas de charge maximale')).toBeVisible();
});

test('plusieurs profils coexistent, et la suppression demande confirmation', async ({ page }) => {
	await page.goto('/');
	await build(page, { name: 'Sam' });
	await page.goto('/profil');
	await page.getByRole('link', { name: 'Ajouter un profil' }).click();
	await build(page, { name: 'Lou', age: 45 });
	await page.goto('/profil');
	await expect(page.getByText('Lou · 45 ans')).toBeVisible();
	await page.getByRole('button', { name: 'Utiliser Sam' }).click();
	await expect(page.getByText('Sam · 30 ans')).toBeVisible();
	await page.getByRole('button', { name: 'Supprimer ce profil' }).click();
	await expect(page.getByRole('dialog')).toContainText('Supprimer le profil de Sam');
	await page.getByRole('button', { name: 'Supprimer', exact: true }).click();
	await expect(page.getByText('Lou · 45 ans')).toBeVisible();
	await page.reload();
	await expect(page.getByText('Lou · 45 ans')).toBeVisible();
});

test('toucher une articulation sur la silhouette coche la case', async ({ page }) => {
	await page.goto('/');
	await build(page);
	await page.goto('/questionnaire?partie=sante');
	for (let i = 0; i < 6; i++) {
		const title = (await heading(page).textContent())!;
		await page.getByRole('button', { name: 'Non', exact: true }).click();
		await expect(heading(page)).not.toHaveText(title);
	}
	// Aide, puis bras et jambes.
	await next(page);
	await next(page);
	const spot = (side: string) => page.locator(`[data-joint="genou"][data-side="${side}"]`);
	const choice = (name: string) => page.getByRole('group', { name: /^Genou/ }).getByRole('radio', { name, exact: true });
	await spot('gauche').click();
	await expect(page.getByRole('checkbox', { name: 'Genou' })).toBeChecked();
	await expect(choice('Gauche')).toBeChecked();
	await expect(spot('droite')).not.toHaveAttribute('data-on');
	// L'autre côté s'ajoute, puis on enlève le premier.
	await spot('droite').click();
	await expect(choice('Les deux')).toBeChecked();
	await spot('gauche').click();
	await expect(choice('Droite')).toBeChecked();
	await spot('droite').click();
	await expect(page.getByRole('checkbox', { name: 'Genou' })).not.toBeChecked();
});
