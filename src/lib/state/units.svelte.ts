import { i18n } from '#lib/i18n/index.svelte.ts';
import { feetOf, inchesOf, loadFrom, loadIn, pickUnits, type Units } from '#lib/units.ts';
import { settings } from './settings.svelte.ts';

const write = (value: number) => String(value).replace('.', i18n.t.decimal);

/** Charges et tailles dans les mesures choisies. */
export const units = {
	get system(): Units {
		return pickUnits(settings.value.units, i18n.region);
	},
	/** « kg » ou « lb ». */
	get mass() {
		return this.system === 'imperial' ? 'lb' : 'kg';
	},
	/** Nombre à montrer pour une charge en kilos, et l'inverse. */
	loadValue(kilos: number) {
		return loadIn(kilos, this.system);
	},
	loadFrom(value: number) {
		return loadFrom(value, this.system);
	},
	/** « 12,5 kg » ou « 27.5 lb », jamais coupé en fin de ligne. */
	load(kilos: number) {
		return `${write(this.loadValue(kilos))}\u00a0${this.mass}`;
	},
	/** « 170 cm » ou « 5′ 7″ ». */
	height(centimeters: number) {
		if (this.system === 'metrique') return `${centimeters} cm`;
		const [feet, inches] = feetOf(inchesOf(centimeters));
		return `${feet}′ ${inches}″`;
	}
};
