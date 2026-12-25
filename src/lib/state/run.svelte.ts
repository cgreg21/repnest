import { playing } from '#lib/motion.ts';
import { db } from '#lib/db/index.ts';
import type { MiniLog } from '#lib/engine/mini.ts';
import type { Run } from '#lib/engine/player.ts';
import type { Profile } from '#lib/engine/types.ts';

let run = $state.raw<Run>();
playing.id = () => run?.items[run.index]?.item.exerciseId;
/**
 * Même valeur, hors de Svelte. Pendant la fermeture d'un écran, Svelte rend l'ancienne valeur de
 * `run` : s'y fier effacerait la fin de la séance.
 */
let latest: Run | undefined;
let minis = $state.raw<MiniLog[]>([]);
let owner = $state<string>();
let loading: Promise<void> | undefined;
let loadingFor: string | undefined;
/** Écritures dans l'ordre : la dernière action gagne toujours. */
let saving: Promise<unknown> = Promise.resolve();

/** Séance en cours et mini-séances faites. Les actions sont dans `player.svelte.ts`. */
export const current = {
	ready: (profile: Pick<Profile, 'id'>) => owner === profile.id,
	get run() {
		return run;
	},
	/** À lire dans un nettoyage d'écran, à la place de `run`. */
	get latest() {
		return latest;
	},
	/** Mini-séances faites, de la plus récente à la plus ancienne. */
	get minis(): readonly MiniLog[] {
		return minis;
	},
	load({ id }: Pick<Profile, 'id'>): Promise<void> {
		if (loadingFor !== id) {
			loadingFor = id;
			loading = (async () => {
				const [saved, rows] = await Promise.all([db.runs.get(id), db.minis.where({ profileId: id }).toArray()]);
				if (loadingFor !== id) return;
				run = latest = saved;
				minis = rows.reverse();
				owner = id;
			})();
		}
		return loading!;
	},
	set(next: Run) {
		if (next === latest) return;
		run = latest = next;
		saving = saving.then(() => db.runs.put(next)).catch(() => undefined);
	},
	saved: () => saving,
	async addMini(row: MiniLog) {
		await db.minis.add({ ...row });
		minis = [row, ...minis];
	},
	async drop(profileId: string) {
		await saving;
		await db.runs.delete(profileId);
		run = latest = undefined;
	}
};
