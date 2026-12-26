import { abdos } from './abdos.ts';
import { assis } from './assis.ts';
import { cardio } from './cardio.ts';
import { complements } from './complements.ts';
import { duo } from './duo.ts';
import { endurance } from './endurance.ts';
import { adaptes } from './adaptes.ts';
import { equilibre } from './equilibre.ts';
import { buildCrafted } from './fabrique.ts';
import { fauteuil } from './fauteuil.ts';
import { forme } from './forme.ts';
import { NO_HANDS, ONE_HAND, ONE_LEG, STAND_ONE_LEG } from './membres.ts';
import { mobilite } from './mobilite.ts';
import { musculation } from './musculation.ts';
import { nouveautes } from './nouveautes.ts';
import { quotidien } from './quotidien.ts';
import { renforcement } from './renforcement.ts';
import { souplesse } from './souplesse.ts';
import type { Exercise } from './types.ts';
import { buildVariants } from './variantes.ts';
import { yoga } from './yoga.ts';

const ready: Exercise[] = [...musculation, ...renforcement, ...cardio, ...mobilite, ...equilibre, ...endurance, ...assis, ...yoga, ...forme, ...fauteuil, ...complements, ...abdos, ...souplesse, ...adaptes, ...duo, ...nouveautes, ...quotidien];
const all = [...ready, ...buildCrafted((id) => ready.find((exercise) => exercise.id === id)!)];
/** Exercices de base, sans leurs variantes : c'est là que le programme et les remplacements choisissent. */
export const core: readonly Exercise[] = all.map((exercise) => ({
	hands: NO_HANDS.has(exercise.id) ? 0 : ONE_HAND.has(exercise.id) ? 1 : 2,
	oneLeg: ONE_LEG.has(exercise.id) || STAND_ONE_LEG.has(exercise.id),
	...exercise
}));

const byId = new Map(core.map((exercise) => [exercise.id, exercise]));
const built = buildVariants((id) => byId.get(id));
/** Variantes de chaque exercice de base. */
const family = new Map<string, Exercise[]>();
for (const exercise of built) family.set(exercise.variantOf!, [...(family.get(exercise.variantOf!) ?? []), exercise]);
/** Tous les exercices, chacun suivi de ses variantes. Pour choisir ceux d'une personne, passer par `safeExercises`. */
export const catalog: readonly Exercise[] = core.flatMap((exercise) => [exercise, ...(family.get(exercise.id) ?? [])]);
for (const exercise of built) byId.set(exercise.id, exercise);

/** Les autres façons de faire le même exercice : la base d'abord, puis ses variantes. */
export const variantsOf = ({ id, variantOf }: Exercise): Exercise[] =>
	[byId.get(variantOf ?? id)!, ...(family.get(variantOf ?? id) ?? [])].filter((exercise) => exercise.id !== id);
export const findExercise = (id: string | undefined) => (id ? byId.get(id) : undefined);
