import { pastSessions } from '#lib/state/data.ts';
import { profiles } from '#lib/state/profiles.svelte.ts';
import { plan } from '#lib/state/program.svelte.ts';
import { current } from '#lib/state/run.svelte.ts';
import type { PageLoad } from './$types';

/** Tout est lu avant d'ouvrir la page : elle arrive complète, sans rien calculer pendant l'animation. */
export const load: PageLoad = async () => {
	await profiles.load();
	const profile = profiles.active;
	if (!profile) return {};
	await Promise.all([plan.load(profile), current.load(profile)]);
	return { past: await pastSessions(profile.id, plan.program?.id) };
};
