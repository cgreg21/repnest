import type { RouteId } from '$app/types';

type Page = Exclude<RouteId, `${string}[${string}`> | `/exercices/${string}` | `/programme/${string}` | `/yoga/${string}`;

/**
 * Adresse d'une page, avec le sous-dossier où l'application est servie (voir `vite.config.ts`).
 * Fait la même chose que `resolve()` de SvelteKit, en plus léger : l'accueil doit rester sous 100 Ko.
 */
export const pathTo = (page: Page | `${Page}?${string}` | `${Page}#${string}`): string => __BASE__ + page;
