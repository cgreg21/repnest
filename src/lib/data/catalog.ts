import { abdos } from './abdos.ts';
import { assis } from './assis.ts';
import { cardio } from './cardio.ts';
import { complements } from './complements.ts';
import { endurance } from './endurance.ts';
import { equilibre } from './equilibre.ts';
import { fauteuil } from './fauteuil.ts';
import { forme } from './forme.ts';
import { mobilite } from './mobilite.ts';
import { musculation } from './musculation.ts';
import { renforcement } from './renforcement.ts';
import { souplesse } from './souplesse.ts';
import type { Exercise } from './types.ts';
import { yoga } from './yoga.ts';

/** Tous les exercices. Pour choisir ceux d'une personne, passer par `safeExercises`. */
export const catalog: readonly Exercise[] = [...musculation, ...renforcement, ...cardio, ...mobilite, ...equilibre, ...endurance, ...assis, ...yoga, ...forme, ...fauteuil, ...complements, ...abdos, ...souplesse];

const byId = new Map(catalog.map((exercise) => [exercise.id, exercise]));
export const findExercise = (id: string | undefined) => (id ? byId.get(id) : undefined);
