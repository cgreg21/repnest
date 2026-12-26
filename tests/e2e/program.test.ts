import { catalog } from '../../src/lib/data/catalog.ts';
import { exercises } from '../../src/lib/i18n/fr-exercises.ts';
import { expect, test, type Page } from '@playwright/test';
import { advanced, build, heading, noOverflow } from './helpers.ts';

const cards = (page: Page) => page.getByRole('main').locator('a[href^="/programme/w"]');
const create = async (page: Page) => {
	await page.getByRole('main').getByRole('link', { name: 'Créer mon programme' }).click();
	await expect(heading(page)).toHaveText('Programme');
	await page.getByRole('button', { name: 'Créer mon programme' }).click();
	await expect(page.getByText('Semaine 1 sur 26')).toBeVisible();
};
/** Avance l'horloge du navigateur, puis recharge. */
const jump = async (page: Page, days: number) => {
	await page.clock.setFixedTime(Date.now() + days * 86_400_000);
	await page.reload();
};

test('crée le programme, montre les 26 semaines et le détail des séries', async ({ page }) => {
	await page.goto('/');
	await build(page);
	await advanced(page);
	await create(page);
	await expect(page.getByRole('radio', { name: /^Semaine \d+/ })).toHaveCount(26);
	await expect(cards(page)).toHaveCount(3);
	await noOverflow(page, 'programme');
	await page.getByText('8', { exact: true }).click();
	await expect(page.getByRole('heading', { name: 'Semaine 8 · Construction' })).toBeVisible();
	await expect(page.getByText('Environ 40 %')).toBeVisible();

	await cards(page).first().click();
	await expect(heading(page)).toHaveText('Corps entier');
	for (const name of ['Échauffement', 'Séance', 'Retour au calme']) {
		await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
	}
	const first = page.locator('h2:text-is("Séance") + ul > li').first();
	await first.locator('summary').click();
	for (const text of ['Séries', 'Répétitions', 'Repos', 'Tempo', 'Arrête quand tu pourrais encore en faire']) {
		await expect(first).toContainText(text);
	}
	await noOverflow(page, 'séance');
	await first.getByRole('link', { name: 'Voir l’exercice' }).click();
	await expect(page.getByRole('heading', { name: 'Ta série' })).toBeVisible();
	await expect(page.getByRole('link', { name: /^Prévue/ })).toBeVisible();

	// Tout est encore là après un rechargement, et la suppression du profil efface tout.
	await page.goto('/programme');
	await expect(page.getByText('Semaine 1 sur 26')).toBeVisible();
	await page.goto('/profil');
	await page.getByRole('button', { name: 'Supprimer ce profil' }).click();
	await page.getByRole('dialog').getByRole('button', { name: /Supprimer/ }).click();
	const left = () => page.evaluate(async () => {
		const open = indexedDB.open('repnest');
		const db = await new Promise<IDBDatabase>((resolve) => (open.onsuccess = () => resolve(open.result)));
		const count = (name: string) =>
			new Promise<number>((resolve) => {
				const request = db.transaction(name).objectStore(name).count();
				request.onsuccess = () => resolve(request.result);
			});
		return Promise.all(['profiles', 'programs', 'sessions', 'logs'].map(count));
	});
	await expect.poll(left).toEqual([0, 0, 0, 0]);
});

test('noter une séance, déplacer la suivante et remplacer un exercice', async ({ page }) => {
	await page.goto('/');
	await build(page);
	// Un robot appuie pendant que l'effet de défilement déplace encore la carte (voir progress.test.ts).
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await advanced(page);
	await create(page);
	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'Séance du jour', exact: true })).toBeVisible();
	await cards(page).click();
	await page.getByText('Faite sans l’application ?').click();
	await page.getByRole('button', { name: 'Bien', exact: true }).click();
	await expect(page.getByRole('main').getByRole('status')).toContainText('Ressenti : bien');
	await page.getByRole('button', { name: 'Annuler' }).click();
	await page.getByText('Faite sans l’application ?').click();
	await page.getByRole('button', { name: 'Bien', exact: true }).click();
	// La confirmation ne s'affiche qu'une fois la séance enregistrée.
	await expect(page.getByRole('main').getByRole('status')).toContainText('Ressenti : bien');
	await page.goto('/');
	await expect(page.getByText('Séance du jour faite')).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Prochaine séance' })).toBeVisible();

	await page.goto('/programme/w1s3');
	const date = page.locator('h1 + p');
	const before = await date.textContent();
	await page.getByRole('button', { name: 'Déplacer' }).click();
	const days = page.getByRole('dialog').getByRole('listitem').getByRole('button');
	await expect(days.first()).toBeDisabled();
	await expect(page.getByRole('dialog')).toContainText('Moins de 48 h de récupération');
	await expect(days).toHaveCount(10);
	// Jour 5 : à trois jours de la séance 2 et à deux jours de la suivante.
	await days.nth(5).click();
	await expect(date).not.toHaveText(before!);

	const first = page.locator('h2:text-is("Séance") + ul > li').first();
	const old = (await first.locator('strong').first().textContent())!;
	await first.locator('summary').click();
	await first.getByRole('button', { name: 'Remplacer' }).click();
	const option = page.getByRole('dialog').getByRole('listitem').getByRole('button').first();
	const name = (await option.locator('strong').textContent())!;
	await option.click();
	const list = page.locator('h2:text-is("Séance") + ul');
	await expect(list).toContainText(name);
	await expect(list.locator('summary strong').filter({ hasText: new RegExp(`^${old}$`) })).toHaveCount(0);
	// Une séance lointaine propose les jours qui l'entourent, pas ceux d'aujourd'hui.
	await page.goto('/programme/w6s1');
	await page.getByRole('button', { name: 'Déplacer' }).click();
	const around = await page.getByRole('dialog').getByRole('listitem').locator('span:first-child').allTextContents();
	const own = (await page.locator('h1 + p').textContent())!.split(' · ')[0]!.trim();
	expect(around.map((day) => day.trim()).indexOf(own)).toBe(4);
	// La séance déjà faite n'a pas bougé.
	await page.goto('/programme/w1s1');
	await expect(page.getByRole('main').getByRole('status')).toContainText('Ressenti : bien');
});

test('après une absence, propose la bonne reprise sans rien décider seul', async ({ page }) => {
	await page.goto('/');
	await build(page);
	await create(page);
	await jump(page, 6);
	await expect(page.getByRole('heading', { name: 'On reprend où tu en étais' })).toBeVisible();
	await jump(page, 20);
	await page.getByRole('button', { name: 'Reprendre plus léger' }).click();
	await expect(page.getByRole('heading', { name: 'Reprise en douceur' })).toBeHidden();
	await expect(cards(page).first()).toContainText('Allégée');
	await jump(page, 70);
	await expect(page.getByRole('heading', { name: 'Nouveau départ ?' })).toBeVisible();
	await page.getByRole('button', { name: 'Recommencer le programme' }).click();
	await expect(page.getByText('Semaine 1 sur 26')).toBeVisible();
});

test('le programme suit une nouvelle réponse de santé', async ({ page }) => {
	await page.goto('/');
	await build(page);
	await create(page);
	await page.evaluate(async () => {
		const open = indexedDB.open('repnest');
		const db = await new Promise<IDBDatabase>((resolve) => (open.onsuccess = () => resolve(open.result)));
		const store = db.transaction('profiles', 'readwrite').objectStore('profiles');
		const [profile] = await new Promise<any[]>((resolve) => {
			const request = store.getAll();
			request.onsuccess = () => resolve(request.result);
		});
		profile.health.conditions = ['genou'];
		await new Promise((resolve) => (store.put(profile).onsuccess = resolve));
		db.close();
	});
	await page.reload();
	await expect(page.getByText('Ton programme suit tes nouvelles réponses')).toBeVisible();
	await page.getByRole('button', { name: 'Compris' }).click();
	await expect(page.getByText('Ton programme suit tes nouvelles réponses')).toBeHidden();
});

test('à 70 ans : équilibre dans la séance et la mini-séance, et sorties avec le chien', async ({ page }) => {
	await page.goto('/');
	await build(page, { name: 'Dominique', age: 70, equipment: ['Un chien', 'Vélo elliptique'] });
	await create(page);
	await page.goto('/programme/w1s1');
	await expect(page.getByRole('heading', { name: 'Équilibre', exact: true })).toBeVisible();
	await expect(page.getByText('Garde un appui solide à portée de main.')).toBeVisible();
	await noOverflow(page, 'séance avec équilibre');
	// Dans la séance guidée, l'équilibre vient juste après l'échauffement.
	await page.getByRole('button', { name: 'Commencer la séance' }).click();
	const chip = page.getByRole('main').getByText('Équilibre', { exact: true });
	for (let i = 1; i < 12; i++) {
		await expect(page.getByText(`Exercice ${i} sur`)).toBeVisible();
		if (await chip.isVisible()) break;
		await page.getByRole('button', { name: 'Passer', exact: true }).click();
	}
	await expect(chip).toBeVisible();
	await page.goto('/mini');
	const steady = catalog.filter(({ category }) => category === 'equilibre').map(({ id }) => exercises[id]!.name);
	await expect(page.getByText(new RegExp(steady.map((name) => RegExp.escape(name)).join('|'))).first()).toBeVisible();
	await page.goto('/exercices/marche-chien');
	await expect(page.getByText('Seulement avec un chien calme.')).toBeVisible();
	await page.goto('/exercices/course-chien');
	await expect(page.getByRole('heading', { name: 'Cet exercice n’est pas pour toi en ce moment' })).toBeVisible();
	await expect(page.getByText('Un chien qui tire d’un coup')).toBeVisible();
});
