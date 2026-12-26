import { db } from '#lib/db/index.ts';
import type { Custom, CustomItem } from '#lib/engine/custom.ts';
import type { Profile } from '#lib/engine/types.ts';

let list = $state.raw<Custom[]>([]);
let owner = $state<string>();
let loading: Promise<void> | undefined;
let loadingFor: string | undefined;
/** Écritures dans l'ordre : le dernier réglage gagne toujours. */
let saving: Promise<unknown> = Promise.resolve();
const write = (task: () => Promise<unknown>) => (saving = saving.then(task, task).catch(() => undefined));

/** Séances composées par la personne, de la plus récente à la plus ancienne. Enregistrées à chaque réglage. */
export const customs = {
	ready: (profile: Pick<Profile, 'id'>) => owner === profile.id,
	get list(): readonly Custom[] {
		return list;
	},
	find: (id: string | undefined) => list.find((item) => item.id === id),
	load({ id }: Pick<Profile, 'id'>): Promise<void> {
		if (loadingFor !== id) {
			loadingFor = id;
			loading = (async () => {
				const rows = await db.customs.where({ profileId: id }).toArray();
				if (loadingFor !== id) return;
				list = rows.sort((a, b) => b.createdAt - a.createdAt);
				owner = id;
			})();
		}
		return loading!;
	},
	async create({ id: profileId }: Pick<Profile, 'id'>, name: string): Promise<string> {
		const row: Custom = { id: crypto.randomUUID(), profileId, name, createdAt: Date.now(), items: [] };
		list = [row, ...list];
		await write(() => db.customs.put(row));
		return row.id;
	},
	change(id: string, changes: { name?: string; items?: CustomItem[] }) {
		const old = this.find(id);
		if (!old) return;
		const row = { ...old, ...changes };
		list = list.map((item) => (item.id === id ? row : item));
		void write(() => db.customs.put(row));
	},
	remove(id: string) {
		list = list.filter((item) => item.id !== id);
		return write(() => db.customs.delete(id));
	},
	/** Une séance créée puis laissée vide n'encombre pas la liste. */
	tidy() {
		for (const { id, items } of list) if (items.length === 0) void this.remove(id);
	}
};
