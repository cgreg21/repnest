import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { catalog } from '../../src/lib/data/catalog.ts';
import { exerciseTextSchema } from '../../src/lib/data/schema.ts';
import { REFERENCE_IDS, REFERENCES } from '../../src/lib/data/sources.ts';
import { SOURCES } from '../../src/lib/engine/health-rules.ts';
import { LOCALES, pickLocale, regionOf } from '../../src/lib/languages.ts';

const DIR = new URL('../../src/lib/i18n/', import.meta.url);
const topics = readdirSync(DIR).filter((file) => /^fr(-\w+)?\.ts$/.test(file)).map((file) => file.slice(2, -3));
/** Tous les textes d'une langue, rubrique par rubrique. */
const load = async (locale: string) =>
	Object.fromEntries(await Promise.all(topics.map(async (topic) => [topic, Object.values(await import(new URL(`${locale}${topic}.ts`, DIR).href))[0]])));
const texts = Object.fromEntries(await Promise.all(LOCALES.map(async (locale) => [locale, await load(locale)])));

/** Chemin et nature de chaque texte : une fonction doit rester une fonction, avec les mêmes paramètres. */
function shape(value: unknown, path = ''): string[] {
	if (typeof value === 'function') return [`${path} (${value.length})`];
	if (value !== null && typeof value === 'object') return Object.entries(value).flatMap(([key, item]) => shape(item, `${path}/${key}`));
	return [path];
}
function strings(value: unknown, path = ''): [string, string][] {
	if (typeof value === 'string') return [[path, value]];
	if (value !== null && typeof value === 'object') return Object.entries(value).flatMap(([key, item]) => strings(item, `${path}/${key}`));
	return [];
}

describe('langue de départ', () => {
	test.each([
		['auto', ['es-MX', 'en-US'], 'es'],
		['auto', ['de-DE', 'fr-CA'], 'fr'],
		['auto', ['de-DE'], 'en'],
		['auto', [], 'en'],
		['es', ['fr-FR'], 'es'],
		['klingon', ['fr-FR'], 'fr'],
		[null, ['EN-gb'], 'en']
	])('réglage %s, téléphone en %j : %s', (language, preferred, expected) => expect(pickLocale(language, preferred)).toBe(expected));
	test('les dates suivent la région du téléphone', () => {
		expect(regionOf('en', ['fr-FR', 'en-GB', 'en-US'])).toBe('en-GB');
		expect(regionOf('es', ['fr-FR'])).toBe('es');
	});
});

describe.each(['en', 'es'] as const)('traduction %s', (locale) => {
	// Les numéros d'urgence changent d'un pays à l'autre : leur nombre aussi.
	const comparable = (value: unknown) => shape(value).filter((path) => !path.includes('/alarm/calls/') && !path.includes('/alarm/other') && !path.includes('/kettlebell/words/')).sort();
	test.each(topics)('fr%s : mêmes textes, mêmes paramètres', (topic) => expect(comparable(texts[locale]![topic])).toEqual(comparable(texts.fr![topic])));
	test('aucun texte vide, ni resté en français', () => {
		const french = /[œàâêëîïôùû]|« |\b(?:avec|dans|une|les|des|tes|ton|ta|sur|pour|est|pas|jambe|genou|bras)\b/i;
		// « pas », « est », « des », « ton », « pour » sont aussi des mots d'autres langues : on ne garde que les phrases qui en ont deux.
		const suspects = topics.flatMap((topic) => strings(texts[locale]![topic]).map(([path, text]) => [`${topic}${path}`, text] as const))
			.filter(([, text]) => text.trim() === '' || (text.match(new RegExp(french, 'gi'))?.length ?? 0) > 1);
		expect(suspects).toEqual([]);
	});
	test('chaque exercice : texte valide, nom unique, autant d’étapes qu’en français', () => {
		const mine = texts[locale]!['-catalog'].exercises;
		const french = texts.fr!['-catalog'].exercises;
		for (const { id } of catalog) {
			expect(() => exerciseTextSchema.parse(mine[id]), id).not.toThrow();
			expect([mine[id].steps.length, mine[id].mistakes.length], id).toEqual([french[id].steps.length, french[id].mistakes.length]);
		}
		expect(new Set(catalog.map(({ id }) => mine[id].name.toLowerCase())).size).toBe(catalog.length);
	});
});

describe('page des sources', () => {
	const listed = new Set<string>(REFERENCE_IDS.map((id) => REFERENCES[id].url));
	test('chaque source des règles de santé y est', () => {
		const missing = Object.entries(SOURCES).filter(([id, source]) => id !== 'prudence' && !listed.has((source as { url?: string }).url ?? ''));
		expect(missing).toEqual([]);
	});
	test('chaque lien de la documentation y est', () => {
		const docs = new URL('../../docs/', import.meta.url);
		const plain = (url: string) => decodeURI(url).replace(/[/).,;]+$/, '');
		// Tableau tiré des recommandations de l'OMS, déjà citées.
		const known = new Set([...listed].map(plain)).add('https://pmc.ncbi.nlm.nih.gov/articles/PMC7719906/table/T4');
		const links = readdirSync(docs).filter((file) => file.endsWith('.md')).flatMap((file) => readFileSync(new URL(file, docs), 'utf8').match(/https?:\/\/[^\s>|]+/g) ?? []);
		expect(links.length).toBeGreaterThan(40);
		expect([...new Set(links.map(plain))].filter((url) => !known.has(url))).toEqual([]);
	});
	test('aucune adresse en double, toutes en https', () => {
		expect(listed.size).toBe(REFERENCE_IDS.length);
		expect([...listed].filter((url) => !url.startsWith('https://'))).toEqual([]);
	});
});
