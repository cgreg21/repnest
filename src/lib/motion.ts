import type { OnNavigate } from '$app/navigation';
import { FULL, TABS } from './stack.ts';

/** Sens du changement de page. Les animations sont dans `app.css`, sous `html[data-move]`. */
export type Move = 'left' | 'right' | 'forward' | 'back' | 'open' | 'close';

/** Ce qui se transforme d'un écran à l'autre, marqué par `data-morph` des deux côtés. */
const MORPHS: Record<string, string> = {
	'/exercices/[id]': 'morph-image', '/seance': 'morph-image',
	'/programme/[id]': 'morph-card', '/yoga/[id]': 'morph-card', '/perso/[id]': 'morph-card', '/accessoires/[id]': 'morph-card',
	'/mini': 'morph-title', '/yoga': 'morph-title', '/perso': 'morph-title', '/accessoires': 'morph-title'
};
/** Exercice en cours dans la séance ouverte. Fourni par `run.svelte.ts`, qui dépend déjà de ce fichier par les écrans. */
export const playing: { id?: () => string | undefined } = {};

/** D'une page à l'autre, par leurs identifiants de route : l'adresse peut commencer par un sous-dossier. */
export function moveOf(from: string, to: string, back = false): Move {
	if (FULL.includes(to)) return 'open';
	if (FULL.includes(from)) return 'close';
	const [a, b] = [TABS.indexOf(from), TABS.indexOf(to)];
	if (a >= 0 && b >= 0) return b > a ? 'right' : 'left';
	return back || from.startsWith(`${to}/`) ? 'back' : 'forward';
}

/** Page quittée en dernier, pour retrouver une liste comme on l'a laissée. */
export const last: { route?: string | null } = {};

const inView = (key: string) =>
	[...document.querySelectorAll<HTMLElement>(`[data-morph="${CSS.escape(key)}"]`)].find((item) => {
		const { top, bottom, height } = item.getBoundingClientRect();
		return height > 0 && bottom > 0 && top < innerHeight;
	});

let running: ViewTransition | undefined;
/** Fin de l'animation en cours, s'il y en a une. Les dessins qui peuvent attendre attendent. */
export const settled = (): Promise<unknown> | undefined => running?.finished.catch(() => {});

const early: (() => void)[] = [];
/** À faire avant la première image d'une nouvelle page, pour ne plus rien calculer pendant l'animation. */
export const beforeShow = (task: () => void) => void early.push(task);

/**
 * Anime le passage d'une page à l'autre, si le téléphone le permet et si la personne ne l'a pas refusé.
 * `returns` : on revient à un écran déjà ouvert. `instant` : le geste du téléphone l'a déjà animé.
 */
export function transition(navigation: OnNavigate, returns: boolean, instant: boolean): Promise<void> | undefined {
	const { from, to } = navigation;
	last.route = from?.route.id;
	if (!from || !to || from.url.pathname === to.url.pathname) return;
	const move = moveOf(from.route.id ?? '', to.route.id ?? '', returns);
	const root = document.documentElement;
	/** Une page a déjà été changée : l'arrivée en cascade est réservée à l'ouverture. */
	const arrive = () => (root.dataset.arrive = '');
	if (instant || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return void arrive();
	// Page encore vide, au premier lancement : rien à animer.
	if (!document.querySelector('h1')) return;

	const [detail, other] = move === 'back' || move === 'close' ? [from, to] : [to, from];
	const route = detail.route.id ?? '';
	const name = MORPHS[route];
	const home = other.route.id === '/';
	// L'accueil montre les titres de ses pages, mais aucune vignette d'exercice.
	const key = detail.params?.id ?? (route === '/seance' ? (home ? undefined : playing.id?.()) : home ? route : undefined);
	const mark = () => {
		const item = name && key ? inView(key) : undefined;
		if (item) item.style.viewTransitionName = name!;
		return item;
	};

	return new Promise((resolve) => {
		root.dataset.move = move;
		const before = mark();
		root.toggleAttribute('data-morphs', before !== undefined);
		let after: HTMLElement | undefined;
		const mine = document.startViewTransition(async () => {
			if (before) before.style.viewTransitionName = '';
			arrive();
			resolve();
			await navigation.complete.catch(() => {});
			for (const task of early) task();
			after = before && mark();
			// La séance relit d'abord ce qui est enregistré : un instant de plus.
			for (let i = 0; before && !after && i < 5; i++) {
				await new Promise((next) => setTimeout(next));
				after = mark();
			}
		});
		running = mine;
		// Interrompue par une autre navigation : sans conséquence.
		mine.ready.catch(() => {});
		void mine.finished.finally(() => {
			if (after) after.style.viewTransitionName = '';
			if (running !== mine) return;
			running = undefined;
			delete root.dataset.move;
			delete root.dataset.morphs;
		});
	});
}
