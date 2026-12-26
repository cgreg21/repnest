import { findExercise } from '#lib/data/catalog.ts';
import { db } from '#lib/db/index.ts';
import { BACKUP_SETTINGS, BACKUP_VERSION, parseBackup, type Backup, type BackupRefusal } from '#lib/engine/backup.ts';
import type { Session } from '#lib/engine/program-types.ts';
import { saveFile } from '#lib/files.ts';
import { reopen } from '#lib/shell.svelte.ts';
import { today } from './profiles.svelte.ts';
import { settings } from './settings.svelte.ts';

/** Séances faites dans d'anciens programmes. Elles comptent toujours dans les progrès. */
export async function pastSessions(profileId: string, currentProgram?: string): Promise<Session[]> {
	const ids = (await db.programs.where({ profileId }).primaryKeys()).filter((id) => id !== currentProgram);
	return db.sessions.where('programId').anyOf(ids).filter((item) => item.done !== undefined).toArray();
}

async function collect(): Promise<Backup> {
	// Une seule transaction : toutes les tables sont lues au même instant.
	return db.transaction('r', db.tables, async () => {
		const [rows, profiles, programs, sessions, logs, minis, runs, customs] = await Promise.all([
			db.settings.bulkGet([...BACKUP_SETTINGS]),
			db.profiles.toArray(), db.programs.toArray(), db.sessions.toArray(),
			db.logs.toArray(), db.minis.toArray(), db.runs.toArray(), db.customs.toArray()
		]);
		return {
			app: 'repnest' as const, version: BACKUP_VERSION, date: today(),
			settings: rows.filter((row) => row !== undefined) as Backup['settings'],
			profiles, programs, sessions, logs, minis, runs, customs
		};
	});
}
/** Crée le fichier de sauvegarde. Faux si la personne a renoncé. */
export async function exportBackup(): Promise<boolean> {
	const data = await collect();
	if (!(await saveFile(`repnest-sauvegarde-${data.date}.json`, 'application/json', JSON.stringify(data)))) return false;
	await settings.set('backedUpOn', data.date);
	return true;
}

export const MAX_SIZE = 30_000_000;
export async function readBackup(file: File): Promise<Backup | BackupRefusal> {
	if (file.size > MAX_SIZE) return 'autre';
	return parseBackup(await file.text(), (id) => findExercise(id) !== undefined);
}
/** Remplace tout. En cas d'échec, rien n'a changé. L'application repart ensuite de zéro. */
export async function restoreBackup(data: Backup) {
	await db.transaction('rw', db.tables, async () => {
		await Promise.all(db.tables.map((table) => table.clear()));
		await Promise.all([
			db.settings.bulkAdd([...data.settings, { key: 'backedUpOn', value: data.date }]),
			db.profiles.bulkAdd(data.profiles), db.programs.bulkAdd(data.programs), db.sessions.bulkAdd(data.sessions),
			db.logs.bulkAdd(data.logs), db.minis.bulkAdd(data.minis), db.runs.bulkAdd(data.runs), db.customs.bulkAdd(data.customs ?? [])
		]);
	});
	restart();
}
export async function eraseAll() {
	await db.transaction('rw', db.tables, () => Promise.all(db.tables.map((table) => table.clear())));
	try {
		// Seulement nos clés : d'autres sites peuvent partager ce domaine, par exemple sur GitHub Pages.
		localStorage.removeItem('theme');
		localStorage.removeItem('palette');
		localStorage.removeItem('contrast');
		localStorage.removeItem('language');
	} catch {
		// Stockage bloqué : il n'y avait rien à effacer.
	}
	restart();
}
/** Recharge pour que plus rien de l'ancien état ne reste en mémoire. */
const restart = () => reopen('/');
