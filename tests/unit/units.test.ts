import { expect, test } from 'vitest';
import { centimetersOf, feetOf, inchesOf, inside, kilosOf, loadFrom, loadIn, pickUnits, poundsOf } from '../../src/lib/units.ts';

test.each([['auto', 'en-US', 'imperial'], ['auto', 'es-US', 'imperial'], ['auto', 'en-GB', 'metrique'], ['auto', 'fr-FR', 'metrique'], [undefined, 'en-CA', 'metrique'], ['metrique', 'en-US', 'metrique'], ['imperial', 'fr-FR', 'imperial']])(
	'mesures : choix %s, téléphone en %s → %s',
	(choice, region, units) => expect(pickUnits(choice, region)).toBe(units)
);
test('une charge saisie en livres se relit telle quelle', () => {
	for (let pounds = 0.5; pounds <= 1100; pounds += 0.5) expect(loadIn(loadFrom(pounds, 'imperial'), 'imperial')).toBe(pounds);
	expect(loadIn(22.5, 'metrique')).toBe(22.5);
	expect(loadIn(20, 'imperial')).toBe(44);
});
test('taille et poids se relisent tels quels, et les bornes restent celles du profil', () => {
	const tall = inside({ min: 120, max: 220 }, inchesOf, centimetersOf);
	const heavy = inside({ min: 30, max: 250 }, poundsOf, kilosOf);
	for (let inches = tall.min; inches <= tall.max; inches++) {
		expect(inchesOf(centimetersOf(inches))).toBe(inches);
		expect(centimetersOf(inches) >= 120 && centimetersOf(inches) <= 220).toBe(true);
	}
	for (let pounds = heavy.min; pounds <= heavy.max; pounds++) {
		expect(poundsOf(kilosOf(pounds))).toBe(pounds);
		expect(kilosOf(pounds) >= 30 && kilosOf(pounds) <= 250).toBe(true);
	}
	expect(feetOf(inchesOf(170))).toEqual([5, 7]);
});
