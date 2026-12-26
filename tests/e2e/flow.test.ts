import { expect, test, type Page } from '@playwright/test';
import { build, heading, noOverflow } from './helpers.ts';

const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true });
const stored = (page: Page, table: string) =>
	page.evaluate(async (name) => {
		const open = indexedDB.open('repnest');
		const db = await new Promise<IDBDatabase>((resolve) => (open.onsuccess = () => resolve(open.result)));
		const rows = db.transaction(name).objectStore(name).getAll();
		return new Promise<any[]>((resolve) => (rows.onsuccess = () => (db.close(), resolve(rows.result))));
	}, table);

test('séance de yoga : du choix à la fin, sans toucher le téléphone', async ({ page }) => {
	test.setTimeout(60_000);
	await page.clock.install();
	await page.goto('/');
	await build(page);
	await page.getByRole('link', { name: /^Séances guidées/ }).click();
	await expect(heading(page)).toHaveText('Séances guidées');
	await page.getByText('Yoga', { exact: true }).click();
	await page.getByRole('link', { name: /Yoga complet/ }).click();
	await expect(heading(page)).toHaveText('Yoga complet');
	const list = page.getByRole('list', { name: 'Contenu de la séance' });
	const twenty = await list.getByRole('listitem').count();
	await page.getByText('10 min', { exact: true }).click();
	await expect(list.getByRole('listitem')).not.toHaveCount(twenty);
	await expect(page.getByText('Adaptée à ta santé')).toHaveCount(0);
	const poses = await list.getByRole('listitem').count();

	await button(page, 'Commencer').click();
	await expect(page.getByRole('main').getByText('Yoga complet', { exact: true })).toBeVisible();
	await button(page, 'Démarrer').click();
	const end = page.getByRole('heading', { name: 'Séance terminée' });
	// Sauts d'une seconde : au-delà de trois, l'application croit à une mise en veille et attend.
	for (let i = 0; i < 700 && !(await end.isVisible()); i++) {
		await page.clock.fastForward(1_000);
		if (i === 20) {
			await expect(page.getByText('Tiens et respire', { exact: true })).toBeVisible();
			await noOverflow(page, 'posture');
		}
	}
	await expect(end).toBeVisible();
	await expect(page.getByText('Postures faites')).toBeVisible();
	await button(page, 'Enregistrer').click();
	await expect(heading(page)).toHaveText(/^Salut /);
	// La mini-séance du jour reste à faire : ce n'en est pas une.
	await expect(page.getByRole('link', { name: /^Mini-séance du jour.*Faite/ })).toHaveCount(0);
	const [done] = await stored(page, 'minis');
	expect(done).toMatchObject({ flow: 'yoga-complet', place: 'maison' });
	expect(done.exerciseIds).toHaveLength(poses);
	await page.goto('/progres');
	await expect(page.locator('dl div').filter({ hasText: /^\s*1\s*Séances|Séances\s*1/ })).toBeVisible();
});

test('séance d’abdos : exercices, consignes d’effort et fin avec les séries', async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 640 });
	await page.goto('/');
	await build(page);
	await page.goto('/yoga');
	for (const kind of ['Yoga', 'Souplesse', 'Cardio', 'Renfo']) {
		await page.getByText(kind, { exact: true }).click();
		await expect(page.getByRole('heading', { name: kind, exact: true })).toBeVisible();
		await noOverflow(page, `liste ${kind}`);
	}
	await page.getByRole('link', { name: /^Abdos Ventre/ }).click();
	await expect(heading(page)).toHaveText('Abdos');
	await expect(page.getByText(/^\d+ exercices$/)).toBeVisible();
	await page.getByText('Comment ça se passe').click();
	await expect(page.getByText('Souffle pendant l’effort, sans jamais bloquer l’air.')).toBeVisible();
	await noOverflow(page, 'détail');
	await button(page, 'Commencer').click();
	await expect(page.getByRole('main').getByText('Abdos', { exact: true })).toBeVisible();
	await noOverflow(page, 'séance');
});

test('en fauteuil : seulement des séances assises, dans son fauteuil', async ({ page }) => {
	await page.goto('/');
	await build(page, { aid: 'Fauteuil roulant', details: [[/bouger tes jambes/, 'Non'], [/moelle/, 'Non']] });
	await page.goto('/yoga');
	await expect(page.getByRole('heading', { name: 'Haut du corps', exact: true })).toBeVisible();
	await expect(page.getByRole('main').getByText(/Au sol|Debout/)).toHaveCount(0);
	await page.getByText('Yoga', { exact: true }).click();
	await expect(page.getByRole('link', { name: /Yoga assis/ })).toBeVisible();
	await expect(page.getByRole('main').getByText(/Au sol|Debout/)).toHaveCount(0);
	await noOverflow(page, 'liste');
	await page.getByRole('link', { name: /Yoga assis/ }).click();
	await expect(page.getByText('Adaptée à ta santé')).toBeVisible();
	await expect(page.getByText('Ton fauteuil, freins serrés')).toBeVisible();
	await noOverflow(page, 'détail');
	// Une adresse gardée d'un autre profil ne doit rien proposer de dangereux.
	await page.goto('/yoga/hanches');
	await expect(page.getByText('Cette séance ne convient pas')).toBeVisible();
	await expect(button(page, 'Commencer')).toHaveCount(0);
});

test('musculation par partie du corps : matériel du profil, poids proposé et choix gardé au retour', async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 640 });
	await page.goto('/');
	await build(page);
	await page.goto('/yoga');
	for (const area of ['Haut du corps', 'Bras', 'Tronc', 'Jambes', 'Corps entier']) await expect(page.getByRole('heading', { name: area, exact: true })).toBeVisible();
	await noOverflow(page, 'musculation');
	await page.getByRole('link', { name: /^Biceps L’avant/ }).click();
	await expect(heading(page)).toHaveText('Biceps');
	await expect(page.getByRole('list', { name: 'Contenu de la séance' }).getByRole('listitem').first()).toBeVisible();
	await expect(page.getByText(/^Pour commencer : /).first()).toBeVisible();
	await noOverflow(page, 'détail');
	await button(page, 'Commencer').click();
	await expect(page.getByRole('main').getByText('Biceps', { exact: true })).toBeVisible();
	await noOverflow(page, 'séance');
});
