import type { Reason } from '../engine/health.ts';
import { catalogText } from './catalog.ts';
import { profileText } from './profile.ts';

/** Consigne de santé d'un exercice. */
export const reasonText = (reason: Reason): string =>
	// « Pas avant l'âge » vaut pour les plus jeunes ; les règles des 65 ans ont leur propre consigne.
	reason.from === 'age' && reason.note === 'pas-pour-toi' ? profileText().catalog.young : catalogText().notes[reason.note];
