import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { advanced, build, heading, noOverflow } from './helpers.ts';

test('en fauteuil : questions adaptées, exercices assis et silhouette dans un fauteuil', async ({ page }) => {
	// Le téléphone le plus étroit : rien ne doit défiler de côté.
	await page.setViewportSize({ width: 320, height: 640 });
	const seen: string[] = [];
	await page.goto('/');
	await build(page, {
		age: 70,
		aid: 'Fauteuil roulant',
		details: [[/bouger tes jambes/, 'Non'], [/moelle épinière/, 'Non']],
		onScreen: async (title) => {
			seen.push(title);
		}
	});
	expect(seen).toContain('Peux-tu bouger tes jambes ?');
	expect(seen).not.toContain('Peux-tu tenir debout avec un appui solide ?');
	expect(seen.filter((title) => /tomb|chute/i.test(title))).toEqual([]);

	await advanced(page, '/exercices');
	const list = page.getByRole('main').getByRole('list');
	await expect(list).toContainText('Pédalage des bras, assis');
	await expect(list).not.toContainText('Squat au poids du corps');
	await expect(list).not.toContainText('Marche avec');

	// Le programme ne contient que des exercices faisables depuis le fauteuil.
	await page.goto('/programme');
	await page.getByRole('button', { name: 'Créer mon programme' }).click();
	await expect(page.getByText('Semaine 1 sur 26')).toBeVisible();
	await page.goto('/programme/w1s1');
	await expect(page.getByRole('heading', { name: 'Bilan', exact: true })).toBeVisible();
	await expect(page.getByText('Le plus de répétitions en').first()).toBeVisible();
	await noOverflow(page, 'bilan en fauteuil');
	await page.goto('/programme/w3s1');
	const names = page.getByRole('main').getByRole('listitem');
	await expect(names.filter({ hasText: /assis|fauteuil|omoplates/i }).first()).toBeVisible();
	await expect(names.filter({ hasText: /Squat|Fente|Planche|Pompe|Marche/ })).toHaveCount(0);
	await noOverflow(page, 'séance en fauteuil');

	await page.goto('/exercices/chat-vache-assis');
	await expect(heading(page)).toHaveText('Chat-vache assis');
	await expect(page.getByText('Ton fauteuil, freins serrés')).toBeVisible();
	await noOverflow(page, 'fiche en fauteuil');
	const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
	expect(violations.map((item) => item.id)).toEqual([]);

	await page.goto('/exercices/squat');
	await expect(page.getByText(/assis/i).first()).toBeVisible();
});

test('un seul bras : questions, exercices et dessins adaptés', async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 640 });
	const seen: string[] = [];
	await page.goto('/');
	await build(page, {
		limbs: ['Un seul bras valide'],
		equipment: ['Haltères'],
		onScreen: async (title) => {
			seen.push(title);
		}
	});
	expect(seen).toContain('As-tu un bras, une jambe ou un côté qui ne sert pas ?');
	expect(seen).not.toContain('Marches-tu avec une prothèse de jambe ?');

	await advanced(page, '/exercices');
	const list = page.getByRole('main').getByRole('list');
	await expect(list).toContainText('Flexion des bras aux haltères');
	await expect(list).not.toContainText('Pompe contre un mur');
	await page.goto('/exercices/curl-halteres');
	await expect(page.getByText(/avec ton bras valide/)).toBeVisible();
	await expect(page.locator('svg .faint').first()).toBeAttached();
	await noOverflow(page, 'fiche, un bras');
	await page.goto('/exercices/pompe');
	await expect(page.getByText('Cet exercice demande deux mains').first()).toBeVisible();
});

test('hémiplégie : la prothèse n’est pas demandée, l’accord d’un médecin oui', async ({ page }) => {
	const seen: string[] = [];
	await page.goto('/');
	await build(page, {
		limbs: ['Un côté faible ou paralysé (hémiplégie)'],
		details: [[/tenir debout avec un appui/, 'Oui'], [/main faible/, 'Non']],
		cleared: true,
		onScreen: async (title) => {
			seen.push(title);
		}
	});
	expect(seen).toEqual(expect.arrayContaining(['Peux-tu tenir debout avec un appui solide ?', 'Il te faut l’accord d’un médecin']));
	await page.goto('/exercices/bras-joints-leves');
	await expect(heading(page)).toHaveText('Bras joints levés, assis');
	await expect(page.getByText('Cet exercice n’est pas pour toi')).toHaveCount(0);
});

test('une seule aide à la fois, et revenir à « Aucune aide » retire ses questions', async ({ page }) => {
	const seen: string[] = [];
	await page.goto('/');
	await build(page, {
		aid: 'Béquilles',
		details: [[/poids sur tes deux jambes/, 'Oui']],
		onScreen: async (title) => {
			seen.push(title);
			if (!title.startsWith('Utilises-tu une aide')) return;
			await expect(page.getByRole('radio', { name: 'Aucune aide' })).toBeChecked();
			await page.getByText('Canne', { exact: true }).click();
			await page.getByText('Béquilles', { exact: true }).click();
			await expect(page.getByRole('radio', { checked: true })).toHaveCount(1);
		}
	});
	expect(seen).toContain('Peux-tu poser du poids sur tes deux jambes ?');
	await page.goto('/exercices/marche-bequilles');
	await expect(heading(page)).toHaveText(/béquilles/i);
});

test('les filtres Yoga, Assis et Mobilité', async ({ page }) => {
	await page.goto('/');
	await build(page);
	await page.goto('/exercices');
	const list = page.getByRole('main').getByRole('listitem');
	await expect(list.first()).toBeVisible();
	await page.getByText('Filtres', { exact: true }).click();
	await page.getByText('Yoga', { exact: true }).click();
	await expect(list.filter({ hasText: 'Guerrier' }).first()).toBeVisible();
	await expect(list.filter({ hasText: 'Pompe' })).toHaveCount(0);
	await page.getByText('Tous', { exact: true }).click();
	await page.getByRole('button', { name: 'Assis', exact: true }).click();
	await expect(list.filter({ hasText: 'Chat-vache assis' })).toHaveCount(1);
	await expect(list.filter({ hasText: 'Guerrier' })).toHaveCount(0);
	await page.getByRole('button', { name: 'Assis', exact: true }).click();
	await page.getByRole('button', { name: 'Mobilité', exact: true }).click();
	await expect(list.first()).toBeVisible();
	await noOverflow(page, 'liste');
});
