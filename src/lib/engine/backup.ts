import * as z from 'zod/mini';
import { FLOWS } from '../data/flows.ts';
import { PATTERNS } from '../data/types.ts';
import { LANGUAGE_CHOICES } from '../languages.ts';
import { PALETTES } from '../palettes.ts';
import { UNIT_CHOICES } from '../units.ts';
import { CUSTOM_ITEMS, CUSTOM_NAME, type Custom } from './custom.ts';
import { MINI_PLACES, type MiniLog } from './mini.ts';
import { PARTS, type Run } from './player.ts';
import { FOCUSES, RATINGS, type Item, type Log, type Notice, type Program, type Session } from './program-types.ts';
import { profileSchema } from './schema.ts';
import { JOINTS, SIDES, PLACES, type Profile } from './types.ts';

/** 2 : ajoute les séances composées par la personne. Les fichiers plus anciens se lisent toujours. */
export const BACKUP_VERSION = 2;
/** Réglages sauvegardés. Le brouillon du questionnaire et les dates de rappel restent sur l'appareil. */
export const BACKUP_SETTINGS = ['display', 'language', 'theme', 'palette', 'units', 'sound', 'vibration', 'voice', 'contrast', 'large', 'calendarTime', 'activeProfile'] as const;

export interface Backup {
	app: 'repnest';
	version: 1 | typeof BACKUP_VERSION;
	/** Jour de la sauvegarde. */
	date: string;
	settings: { key: string; value: string | boolean }[];
	profiles: Profile[];
	programs: Program[];
	sessions: Session[];
	logs: Log[];
	minis: MiniLog[];
	runs: Run[];
	/** Absent d'un fichier de version 1. */
	customs?: Custom[];
}

const text = z.string().check(z.minLength(1), z.maxLength(100));
const day = z.iso.date();
const count = z.int().check(z.gte(0), z.lte(100_000));
const kilos = z.number().check(z.gte(0), z.lte(1_000));
const only = z.optional(z.literal(true));
const unit = z.enum(['reps', 'secondes']);

const item: z.ZodMiniType<Item> = z.strictObject({
	exerciseId: text,
	sets: z.int().check(z.gte(1), z.lte(50)),
	unit,
	amount: z.tuple([count, count]),
	rest: count,
	reserve: z.optional(count),
	tempo: z.optional(z.tuple([count, count, count])),
	effort: z.optional(z.enum(['leger', 'modere', 'soutenu'])),
	ramp: only,
	most: only
});
const session: z.ZodMiniType<Session> = z.strictObject({
	programId: text,
	id: text,
	week: z.int().check(z.gte(1), z.lte(26)),
	date: day,
	focus: z.enum(FOCUSES),
	place: z.enum(PLACES),
	light: z.boolean(),
	tests: z.array(item),
	warmup: z.array(item),
	balance: z.optional(z.array(item)),
	main: z.array(item),
	cooldown: z.array(item),
	minutes: count,
	short: only,
	done: z.optional(z.strictObject({ date: day, rating: z.enum(RATINGS), minutes: z.optional(count) }))
});
const notice: z.ZodMiniType<Notice> = z.union([
	z.strictObject({ code: z.literal('sans-mouvement'), pattern: z.enum(PATTERNS), why: z.enum(['materiel', 'sante']) }),
	z.strictObject({ code: z.literal('courte') }),
	z.strictObject({ code: z.literal('equilibre') }),
	z.strictObject({ code: z.literal('bilan-partiel') }),
	z.strictObject({ code: z.literal('pause') })
]);
const program: z.ZodMiniType<Program> = z.strictObject({
	id: text,
	profileId: text,
	seed: z.number(),
	createdAt: z.number(),
	basis: z.string(),
	weeks: z.array(z.strictObject({ start: day, comeback: only })).check(z.length(26)),
	swaps: z.record(text, text),
	notices: z.array(notice)
});
const log: z.ZodMiniType<Log> = z.strictObject({
	id: z.optional(z.int()),
	profileId: text,
	programId: text,
	sessionId: text,
	exerciseId: text,
	date: day,
	unit,
	sets: z.array(z.strictObject({ amount: count, load: z.optional(kilos) })),
	rating: z.enum(RATINGS),
	test: only,
	pain: only,
	assumed: only
});
const mini: z.ZodMiniType<MiniLog> = z.strictObject({
	id: z.optional(z.int()),
	profileId: text,
	date: day,
	place: z.enum(MINI_PLACES),
	minutes: count,
	exerciseIds: z.array(text),
	flow: z.optional(z.enum(FLOWS)),
	custom: z.optional(text)
});
const custom: z.ZodMiniType<Custom> = z.strictObject({
	id: text,
	profileId: text,
	name: z.string().check(z.minLength(1), z.maxLength(CUSTOM_NAME)),
	createdAt: z.number(),
	items: z.array(z.strictObject({
		exerciseId: text,
		sets: z.optional(z.int().check(z.gte(1), z.lte(50))),
		amount: z.optional(count)
	})).check(z.maxLength(CUSTOM_ITEMS))
});
const side = z.union([z.literal(1), z.literal(2)]);
const run: z.ZodMiniType<Run> = z.strictObject({
	profileId: text,
	source: z.union([
		z.strictObject({ kind: z.literal('seance'), programId: text, sessionId: text }),
		z.strictObject({ kind: z.literal('mini'), place: z.enum(PLACES), date: day, minutes: count, flow: z.optional(z.enum(FLOWS)) }),
		z.strictObject({ kind: z.literal('perso'), customId: text, name: text })
	]),
	startedOn: day,
	startedAt: z.number(),
	items: z.array(
		z.strictObject({
			part: z.enum(PARTS),
			item,
			sides: side,
			goal: count,
			guess: z.optional(count),
			load: z.optional(kilos),
			left: z.optional(z.enum(['douleur', 'passe']))
		})
	).check(z.minLength(1)),
	index: count,
	set: count,
	side,
	phase: z.enum(['pret', 'decompte', 'effort', 'saisie', 'repos', 'fin']),
	endsAt: z.optional(z.number()),
	since: z.optional(z.number()),
	paused: z.optional(z.number()),
	results: z.array(z.strictObject({ index: count, set: count, side, amount: count, load: z.optional(kilos) })),
	pains: z.array(z.strictObject({ exerciseId: text, zone: z.enum([...JOINTS, 'autre']), side: z.optional(z.enum(SIDES)) }))
});
const setting = z.union([
	z.strictObject({ key: z.literal('theme'), value: z.enum(['auto', 'light', 'dark']) }),
	z.strictObject({ key: z.literal('display'), value: z.enum(['simple', 'avance']) }),
	z.strictObject({ key: z.literal('language'), value: z.enum(LANGUAGE_CHOICES) }),
	z.strictObject({ key: z.literal('palette'), value: z.enum(PALETTES) }),
	z.strictObject({ key: z.literal('units'), value: z.enum(UNIT_CHOICES) }),
	z.strictObject({ key: z.enum(['sound', 'vibration', 'voice', 'large']), value: z.boolean() }),
	z.strictObject({ key: z.literal('contrast'), value: z.union([z.boolean(), z.literal('auto')]) }),
	z.strictObject({ key: z.literal('calendarTime'), value: z.string().check(z.regex(/^([01]\d|2[0-3]):[0-5]\d$/)) }),
	z.strictObject({ key: z.literal('activeProfile'), value: text })
]);
const schema: z.ZodMiniType<Backup> = z.strictObject({
	app: z.literal('repnest'),
	version: z.literal([1, BACKUP_VERSION]),
	date: day,
	settings: z.array(setting),
	profiles: z.array(profileSchema),
	programs: z.array(program),
	sessions: z.array(session),
	logs: z.array(log),
	minis: z.array(mini),
	runs: z.array(run),
	customs: z.optional(z.array(custom))
});

/** Pourquoi un fichier est refusé. */
export type BackupRefusal =
	/** Pas une sauvegarde de l'application. */
	| 'autre'
	/** Faite avec une version plus récente. */
	| 'recente'
	/** Incomplète ou modifiée. */
	| 'abimee';

const unique = (keys: (string | number | undefined)[]) => {
	const known = keys.filter((key) => key !== undefined);
	return new Set(known).size === known.length;
};
/** Chaque ligne doit se rattacher à une autre : un historique orphelin serait invisible et ineffaçable. */
function isCoherent(data: Backup, knows: (exerciseId: string) => boolean): boolean {
	const people = new Set(data.profiles.map(({ id }) => id));
	const programs = new Set(data.programs.map(({ id }) => id));
	const used = [
		...data.sessions.flatMap(({ tests, warmup, balance = [], main, cooldown }) => [...tests, ...warmup, ...balance, ...main, ...cooldown]),
		...(data.customs ?? []).flatMap(({ items }) => items),
		...data.runs.flatMap(({ items }) => items.map((entry) => entry.item)),
		...data.logs
	].map(({ exerciseId }) => exerciseId);
	return (
		[...data.programs, ...data.logs, ...data.minis, ...data.runs, ...(data.customs ?? [])].every(({ profileId }) => people.has(profileId)) &&
		data.sessions.every(({ programId }) => programs.has(programId)) &&
		data.runs.every(({ index, items, results }) => index < items.length && results.every((one) => one.index < items.length)) &&
		[...new Set([...used, ...data.minis.flatMap(({ exerciseIds }) => exerciseIds)])].every(knows) &&
		unique(data.profiles.map(({ id }) => id)) &&
		unique(data.programs.map(({ id }) => id)) &&
		unique(data.sessions.map(({ programId, id }) => `${programId} ${id}`)) &&
		unique(data.logs.map(({ id }) => id)) &&
		unique(data.minis.map(({ id }) => id)) &&
		unique(data.runs.map(({ profileId }) => profileId)) &&
		unique((data.customs ?? []).map(({ id }) => id)) &&
		unique(data.settings.map(({ key }) => key))
	);
}

/** Lit un fichier de sauvegarde. Rien n'est accepté à moitié. */
export function parseBackup(content: string, knows: (exerciseId: string) => boolean): Backup | BackupRefusal {
	let raw: unknown;
	try {
		raw = JSON.parse(content);
	} catch {
		return 'autre';
	}
	if (typeof raw !== 'object' || raw === null || !('app' in raw) || raw.app !== 'repnest') return 'autre';
	if ('version' in raw && typeof raw.version === 'number' && raw.version > BACKUP_VERSION) return 'recente';
	const result = schema.safeParse(raw);
	return result.success && isCoherent(result.data, knows) ? result.data : 'abimee';
}
