import { db } from '#lib/db/index.ts';
import { basisOf } from '#lib/engine/basis.ts';
import { ageOn } from '#lib/engine/dates.ts';
import type { Built } from '#lib/engine/program.ts';
import type { Log, Program, Rating, Session } from '#lib/engine/program-types.ts';
import { shiftProgram } from '#lib/engine/absence.ts';
import type { Day, Profile } from '#lib/engine/types.ts';
import { today } from './profiles.svelte.ts';

let program = $state.raw<Program>();
let sessions = $state.raw<Session[]>([]);
let logs = $state.raw<Log[]>([]);
/** Profil dont les données sont affichées. */
let owner = $state<string>();
let adapted = $state(false);
/** Une seule écriture à la fois, dans l'ordre des demandes. */
let queue: Promise<unknown> = Promise.resolve();

/** Le générateur et le catalogue ne sont chargés que s'il faut calculer un programme. */
const engine = async () => {
	const [builder, { catalog }] = await Promise.all([
		import('#lib/engine/program.ts'),
		import('#lib/data/catalog.ts')
	]);
	return { ...builder, catalog };
};

async function store(next: Built) {
	const { id } = next.program;
	await db.transaction('rw', db.programs, db.sessions, async () => {
		await db.programs.put(next.program);
		await db.sessions.where({ programId: id }).delete();
		await db.sessions.bulkPut(next.sessions);
	});
	program = next.program;
	sessions = next.sessions;
}

/** Recalcule la suite et l'enregistre. Sans effet si le questionnaire de santé bloque le profil. */
async function rebuild(profile: Profile, base: Built): Promise<boolean> {
	const { refreshProgram, catalog } = await engine();
	const next = refreshProgram(base, profile, catalog, today());
	if (next) await store(next);
	return next !== undefined;
}

const enqueue = <T,>(task: () => Promise<T>): Promise<T> => {
	const run = queue.then(task, task);
	queue = run.catch(() => undefined);
	return run;
};
/** Copie simple : IndexedDB refuse les objets réactifs. */
const plain = (profile: Profile): Profile => $state.snapshot(profile);

export const plan = {
	/** Les données de ce profil sont chargées. */
	ready: (profile: Pick<Profile, 'id'>) => owner === profile.id,
	get program() {
		return program;
	},
	get sessions(): readonly Session[] {
		return sessions;
	},
	/** Historique, du plus récent au plus ancien. */
	get logs(): readonly Log[] {
		return logs;
	},
	/** Le programme vient d'être adapté à de nouvelles réponses du profil. */
	get adapted() {
		return adapted;
	},
	dismiss() {
		adapted = false;
	},
	/** Charge le programme du profil, et adapte la suite si ses réponses ont changé. */
	load: (current: Profile) =>
		enqueue(async () => {
			const profile = plain(current);
			if (owner !== profile.id) {
				adapted = false;
				const rows = await db.programs.where({ profileId: profile.id }).sortBy('createdAt');
				const latest = rows.at(-1);
				const [days, done] = await Promise.all([
					latest ? db.sessions.where({ programId: latest.id }).toArray() : [],
					db.logs.where({ profileId: profile.id }).toArray()
				]);
				program = latest;
				sessions = days.sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
				logs = done.reverse();
				owner = profile.id;
			}
			if (!program) return;
			if (basisOf(profile) !== program.basis) adapted = await rebuild(profile, { program, sessions });
			// Programme créé avant le travail d'équilibre : on l'ajoute aux séances à venir.
			else if (ageOn(profile.birth, today()) >= 65) {
				const next = sessions.filter((item) => !item.done && item.date >= today());
				if (next.length > 0 && !next.some((item) => item.balance)) await rebuild(profile, { program, sessions });
			}
		}),
	create: (current: Profile, start: Day) =>
		enqueue(async () => {
			const profile = plain(current);
			const { generateProgram, catalog } = await engine();
			const seed = crypto.getRandomValues(new Int32Array(1))[0]!;
			const next = generateProgram(profile, catalog, {
				id: crypto.randomUUID(), start, seed, createdAt: Date.now()
			});
			if (!next) return;
			await store(next);
			owner = profile.id;
			adapted = false;
		}),
	/** Reprend après une absence, avec une première semaine allégée si `easy`. */
	shift: (current: Profile, easy: boolean) =>
		enqueue(async () => {
			if (program) await rebuild(plain(current), shiftProgram({ program, sessions }, today(), easy));
		}),
	/** Remplace un exercice dans toutes les séances à venir. */
	replace: (current: Profile, from: string, to: string) =>
		enqueue(async () => {
			if (!program) return;
			const { addSwap } = await import('#lib/engine/progress.ts');
			const swaps = addSwap(program.swaps, from, to);
			await rebuild(plain(current), { program: { ...program, swaps }, sessions });
		}),
	move: (id: string, date: Day) =>
		enqueue(async () => {
			if (!program) return;
			const next = sessions
				.map((item) => (item.id === id ? { ...item, date } : item))
				.sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
			await store({ program, sessions: next });
		}),
	/** Note une séance faite et ce qui a été réalisé. */
	finish: (
		{ programId, sessionId }: { programId: string; sessionId: string },
		rating: Rating,
		results: Pick<Log, 'exerciseId' | 'unit' | 'sets' | 'test' | 'pain' | 'assumed'>[],
		minutes?: number
	) =>
		enqueue(async () => {
			const session = program?.id === programId ? sessions.find((item) => item.id === sessionId) : undefined;
			if (!program || session?.done) return;
			const { profileId } = program;
			const date = today();
			const rows = results.map((item) => ({ ...item, profileId, programId, sessionId, date, rating }));
			// Programme recommencé entre-temps : l'historique est gardé, sans séance à cocher.
			const done = session && { ...session, done: { date, rating, ...(minutes ? { minutes } : {}) } };
			await db.transaction('rw', db.sessions, db.logs, async () => {
				if (done) await db.sessions.put(done);
				await db.logs.bulkAdd(rows.map((row) => ({ ...row })));
			});
			if (done) sessions = sessions.map((item) => (item.id === done.id ? done : item));
			logs = [...rows, ...logs];
		}),
	/** Garde l'historique d'une séance arrêtée, sans la compter comme faite. */
	keep: (rows: Omit<Log, 'id'>[]) =>
		enqueue(async () => {
			await db.logs.bulkAdd(rows.map((row) => ({ ...row })));
			logs = [...rows, ...logs];
		}),
	undo: (session: Session) =>
		enqueue(async () => {
			const { done: _done, ...open } = session;
			await db.transaction('rw', db.sessions, db.logs, async () => {
				await db.sessions.put(open);
				await db.logs.where({ programId: session.programId, sessionId: session.id }).delete();
			});
			sessions = sessions.map((item) => (item.id === open.id ? open : item));
			logs = logs.filter((item) => item.programId !== session.programId || item.sessionId !== session.id);
		})
};
