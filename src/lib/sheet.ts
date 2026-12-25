import { dismiss } from './shell.svelte.ts';

/** Un volet suit le doigt vers le bas, et se ferme si on le tire assez loin ou assez vite. */
export function dragSheets(): () => void {
	let sheet: HTMLDialogElement | null = null;
	let [from, at, since] = [0, 0, 0];
	const start = (event: TouchEvent) => {
		const target = event.target as Element;
		sheet = event.touches.length === 1 && !target.closest('input, select') ? target.closest<HTMLDialogElement>('dialog.sheet[open]') : null;
		// Une liste déjà défilée remonte d'abord.
		if (sheet && sheet.scrollTop > 0) sheet = null;
		from = at = event.touches[0]!.clientY;
		since = event.timeStamp;
	};
	const move = (event: TouchEvent) => {
		if (!sheet) return;
		at = event.touches[0]!.clientY;
		if (sheet.scrollTop > 0) from = at;
		sheet.style.transition = 'none';
		sheet.style.translate = `0 ${Math.max(0, at - from)}px`;
	};
	const end = (event: TouchEvent) => {
		if (!sheet) return;
		const down = at - from;
		const quick = down > 40 && down / (event.timeStamp - since) > 0.6;
		sheet.style.transition = '';
		// Le navigateur doit voir la position du doigt avant celle d'arrivée.
		void sheet.offsetHeight;
		sheet.style.translate = '';
		if (event.type === 'touchend' && (quick || down > sheet.offsetHeight / 3)) dismiss(sheet);
		sheet = null;
	};
	const options = { passive: true };
	addEventListener('touchstart', start, options);
	addEventListener('touchmove', move, options);
	addEventListener('touchend', end, options);
	addEventListener('touchcancel', end, options);
	return () => {
		removeEventListener('touchstart', start);
		removeEventListener('touchmove', move);
		removeEventListener('touchend', end);
		removeEventListener('touchcancel', end);
	};
}
