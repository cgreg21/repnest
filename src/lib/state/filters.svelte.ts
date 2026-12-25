import type { Category } from '#lib/data/types.ts';
import type { Equipment, Level, Place } from '#lib/engine/types.ts';
import type { Muscle } from '#lib/silhouette/types.ts';

/** Catégories, plus deux façons de chercher qui les traversent. */
export type Kind = Category | 'yoga' | 'assis';

const EMPTY = {
	search: '',
	category: '' as Kind | '',
	muscle: '' as Muscle | '',
	equipment: '' as Equipment | 'aucun' | '',
	place: '' as Place | '',
	level: '' as `${Level}` | ''
};

/** Filtres de la page Exercices, gardés quand on revient d'une fiche. */
class Filters {
	values = $state({ ...EMPTY });
	group = $state<'ok' | 'autre' | 'ecarte'>('ok');
	/** Filtres du volet, sans la recherche ni la catégorie. */
	get active() {
		const { muscle, equipment, place, level } = this.values;
		return [muscle, equipment, place, level].filter(Boolean).length;
	}
	reset() {
		this.values = { ...EMPTY };
	}
}
export const filters = new Filters();
