import { expect, test } from 'vitest';
import { moveOf } from '../../src/lib/motion.ts';

test.each([
	['/', '/exercices', 'right'],
	['/', '/progres', 'forward'],
	['/', '/profil', 'forward'],
	['/exercices', '/programme', 'left'],
	['/exercices', '/exercices/squat', 'forward'],
	['/exercices/squat', '/exercices', 'back'],
	['/programme/w1s1', '/exercices/squat', 'forward'],
	['/', '/programme/w1s1', 'forward'],
	['/', '/mini', 'forward'],
	['/mini', '/seance', 'open'],
	['/yoga', '/yoga/dos', 'forward'],
	['/yoga/dos', '/yoga', 'back'],
	['/seance', '/', 'close'],
	['/questionnaire', '/profil', 'close']
])('de %s à %s : %s', (from, to, move) => {
	expect(moveOf(from, to)).toBe(move);
});

test('le bouton retour va en arrière, même vers une autre rubrique', () => {
	expect(moveOf('/exercices/squat', '/programme/w1s1', true)).toBe('back');
	expect(moveOf('/profil', '/', true)).toBe('back');
	expect(moveOf('/exercices', '/', true)).toBe('left');
});
