import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';
import { build, heading, noOverflow } from './helpers.ts';
import { history, localDay } from './history.ts';

const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name, exact: true });
const choose = (page: Page, content: string, name = 'sauvegarde.json') =>
	page.getByLabel('Restaurer un fichier').setInputFiles({ name, mimeType: 'application/json', buffer: Buffer.from(content) });
/** Importe une sauvegarde et attend le retour à l'accueil. */
async function restore(page: Page, data = history(localDay())) {
	await page.goto('/profil');
	await choose(page, JSON.stringify(data));
	await page.getByRole('dialog').getByRole('button', { name: 'Remplacer', exact: true }).click();
	await expect(heading(page)).toHaveText('Aujourd’hui');
}
/** Contenu de toutes les tables, sans la date de sauvegarde ni le brouillon du questionnaire. */
const dump = (page: Page) =>
	page.evaluate(async () => {
		const open = indexedDB.open('repnest');
		const db = await new Promise<IDBDatabase>((resolve) => (open.onsuccess = () => resolve(open.result)));
		const names = [...db.objectStoreNames];
		const rows = await Promise.all(names.map((name) => new Promise<any[]>((resolve) => {
			const request = db.transaction(name).objectStore(name).getAll();
			request.onsuccess = () => resolve(request.result);
		})));
		db.close();
		return Object.fromEntries(names.map((name, i) => [name, rows[i]!.filter((row) => row.key !== 'backedUpOn' && row.key !== 'draft')]));
	});
const save = async (page: Page) => {
	const download = page.waitForEvent('download');
	await button(page, 'Sauvegarder').click();
	const file = await download;
	return { name: file.suggestedFilename(), content: await readFile(await file.path(), 'utf8') };
};

// Un robot appuie à l'instant où il fait sauter la page : l'effet de défilement déplace encore la carte
// pendant une image, et l'appui tombe à côté. Le mouvement est testé dans motion.test.ts.
test.beforeEach(({ page }) => page.emulateMedia({ reducedMotion: 'reduce' }));

test('sans activité, la page Progrès invite à commencer', async ({ page }) => {
	await page.goto('/');
	await build(page);
	await page.goto('/progres');
	await expect(page.getByText('Tes progrès s’afficheront ici')).toBeVisible();
});

test('graphiques, records et bilans se lisent au doigt et en chiffres', async ({ page }) => {
	await restore(page);
	await page.goto('/progres');
	await expect(page.getByRole('heading', { name: /^Niveau \d+$/ })).toBeVisible();
	await noOverflow(page, 'progrès');
	const chart = page.getByRole('img', { name: /^Régularité/ });
	await expect(chart).toHaveAttribute('aria-label', /Cette semaine/);
	await chart.click({ position: { x: 60, y: 60 } });
	await expect(chart).toHaveAttribute('aria-label', /Semaine du .* : \d+ jours? actifs?/);
	await page.getByText('6 mois', { exact: true }).click();
	const card = page.getByRole('main').locator('section').filter({ has: page.getByRole('heading', { name: 'Régularité' }) });
	await card.getByText('Voir les chiffres').click();
	await expect(card.getByRole('row')).toHaveCount(27);
	await page.getByText('Minutes', { exact: true }).click();
	await expect(page.getByRole('img', { name: /^Volume.*minutes? d’activité/ })).toBeVisible();
	await page.getByLabel('Exercice').selectOption({ index: 1 });
	await expect(page.getByRole('img', { name: /^Évolution/ })).toBeVisible();
	await expect(page.getByText(/^Avant : /).first()).toBeVisible();
	await expect(page.getByText(/depuis le premier/).first()).toBeVisible();
	await noOverflow(page, 'progrès, 6 mois');
});

test('sauvegarder, tout effacer puis restaurer rend exactement les mêmes données', async ({ page }) => {
	await restore(page);
	await page.goto('/profil');
	const before = await dump(page);
	expect(before.sessions!.length).toBeGreaterThan(60);
	const { name, content } = await save(page);
	expect(name).toBe(`repnest-sauvegarde-${localDay()}.json`);
	await expect(page.getByText('Fichier de sauvegarde créé.')).toBeVisible();

	await button(page, 'Tout effacer').click();
	await page.getByRole('dialog').getByRole('button', { name: 'Tout effacer' }).click();
	await expect(heading(page)).toHaveText('Avant de commencer');
	expect(Object.values(await dump(page)).flat()).toEqual([]);

	await restore(page, JSON.parse(content));
	expect(await dump(page)).toEqual(before);
});

test('un mauvais fichier est refusé et les données restent', async ({ page }) => {
	await page.goto('/');
	await build(page, { name: 'Alex' });
	await page.goto('/profil');
	const before = await dump(page);
	await choose(page, 'bonjour');
	await expect(page.getByRole('alert')).toHaveText('Ce fichier n’est pas une sauvegarde de RepNest.');
	await choose(page, JSON.stringify({ ...history(localDay()), version: 9 }));
	await expect(page.getByRole('alert')).toContainText('version plus récente');
	await choose(page, JSON.stringify({ ...history(localDay()), programs: [] }));
	await expect(page.getByRole('alert')).toContainText('incomplet ou a été modifié');
	// Un bon fichier demande encore confirmation.
	await choose(page, JSON.stringify(history(localDay())));
	await expect(page.getByRole('dialog')).toContainText('sera remplacé');
	await page.getByRole('dialog').getByRole('button', { name: 'Annuler' }).click();
	expect(await dump(page)).toEqual(before);
});

test('le rappel de sauvegarde revient chaque mois, sans insister', async ({ page }) => {
	await restore(page, { ...history(localDay()), date: localDay(-40) });
	const title = page.getByRole('heading', { name: 'Pense à sauvegarder' });
	await expect(title).toBeVisible();
	await button(page, 'Plus tard').click();
	await expect(title).toBeHidden();
	await page.reload();
	await expect(page.getByRole('heading', { name: 'Ta semaine' })).toBeVisible();
	await expect(title).toBeHidden();
	await page.clock.setFixedTime(Date.now() + 8 * 86_400_000);
	await page.reload();
	await expect(title).toBeVisible();
	await save(page);
	await expect(title).toBeHidden();
});

test('les séances à venir partent dans un fichier d’agenda, sans rien de personnel', async ({ page }) => {
	await restore(page);
	await page.goto('/programme');
	await button(page, 'Ajouter à mon agenda').click();
	const dialog = page.getByRole('dialog');
	await noOverflow(page, 'agenda');
	await dialog.getByLabel('Heure des séances').fill('07:15');
	await dialog.getByText('Tout', { exact: true }).click();
	const download = page.waitForEvent('download');
	await dialog.getByRole('button', { name: /^Créer le fichier \(\d+ séances\)$/ }).click();
	const file = await download;
	expect(file.suggestedFilename()).toBe('repnest-seances.ics');
	const content = await readFile(await file.path(), 'utf8');
	expect(content).toMatch(/DTSTART:\d{8}T071500/);
	expect(content).toContain('TRIGGER:-PT30M');
	expect(content).not.toMatch(/Sam|genou|haut du corps/i);
	await expect(dialog.getByRole('status')).toContainText('Fichier créé');
});
