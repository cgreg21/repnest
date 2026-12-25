import { cardio } from './cardio.ts';
import { endurance } from './endurance.ts';
import { equilibre } from './equilibre.ts';
import { mobilite } from './mobilite.ts';
import { musculation } from './musculation.ts';
import { renforcement } from './renforcement.ts';
import type { Exercise } from './types.ts';

/** Tous les exercices. Pour choisir ceux d'une personne, passer par `safeExercises`. */
export const catalog: readonly Exercise[] = [...musculation, ...renforcement, ...cardio, ...mobilite, ...equilibre, ...endurance];

const byId = new Map(catalog.map((exercise) => [exercise.id, exercise]));
export const findExercise = (id: string | undefined) => (id ? byId.get(id) : undefined);
