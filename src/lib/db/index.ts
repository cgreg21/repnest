import Dexie, { type EntityTable, type Table } from 'dexie';
import type { Custom } from '#lib/engine/custom.ts';
import type { Log, Program, Session } from '#lib/engine/program-types.ts';
import type { MiniLog } from '#lib/engine/mini.ts';
import type { Run } from '#lib/engine/player.ts';
import type { Profile } from '#lib/engine/types.ts';

export interface Setting {
	key: string;
	value: unknown;
}

export class AppDatabase extends Dexie {
	settings!: EntityTable<Setting, 'key'>;
	profiles!: EntityTable<Profile, 'id'>;
	programs!: EntityTable<Program, 'id'>;
	sessions!: Table<Session, [programId: string, id: string]>;
	logs!: EntityTable<Log, 'id'>;
	/** Séance en cours : une seule par profil. */
	runs!: EntityTable<Run, 'profileId'>;
	minis!: EntityTable<MiniLog, 'id'>;
	customs!: EntityTable<Custom, 'id'>;

	constructor(name = 'repnest') {
		super(name);
		// Ne jamais modifier une version publiée : ajouter this.version(n + 1).
		this.version(1).stores({ settings: 'key', profiles: 'id, createdAt' });
		this.version(2).stores({
			programs: 'id, profileId',
			sessions: '[programId+id], programId',
			logs: '++id, profileId, [programId+sessionId]'
		});
		this.version(3).stores({ runs: 'profileId', minis: '++id, profileId' });
		this.version(4).stores({ customs: 'id, profileId' });
	}
}

export const db = new AppDatabase();
