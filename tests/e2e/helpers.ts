import { expect, type Page } from '@playwright/test';

export const heading = (page: Page) => page.getByRole('heading', { level: 1 });
export const next = (page: Page) => page.getByRole('button', { name: /^(C’est parti|Continuer|Terminer|Enregistrer)$/ }).click();
/** Rien ne défile de côté : ni la page, ni une zone à l'intérieur. */
export const noOverflow = async (page: Page, label: string) =>
	expect(
		await page.evaluate(() => {
			const root = document.documentElement;
			const zones = [...document.querySelectorAll('body *')].filter(
				(item) => item.scrollWidth > item.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(item).overflowX) && !item.matches('input, select')
			);
			return [
				...(root.scrollWidth > root.clientWidth ? [`page : ${root.scrollWidth} px au lieu de ${root.clientWidth}`] : []),
				...zones.map((item) => `${item.tagName} ${item.className}`)
			];
		}),
		label
	).toEqual([]);

/** Nombre d'exercices annoncé au-dessus de la liste, qui n'en affiche d'abord qu'une partie. */
export const counter = (page: Page) => page.getByRole('status').filter({ hasText: /^\d+ exercices?$/ });
export const announced = async (page: Page) => parseInt((await counter(page).textContent())!);
export const exercises = (n: number) => (n > 1 ? `${n} exercices` : `${n} exercice`);

/** Fait défiler la liste jusqu'au dernier exercice annoncé. */
export async function wholeList(page: Page) {
	const rows = page.getByRole('main').getByRole('listitem');
	await expect(async () => {
		await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
		expect(await rows.count()).toBe(await announced(page));
	}).toPass({ intervals: [50] });
}

/** Passe en affichage avancé, puis revient à la page donnée. */
export async function advanced(page: Page, path = '/') {
	await page.goto('/profil');
	await page.getByText('Avancé', { exact: true }).click();
	await expect(page.getByText('Tout : les 26 semaines')).toBeVisible();
	await page.goto(path);
}

interface Options {
	name?: string;
	age?: number;
	/** Questions préalables dont la réponse est oui. */
	yes?: string[];
	conditions?: string[];
	/** Aide pour se déplacer : « Canne », « Fauteuil roulant »… */
	aid?: string;
	/** « Un seul bras valide », « Amputation d’une jambe »… */
	limbs?: string[];
	details?: [question: RegExp, answer: 'Oui' | 'Non'][];
	cleared?: boolean;
	equipment?: string[];
	/** Contrôle supplémentaire sur chaque écran. */
	onScreen?: (title: string) => Promise<void>;
}
/** Remplit tout le questionnaire, écran par écran. */
export async function build(page: Page, options: Options = {}) {
	const age = options.age ?? 30;
	// Une vingtaine d'écrans à passer : sans animation. Le mouvement est testé dans motion.test.ts.
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await expect(heading(page)).toHaveText('Avant de commencer');
	await next(page);
	await page.getByLabel('Prénom ou surnom').fill(options.name ?? 'Sam');
	await next(page);
	await page.getByLabel('Mois').selectOption('01');
	// Né en janvier : l'âge est atteint à partir de février.
	const now = new Date();
	const year = now.getFullYear() - age - (now.getMonth() === 0 ? 1 : 0);
	await page.getByLabel('Année').fill(String(year));
	await next(page);
	for (let i = 0; i < 40; i++) {
		const title = (await heading(page).textContent())!;
		await noOverflow(page, title);
		await options.onScreen?.(title);
		if (title === 'Ton profil est prêt') break;
		if (title.startsWith('Quelle silhouette')) await page.getByText('Femme').click();
		else if (title.startsWith('Quelle est ta morphologie')) await page.getByText('Intermédiaire').click();
		else if (title === 'Tes proportions') {
			for (const group of await page.getByRole('group').all()) await group.getByText(/Moyen/).click();
		} else if (title.includes('niveau')) await page.getByText('Débutant').click();
		else if (title.includes('objectif')) await page.getByText('Remise en forme').click();
		else if (title.startsWith('Combien de temps')) {
			await page.getByRole('radio', { name: '3', exact: true }).check({ force: true });
			await page.getByText('30 min').click();
		} else if (title.startsWith('Où')) await page.getByText('Maison').click();
		else if (title.startsWith('Quel matériel')) {
			for (const item of options.equipment ?? []) await page.getByText(item, { exact: true }).click();
		}
		else if (title.startsWith('Utilises-tu une aide')) await page.getByText(options.aid ?? 'Aucune aide', { exact: true }).click();
		else if (title.startsWith('As-tu un bras, une jambe')) {
			for (const item of options.limbs ?? []) await page.getByRole('checkbox', { name: item, exact: true }).check({ force: true });
		} else if (title.startsWith('As-tu une articulation') || title.includes('ces situations')) {
			for (const item of options.conditions ?? []) {
				const box = page.getByRole('checkbox', { name: item, exact: true });
				if (await box.count()) await box.check({ force: true });
			}
		} else if (title.includes('accord d’un médecin')) {
			if (options.cleared) await page.getByText('J’ai l’accord').click();
		} else if (await page.getByRole('button', { name: 'Non', exact: true }).count()) {
			const detail = options.details?.find(([question]) => question.test(title))?.[1];
			const answer = detail ?? (options.yes?.some((part) => title.includes(part)) ? 'Oui' : 'Non');
			await page.getByRole('button', { name: answer, exact: true }).click();
			await expect(heading(page)).not.toHaveText(title);
			continue;
		}
		await next(page);
		await expect(heading(page)).not.toHaveText(title);
	}
	await expect(heading(page)).toHaveText('Ton profil est prêt');
	await next(page);
	await expect(heading(page)).toHaveText(/^Salut /);
	if (!options.onScreen) await page.emulateMedia({ reducedMotion: null });
}
