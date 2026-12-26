import { onMount } from 'svelte';
import { afterNavigate, beforeNavigate, goto } from '$app/navigation';
import { pathTo } from './path.ts';
import { isReturn, visit } from './stack.ts';

/**
 * Bouton retour géré par l'application. Chaque écran de `stack` a sa propre entrée dans l'historique,
 * au-dessus d'une « garde » : pendant le geste de retour, le téléphone montre l'image de l'entrée d'en
 * dessous, qui doit être l'écran où l'on arrive. Un volet ouvert, ou un écran qui gère lui-même le
 * retour, a donc aussi la sienne, posée sur l'écran qui reste affiché. L'application décide ensuite : fermer un volet,
 * reculer d'un écran, ou proposer de quitter.
 */
type Action = () => unknown;
/** `'quitter'` : rien au-dessus de cet écran, même si ce n'est pas l'accueil. */
type Handler = () => Action | 'quitter' | undefined;

const KEY = 'ecrans';
/** Lu dès maintenant : SvelteKit réécrit `history.state` avant de montrer le premier écran. */
const reloaded = typeof history.state?.shell === 'number' ? (history.state.shell as number) : 0;
let stack = $state.raw<readonly string[]>([]);
/** Défilement de chaque écran quitté. */
let tops: Record<string, number> = {};
let leaving = $state(false);
/** Place de l'écran affiché dans l'historique. 0 : la garde, ou rien n'est encore posé. */
let depth = 0;
let guarded = false;
let instant = false;
/** Déplacement demandé par l'application, à ne pas prendre pour un retour de la personne. */
let travel: { to: number; done: Promise<void>; end: () => void } | undefined;
let timer = 0;
let reopening: string | undefined;
const handlers: Handler[] = [];

const local = (url: URL) => url.pathname.slice(__BASE__.length) || '/';
const mark = () => guarded && history.replaceState({ ...history.state, shell: depth }, '');
/** Ajoute des entrées sous l'écran suivant, avec l'image de l'écran actuel. */
const push = (to: number) => {
	while (depth < to) history.pushState({ ...history.state, shell: ++depth }, '');
};
function move(to: number): Promise<void> {
	if (to === depth) return Promise.resolve();
	let end = () => {};
	const done = new Promise<void>((resolve) => (end = resolve));
	const mine = { to, done, end };
	travel = mine;
	history.go(to - depth);
	// Un navigateur qui refuse le déplacement ne doit pas bloquer l'application.
	setTimeout(() => {
		if (travel === mine) travel = undefined;
		end();
	}, 500);
	return done;
}
const save = () => {
	try {
		sessionStorage.setItem(KEY, JSON.stringify({ stack, tops }));
	} catch {
		// Stockage bloqué : après un rechargement, le retour mène à la liste ou à l'accueil.
	}
};
const restore = (path: string) => {
	try {
		const saved = JSON.parse(sessionStorage.getItem(KEY) ?? '') as { stack: string[]; tops: typeof tops };
		if (saved.stack.at(-1) !== path) return false;
		({ stack, tops } = saved);
		return true;
	} catch {
		return false;
	}
};

/** Comme un appui à côté du volet : chaque volet garde son mot à dire. */
export function dismiss(dialog: HTMLDialogElement) {
	if (dialog.dispatchEvent(new Event('cancel', { cancelable: true }))) dialog.close();
}

/** Ce que fait un retour : une action qui garde l'écran, l'écran où aller, ou rien au-dessus. */
function resolve(target = stack.at(-2)): Action | string | undefined {
	const dialog = [...document.querySelectorAll<HTMLDialogElement>('dialog[open]')].at(-1);
	if (dialog) return () => dismiss(dialog);
	const own = handlers.at(-1)?.();
	if (own) return own === 'quitter' ? undefined : own;
	return target;
}

/** Remet l'écran à sa hauteur, en attendant au besoin que son contenu arrive. */
function scrollBack(top: number) {
	const reach = () => {
		scrollTo(0, top);
		return Math.abs(scrollY - top) < 2;
	};
	if (reach()) return;
	const observer = new ResizeObserver(() => reach() && stop());
	const stop = () => {
		observer.disconnect();
		removeEventListener('pointerdown', stop);
	};
	observer.observe(document.body);
	// La personne a pris la main, ou la page est devenue plus courte.
	addEventListener('pointerdown', stop);
	setTimeout(stop, 1000);
}

/** Ouvre une adresse, une fois l'historique redescendu à sa place. */
async function open(url: string, path: string) {
	await travel?.done;
	const next = visit(stack, path).length;
	if (guarded && next < depth) await move(next);
	await goto(url, { replace: true });
}
/** Ouvre un écran. L'historique du navigateur suit la pile des écrans, jamais l'ordre des visites. */
export const go = (path: Parameters<typeof pathTo>[0]) => open(pathTo(path), path.split(/[?#]/)[0]!);

export const shell = {
	/** Un appui de plus sur « retour » quitte l'application. */
	get leaving() {
		return leaving;
	},
	/** Il y a un écran au-dessus de celui-ci. */
	get deep() {
		return stack.length > 1;
	},
	back: () => {
		const action = resolve();
		return typeof action === 'string' ? go(action as '/') : action?.();
	},
	/** Vrai si l'écran demandé est déjà ouvert plus haut. */
	returnsTo: (url: URL) => isReturn(stack, local(url)),
	/** Le geste du téléphone a déjà animé ce retour. */
	get instant() {
		return instant;
	}
};

/** Ce que fait le bouton retour sur cet écran, avant la règle générale. */
export function onBack(handler: Handler) {
	onMount(() => {
		handlers.push(handler);
		return () => void handlers.splice(handlers.indexOf(handler), 1);
	});
}

/**
 * Recharge toute l'application sur un écran. On se place d'abord sur la garde : laissée dessous, elle
 * appartiendrait à l'ancien chargement, et le bouton retour rouvrirait la page quittée.
 */
export function reopen(path: Parameters<typeof pathTo>[0]) {
	if (!guarded) return location.replace(pathTo(path));
	reopening = pathTo(path);
	void Promise.resolve(travel?.done).then(() => history.go(-depth));
}

/** À appeler une fois, dans la mise en page commune. */
export function manageBack() {
	beforeNavigate(({ to, willUnload, cancel }) => {
		const path = stack.at(-1);
		if (path) tops[path] = scrollY;
		if (!to || willUnload || !guarded) return;
		const aim = local(to.url);
		const next = visit(stack, aim).length;
		// Un lien vers un écran plus haut : l'historique redescend d'abord, puis l'écran s'ouvre.
		if (travel || next < depth) {
			cancel();
			void open(to.url.href, aim);
		} else push(next);
	});
	afterNavigate(({ type, to }) => {
		if (!to) return;
		const path = local(to.url);
		if (type === 'enter') {
			[depth, guarded] = [reloaded, reloaded > 0];
			if (!guarded || !restore(path)) stack = visit([], path);
		} else {
			const back = isReturn(stack, path);
			stack = visit(stack, path);
			if (back && !to.url.hash) scrollBack(tops[path] ?? 0);
		}
		mark();
		save();
	});
	onMount(() => {
		// Au premier geste : une entrée ajoutée sans geste serait ignorée par le bouton retour.
		const guard = () => {
			if (guarded) return;
			history.replaceState({ ...history.state, shell: 0 }, '');
			push(stack.length);
			guarded = true;
		};
		/** Une entrée de plus sur le même écran, tant qu'un retour doit y rester. */
		const cover = () => {
			if (guarded && !travel && depth === stack.length) push(depth + 1);
		};
		const touch = () => {
			guard();
			if (handlers.length > 0) cover();
		};
		const onToggle = (event: Event) => {
			if (event.target instanceof HTMLDialogElement && (event as ToggleEvent).newState === 'open') cover();
		};
		const onClose = () => {
			if (travel || handlers.length > 0 || depth <= stack.length || document.querySelector('dialog[open]')) return;
			void move(stack.length);
		};
		const stay = () => {
			if (!leaving) return;
			leaving = false;
			clearTimeout(timer);
			void move(stack.length);
		};
		const onPop = (event: PopStateEvent) => {
			const place = event.state?.shell;
			if (typeof place !== 'number') return;
			// SvelteKit ne voit rien : pour lui, l'écran n'a pas changé.
			event.stopImmediatePropagation();
			const from = depth;
			depth = place;
			if (reopening && place === 0) return location.replace(reopening);
			if (travel?.to === place) {
				const { end } = travel;
				travel = undefined;
				return end();
			}
			if (place > from) {
				// « Avancer » n'a rien à rouvrir. Depuis la garde, il annule la sortie.
				if (leaving) return stay();
				return void move(from);
			}
			// Deux retours rapprochés : la pile n'a pas encore suivi le premier, l'historique si.
			const action = resolve(stack[Math.min(place, stack.length - 1) - 1] ?? (stack.length > 1 ? stack[0] : undefined));
			if (typeof action === 'string') {
				// Seul ce retour-ci a déjà été animé par le téléphone.
				instant = event.hasUAVisualTransition;
				void go(action as '/').finally(() => (instant = false));
			} else if (action) {
				// Déjà sur l'entrée de cet écran : le volet se ferme, sans remonter.
				if (place >= stack.length && handlers.length === 0) action();
				else void move(from).then(action);
			} else {
				// On reste sur la garde : le prochain retour quitte vraiment l'application.
				leaving = true;
				if (place > 0) void move(0);
				timer = window.setTimeout(stay, 2500);
			}
		};
		const capture = { capture: true };
		addEventListener('popstate', onPop, capture);
		addEventListener('click', touch, capture);
		addEventListener('keydown', touch, capture);
		addEventListener('beforetoggle', onToggle, capture);
		addEventListener('close', onClose, capture);
		addEventListener('pointerdown', stay, capture);
		addEventListener('keydown', stay, capture);
		addEventListener('pagehide', save);
		return () => {
			clearTimeout(timer);
			removeEventListener('popstate', onPop, capture);
			removeEventListener('click', touch, capture);
			removeEventListener('keydown', touch, capture);
			removeEventListener('beforetoggle', onToggle, capture);
			removeEventListener('close', onClose, capture);
			removeEventListener('pointerdown', stay, capture);
			removeEventListener('keydown', stay, capture);
			removeEventListener('pagehide', save);
		};
	});
}
