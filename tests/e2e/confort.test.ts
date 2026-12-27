import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { heading, noOverflow } from './helpers.ts';
import { history, localDay } from './history.ts';

const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name, exact: true });
async function restore(page: Page, settings: { key: string; value: string | boolean }[] = [], change?: (data: ReturnType<typeof history>) => void) {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/profil');
	const data = history(localDay());
	change?.(data);
	const names = new Set(settings.map(({ key }) => key));
	data.settings = [...data.settings.filter(({ key }) => !names.has(key)), ...settings];
	await page.locator('input[type=file]').setInputFiles({ name: 'a.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(data)) });
	await page.getByRole('dialog').locator('button.btn-primary').click();
	await expect.poll(() => new URL(page.url()).pathname).toBe('/');
	await expect(page.locator('main .card').first()).toBeVisible();
}
/** Chromium de test n'a aucune voix : une fausse note ce qu'on lui fait dire. */
const speak = (page: Page, voices: { lang: string; localService: boolean }[]) =>
	page.addInitScript((list) => {
		const said: { text: string; voice: string }[] = [];
		const synth = Object.assign(new EventTarget(), {
			getVoices: () => list.map((voice) => ({ ...voice, name: voice.lang, default: false })),
			speak(phrase: any) {
				if (phrase.text.trim()) said.push({ text: phrase.text, voice: `${phrase.voice?.lang} ${phrase.voice?.localService}` });
				setTimeout(() => phrase.onend?.(), 30);
			},
			cancel: () => said.push({ text: '(coupée)', voice: '' })
		});
		Object.defineProperty(window, 'speechSynthesis', { value: synth });
		Object.assign(window, {
			said,
			SpeechSynthesisUtterance: class {
				text: string;
				constructor(text: string) {
					this.text = text;
				}
			}
		});
	}, voices);
const said = (page: Page) => page.evaluate(() => (window as any).said as { text: string; voice: string }[]);

test.describe('voix', () => {
	test('la voix du téléphone annonce la séance et lit les consignes', async ({ page }) => {
		await speak(page, [{ lang: 'fr-FR', localService: false }, { lang: 'fr_FR', localService: true }]);
		await restore(page);
		await page.goto('/exercices/squat');
		await button(page, 'Écouter les consignes').click();
		expect((await said(page)).map(({ text }) => text).join(' ')).toContain(await page.locator('main ol li').first().evaluate((item) => item.lastChild!.textContent!.trim()));

		await page.goto('/programme/w17s1');
		await button(page, 'Commencer la séance').click();
		await expect(button(page, 'J’ai mal')).toBeVisible();
		expect((await said(page)).filter(({ text }) => text !== '(coupée)')).toEqual([]);
		const name = (await heading(page).textContent())!;
		await button(page, 'Activer la voix').click();
		await expect.poll(async () => (await said(page)).map(({ text }) => text)).toContain(`${name}.`);
		// Jamais la voix en ligne : elle enverrait le texte à un serveur.
		expect((await said(page)).filter(({ voice }) => voice).every(({ voice }) => voice === 'fr_FR true')).toBe(true);
		await button(page, 'Passer').click();
		await expect.poll(async () => (await said(page)).map(({ text }) => text)).toContain(`${await heading(page).textContent()}.`);
		await button(page, 'Couper la voix').click();
		const count = (await said(page)).length;
		await button(page, 'Passer').click();
		await page.waitForTimeout(300);
		expect((await said(page)).slice(count).filter(({ text }) => text !== '(coupée)')).toEqual([]);
	});
	test('sans voix installée, aucun bouton, et le réglage dit pourquoi', async ({ page }) => {
		await speak(page, [{ lang: 'fr-FR', localService: false }, { lang: 'de-DE', localService: true }]);
		await restore(page, [{ key: 'voice', value: true }]);
		await page.goto('/exercices/squat');
		await expect(heading(page)).toBeVisible();
		await expect(button(page, 'Écouter les consignes')).toHaveCount(0);
		await page.goto('/profil');
		await expect(page.getByRole('switch', { name: 'Consignes lues à voix haute' }).or(page.getByLabel('Consignes lues à voix haute'))).toBeDisabled();
	});
});

test.describe('poids proposé', () => {
	/** Jamais fait : aucune charge notée pour cet exercice. */
	const first = (data: ReturnType<typeof history>) => {
		data.logs = data.logs.filter(({ exerciseId }) => exerciseId !== 'squat-goblet');
	};
	for (const [units, mass, spoken] of [['metrique', 'kg', 'Charge en kg'], ['imperial', 'lb', 'Charge en lb']] as const) {
		test(`première fois : un poids à accepter d’un geste, puis gardé, en ${mass}`, async ({ page }) => {
			await page.setViewportSize({ width: 320, height: 700 });
			await restore(page, [{ key: 'units', value: units }], first);
			await page.goto('/exercices/squat-goblet');
			await expect(page.getByText(new RegExp(`Pour commencer : un haltère de \\d+\\s${mass}\\..*Avec ton poids dans le profil`))).toBeVisible();
			await page.goto('/perso/force');
			await button(page, 'Commencer').click();
			const load = page.getByLabel(spoken, { exact: true });
			for (let i = 0; i < 20 && !(await load.isVisible()); i++) {
				await button(page, 'Passer').click();
				await page.waitForTimeout(50);
			}
			// Rien n'est noté sans l'accord de la personne.
			await expect(load).toHaveValue('');
			await noOverflow(page, 'poids proposé');
			const use = button(page, new RegExp(`^Utiliser \\d+\\s${mass}$`));
			const size = (await use.textContent())!.match(/\d+/)![0];
			await use.click();
			await expect(load).toHaveValue(size);
			await expect(page.locator('[data-start]')).toHaveCount(0);
			await page.reload();
			await expect(load).toHaveValue(size);
		});
	}
	test('un ado ne lit rien sur son poids du corps, et rien n’est proposé avant 16 ans', async ({ page }) => {
		const birth = (age: number) => `${Number(localDay().slice(0, 4)) - age - 1}-12`;
		await restore(page, [], (data) => {
			first(data);
			data.profiles[0]!.birth = birth(16);
		});
		await page.goto('/exercices/squat-goblet');
		await expect(page.getByText(/Pour commencer : un haltère/)).toBeVisible();
		await expect(page.getByText('Avec ton poids')).toHaveCount(0);
		await restore(page, [], (data) => {
			first(data);
			data.profiles[0]!.birth = birth(14);
		});
		await page.goto('/exercices/squat-goblet');
		await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
		await expect(page.getByText(/Pour commencer :/)).toHaveCount(0);
	});
});

test.describe('téléphone américain', () => {
	test.use({ locale: 'en-US' });
	test('livres et pouces d’office, charge relue telle quelle, et retour aux kilos', async ({ page }) => {
		await restore(page);
		await page.goto('/perso/force');
		await button(page, 'Start').click();
		const load = page.getByLabel('Weight in lb', { exact: true });
		for (let i = 0; i < 20 && !(await load.isVisible()); i++) {
			await button(page, 'Skip').click();
			await page.waitForTimeout(50);
		}
		await load.fill('47.5');
		await load.press('Enter');
		await expect(load).toHaveValue('47.5');
		await page.reload();
		await expect(load).toHaveValue('47.5');
		await page.goto('/profil');
		await page.locator('#mesures').getByText('kg and cm').click();
		// Recharger aussitôt couperait l'enregistrement du réglage.
		const saved = () => page.evaluate(() => new Promise((done) => {
			const open = indexedDB.open('repnest');
			open.onsuccess = () => {
				const read = open.result.transaction('settings').objectStore('settings').get('units');
				read.onsuccess = () => (open.result.close(), done(read.result?.value));
			};
		}));
		await expect.poll(saved).toBe('metrique');
		await page.goto('/seance');
		await expect(page.getByLabel('Weight in kg', { exact: true })).toHaveValue(/^21[.,]5/);
	});
	test('la taille se saisit en pieds et pouces au premier lancement', async ({ page }) => {
		await page.emulateMedia({ reducedMotion: 'reduce' });
		await restore(page);
		await page.goto('/questionnaire?partie=corps');
		const feet = page.getByLabel('Feet', { exact: true });
		for (let i = 0; i < 6 && !(await feet.isVisible()); i++) {
			await page.locator('form button[type=submit], form button.btn-primary').last().click();
			await page.waitForTimeout(100);
		}
		await feet.fill('5');
		await page.getByLabel('Inches', { exact: true }).fill('11');
		await noOverflow(page, 'taille');
		await page.getByText('kg and cm').click();
		await expect(page.locator('input[type=number]').first()).toHaveValue('180');
	});
});

for (const theme of ['dark', 'light'] as const) {
	test(`contraste renforcé, thème ${theme} : chaque texte à 7 pour 1 au moins`, async ({ page }) => {
		test.setTimeout(process.env.CI ? 90_000 : 40_000);
		await page.emulateMedia({ contrast: 'more' });
		await restore(page, [{ key: 'theme', value: theme }]);
		await expect(page.locator('html[data-contrast]')).toBeAttached();
		const audit = async (label: string) => {
			const { violations } = await new AxeBuilder({ page }).withRules(['color-contrast', 'color-contrast-enhanced']).analyze();
			expect.soft(violations.flatMap(({ id, nodes }) => nodes.map((node) => `${id} : ${node.target} ${node.any[0]?.message}`)), label).toEqual([]);
		};
		for (const path of ['/', '/programme', '/programme/w17s1', '/exercices', '/exercices/squat', '/progres', '/profil', '/mini', '/yoga', '/perso/force', '/perso/force/ajouter']) {
			await page.goto(path);
			await expect(page.locator('main .card').first()).toBeVisible();
			await audit(path);
		}
		await page.goto('/perso/force');
		await button(page, 'Commencer').click();
		await expect(button(page, 'J’ai mal')).toBeVisible();
		await audit('séance');
		await button(page, 'J’ai mal').click();
		await audit('douleur');
	});
}

test('le contraste se règle à la main et reste après la fermeture, sans flash', async ({ page }) => {
	await restore(page);
	const root = page.locator('html[data-contrast]');
	await expect(root).toHaveCount(0);
	await page.goto('/profil');
	await page.getByLabel('Contraste renforcé').check({ force: true });
	await expect(root).toBeAttached();
	await page.goto('/programme', { waitUntil: 'commit' });
	await expect(root).toBeAttached();
	await page.goto('/profil');
	await page.getByLabel('Contraste renforcé').uncheck({ force: true });
	await expect(root).toHaveCount(0);
});

for (const width of [320, 390]) {
	test(`gros chiffres : le minuteur occupe la largeur sans déborder, à ${width} px`, async ({ page }) => {
		await page.setViewportSize({ width, height: 640 });
		await restore(page, [{ key: 'large', value: true }]);
		await page.goto('/perso/force');
		await button(page, 'Commencer').click();
		await button(page, 'Démarrer').click();
		const timer = page.getByRole('timer');
		await expect(timer).toHaveText(/^\d:\d\d$/, { timeout: 8_000 });
		const [size, box] = await timer.evaluate((item) => [parseFloat(getComputedStyle(item).fontSize), { inner: item.scrollWidth, outer: item.clientWidth }] as const);
		expect(size).toBeGreaterThan(70);
		expect(box.inner).toBeLessThanOrEqual(box.outer);
		await noOverflow(page, 'minuteur');
	});
}

test('le dessin se décrit avec des mots, sur la fiche et pendant la séance', async ({ page }) => {
	await restore(page);
	await page.goto('/exercices/squat');
	await page.getByText('Décrire le dessin').click();
	await expect(page.getByText(/Elle est debout\./)).toBeVisible();
	await expect(page.getByText(/Le bassin descend d’environ \d+ centimètres\./)).toBeVisible();
	await page.goto('/perso/force');
	await button(page, 'Commencer').click();
	await page.getByText('Décrire le dessin').click();
	await expect(page.getByText('Au départ', { exact: true })).toBeVisible();
});
