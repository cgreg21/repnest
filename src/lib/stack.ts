/** Onglets de la barre du bas, dans l'ordre. */
export const TABS: readonly string[] = ['/', '/programme', '/exercices'];
/** Écrans qui occupent tout le téléphone, sans barre en haut ni en bas. */
export const FULL: readonly string[] = ['/seance', '/questionnaire'];

/** Écrans au-dessus d'une page ouverte directement : ses listes, puis l'accueil. */
const above = (path: string): string[] => {
	const parts = path.split('/').slice(1, -1);
	return path === '/' ? [] : ['/', ...parts.map((_, i) => `/${parts.slice(0, i + 1).join('/')}`)];
};

/**
 * Écrans traversés après une visite, le dernier étant affiché. L'accueil est toujours en bas : le
 * bouton retour y mène depuis n'importe où, et un écran déjà traversé n'est jamais empilé deux fois.
 */
export function visit(stack: readonly string[], path: string): string[] {
	if (path === '/') return ['/'];
	if (TABS.includes(path)) return ['/', path];
	// Un questionnaire fini ne se rouvre pas avec le bouton retour.
	const kept = stack.filter((item) => item !== '/questionnaire' || item === path);
	const at = kept.indexOf(path);
	if (at >= 0) return kept.slice(0, at + 1);
	return [...(kept.length > 0 ? kept : above(path)), path];
}

/** On revient d'un détail vers un écran déjà ouvert : il se retrouve là où on l'avait laissé. */
export const isReturn = (stack: readonly string[], to: string): boolean => {
	const from = stack.at(-1);
	return from !== undefined && from !== to && stack.includes(to) && !TABS.includes(from) && !FULL.includes(from);
};
