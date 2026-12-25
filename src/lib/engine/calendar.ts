import type { Session } from './program-types.ts';
import type { Day } from './types.ts';

export interface CalendarOptions {
	/** « 18:00 », heure de l'agenda, sans fuseau : elle suit la personne en voyage. */
	time: string;
	/** Minutes avant la séance, ou aucun rappel. */
	reminder?: number;
	/** Titre des séances. Rien de personnel : un agenda est souvent copié en ligne. */
	title: string;
	/** Millisecondes. */
	now: number;
}

const compact = (value: string) => value.replaceAll(/[-:]/g, '');
const escape = (text: string) => text.replaceAll(/[\\;,]/g, '\\$&').replaceAll('\n', '\\n');
/** Une ligne fait au plus 75 octets ; la suite commence par une espace. */
function fold(line: string): string {
	const encoder = new TextEncoder();
	const lines: string[] = [];
	let part = '';
	let size = 0;
	for (const char of line) {
		const bytes = encoder.encode(char).length;
		if (size + bytes > 75) {
			lines.push(part);
			part = ' ';
			size = 1;
		}
		part += char;
		size += bytes;
	}
	return [...lines, part].join('\r\n');
}

/** Séances à venir, entre aujourd'hui et `until` compris. */
export const upcomingSessions = (sessions: readonly Session[], today: Day, until?: Day) =>
	sessions.filter((item) => !item.done && item.date >= today && (!until || item.date <= until));

/** Fichier d'agenda (RFC 5545). Le même identifiant revient à chaque export, pour mettre à jour au lieu de doubler. */
export function toCalendar(sessions: readonly Session[], { time, reminder, title, now }: CalendarOptions): string {
	const stamp = `${compact(new Date(now).toISOString().slice(0, 19))}Z`;
	const events = sessions.flatMap((session) => [
		'BEGIN:VEVENT',
		`UID:${session.programId}-${session.id}@repnest`,
		`DTSTAMP:${stamp}`,
		`SEQUENCE:${Math.floor(now / 1000) % 2_000_000_000}`,
		`DTSTART:${compact(session.date)}T${compact(time)}00`,
		`DURATION:PT${session.minutes}M`,
		`SUMMARY:${escape(title)}`,
		...(reminder === undefined
			? []
			: ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${escape(title)}`, `TRIGGER:-PT${reminder}M`, 'END:VALARM']),
		'END:VEVENT'
	]);
	return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//RepNest//Seances//FR', 'CALSCALE:GREGORIAN', ...events, 'END:VCALENDAR', '']
		.map(fold)
		.join('\r\n');
}
