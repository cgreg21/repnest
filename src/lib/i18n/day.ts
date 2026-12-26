import type { Day } from '../engine/types.ts';
import { i18n } from './index.svelte.ts';

const STYLES = {
	long: { weekday: 'long', day: 'numeric', month: 'long' },
	short: { weekday: 'short', day: 'numeric', month: 'short' },
	day: { day: 'numeric', month: 'short' },
	month: { month: 'short' }
} as const satisfies Record<string, Intl.DateTimeFormatOptions>;
type Style = keyof typeof STYLES;

/** Créer un formateur coûte cher : un seul par langue et par style. */
const made = new Map<string, Intl.DateTimeFormat>();
function formatter(style: Style): Intl.DateTimeFormat {
	const key = `${i18n.region} ${style}`;
	let found = made.get(key);
	if (!found) made.set(key, (found = new Intl.DateTimeFormat(i18n.region, { ...STYLES[style], timeZone: 'UTC' })));
	return found;
}
/** Le jour est déjà local : on l'affiche tel quel, sans décalage de fuseau. */
export const formatDay = (day: Day, style: Style = 'long') => formatter(style).format(Date.parse(`${day}T00:00:00Z`));
