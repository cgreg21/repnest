import { findExercise } from '../../src/lib/data/catalog.ts';
import type { Backup } from '../../src/lib/engine/backup.ts';
import { addDays, daysBetween } from '../../src/lib/engine/dates.ts';
import type { Log } from '../../src/lib/engine/program-types.ts';
import { random } from '../unit/people.ts';
import { generate, profileOf } from '../unit/program.ts';

/** Seize semaines d'entraînement plausibles, jusqu'à hier, pour une personne inventée. */
export function history(today: string, display: 'simple' | 'avance' = 'avance'): Backup {
	const r = random(7);
	const profile = profileOf({ sex: 'femme', level: 2, minutes: 45, equipment: ['halteres', 'elastiques'] });
	profile.health.answeredOn = today;
	const start = addDays(today, -7 * 15 - 2);
	const built = generate({ ...profile, health: { ...profile.health, answeredOn: start } }, 5, start)!;
	const logs: Log[] = [];
	const sessions = built.sessions.map((session) => {
		// Une séance sur sept a sauté, sauf les bilans, et une semaine de vacances.
		if (session.date >= today || (r.next() < 0.14 && session.tests.length === 0) || session.week === 9) return session;
		const age = daysBetween(start, session.date);
		for (const [items, test] of [[session.tests, true], [session.main, false]] as const) {
			for (const item of items) {
				const exercise = findExercise(item.exerciseId)!;
				const loaded = !test && exercise.equipment.includes('halteres') && item.unit === 'reps';
				const [low, high] = item.most && item.unit === 'secondes' && item.amount[0] !== item.amount[1] ? [30, 50] : item.most ? [10, 16] : item.amount;
				const amount = Math.round(low + (high - low) * Math.min(1, age / 110 + r.next() * 0.25));
				logs.push({
					id: logs.length + 1, profileId: profile.id, programId: session.programId, sessionId: session.id, exerciseId: item.exerciseId,
					date: session.date, rating: 'bien', unit: item.most && item.amount[0] === item.amount[1] ? 'reps' : item.unit,
					sets: Array.from({ length: item.sets }, () => ({ amount, ...(loaded ? { load: 6 + 2 * Math.floor(age / 21) } : {}) })),
					...(test ? { test: true as const } : {})
				});
			}
		}
		return { ...session, done: { date: session.date, rating: 'bien' as const, minutes: 38 + Math.floor(r.next() * 10) } };
	});
	const minis = [2, 5, 11, 16, 24, 30, 47].map((days, i) => ({
		id: i + 1, profileId: profile.id, date: addDays(today, -days), place: 'travail' as const, minutes: 5, exerciseIds: ['squat', 'pompe-mur'].filter((id) => findExercise(id))
	}));
	return {
		app: 'repnest', version: 2, date: today, settings: [{ key: 'display', value: display }, { key: 'theme', value: 'dark' }, { key: 'activeProfile', value: profile.id }],
		profiles: [profile], programs: [built.program], sessions, logs, minis, runs: [],
		customs: [{ id: 'force', profileId: profile.id, name: 'Force 1', createdAt: 1, items: [{ exerciseId: 'squat-goblet' }, { exerciseId: 'pompe', sets: 4, amount: 10 }, { exerciseId: 'marche-rapide', amount: 600 }] }]
	};
}
/** Jour local du navigateur de test. */
export const localDay = (offset = 0) => {
	const now = new Date();
	return addDays(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`, offset);
};
