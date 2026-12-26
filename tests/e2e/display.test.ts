import { expect, test } from '@playwright/test';
import { announced, build, counter, exercises, noOverflow } from './helpers.ts';
import { history, localDay } from './history.ts';

test('l’affichage simple est le réglage de départ, et l’avancé montre tout', async ({ page }) => {
	await page.goto('/profil');
	await page.getByLabel('Restaurer un fichier').setInputFiles({ name: 'a.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ ...history(localDay()), settings: [] })) });
	await page.getByRole('dialog').getByRole('button', { name: 'Remplacer', exact: true }).click();
	await expect(page.getByRole('heading', { name: 'Ta semaine' })).toBeVisible();
	const main = page.getByRole('main');

	await page.goto('/programme');
	const title = main.getByRole('heading', { name: /^Semaine \d+/ });
	const week = Number((await title.textContent())!.match(/\d+/)![0]);
	await expect(page.getByRole('radio')).toHaveCount(0);
	await page.getByRole('button', { name: 'Semaine suivante' }).click();
	await expect(title).toHaveText(`Semaine ${week + 1}`);
	await page.getByRole('button', { name: 'Semaine précédente' }).click();
	await expect(title).toHaveText(`Semaine ${week}`);
	await noOverflow(page, 'programme simple');

	// Une séance : les exercices à faire, sans l'échauffement déplié ni le tempo.
	await page.goto('/programme/w17s1');
	await expect(page.getByRole('button', { name: 'Commencer la séance' })).toBeVisible();
	const warmup = main.locator('details').filter({ hasText: 'Échauffement' }).first();
	await expect(warmup).not.toHaveAttribute('open');
	await warmup.locator('summary').first().click();
	await expect(warmup.getByRole('listitem').first()).toBeVisible();
	const first = main.locator('h2:text-is("Séance") + ul > li').first();
	await first.locator('summary').click();
	await expect(first.getByText('Séries', { exact: true })).toBeVisible();
	await expect(main.getByText('Tempo', { exact: true })).toHaveCount(0);

	await page.goto('/progres');
	await expect(page.getByRole('heading', { name: 'Régularité' })).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Volume' })).toHaveCount(0);

	// La page dit ce qu'elle cache, et mène au réglage.
	await page.getByRole('link', { name: 'Passer en affichage avancé' }).click();
	await expect(page.getByRole('radio', { name: 'Simple', exact: true })).toBeChecked();
	await page.getByText('Avancé', { exact: true }).click();
	await expect(page.getByText('Tout : les 26 semaines')).toBeVisible();
	await page.goto('/progres');
	await expect(page.getByRole('heading', { name: 'Volume' })).toBeVisible();
	await expect(page.getByRole('link', { name: 'Passer en affichage avancé' })).toHaveCount(0);
	await page.goto('/programme');
	await expect(page.getByRole('radio', { name: /^Semaine \d+/ })).toHaveCount(26);
	await page.goto('/programme/w17s1');
	await first.locator('summary').click();
	await expect(first.getByText('Tempo', { exact: true })).toBeVisible();
});

test('revenir à l’affichage simple ne garde aucun filtre caché', async ({ page }) => {
	await page.goto('/');
	await build(page);
	await page.goto('/exercices');
	const list = page.getByRole('main').getByRole('listitem');
	await expect(list.first()).toBeVisible();
	const total = await announced(page);
	const tab = (name: string) => page.getByRole('navigation').getByRole('link', { name, exact: true }).click();
	await page.getByRole('link', { name: 'Profil et réglages' }).click();
	await page.getByText('Avancé', { exact: true }).click();
	await tab('Exercices');
	await page.getByText('Filtres', { exact: true }).click();
	await page.getByLabel('Muscle').selectOption('mollets');
	await page.getByText('Autre matériel ou lieu').click();
	await expect(counter(page)).not.toHaveText(exercises(total));
	await page.getByRole('link', { name: 'Profil et réglages' }).click();
	await page.getByText('Simple', { exact: true }).click();
	await tab('Exercices');
	await expect(counter(page)).toHaveText(exercises(total));
});

test('l’affichage simple garde toutes les consignes de santé', async ({ page }) => {
	await page.goto('/');
	await build(page, { conditions: ['Genou', 'Hypertension'], details: [[/tension/i, 'Oui']], cleared: true });
	// Conseils sur l'accueil.
	await expect(page.getByText('ne bloque jamais ta respiration')).toBeVisible();
	// Exercice écarté : la raison, et de quoi le remplacer.
	await page.goto('/exercices/squat');
	await expect(page.getByRole('heading', { name: 'Cet exercice n’est pas pour toi en ce moment' })).toBeVisible();
	await expect(page.getByRole('main').locator('a[href^="/exercices/"]').first()).toBeVisible();
	await page.goto('/exercices');
	await expect(page.getByRole('main').getByRole('list')).not.toContainText('Squat au poids du corps');
	// Pendant la séance : le bouton d'alerte.
	await page.goto('/programme');
	await page.getByRole('button', { name: 'Créer mon programme' }).click();
	await expect(page.getByText('Semaine 1 sur 26')).toBeVisible();
	await page.goto('/programme/w1s1');
	await page.getByRole('button', { name: 'Commencer la séance' }).click();
	await expect(page.getByRole('button', { name: 'J’ai mal' })).toBeVisible();
});

test('un réglage affiché est déjà enregistré, même sur un téléphone lent', async ({ page }) => {
	await page.goto('/');
	await build(page);
	await page.goto('/profil');
	await expect(page.getByRole('radio', { name: /Avancé/ })).toBeVisible();
	// Une autre écriture occupe la base pendant une seconde.
	await page.evaluate(
		() =>
			new Promise<void>((started) => {
				const open = indexedDB.open('repnest');
				open.onsuccess = () => {
					const store = open.result.transaction('settings', 'readwrite').objectStore('settings');
					const end = performance.now() + 1000;
					const spin = () => {
						store.get('display').onsuccess = () => {
							if (performance.now() < end) spin();
							else open.result.close();
						};
					};
					spin();
					started();
				};
			})
	);
	await page.getByText('Avancé', { exact: true }).click();
	await expect(page.getByText('Tout : les 26 semaines')).toBeVisible();
	await page.goto('/exercices');
	await expect(page.getByText('Écartés')).toBeVisible();
});
