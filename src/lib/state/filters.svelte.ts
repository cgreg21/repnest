import { CATEGORIES, type Category, type Exercise } from '#lib/data/types.ts';
import { isBare, isDuo } from '#lib/engine/select.ts';
import type { Equipment, Level, Place } from '#lib/engine/types.ts';
import type { Muscle } from '#lib/silhouette/types.ts';

/** Catégories, plus deux familles qui les traversent. */
export type Kind = Category | 'yoga' | 'assis';
export const KINDS: readonly Kind[] = [...CATEGORIES, 'yoga', 'assis'];
export const isKind = (item: Exercise, kind: Kind) =>
	kind === 'yoga' ? item.yoga === true : kind === 'assis' ? item.posture.startsWith('assis') : item.category === kind;

/** Raccourcis de la page Exercices. Plusieurs à la fois : il faut répondre à tous. */
export const QUICK = ['sans', 'assis', 'mobilite', 'duo'] as const;
export type Quick = (typeof QUICK)[number];
const quick: Record<Quick, (item: Exercise) => boolean> = {
	sans: isBare,
	assis: (item) => isKind(item, 'assis'),
	mobilite: (item) => isKind(item, 'mobilite'),
	duo: isDuo
};

const EMPTY = {
	category: '' as Kind | '',
	muscle: '' as Muscle | '',
	equipment: '' as Equipment | 'aucun' | '',
	place: '' as Place | '',
	level: '' as `${Level}` | '',
	/** Exercices de base, ou leurs variantes. */
	version: '' as 'base' | 'variante' | ''
};

/** Filtres de la page Exercices, gardés quand on revient d'une fiche. */
class Filters {
	values = $state({ ...EMPTY });
	group = $state<'ok' | 'autre' | 'ecarte'>('ok');
	quick = $state<Quick[]>([]);
	toggle(name: Quick) {
		this.quick = this.quick.includes(name) ? this.quick.filter((item) => item !== name) : [...this.quick, name];
	}
	/** Ce qui se voit toujours en haut de la page, quel que soit l'affichage. */
	allows(item: Exercise) {
		return this.quick.every((key) => quick[key](item));
	}
	reset() {
		this.values = { ...EMPTY };
		this.quick = [];
	}
}
export const filters = new Filters();
