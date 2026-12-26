import type { Exercise } from '../data/types.ts';
import { variants, type Twist } from '../data/variantes.ts';
import { loadFrom, type Units } from '../units.ts';
import { assess } from './assess.ts';
import { isLoaded } from './dose.ts';
import { checkExercise } from './health.ts';
import { LIMITS } from './limits.ts';
import type { Item } from './program-types.ts';
import type { Day, Level, Profile } from './types.ts';

/** Comment tenir la charge : `deux` = deux haltères de ce poids, `barre` = barre comprise. */
export type Hold = 'un' | 'deux' | 'kettlebell' | 'barre' | 'machine' | 'sac' | 'bouteille' | 'bouteilles' | 'bidon' | 'cabas' | 'boudin' | 'chevilleres' | 'enrouleur';
export interface Suggestion {
	/** En kilos, un poids qui existe dans le matériel courant. */
	load: number;
	hold: Hold;
	/** Un adulte n'a pas donné son poids : l'estimation part d'une personne moyenne. */
	rough?: true;
}

/**
 * Une répétition maximale de ceux qui débutent et de ceux qui ont au moins six mois de pratique
 * (« Beginner » et « Novice » de Strength Level), en kilos, selon le poids du corps.
 * Pour les haltères : un seul des deux. Pour la barre : barre comprise.
 */
type Row = [body: number, beginner: number, novice: number];
const REFERENCES = {
	bench: { homme: [[60, 37, 53], [80, 56, 75], [100, 73, 95]], femme: [[50, 14, 25], [60, 19, 31], [80, 26, 40]] },
	squat: { homme: [[60, 49, 71], [80, 75, 101], [100, 98, 128]], femme: [[50, 26, 42], [60, 32, 49], [80, 42, 62]] },
	deadlift: { homme: [[60, 61, 86], [80, 89, 119], [100, 114, 148]], femme: [[50, 34, 52], [60, 40, 60], [80, 52, 74]] },
	press: { homme: [[60, 21, 32], [80, 33, 46], [100, 44, 59]], femme: [[50, 10, 17], [60, 12, 20], [80, 17, 26]] },
	dbBench: { homme: [[60, 13, 20], [80, 19, 28], [100, 25, 36]], femme: [[50, 5, 10], [60, 7, 12], [80, 9, 15]] },
	dbCurl: { homme: [[60, 6, 11], [80, 8, 14], [100, 11, 17]], femme: [[50, 3, 6], [60, 4, 7], [80, 5, 9]] },
	dbRaise: { homme: [[60, 3, 7], [80, 5, 10], [100, 7, 12]], femme: [[50, 3, 5], [60, 3, 6], [80, 4, 6]] },
	dbRow: { homme: [[60, 12, 21], [80, 19, 30], [100, 26, 38]], femme: [[50, 8, 12], [60, 9, 14], [80, 11, 17]] },
	dbPress: { homme: [[60, 10, 15], [80, 15, 22], [100, 20, 28]], femme: [[50, 5, 8], [60, 6, 10], [80, 8, 12]] },
	goblet: { homme: [[60, 11, 21], [80, 15, 26], [100, 19, 31]], femme: [[50, 9, 16], [60, 10, 17], [80, 11, 19]] },
	dbHinge: { homme: [[60, 12, 21], [80, 19, 30], [100, 25, 37]], femme: [[50, 9, 16], [60, 10, 17], [80, 12, 20]] },
	legPress: { homme: [[60, 71, 115], [80, 109, 162], [100, 144, 205]], femme: [[50, 39, 73], [60, 49, 87], [80, 67, 111]] },
	pulldown: { homme: [[60, 35, 50], [80, 47, 64], [100, 57, 76]], femme: [[50, 20, 30], [60, 23, 33], [80, 27, 38]] },
	legExtension: { homme: [[60, 36, 57], [80, 48, 72], [100, 58, 85]], femme: [[50, 19, 34], [60, 22, 38], [80, 27, 44]] }
} satisfies Record<string, Record<'homme' | 'femme', Row[]>>;

/**
 * Repère, part de ce repère et prise de chaque exercice avec charge. Une part de 1 : l'exercice du
 * repère, ou presque. Les autres parts sont un choix de l'application, volontairement bas.
 */
export const LOADS: Record<string, [reference: keyof typeof REFERENCES, share: number, hold: Hold]> = {
	'squat-goblet': ['goblet', 1, 'un'],
	'squat-sumo-haltere': ['goblet', 1.2, 'un'],
	'pont-fessier-haltere': ['goblet', 1, 'un'],
	'fente-arriere-halteres': ['goblet', 0.5, 'deux'],
	'squat-bulgare-halteres': ['goblet', 0.45, 'deux'],
	'fente-marchee-halteres': ['goblet', 0.45, 'deux'],
	'montee-marche-halteres': ['goblet', 0.45, 'deux'],
	'souleve-roumain-halteres': ['dbHinge', 1, 'deux'],
	'souleve-une-jambe-haltere': ['dbHinge', 0.5, 'deux'],
	'mollets-halteres': ['dbHinge', 1, 'deux'],
	'haussement-epaules-halteres': ['dbHinge', 0.9, 'deux'],
	'fente-laterale-halteres': ['goblet', 0.35, 'deux'],
	'developpe-arnold': ['dbPress', 0.8, 'deux'],
	'rowing-planche-halteres': ['dbRow', 0.5, 'deux'],
	'curl-inverse-halteres': ['dbCurl', 0.6, 'deux'],
	'curl-poignets-halteres': ['dbCurl', 0.5, 'deux'],
	'kickback-halteres': ['dbCurl', 0.5, 'deux'],
	'squat-presse-halteres': ['dbPress', 0.8, 'deux'],
	'developpe-couche-halteres': ['dbBench', 1, 'deux'],
	'developpe-sol-halteres': ['dbBench', 0.9, 'deux'],
	'developpe-incline-halteres': ['dbBench', 0.85, 'deux'],
	'developpe-crush': ['dbBench', 0.7, 'deux'],
	'developpe-epaules-halteres': ['dbPress', 1, 'deux'],
	'developpe-epaules-assis': ['dbPress', 0.95, 'deux'],
	'epaule-un-bras-assis': ['dbPress', 0.9, 'un'],
	'elevations-laterales': ['dbRaise', 1, 'deux'],
	'elevations-assises': ['dbRaise', 0.9, 'deux'],
	'elevations-frontales': ['dbRaise', 0.9, 'deux'],
	'oiseau-halteres': ['dbRaise', 0.8, 'deux'],
	'rowing-haltere': ['dbRow', 1, 'un'],
	'rowing-un-bras-assis': ['dbRow', 0.6, 'un'],
	'rowing-penche-halteres': ['dbRow', 0.8, 'deux'],
	'pullover-haltere': ['dbRow', 0.8, 'un'],
	'curl-halteres': ['dbCurl', 1, 'deux'],
	'curl-assis': ['dbCurl', 0.9, 'deux'],
	'curl-marteau': ['dbCurl', 1, 'deux'],
	'curl-concentre': ['dbCurl', 0.8, 'un'],
	'barre-front-halteres': ['dbCurl', 0.8, 'deux'],
	'crunch-haltere': ['dbCurl', 0.8, 'un'],
	'extension-triceps-haltere': ['dbPress', 0.8, 'un'],
	'triceps-assis': ['dbPress', 0.8, 'un'],
	'marche-fermier': ['dbHinge', 1, 'deux'],
	'porter-sac': ['dbHinge', 0.6, 'sac'],
	'curl-bouteilles': ['dbCurl', 1, 'bouteilles'],
	'elevations-laterales-bouteilles': ['dbRaise', 1, 'bouteilles'],
	'elevations-frontales-bouteilles': ['dbRaise', 0.9, 'bouteilles'],
	'developpe-epaules-bouteilles': ['dbPress', 1, 'bouteilles'],
	'oiseau-bouteilles': ['dbRaise', 0.8, 'bouteilles'],
	'rowing-penche-bouteilles': ['dbRow', 0.8, 'bouteilles'],
	'kickback-bouteilles': ['dbCurl', 0.5, 'bouteilles'],
	'extension-triceps-bouteille': ['dbPress', 0.8, 'bouteille'],
	'developpe-sol-bouteilles': ['dbBench', 0.9, 'bouteilles'],
	'curl-poignets-bouteilles': ['dbCurl', 0.5, 'bouteilles'],
	'fente-arriere-bouteilles': ['goblet', 0.5, 'bouteilles'],
	'squat-presse-bouteilles': ['dbPress', 0.8, 'bouteilles'],
	'crunch-bouteille': ['dbCurl', 0.8, 'bouteille'],
	'rotation-russe-bouteille': ['dbCurl', 0.7, 'bouteille'],
	'curl-assis-bouteilles': ['dbCurl', 0.9, 'bouteilles'],
	'elevations-assises-bouteilles': ['dbRaise', 0.9, 'bouteilles'],
	'developpe-epaules-assis-bouteilles': ['dbPress', 0.95, 'bouteilles'],
	'triceps-assis-bouteille': ['dbPress', 0.8, 'bouteille'],
	'squat-bidon': ['goblet', 1, 'bidon'],
	'souleve-bidon': ['goblet', 1.3, 'bidon'],
	'rowing-bidon': ['dbRow', 1, 'bidon'],
	'porter-bidon': ['dbHinge', 1, 'bidon'],
	'marche-cabas': ['dbHinge', 0.9, 'cabas'],
	'haussement-cabas': ['dbHinge', 0.8, 'cabas'],
	'mollets-cabas': ['dbHinge', 0.8, 'cabas'],
	'squat-sac': ['goblet', 0.8, 'sac'],
	'souleve-roumain-sac': ['dbHinge', 1, 'sac'],
	'rowing-sac': ['dbRow', 1, 'sac'],
	'curl-sac': ['dbCurl', 1.4, 'sac'],
	'developpe-sac': ['dbPress', 1.2, 'sac'],
	'extension-triceps-sac': ['dbPress', 0.7, 'sac'],
	'developpe-sol-sac': ['dbBench', 1.2, 'sac'],

	'squat-boudin': ['goblet', 0.8, 'boudin'],
	'souleve-roumain-boudin': ['dbHinge', 1, 'boudin'],
	'rowing-boudin': ['dbRow', 1, 'boudin'],
	'porter-boudin': ['dbHinge', 0.6, 'boudin'],
	'developpe-sol-boudin': ['dbBench', 1.2, 'boudin'],
	'pont-boudin': ['goblet', 1, 'boudin'],
	'fente-arriere-boudin': ['goblet', 0.6, 'boudin'],
	// Au bout d'une jambe tendue, un kilo compte déjà beaucoup.
	'extension-genou-lestee': ['legExtension', 0.06, 'chevilleres'],
	'flexion-jambe-lestee': ['legExtension', 0.05, 'chevilleres'],
	'abduction-lestee': ['legExtension', 0.04, 'chevilleres'],
	'adduction-lestee': ['legExtension', 0.04, 'chevilleres'],
	'extension-hanche-lestee': ['legExtension', 0.05, 'chevilleres'],
	'hanche-appui-lestee': ['legExtension', 0.04, 'chevilleres'],
	'marche-assise-lestee': ['legExtension', 0.05, 'chevilleres'],
	'enroule-poignets': ['dbCurl', 0.3, 'enrouleur'],

	'squat-kettlebell': ['goblet', 1, 'kettlebell'],
	'souleve-kettlebell': ['goblet', 1.3, 'kettlebell'],
	'swing-kettlebell': ['goblet', 1, 'kettlebell'],
	'fente-kettlebell': ['goblet', 0.6, 'kettlebell'],
	'rowing-kettlebell': ['dbRow', 1, 'kettlebell'],
	'developpe-kettlebell': ['dbPress', 0.9, 'kettlebell'],
	'epaule-kettlebell': ['dbPress', 0.9, 'kettlebell'],
	'porter-valise': ['dbHinge', 1, 'kettlebell'],
	'souleve-une-jambe-kettlebell': ['dbHinge', 0.6, 'kettlebell'],
	'swing-un-bras-kettlebell': ['goblet', 0.6, 'kettlebell'],
	'marche-rack-kettlebell': ['dbPress', 0.9, 'kettlebell'],

	'developpe-couche': ['bench', 1, 'barre'],
	'developpe-serre': ['bench', 0.85, 'barre'],
	'rowing-barre': ['bench', 0.8, 'barre'],
	'developpe-militaire': ['press', 1, 'barre'],
	'curl-barre': ['dbCurl', 1.8, 'barre'],
	'squat-barre': ['squat', 1, 'barre'],
	'squat-box': ['squat', 0.9, 'barre'],
	'squat-avant': ['squat', 0.8, 'barre'],
	'flexion-buste-barre': ['squat', 0.4, 'barre'],
	'fente-arriere-barre': ['squat', 0.4, 'barre'],
	'mollets-barre': ['squat', 0.6, 'barre'],
	'souleve-de-terre': ['deadlift', 1, 'barre'],
	'souleve-roumain': ['deadlift', 0.75, 'barre'],
	'hip-thrust': ['deadlift', 0.9, 'barre'],

	'presse-cuisses': ['legPress', 1, 'machine'],
	'extension-jambes-machine': ['legExtension', 1, 'machine'],
	'flexion-jambes-machine': ['legExtension', 0.75, 'machine'],
	'tirage-vertical-machine': ['pulldown', 1, 'machine'],
	'tirage-horizontal-machine': ['pulldown', 1, 'machine'],
	'developpe-machine': ['bench', 0.9, 'machine'],
	'developpe-epaules-machine': ['press', 1, 'machine'],
	'triceps-poulie': ['pulldown', 0.5, 'machine'],
	'curl-poulie': ['pulldown', 0.35, 'machine'],
	'rowing-poulie-debout': ['pulldown', 0.7, 'machine'],
	'fente-statique-leste': ['goblet', 0.45, 'deux'],
	'fente-avant-leste': ['goblet', 0.45, 'deux'],
	'fente-croisee-leste': ['goblet', 0.35, 'deux'],
	'descente-marche-leste': ['goblet', 0.3, 'deux'],
	'squat-pulse-leste': ['goblet', 0.45, 'deux'],
	'squat-mollets-leste': ['goblet', 0.45, 'deux'],
	'squat-cosaque-leste': ['goblet', 0.25, 'deux'],
	'squat-une-jambe-chaise-leste': ['goblet', 0.25, 'deux'],
	'pont-une-jambe-leste': ['goblet', 0.5, 'un'],
	'mollets-une-jambe-leste': ['dbHinge', 0.4, 'deux'],

	'mollets-presse': ['legPress', 0.6, 'machine'],
	'enroulement-poulie': ['pulldown', 0.5, 'machine'],
	'tirage-visage-poulie': ['pulldown', 0.4, 'machine'],
	'tirage-bras-tendus-poulie': ['pulldown', 0.4, 'machine']
};

/** Une variante plus dure, plus lente ou tenue se fait avec moins lourd que son exercice de base. */
const SHARES: Partial<Record<Twist, number>> = { lente: 0.85, pause: 0.85, 'une-et-demie': 0.75, arret: 0.8, rapide: 0.7, tenue: 0.7, impulsions: 0.75, 'un-bras': 0.95 };
const twistOf = new Map(variants.map(({ id, twist }) => [id, twist]));
/** Repère de poids d'un exercice, ou de l'exercice dont il est une variante. */
export function loadOf({ id, variantOf }: Pick<Exercise, 'id' | 'variantOf'>): (typeof LOADS)[string] | undefined {
	const own = LOADS[id];
	const base = variantOf ? LOADS[variantOf] : undefined;
	if (own || !base) return own;
	const twist = twistOf.get(id)!;
	const [reference, share, hold] = base;
	return [reference, share * (SHARES[twist] ?? 1), twist === 'kettlebell' ? 'kettlebell' : twist !== 'un-bras' ? hold : hold === 'deux' ? 'un' : hold === 'bouteilles' ? 'bouteille' : hold];
}

const upTo = (from: number, to: number, step: number) => Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step);
/** Poids qu'on trouve vraiment, dans l'unité affichée. */
const SIZES: Record<Units, Record<'haltere' | 'bouteille' | Exclude<Hold, 'un' | 'deux' | 'bouteille' | 'bouteilles'>, number[]>> = {
	metrique: {
		haltere: [...upTo(1, 10, 1), ...upTo(12, 60, 2)],
		kettlebell: [4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32],
		barre: [10, 15, ...upTo(20, 300, 2.5)],
		machine: upTo(5, 300, 5),
		sac: upTo(1, 20, 1),
		bouteille: [0.5, 1, 1.5, 2],
		bidon: upTo(1, 10, 1),
		cabas: upTo(1, 12, 1),
		boudin: upTo(2, 15, 1),
		chevilleres: [0.5, 1, 1.5, 2],
		enrouleur: [0.5, 1, 1.5, 2]
	},
	imperial: {
		haltere: [3, 5, 8, ...upTo(10, 120, 5)],
		kettlebell: upTo(10, 70, 5),
		barre: [15, 25, 35, ...upTo(45, 600, 5)],
		machine: upTo(10, 600, 10),
		sac: upTo(2, 44, 2),
		bouteille: [1, 2, 3, 4],
		bidon: upTo(2, 22, 2),
		cabas: upTo(2, 26, 2),
		boudin: upTo(4, 34, 2),
		chevilleres: [1, 2, 3, 4],
		enrouleur: [1, 2, 3, 4]
	}
};

/** Points [x, y] dans l'ordre : entre deux, une droite ; au-delà, la valeur du bord. */
function between(points: readonly (readonly [number, number])[], x: number): number {
	const next = points.findIndex(([at]) => at >= x);
	if (next === 0) return points[0]![1];
	if (next === -1) return points.at(-1)![1];
	const [[x0, y0], [x1, y1]] = [points[next - 1]!, points[next]!];
	return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
}
/** Part de la force d'un adulte de 20 à 40 ans, d'après les tableaux par âge du même site. */
const AGES = [[15, 0.85], [20, 1], [40, 1], [50, 0.88], [60, 0.74], [70, 0.6], [80, 0.48]] as const;
/** Sans poids connu : plutôt en dessous de la moyenne. */
const BODY = { homme: 70, femme: 58 };

function strongest(reference: keyof typeof REFERENCES, sex: 'homme' | 'femme', level: Level, weight = BODY[sex]): number {
	const rows: readonly Row[] = REFERENCES[reference][sex];
	const beginner = between(rows.map(([body, value]) => [body, value] as const), weight);
	const novice = between(rows.map(([body, , value]) => [body, value] as const), weight);
	// « Beginner » a déjà un mois de pratique.
	return level === 1 ? beginner * 0.85 : level === 2 ? (beginner + novice) / 2 : novice;
}

/** Un porté se compte en secondes : autant d'effort qu'une série de cette longueur. */
const CARRY_REPS = 15;

/**
 * Poids pour une toute première série, à corriger ensuite. Rien sans charge, avant l'âge des charges,
 * pour un exercice écarté, ou si même le plus léger des poids courants serait trop lourd.
 */
export function suggestLoad(exercise: Exercise, item: Item, profile: Profile, day: Day, system: Units): Suggestion | undefined {
	const known = loadOf(exercise);
	if (!known || item.ramp || item.most || !isLoaded(exercise)) return undefined;
	const limits = assess(profile, day);
	if (limits.loads === 'aucune') return undefined;
	const verdict = checkExercise(exercise, profile, day);
	if (verdict.status === 'interdit') return undefined;

	const [reference, share, hold] = known;
	const { sex, level, weight } = profile;
	const best = sex === 'neutre' ? (strongest(reference, 'homme', level, weight) + strongest(reference, 'femme', level, weight)) / 2 : strongest(reference, sex, level, weight);
	const light = limits.loads === 'legeres' || verdict.reasons.some(({ note }) => note === 'charge-legere' || note === 'coude-doux');
	const care = light ? 0.7 : limits.noMax ? 0.85 : 1;
	// Formule d'Epley : ce qu'on soulève n fois, à partir de ce qu'on soulève une seule fois.
	const reps = item.unit === 'reps' ? item.amount[0] + (item.reserve ?? 2) : CARRY_REPS;
	const kilos = (best * share * between(AGES, limits.age) * care) / (1 + reps / 30);

	const sizes = SIZES[system][hold === 'un' || hold === 'deux' ? 'haltere' : hold === 'bouteilles' ? 'bouteille' : hold];
	const size = sizes.findLast((value) => loadFrom(value, system) <= kilos);
	if (size === undefined) return undefined;
	const adult = limits.age >= LIMITS.adultAge;
	return { load: loadFrom(size, system), hold, ...(weight === undefined && adult ? { rough: true as const } : {}) };
}
