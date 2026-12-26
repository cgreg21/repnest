/** Mesures affichées. Tout est enregistré en kilos et en centimètres : changer d'unité ne perd rien. */
export const UNITS = ['metrique', 'imperial'] as const;
export type Units = (typeof UNITS)[number];
export const UNIT_CHOICES = ['auto', ...UNITS] as const;
export type UnitChoice = (typeof UNIT_CHOICES)[number];

const POUND = 0.45359237;
const INCH = 2.54;

/** Sans choix, celles du téléphone : les livres et les pouces ne sont la règle qu'aux États-Unis. */
export const pickUnits = (choice: unknown, region: string): Units =>
	UNITS.find((units) => units === choice) ?? (/-US$/i.test(region) ? 'imperial' : 'metrique');

/** Charge affichée, à la demi-livre près : une valeur saisie se relit telle quelle. */
export const loadIn = (kilos: number, units: Units) => (units === 'imperial' ? Math.round((kilos / POUND) * 2) / 2 : kilos);
export const loadFrom = (value: number, units: Units) => (units === 'imperial' ? Math.round(value * POUND * 100) / 100 : value);

export const poundsOf = (kilos: number) => Math.round(kilos / POUND);
export const kilosOf = (pounds: number) => Math.round(pounds * POUND * 10) / 10;
export const inchesOf = (centimeters: number) => Math.round(centimeters / INCH);
export const centimetersOf = (inches: number) => Math.round(inches * INCH);
export const feetOf = (inches: number): [feet: number, inches: number] => [Math.floor(inches / 12), inches % 12];
/** Bornes en pouces ou en livres, à l'intérieur de celles en centimètres ou en kilos. */
export const inside = ({ min, max }: { min: number; max: number }, to: (value: number) => number, back: (value: number) => number) => {
	let [low, high] = [to(min), to(max)];
	while (back(low) < min) low++;
	while (back(high) > max) high--;
	return { min: low, max: high };
};
