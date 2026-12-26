import { expect, test } from 'vitest';
import { isReturn, visit } from '../../src/lib/stack.ts';

const walk = (...paths: string[]) => paths.reduce<string[]>(visit, []);

test.each([
	['un onglet se pose sur l’accueil', ['/', '/exercices'], ['/', '/exercices']],
	['changer d’onglet n’empile rien', ['/', '/exercices', '/programme', '/exercices', '/programme'], ['/', '/programme']],
	['un détail s’empile', ['/', '/exercices', '/exercices/squat'], ['/', '/exercices', '/exercices/squat']],
	['revenir à un écran ouvert dépile', ['/', '/exercices', '/exercices/squat', '/exercices/fente', '/exercices/squat'], ['/', '/exercices', '/exercices/squat']],
	['progrès et profil s’ouvrent au-dessus de l’onglet', ['/', '/programme', '/progres', '/profil'], ['/', '/programme', '/progres', '/profil']],
	['l’accueil vide la pile', ['/', '/programme', '/programme/w1s1', '/seance', '/'], ['/']],
	['ouvert directement, un détail a sa liste dessous', ['/yoga/dos'], ['/', '/yoga', '/yoga/dos']],
	['ouvert directement, un écran profond a toutes ses listes dessous', ['/perso/a/ajouter'], ['/', '/perso', '/perso/a', '/perso/a/ajouter']],
	['ouvert directement, un écran a l’accueil dessous', ['/profil'], ['/', '/profil']],
	['un questionnaire fini ne se rouvre pas', ['/', '/questionnaire', '/mini'], ['/', '/mini']]
])('%s', (_, paths, expected) => {
	expect(walk(...paths)).toEqual(expected);
});

test('seul le retour d’un détail retrouve l’écran comme on l’avait laissé', () => {
	expect(isReturn(['/', '/exercices', '/exercices/squat'], '/exercices')).toBe(true);
	expect(isReturn(['/', '/profil'], '/')).toBe(true);
	expect(isReturn(['/', '/exercices'], '/')).toBe(false);
	expect(isReturn(['/', '/exercices', '/exercices/squat'], '/programme')).toBe(false);
	expect(isReturn(['/', '/programme/w1s1', '/seance'], '/programme/w1s1')).toBe(false);
});
