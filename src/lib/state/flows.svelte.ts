import type { FlowKind } from '#lib/data/flows.ts';
import type { FlowPlace } from '#lib/engine/flow.ts';

/** Choix de la page des séances guidées, gardés le temps de la visite : on les retrouve au retour. */
export const flowView = $state<{ kind?: FlowKind; place?: FlowPlace }>({});
