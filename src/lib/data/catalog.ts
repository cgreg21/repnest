import { abdos } from './abdos.ts';
import { assis } from './assis.ts';
import { cardio } from './cardio.ts';
import { complements } from './complements.ts';
import { duo } from './duo.ts';
import { endurance } from './endurance.ts';
import { adaptes } from './adaptes.ts';
import { equilibre } from './equilibre.ts';
import { fauteuil } from './fauteuil.ts';
import { forme } from './forme.ts';
import { NO_HANDS, ONE_HAND, ONE_LEG } from './membres.ts';
import { mobilite } from './mobilite.ts';
import { musculation } from './musculation.ts';
import { nouveautes } from './nouveautes.ts';
import { renforcement } from './renforcement.ts';
import { souplesse } from './souplesse.ts';
import type { Exercise } from './types.ts';
import { yoga } from './yoga.ts';

const all: Exercise[] = [...musculation, ...renforcement, ...cardio, ...mobilite, ...equilibre, ...endurance, ...assis, ...yoga, ...forme, ...fauteuil, ...complements, ...abdos, ...souplesse, ...adaptes, ...duo, ...nouveautes];
/** Tous les exercices. Pour choisir ceux d'une personne, passer par `safeExercises`. */
export const catalog: readonly Exercise[] = all.map((exercise) => ({
	hands: NO_HANDS.has(exercise.id) ? 0 : ONE_HAND.has(exercise.id) ? 1 : 2,
	oneLeg: ONE_LEG.has(exercise.id),
	...exercise
}));

const byId = new Map(catalog.map((exercise) => [exercise.id, exercise]));
export const findExercise = (id: string | undefined) => (id ? byId.get(id) : undefined);
