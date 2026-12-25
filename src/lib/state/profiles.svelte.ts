import { database, hasData } from '#lib/db/open.ts';
import type { Draft } from '#lib/engine/questionnaire.ts';
import type { Profile } from '#lib/engine/types.ts';
import { settings } from './settings.svelte.ts';

let list = $state<Profile[]>([]);
let activeId = $state<string>();
let ready = $state(false);
let loading: Promise<void> | undefined;

/** Jour local, au format attendu par le moteur. */
export function today(): string {
	const now = new Date();
	const pad = (value: number) => String(value).padStart(2, '0');
	return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export const profiles = {
	get ready() {
		return ready;
	},
	get list(): readonly Profile[] {
		return list;
	},
	get active(): Profile | undefined {
		return list.find((item) => item.id === activeId) ?? list[0];
	},
	load(): Promise<void> {
		loading ??= (async () => {
			// Les pages attendent les profils : elles s'ouvrent ainsi tout de suite dans le bon affichage.
			const shown = settings.load();
			if (await hasData()) {
				const db = await database();
				const [rows, active] = await Promise.all([db.profiles.orderBy('createdAt').toArray(), db.settings.get('activeProfile')]);
				list = rows;
				activeId = active?.value as string | undefined;
			}
			await shown;
			ready = true;
		})();
		return loading;
	},
	async select(id: string) {
		await (await database()).settings.put({ key: 'activeProfile', value: id });
		activeId = id;
	},
	/** Enregistre le profil, l'active et efface le brouillon, en une seule transaction. */
	async save(profile: Profile) {
		const { profileSchema } = await import('#lib/engine/schema.ts');
		const row = profileSchema.parse(profile);
		const db = await database();
		await db.transaction('rw', db.profiles, db.settings, async () => {
			await db.profiles.put(row);
			await db.settings.put({ key: 'activeProfile', value: row.id });
			await db.settings.delete('draft');
		});
		const index = list.findIndex((item) => item.id === row.id);
		if (index < 0) list.push(row);
		else list[index] = row;
		activeId = row.id;
	},
	/** Supprime le profil avec ses programmes et son historique. */
	async remove(id: string) {
		const db = await database();
		await db.transaction('rw', db.tables, async () => {
			const programs = await db.programs.where({ profileId: id }).primaryKeys();
			await db.sessions.where('programId').anyOf(programs).delete();
			await db.programs.bulkDelete(programs);
			await db.logs.where({ profileId: id }).delete();
			await db.minis.where({ profileId: id }).delete();
			await db.runs.delete(id);
			await db.profiles.delete(id);
			await db.settings.delete('activeProfile');
		});
		list = list.filter((item) => item.id !== id);
		activeId = undefined;
	},
	async loadDraft() {
		if (!(await hasData())) return undefined;
		return (await (await database()).settings.get('draft'))?.value as { draft: Draft; step: string } | undefined;
	},
	async saveDraft(draft: Draft, step: string) {
		await (await database()).settings.put({ key: 'draft', value: { draft, step } });
	},
	async dropDraft() {
		await (await database()).settings.delete('draft');
	}
};
