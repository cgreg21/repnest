import { expect, test, type Page } from '@playwright/test';
import { heading, noOverflow } from './helpers.ts';
import { history, localDay } from './history.ts';

const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name, exact: true });
const rows = (page: Page) => page.locator('main ol > li strong');
const stored = (page: Page, store: string) =>
	page.evaluate(async (name) => {
		const open = indexedDB.open('repnest');
		const db = await new Promise<IDBDatabase>((resolve) => (open.onsuccess = () => resolve(open.result)));
		const all = await new Promise<any[]>((resolve) => {
			const request = db.transaction(name).objectStore(name).getAll();
			request.onsuccess = () => resolve(request.result);
		});
		db.close();
		return all;
	}, store);
async function restore(page: Page, change: (data: ReturnType<typeof history>) => void = () => {}) {
	const data = history(localDay());
	change(data);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/profil');
	await page.getByLabel('Restaurer un fichier').setInputFiles({ name: 'a.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(data)) });
	await page.getByRole('dialog').getByRole('button', { name: 'Remplacer', exact: true }).click();
	await expect(page.getByRole('heading', { name: 'Ta semaine' })).toBeVisible();
}

test('composer une séance, la régler, la faire, et la retrouver dans les progrès', async ({ page }) => {
	test.setTimeout(process.env.CI ? 90_000 : 40_000);
	await restore(page, (data) => (data.customs = []));
	await page.getByRole('link', { name: /^Mes séances/ }).click();
	await expect(page.getByText('Aucune séance pour l’instant.')).toBeVisible();
	await button(page, 'Créer une séance').click();
	await page.getByLabel('Nom de la séance').fill('Lundi matin');
	await page.getByLabel('Nom de la séance').press('Enter');
	await page.getByRole('link', { name: 'Ajouter des exercices' }).click();
	const pick = page.locator('.row button');
	await expect(pick.first()).toBeVisible();
	const names: string[] = [];
	for (const i of [0, 1, 2]) {
		names.push((await pick.nth(i).locator('strong').textContent())!);
		await pick.nth(i).click();
		await expect(pick.nth(i)).toHaveAttribute('aria-pressed', 'true');
	}
	await page.getByRole('link', { name: 'C’est bon · 3 exercices' }).click();
	await expect(rows(page)).toHaveText(names);

	// Ordre, au clavier comme au doigt : le bouton touché garde le focus.
	await button(page, `Descendre : ${names[0]}`).click();
	await expect(rows(page)).toHaveText([names[1]!, names[0]!, names[2]!]);
	await expect(button(page, `Descendre : ${names[0]}`)).toBeFocused();
	await button(page, `Retirer : ${names[2]}`).click();
	await expect(rows(page)).toHaveText([names[1]!, names[0]!]);

	await page.getByRole('button', { name: `Régler : ${names[1]}` }).click();
	await page.getByLabel('Séries', { exact: true }).fill('99');
	await page.getByLabel('Séries', { exact: true }).press('Enter');
	await expect(page.getByLabel('Séries', { exact: true })).toHaveValue('6');
	await page.getByLabel('Répétitions', { exact: true }).fill('9');
	await page.getByLabel('Répétitions', { exact: true }).press('Enter');
	await expect(page.locator('main ol > li').first()).toContainText('6 × 9 répétitions');
	await button(page, 'Revenir au dosage conseillé').click();
	await expect(page.locator('main ol > li').first()).not.toContainText('6 × 9');
	await button(page, 'Séries : moins').click();

	// Tout est déjà enregistré.
	await page.reload();
	await expect(page.getByLabel('Nom de la séance')).toHaveValue('Lundi matin');
	await expect(rows(page)).toHaveText([names[1]!, names[0]!]);

	await button(page, 'Commencer').click();
	await expect(button(page, 'J’ai mal')).toBeVisible();
	const end = page.getByRole('heading', { name: 'Séance terminée' });
	for (let i = 0; i < 60 && !(await end.isVisible()); i++) {
		const main = page.getByRole('button', { name: /^(Série faite|Continuer)$/ });
		await ((await main.isVisible()) ? main : button(page, 'Passer')).click();
	}
	const before = (await stored(page, 'logs')).length;
	await button(page, 'Bien').click();
	await expect(heading(page)).toHaveText(/^Salut /);
	const logs = (await stored(page, 'logs')).slice(before);
	expect(logs.length).toBeGreaterThan(0);
	expect(logs.every((log) => log.programId === 'perso' && log.rating === 'bien')).toBe(true);
	expect((await stored(page, 'minis')).at(-1)).toMatchObject({ custom: 'Lundi matin', exerciseIds: [] });
	// Une séance composée ne remplace pas la mini-séance du jour.
	await expect(page.getByRole('link', { name: /^Mini-séance du jour.*Faite/ })).toHaveCount(0);
});

test('le bouton retour remonte écran par écran, et une séance vide ne reste pas', async ({ page }) => {
	await restore(page);
	await page.goto('/perso');
	await button(page, 'Créer une séance').click();
	await page.getByRole('link', { name: 'Ajouter des exercices' }).click();
	await expect(heading(page)).toHaveText('Tes exercices');
	await page.evaluate(() => window.history.back());
	await expect(page.getByLabel('Nom de la séance')).toHaveValue('Ma séance 2');
	await page.evaluate(() => window.history.back());
	await expect(heading(page)).toHaveText('Mes séances');
	await expect.poll(async () => (await stored(page, 'customs')).length).toBe(1);
	await page.evaluate(() => window.history.back());
	await expect(heading(page)).toHaveText(/^Salut /);
});

test('un exercice devenu interdit est écarté, et ne part pas dans la séance', async ({ page }) => {
	await restore(page, (data) => {
		data.profiles[0]!.health.conditions = ['genou'];
		data.customs = [{ id: 'c', profileId: data.profiles[0]!.id, name: 'Sauts', createdAt: 1, items: [{ exerciseId: 'squat-saute' }, { exerciseId: 'pompe', sets: 2 }] }];
	});
	await page.goto('/perso/c');
	await expect(page.getByRole('heading', { name: 'Écartés pour ta santé' })).toBeVisible();
	await expect(rows(page)).toHaveCount(1);
	await button(page, 'Commencer').click();
	await expect(button(page, 'J’ai mal')).toBeVisible();
	const [run] = await stored(page, 'runs');
	expect(run.items.some((entry: any) => entry.item.exerciseId === 'squat-saute')).toBe(false);
	expect(run.items.some((entry: any) => entry.item.exerciseId === 'pompe')).toBe(true);
});

test('supprimer une séance demande confirmation et mène à la liste', async ({ page }) => {
	await restore(page);
	await page.goto('/perso/force');
	await button(page, 'Supprimer cette séance').click();
	await noOverflow(page, 'suppression');
	await button(page, 'Annuler').click();
	await expect(page.getByRole('dialog')).toHaveCount(0);
	await button(page, 'Supprimer cette séance').click();
	await button(page, 'Supprimer').click();
	await expect(heading(page)).toHaveText('Mes séances');
	await expect(page.getByText('Aucune séance pour l’instant.')).toBeVisible();
	expect(await stored(page, 'customs')).toEqual([]);
});
