import { expect, test } from '@playwright/test';
import { build, noOverflow } from './helpers.ts';

test('le tempo se lit sur la fiche et pendant la séance, et la silhouette le suit', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 740 });
	await page.goto('/');
	await build(page);
	const main = page.getByRole('main');
	const beats = main.locator('[data-tempo] > div');

	// Un squat : on se retient, on marque la pause, on pousse. En affichage simple aussi.
	await page.goto('/exercices/squat');
	await expect(beats).toHaveText([/^Retiens\s*3 s$/, /^Pause\s*1 s$/, /^Pousse\s*1 s$/]);
	await expect(beats.nth(2)).toHaveClass(/\bon\b/);
	await expect(beats.nth(0)).toHaveClass(/\bon\b/);
	await noOverflow(page, 'fiche');

	// Une position tenue n'a pas de secondes à compter par répétition.
	await page.goto('/exercices/planche-genoux');
	await expect(main.locator('[data-tempo]')).toHaveText('Tiens la position en respirant.');

	// Sans animation, le tempo reste écrit et rien ne clignote.
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/exercices/squat');
	await expect(beats).toHaveCount(3);
	await expect(main.locator('[data-tempo] > .on')).toHaveCount(0);

	await page.goto('/programme');
	await page.getByRole('button', { name: 'Créer mon programme' }).click();
	await expect(page.getByText('Semaine 1 sur 26')).toBeVisible();
	await page.goto('/programme/w1s1');
	await page.getByRole('button', { name: 'Commencer la séance' }).click();
	for (let i = 0; i < 20 && !(await beats.count()); i++) await page.getByRole('button', { name: 'Passer', exact: true }).click();
	await expect(beats.filter({ hasText: 'Retiens' })).toHaveText(/3 s/);
	await noOverflow(page, 'séance');
});
