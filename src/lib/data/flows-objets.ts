import { plan, type FlowPlan } from './flow-plan.ts';
import type { Prop } from './types.ts';

/**
 * Séances autour d'un objet de la maison ou d'un accessoire fabriqué. Mêmes règles que dans flows.ts.
 * Celles d'un accessoire à fabriquer ne sont dans la liste que si la personne l'a ; sa page y mène toujours.
 */
export const OBJECT_FLOWS = ['avec-sac', 'avec-bouteilles', 'avec-boudin', 'avec-chevilleres', 'avec-balle', 'avec-echelle', 'avec-obstacles', 'avec-carre', 'avec-sangle', 'avec-brique'] as const;

const using = (object: Prop, made: FlowPlan): FlowPlan => ({ ...made, object });
const STAND = ['debout'] as const;
const BOTH = ['debout', 'sol'] as const;

export const objects: Record<(typeof OBJECT_FLOWS)[number], FlowPlan> = {
	'avec-sac': using('sac', plan('renfo', BOTH, `
		1 cercles-bras
		1! squat-sac squat assis-debout
		1! rowing-sac pompe-mur
		1! souleve-roumain-sac charniere-hanche
		2! developpe-sac boxe
		2! curl-sac mollets-debout
		2! porter-sac marche-gainee
		3! extension-triceps-sac rotation-debout
		2! developpe-sol-sac pompe-genoux dead-bug
		2 genou-poitrine`, 'savasana papillon')),
	'avec-bouteilles': using('bouteilles', plan('renfo', BOTH, `
		1 cercles-bras
		1! squat-presse-bouteilles squat assis-debout
		1! rowing-penche-bouteilles pompe-mur
		1! curl-bouteilles mollets-debout
		1! developpe-epaules-bouteilles boxe
		2! elevations-laterales-bouteilles charniere-hanche
		2! kickback-bouteilles rotation-debout
		3! oiseau-bouteilles marche-gainee
		2! developpe-sol-bouteilles pompe-genoux dead-bug
		2 genou-poitrine`, 'savasana papillon')),
	'avec-boudin': using('boudin', plan('renfo', BOTH, `
		1 cercles-bras
		2 balancement-jambe
		1! squat-boudin squat assis-debout
		1! rowing-boudin pompe-mur
		1! souleve-roumain-boudin charniere-hanche
		2! fente-arriere-boudin fente-arriere mini-squat-appui
		2! porter-boudin marche-gainee
		1! pont-boudin pont-fessier bascule-bassin
		2! developpe-sol-boudin pompe-genoux dead-bug
		2 genou-poitrine
		3 fessier-allonge`, 'savasana papillon')),
	'avec-chevilleres': using('chevilleres', plan('renfo', ['assis', 'debout', 'sol'], `
		1 chevilles-assises
		1! extension-genou-lestee extension-genou-bureau
		2! marche-assise-lestee marche-assise
		1! hanche-appui-lestee hanche-appui
		1! flexion-jambe-lestee mollets-appui
		2! abduction-lestee abduction-allongee
		2! adduction-lestee adduction-allongee
		3! extension-hanche-lestee extension-hanche-sol pont-fessier
		2 fessier-allonge`, 'genou-poitrine savasana')),
	'avec-balle': using('balle', plan('souplesse', ['assis', 'debout'], `
		1 cercles-poignets
		1 serrage-balle
		1 massage-pied-balle
		2 chevilles-assises
		2 etirement-poignets
		1 massage-dos-balle ouverture-poitrine
		2 balle-des-yeux pieds-decales
		2 anges-mur pectoraux-mur
		2 etirement-triceps
		3 etirement-mollets
		3 inclinaison-laterale`, 'montagne')),
	'avec-echelle': using('echelle', plan('cardio', STAND, `
		1 marche-sur-place
		1! echelle-un-pied talons-avant
		1! echelle-cote pas-lateral
		1! echelle-dedans-dehors jack-sans-saut
		1! echelle-croisee coude-genou
		2! echelle-genoux genoux-marches
		2! talons-fesses-marches
		3! boxe
		2 etirement-mollets
		3 etirement-quadriceps`, 'montagne')),
	'avec-obstacles': using('obstacles', plan('cardio', STAND, `
		1 balancement-jambe
		1! obstacles-genoux marche-gainee
		1! obstacles-cote pas-lateral
		1! genoux-marches
		1! pas-croises coude-genou
		2! obstacles-saut squat mini-squat-appui
		2! talons-fesses-marches
		3! mollets-debout
		2 etirement-mollets
		3 etirement-quadriceps`, 'montagne')),
	'avec-carre': using('carre', plan('renfo', STAND, `
		1 mobilite-cheville
		1! mini-squat-carre mini-squat-appui
		1! pieds-ligne-carre pieds-decales
		1! hanche-appui
		1! une-jambe-carre transfert-poids
		2! mollets-appui
		2! genou-leve-carre pas-avant-arriere
		3! abduction-bureau
		2 etirement-mollets
		3 etirement-soleaire`, 'montagne')),
	'avec-sangle': using('sangle', plan('souplesse', ['sol'], `
		1 bascule-bassin
		1 mollets-sangle tete-genou
		2 papillon
		1 ischios-sangle ischios-allonge
		2 torsion-allongee
		1 quadriceps-sangle repos-ventre
		2 posture-enfant
		3 rotation-thoracique
		2 genou-poitrine`, 'savasana papillon')),
	'avec-brique': using('brique', plan('yoga', BOTH, `
		1 montagne
		1 pince-brique demi-pince-debout
		2 guerrier-deux
		1 triangle-brique inclinaison-laterale
		2 deesse etirement-adducteurs
		2 chat-vache
		1 pont-brique demi-pont bascule-bassin
		2 papillon
		3 torsion-allongee
		2 genou-poitrine`, 'savasana'))
};
