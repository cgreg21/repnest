import { describe, expect, test } from 'vitest';
import { findExercise } from '../../src/lib/data/catalog.ts';
import { parseBackup, type Backup } from '../../src/lib/engine/backup.ts';
import { toCalendar, upcomingSessions } from '../../src/lib/engine/calendar.ts';
import { addDays } from '../../src/lib/engine/dates.ts';
import { act, painStop, startRun, toLogs } from '../../src/lib/engine/player.ts';
import { random, TODAY } from './people.ts';
import { generate, profileOf, randomProfile } from './program.ts';

const knows = (id: string) => findExercise(id) !== undefined;
const context = { find: findExercise, logs: [], longest: 60 };

/** Données d'une personne au hasard, avec une séance faite et une autre en cours. */
function sample(seed: number): Backup | undefined {
	const profile = { ...randomProfile(random(seed)), id: `p${seed}` };
	const built = generate(profile, seed);
	if (!built || built.sessions.length < 2) return undefined;
	const [first, second] = built.sessions;
	const source = (sessionId: string) => ({ kind: 'seance', programId: 'prog', sessionId }) as const;
	let run = startRun(profile.id, source(first!.id), first!, context, TODAY, 1);
	for (let i = 0; i < 400 && run.phase !== 'fin'; i++) {
		run = act(run, { type: run.phase === 'repos' ? 'fin-repos' : run.phase === 'pret' ? (i % 7 === 0 ? 'passer' : 'fait') : 'fait', amount: 9 } as Parameters<typeof act>[1], i);
		if (run.phase === 'pret') run = act(run, { type: 'charge', load: 7.5 }, i);
		if (i === 60 && run.phase !== 'fin') run = painStop(run, 'genou', () => true);
		if (run.phase === 'pret') run = act(run, { type: 'demarrer' }, i);
		if (run.phase === 'decompte') run = act(run, { type: 'passer' }, i);
	}
	const going = act(startRun(profile.id, source(second!.id), second!, context, TODAY, 5), { type: 'demarrer' }, 6);
	return {
		app: 'repnest', version: 2, date: TODAY,
		settings: [{ key: 'display', value: 'avance' }, { key: 'theme', value: 'light' }, { key: 'language', value: 'es' }, { key: 'palette', value: 'violet' }, { key: 'sound', value: false }, { key: 'units', value: 'imperial' }, { key: 'voice', value: true }, { key: 'contrast', value: 'auto' }, { key: 'large', value: true }, { key: 'calendarTime', value: '07:30' }, { key: 'activeProfile', value: profile.id }],
		profiles: [profile], programs: [built.program],
		sessions: built.sessions.map((item, i) => (i === 0 ? { ...item, done: { date: TODAY, rating: 'bien', minutes: 31 } } : item)),
		logs: toLogs(run, 'bien', TODAY).map((row, i) => ({ id: i + 1, ...row })),
		minis: [{ id: 4, profileId: profile.id, date: TODAY, place: 'travail', minutes: 3, exerciseIds: ['squat'] }, { id: 5, profileId: profile.id, date: TODAY, place: 'maison', minutes: 21, exerciseIds: ['montagne'], flow: 'yoga-complet' }, { id: 6, profileId: profile.id, date: TODAY, place: 'maison', minutes: 25, exerciseIds: [], custom: 'Force' }],
		runs: [seed % 2 ? going : { ...going, source: { kind: 'perso', customId: 'c1', name: 'Force' } }],
		customs: [{ id: 'c1', profileId: profile.id, name: 'Force', createdAt: 7, items: [{ exerciseId: 'squat' }, { exerciseId: 'pompe', sets: 4, amount: 12 }] }]
	};
}

describe('sauvegarde', () => {
	test('150 personnes au hasard : le fichier relu est identique à l’original', () => {
		let checked = 0;
		for (let seed = 1; seed <= 150; seed++) {
			const data = sample(seed);
			if (!data) continue;
			checked++;
			const read = parseBackup(JSON.stringify(data), knows);
			expect(read, `graine ${seed}`).toEqual(JSON.parse(JSON.stringify(data)));
		}
		expect(checked).toBeGreaterThan(50);
	}, 20_000);

	const base = [...Array(50).keys()].map(sample).find((one) => one !== undefined && one.logs.length > 0)!;
	const read = (change: (data: any) => void) => {
		const data = structuredClone(base) as any;
		change(data);
		return parseBackup(JSON.stringify(data), knows);
	};
	test('un fichier étranger, trop récent ou abîmé est refusé avec la bonne raison', () => {
		expect(read(() => {})).toMatchObject({ app: 'repnest' });
		for (const content of ['', '{', 'null', '[]', '{"app":"autre"}']) expect(parseBackup(content, knows)).toBe('autre');
		expect(read((data) => (data.version = 3))).toBe('recente');
	});
	test('un fichier fait avant les séances composées se lit toujours', () => {
		const old = read((data) => {
			data.version = 1;
			delete data.customs;
		});
		expect(old).toMatchObject({ version: 1, profiles: [{ id: base.profiles[0]!.id }] });
	});
	test.each<[string, (data: any) => void]>([
		['partie absente', (data) => delete data.logs],
		['profil invalide', (data) => (data.profiles[0].birth = '1990')],
		['âge ou santé trafiqués', (data) => (data.profiles[0].health.conditions = ['inconnu'])],
		['date impossible', (data) => (data.sessions[0].date = '2026-02-31')],
		['séance sans programme', (data) => (data.sessions[0].programId = 'ailleurs')],
		['historique sans profil', (data) => (data.logs[0].profileId = 'personne')],
		['exercice inconnu', (data) => (data.logs[0].exerciseId = 'salto')],
		['exercice inconnu dans une mini-séance', (data) => (data.minis[0].exerciseIds = ['salto'])],
		['enchaînement inconnu', (data) => (data.minis[1].flow = 'salto')],
		['séance composée sans profil', (data) => (data.customs[0].profileId = 'personne')],
		['exercice inconnu dans une séance composée', (data) => (data.customs[0].items[0].exerciseId = 'salto')],
		['séance composée trop longue', (data) => (data.customs[0].items = Array(16).fill({ exerciseId: 'squat' }))],
		['doublon', (data) => data.sessions.push(data.sessions[0])],
		['nombre remplacé par du texte', (data) => (data.logs[0].sets[0].amount = '9')],
		['champ inconnu', (data) => (data.sessions[0].script = 'x')],
		['réglage inconnu', (data) => data.settings.push({ key: 'draft', value: 'x' })],
		['séance en cours hors limites', (data) => (data.runs[0].index = 99)]
	])('refusé : %s', (_, change) => expect(read(change)).toBe('abimee'));
});

describe('agenda', () => {
	const { sessions } = generate(profileOf())!;
	const options = { time: '18:30', reminder: 30, title: 'Séance ; sport, à la maison', now: Date.UTC(2026, 11, 24, 9) };
	test('seulement les séances à venir, dans la période choisie', () => {
		const some = sessions.map((item, i) => (i === 1 ? { ...item, done: { date: item.date, rating: 'bien' as const } } : item));
		expect(upcomingSessions(some, TODAY)).toHaveLength(sessions.length - 1);
		expect(upcomingSessions(sessions, sessions[3]!.date)[0]!.id).toBe(sessions[3]!.id);
		const until = addDays(TODAY, 27);
		expect(upcomingSessions(sessions, TODAY, until).every((item) => item.date <= until)).toBe(true);
	});
	test('fichier conforme : fins de ligne, 75 octets, texte protégé, heure locale et rappel', () => {
		const file = toCalendar(sessions, options);
		expect(file.endsWith('END:VCALENDAR\r\n')).toBe(true);
		expect(file.replaceAll('\r\n', '')).not.toMatch(/[\r\n]/);
		for (const line of file.split('\r\n')) expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
		const unfolded = file.replaceAll('\r\n ', '');
		expect(unfolded.match(/BEGIN:VEVENT/g)).toHaveLength(sessions.length);
		expect(new Set(unfolded.match(/UID:.*/g))).toHaveProperty('size', sessions.length);
		expect(unfolded).toContain(`DTSTART:${sessions[0]!.date.replaceAll('-', '')}T183000\r\n`);
		expect(unfolded).toContain('SUMMARY:Séance \\; sport\\, à la maison\r\n');
		expect(unfolded).toContain('TRIGGER:-PT30M');
		expect(unfolded).toContain('DTSTAMP:20261224T090000Z');
		const { reminder: _none, ...silent } = options;
		expect(toCalendar(sessions, silent)).not.toContain('VALARM');
	});
});
