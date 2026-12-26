import { expect, test, type Page } from '@playwright/test';
import { build, heading, noOverflow } from './helpers.ts';

const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name, exact: true });
const setChip = (page: Page) => page.getByText(/^Série \d+ sur \d+$/);
const recorded = (page: Page, store: string) =>
	page.evaluate(async (name) => {
		const open = indexedDB.open('repnest');
		const db = await new Promise<IDBDatabase>((resolve) => (open.onsuccess = () => resolve(open.result)));
		const rows = await new Promise<any[]>((resolve) => {
			const request = db.transaction(name).objectStore(name).getAll();
			request.onsuccess = () => resolve(request.result);
		});
		db.close();
		return rows;
	}, store);

async function begin(page: Page, options?: Parameters<typeof build>[1]) {
	await page.goto('/');
	await build(page, options);
	await page.getByRole('main').getByRole('link', { name: 'Créer mon programme' }).click();
	await button(page, 'Créer mon programme').click();
	await expect(page.getByText('Semaine 1 sur 26')).toBeVisible();
	await page.goto('/programme/w1s1');
	await button(page, 'Commencer la séance').click();
	await expect(button(page, 'J’ai mal')).toBeVisible();
}
/** Passe l'échauffement et le bilan, jusqu'à la première série de travail comptée. */
async function toReps(page: Page) {
	const work = page.getByRole('main').getByText('Séance', { exact: true });
	const ready = async () => (await work.isVisible()) && (await button(page, 'Série faite').isVisible());
	for (let i = 0; i < 20 && !(await ready()); i++) {
		const before = await page.getByText(/^Exercice \d+ sur \d+$/).textContent();
		await button(page, 'Passer').click();
		await expect(page.getByText(before!, { exact: true })).toBeHidden();
	}
	expect(await ready()).toBe(true);
}

test('une séance complète, coupée en plein milieu, reprend à la bonne série', async ({ page, context }) => {
	await begin(page);
	await toReps(page);
	const name = (await heading(page).textContent())!;
	await expect(setChip(page)).toHaveText(/^Série 1/);
	await page.getByLabel('Répétitions', { exact: true }).fill('7');
	await page.getByLabel('Répétitions', { exact: true }).press('Enter');
	await button(page, 'Série faite').click();
	await expect(page.getByLabel('Répétitions faites', { exact: true })).toHaveValue('7');
	await button(page, 'Répétitions faites : plus').click();
	await expect(page.getByLabel('Répétitions faites', { exact: true })).toHaveValue('8');
	await button(page, 'Continuer').click();
	await expect(setChip(page)).toHaveText(/^Série 2/);

	// Onglet fermé brutalement : rien n'est perdu, et l'accueil propose de reprendre.
	await page.close();
	const again = await context.newPage();
	await again.goto('/');
	await again.getByRole('main').getByRole('link', { name: 'Reprendre la séance' }).click();
	await expect(heading(again)).toHaveText(name);
	await expect(setChip(again)).toHaveText(/^Série 2/);

	// « Terminer » par erreur, puis jusqu'au bout.
	await button(again, 'Terminer').click();
	await expect(heading(again)).toHaveText('Séance terminée');
	await button(again, 'Continuer la séance').click();
	await expect(setChip(again)).toHaveText(/^Série 2/);
	const end = again.getByRole('heading', { name: 'Séance terminée' });
	for (let i = 0; i < 80 && !(await end.isVisible()); i++) {
		const main = again.getByRole('button', { name: /^(Série faite|Continuer)$/ });
		await ((await main.isVisible()) ? main : button(again, 'Passer')).click();
	}
	await expect(end).toBeVisible();
	await button(again, 'Trop dur').click();
	await expect(heading(again)).toHaveText(/^Salut /);
	await expect(again.getByText('Séance du jour faite')).toBeVisible();
	expect(await recorded(again, 'runs')).toEqual([]);
	const logs = await recorded(again, 'logs');
	expect(logs[0].sets[0].amount).toBe(8);
	expect(logs.every((log) => log.rating === 'dur' && log.sessionId === 'w1s1')).toBe(true);
	const session = (await recorded(again, 'sessions')).find((item) => item.id === 'w1s1');
	expect(session.done).toMatchObject({ rating: 'dur' });
	expect(session.done.minutes).toBeGreaterThan(0);
});

test('le minuteur suit l’heure réelle, même après une mise en veille', async ({ page }) => {
	await page.clock.install();
	await begin(page);
	await toReps(page);
	await button(page, 'Série faite').click();
	const timer = page.getByRole('timer');
	await expect(timer).toBeVisible();
	const seconds = async () => {
		const [, m, s] = /(?:(\d+):)?(\d+)/.exec((await timer.textContent())!)!;
		return Number(m ?? 0) * 60 + Number(s);
	};
	const before = await seconds();
	await page.clock.fastForward(10_000);
	await expect.poll(async () => before - (await seconds())).toBeGreaterThanOrEqual(10);
	const left = await seconds();
	await button(page, '+ 15 s').click();
	await expect.poll(seconds).toBeGreaterThan(left + 10);
	await button(page, 'Pause').click();
	const held = await seconds();
	await page.clock.fastForward(60_000);
	expect(await seconds()).toBe(held);
	await button(page, 'Reprendre').click();
	// Une heure plus tard : la série suivante attend, elle n'a pas été comptée seule.
	await page.clock.fastForward(3_600_000);
	await expect(button(page, 'Série faite')).toBeVisible();
	const [run] = await recorded(page, 'runs');
	expect(run.results).toHaveLength(1);
});

test('un dernier exercice au minuteur qui va jusqu’au bout termine la séance', async ({ page }) => {
	await page.clock.install();
	await begin(page);
	const place = page.getByText(/^Exercice \d+ sur \d+$/);
	const total = Number(/\d+$/.exec((await place.textContent())!)![0]);
	for (let i = 1; i < total; i++) {
		await expect(place).toHaveText(`Exercice ${i} sur ${total}`);
		await button(page, 'Passer').click();
	}
	await expect(place).toHaveText(`Exercice ${total} sur ${total}`);
	// Le retour au calme finit toujours par un étirement chronométré.
	await button(page, 'Démarrer').click();
	const end = page.getByRole('heading', { name: 'Séance terminée' });
	for (let i = 0; i < 200 && !(await end.isVisible()); i++) await page.clock.fastForward(1_000);
	await expect(end).toBeVisible();
	const [run] = await recorded(page, 'runs');
	expect(run.phase).toBe('fin');
	expect(run.results.length).toBeGreaterThan(0);
});

test('« J’ai mal » propose un exercice sûr et retire ce qui touche la zone', async ({ page }) => {
	await begin(page);
	await toReps(page);
	const name = (await heading(page).textContent())!;
	await button(page, 'Série faite').click();
	await button(page, 'J’ai mal').click();
	const dialog = page.getByRole('dialog');
	await noOverflow(page, 'douleur');
	await dialog.getByRole('button', { name: 'Genou', exact: true }).click();
	await expect(dialog).toContainText('De quel côté');
	await dialog.getByRole('button', { name: 'Les deux', exact: true }).click();
	await expect(dialog).toContainText('On change d’exercice');
	const option = dialog.getByRole('listitem').getByRole('button').first();
	const instead = (await option.locator('strong').textContent())!;
	await option.click();
	await expect(heading(page)).toHaveText(instead);
	await button(page, 'Terminer').click();
	await expect(page.getByRole('heading', { name: 'Après la douleur' })).toBeVisible();
	await button(page, new RegExp(`Remplacer aussi « ${name} »`)).click();
	await expect(page.getByText('Remplacé dans les prochaines séances.')).toBeVisible();
	await button(page, 'Bien').click();
	await expect(heading(page)).toHaveText(/^Salut /);
	expect((await recorded(page, 'logs'))[0]).toMatchObject({ pain: true });
});

test('douleur dans la poitrine : appeler le 15, et séances bloquées', async ({ page }) => {
	await begin(page);
	await toReps(page);
	const name = (await heading(page).textContent())!;
	const alert = async () => {
		await button(page, 'J’ai mal').click();
		await page.getByRole('dialog').getByRole('button', { name: /poitrine/ }).click();
		await expect(heading(page)).toHaveText('Arrête-toi maintenant');
	};
	await alert();
	await expect(page.getByRole('link', { name: 'Appeler le 15' })).toHaveAttribute('href', 'tel:15');
	await expect(page.getByRole('link', { name: 'Appeler le 112' })).toHaveAttribute('href', 'tel:112');
	await noOverflow(page, 'urgence');
	// Une erreur s'annule et rend la séance telle quelle.
	await button(page, 'C’était une erreur').click();
	await expect(heading(page)).toHaveText(name);
	await expect(button(page, 'Série faite')).toBeVisible();
	await alert();
	await button(page, 'Fermer la séance').click();
	await expect(heading(page)).toHaveText(/^Salut /);
	await expect(page.getByRole('main')).toContainText('accord');
	for (const path of ['/seance', '/mini', '/programme/w1s1']) {
		await page.goto(path);
		await expect(heading(page)).toBeVisible();
		await page.waitForTimeout(300);
		await expect(page.getByRole('button', { name: /^(Commencer|Série faite|Démarrer)/ })).toHaveCount(0);
	}
	const [profile] = await recorded(page, 'profiles');
	expect(profile.health.screening.poitrine).toBe(true);
});

test('mini-séance : choix, exécution au minuteur et jour actif', async ({ page }) => {
	await page.clock.install();
	await page.goto('/');
	await build(page);
	await page.getByRole('main').getByRole('link', { name: /^Mini-séance du jour/ }).click();
	const list = page.getByRole('list', { name: 'Exercices de la mini-séance' });
	await expect(list.getByRole('listitem').first()).toBeVisible();
	// Le message « prêt hors ligne » s'affiche une seule fois, à la première visite.
	await button(page, 'Compris').click();
	const first = await list.textContent();
	await button(page, 'Autre proposition').click();
	await expect(list).not.toHaveText(first!);
	await page.getByText('Travail', { exact: true }).click();
	await page.getByText('3 min', { exact: true }).click();
	await button(page, 'Commencer').click();
	const end = page.getByRole('heading', { name: 'Mini-séance faite' });
	await expect(button(page, 'J’ai mal')).toBeVisible();
	// Sauts d'une seconde : au-delà de trois, l'application croit à une mise en veille et attend.
	for (let i = 0; i < 500 && !(await end.isVisible()); i++) {
		const main = page.getByRole('button', { name: /^(Série faite|Démarrer|Continuer)$/ });
		if (await main.isVisible()) await main.click();
		else await page.clock.fastForward(1_000);
	}
	await expect(end).toBeVisible();
	await button(page, 'Enregistrer').click();
	await expect(heading(page)).toHaveText(/^Salut /);
	await expect(page.getByRole('link', { name: /^Mini-séance du jour.*Faite/ })).toBeVisible();
	await expect(page.getByRole('listitem').filter({ hasText: 'actif' })).toHaveCount(1);
	const [mini] = await recorded(page, 'minis');
	expect(mini).toMatchObject({ place: 'travail' });
	expect(mini.exerciseIds.length).toBeGreaterThan(1);
});

for (const [width, height] of [[360, 640], [360, 800], [430, 932]] as const) {
	test(`séance lisible à ${width} × ${height}`, async ({ page }) => {
		await page.setViewportSize({ width, height });
		await begin(page);
		await noOverflow(page, 'échauffement');
		await toReps(page);
		await noOverflow(page, 'série');
		for (const name of ['Série faite', 'J’ai mal', 'Passer']) {
			const box = (await button(page, name).boundingBox())!;
			expect(box.height, name).toBeGreaterThanOrEqual(48);
			// Toujours à l'écran, sans défiler.
			expect(box.y + box.height, name).toBeLessThanOrEqual(height);
		}
		await button(page, 'Série faite').click();
		await noOverflow(page, 'repos');
		// Le minuteur se lit sans défiler, au-dessus des boutons.
		const timer = (await page.getByRole('timer').boundingBox())!;
		expect(timer.y + timer.height).toBeLessThanOrEqual((await button(page, 'J’ai mal').boundingBox())!.y);
	});
}
