import { onMount } from 'svelte';
import { afterNavigate, beforeNavigate, goto } from '$app/navigation';
import { pathTo } from './path.ts';
import { isReturn, visit } from './stack.ts';

/**
 * Bouton retour géré par l'application. Le navigateur ne garde que deux entrées : une « garde », et
 * l'écran affiché, remplacé à chaque changement. Un retour arrive sur la garde ; on revient aussitôt
 * sur l'écran, puis l'application ferme un volet, recule d'un écran, ou propose de quitter.
 */
type Action = () => unknown;
/** `'quitter'` : rien au-dessus de cet écran, même si ce n'est pas l'accueil. */
type Handler = () => Action | 'quitter' | undefined;

const KEY = 'ecrans';
/** Lu dès maintenant : SvelteKit réécrit `history.state` avant de montrer le premier écran. */
const reloaded = history.state?.shell === 'ecran';
let stack = $state.raw<readonly string[]>([]);
/** Défilement de chaque écran quitté. */
let tops: Record<string, number> = {};
let leaving = $state(false);
/** La garde est en place sous l'écran affiché. */
let guarded = false;
let instant = false;
let pending: Action | undefined;
let timer = 0;
let reopening: string | undefined;
const handlers: Handler[] = [];

const local = (url: URL) => url.pathname.slice(__BASE__.length) || '/';
const mark = () => guarded && history.replaceState({ ...history.state, shell: 'ecran' }, '');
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

function resolve(): Action | undefined {
	const dialog = [...document.querySelectorAll<HTMLDialogElement>('dialog[open]')].at(-1);
	if (dialog) return () => dismiss(dialog);
	const own = handlers.at(-1)?.();
	if (own) return own === 'quitter' ? undefined : own;
	const before = stack.at(-2);
	return before === undefined ? undefined : () => go(before as '/');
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

/** Ouvre un écran. Rien ne s'ajoute à l'historique du navigateur. */
export const go = (path: Parameters<typeof pathTo>[0]) => goto(pathTo(path), { replace: true });

export const shell = {
	/** Un appui de plus sur « retour » quitte l'application. */
	get leaving() {
		return leaving;
	},
	/** Il y a un écran au-dessus de celui-ci. */
	get deep() {
		return stack.length > 1;
	},
	back: () => resolve()?.(),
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
	history.back();
}

/** À appeler une fois, dans la mise en page commune. */
export function manageBack() {
	beforeNavigate(() => {
		const path = stack.at(-1);
		if (path) tops[path] = scrollY;
	});
	afterNavigate(({ type, to }) => {
		if (!to) return;
		const path = local(to.url);
		if (type === 'enter') {
			guarded = reloaded;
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
			const { state } = history;
			history.replaceState({ ...state, shell: 'garde' }, '');
			history.pushState({ ...state, shell: 'ecran' }, '');
			guarded = true;
		};
		const stay = () => {
			if (!leaving) return;
			leaving = false;
			clearTimeout(timer);
			history.forward();
		};
		const onPop = (event: PopStateEvent) => {
			const place = event.state?.shell;
			if (place !== 'garde' && place !== 'ecran') return;
			// SvelteKit ne voit rien : pour lui, l'écran n'a pas changé.
			event.stopImmediatePropagation();
			if (place === 'ecran') {
				const action = pending;
				pending = undefined;
				// Seul ce retour-ci a déjà été animé par le téléphone, qu'il change d'écran ou non.
				void Promise.resolve(action?.()).finally(() => (instant = false));
				return;
			}
			if (reopening) return location.replace(reopening);
			const action = resolve();
			if (action) {
				instant = event.hasUAVisualTransition;
				pending = action;
				history.forward();
			} else {
				// On reste sur la garde : le prochain retour quitte vraiment l'application.
				leaving = true;
				timer = window.setTimeout(stay, 2500);
			}
		};
		const capture = { capture: true };
		addEventListener('popstate', onPop, capture);
		addEventListener('click', guard, capture);
		addEventListener('keydown', guard, capture);
		addEventListener('pointerdown', stay, capture);
		addEventListener('keydown', stay, capture);
		addEventListener('pagehide', save);
		return () => {
			clearTimeout(timer);
			removeEventListener('popstate', onPop, capture);
			removeEventListener('click', guard, capture);
			removeEventListener('keydown', guard, capture);
			removeEventListener('pointerdown', stay, capture);
			removeEventListener('keydown', stay, capture);
			removeEventListener('pagehide', save);
		};
	});
}
