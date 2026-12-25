import type { OnNavigate } from '$app/navigation';

/** Sens du changement de page. Les animations sont dans `app.css`, sous `html[data-move]`. */
export type Move = 'left' | 'right' | 'forward' | 'back' | 'open' | 'close';

/** Dans l'ordre de la barre du bas. */
const TABS = ['/', '/programme', '/exercices', '/progres', '/profil'];
/** Pages plein écran, sans la barre du bas. */
const FULL = ['/seance', '/questionnaire'];
/** Ce qui grandit de la liste vers le détail, marqué par `data-morph` des deux côtés. */
const MORPHS: Record<string, string> = { '/exercices/[id]': 'morph-image', '/programme/[id]': 'morph-card', '/yoga/[id]': 'morph-card' };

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

/** Anime le passage d'une page à l'autre, si le téléphone le permet et si la personne ne l'a pas refusé. */
export function transition(navigation: OnNavigate): Promise<void> | undefined {
	const { from, to } = navigation;
	last.route = from?.route.id;
	if (!from || !to || from.url.pathname === to.url.pathname) return;
	if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
	// Le geste « retour » du téléphone a déjà sa propre animation.
	if (navigation.type === 'popstate' && navigation.event.hasUAVisualTransition) return;
	// Page encore vide, au premier lancement : rien à animer.
	if (!document.querySelector('h1')) return;

	const root = document.documentElement;
	const back = navigation.type === 'popstate' && navigation.delta < 0;
	const move = moveOf(from.route.id ?? '', to.route.id ?? '', back);
	const detail = move === 'back' ? from : to;
	const name = MORPHS[detail.route.id ?? ''];
	const key = detail.params?.id;
	const mark = () => {
		const item = name && key ? inView(key) : undefined;
		if (item) item.style.viewTransitionName = name!;
		return item;
	};

	return new Promise((resolve) => {
		root.dataset.move = move;
		const before = mark();
		let after: HTMLElement | undefined;
		const mine = document.startViewTransition(async () => {
			if (before) before.style.viewTransitionName = '';
			resolve();
			await navigation.complete.catch(() => {});
			for (const task of early) task();
			after = before && mark();
		});
		running = mine;
		// Interrompue par une autre navigation : sans conséquence.
		mine.ready.catch(() => {});
		void mine.finished.finally(() => {
			if (after) after.style.viewTransitionName = '';
			if (running !== mine) return;
			running = undefined;
			delete root.dataset.move;
		});
	});
}

/**
 * Lien « retour » : si on vient de cette page, on y revient vraiment, à la même hauteur de défilement.
 * Sinon, le lien s'ouvre normalement.
 */
export function goBack(event: MouseEvent & { currentTarget: HTMLAnchorElement }): void {
	if (event.ctrlKey || event.metaKey || event.shiftKey || !('navigation' in window)) return;
	const { currentEntry } = window.navigation;
	const previous = currentEntry && window.navigation.entries()[currentEntry.index - 1]?.url;
	if (!previous || new URL(previous).pathname !== event.currentTarget.pathname) return;
	event.preventDefault();
	history.back();
}
