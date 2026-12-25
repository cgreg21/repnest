import { daysBetween } from './dates.ts';
import type { Day } from './types.ts';

const EVERY = 30;
const LATER = 7;
/** Rappel de sauvegarde : un mois après la dernière, seulement s'il y a du nouveau à garder. */
export function backupDue(
	active: ReadonlySet<Day>,
	today: Day,
	{ last, later }: { last?: Day; later?: Day }
): boolean {
	const fresh = [...active].filter((day) => !last || day > last).sort();
	if (fresh.length === 0 || (later && daysBetween(later, today) < LATER)) return false;
	return daysBetween(last || fresh[0]!, today) >= EVERY;
}
