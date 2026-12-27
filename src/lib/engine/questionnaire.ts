import { ageOn } from './dates.ts';
import { askedDetails, assess, isTeen } from './assess.ts';
import { LIMITS } from './limits.ts';
import {
	LOADED,
	SCREENING,
	type Day,
	type Detail,
	type Equipment,
	type Health,
	type Profile,
	type ScreeningQuestion
} from './types.ts';

/** Profil en cours de saisie : ce qui n'a pas encore de réponse est absent. */
export type Draft = Partial<Omit<Profile, 'id' | 'health'>> & { id: string; health: Health };

export const PHASES = ['toi', 'corps', 'objectif', 'materiel', 'sante'] as const;
export type Phase = (typeof PHASES)[number];

export type StepId =
	| 'avertissement'
	| 'prenom'
	| 'naissance'
	| 'silhouette'
	| 'taille'
	| 'morphologie'
	| 'proportions'
	| 'niveau'
	| 'objectif'
	| 'rythme'
	| 'jours'
	| 'lieux'
	| 'materiel'
	| ScreeningQuestion
	| 'aide'
	| 'membres'
	| 'articulations'
	| 'general'
	| Detail
	| 'accord'
	| 'bilan';

export interface Step {
	id: StepId;
	phase: Phase;
}

export const HEIGHT = { min: 120, max: 220 } as const;
export const WEIGHT = { min: 30, max: 250 } as const;

export const newDraft = (id: string): Draft => ({
	id,
	equipment: [],
	days: [],
	health: { screening: {}, conditions: [], details: {} }
});

/** Écrans à parcourir. La liste s'allonge selon les réponses. */
export function stepsFor(draft: Draft, today: Day): Step[] {
	const steps: Step[] = [];
	const add = (phase: Phase, ...ids: StepId[]) => {
		for (const id of ids) steps.push({ id, phase });
	};
	add('toi', 'avertissement', 'prenom', 'naissance');
	if (draft.birth && ageOn(draft.birth, today) < LIMITS.minAge) return steps;
	const teen = draft.birth ? isTeen({ birth: draft.birth }, today) : false;
	add('corps', 'silhouette', 'taille');
	// Pas de question sur la corpulence pour les 13-17 ans.
	if (!teen) add('corps', 'morphologie');
	add('corps', 'proportions');
	add('objectif', 'niveau', 'objectif', 'rythme', 'jours');
	add('materiel', 'lieux', 'materiel');
	add('sante', ...SCREENING, 'aide', 'membres', 'articulations', 'general');
	if (draft.birth && draft.sex) {
		const person = { birth: draft.birth, sex: draft.sex, health: draft.health };
		add('sante', ...askedDetails(person, today));
		if (assess(person, today).needsClearance.length > 0) add('sante', 'accord');
	}
	add('sante', 'bilan');
	return steps;
}

const within = (value: number, { min, max }: { min: number; max: number }) =>
	value >= min && value <= max;

/** Vrai si l'écran a une réponse valable. Les écrans facultatifs le sont toujours. */
export function isAnswered(id: StepId, draft: Draft, today: Day): boolean {
	const { health } = draft;
	switch (id) {
		case 'prenom':
			return Boolean(draft.name?.trim());
		case 'naissance':
			return (
				/^\d{4}-(0[1-9]|1[0-2])$/.test(draft.birth ?? '') &&
				within(ageOn(draft.birth!, today), { min: LIMITS.minAge, max: 110 })
			);
		case 'silhouette':
			return draft.sex !== undefined;
		case 'taille':
			return (
				(draft.height === undefined || within(draft.height, HEIGHT)) &&
				(draft.weight === undefined || within(draft.weight, WEIGHT))
			);
		case 'morphologie':
			return draft.build !== undefined;
		case 'proportions':
			return draft.legs !== undefined && draft.arms !== undefined;
		case 'niveau':
			return draft.level !== undefined;
		case 'objectif':
			return draft.goal !== undefined;
		case 'rythme':
			return draft.sessions !== undefined && draft.minutes !== undefined;
		case 'lieux':
			return Boolean(draft.places?.length);
		case 'coeur':
		case 'poitrine':
		case 'malaise':
		case 'souffle':
		case 'operation':
		case 'avis':
			return health.screening[id] !== undefined;
		case 'dos-alerte':
		case 'hypertension-stable':
		case 'asthme-controle':
		case 'diabete-hypo':
		case 'diabete-complication':
		case 'arthrose-poussee':
		case 'osteoporose-fracture':
		case 'grossesse-semaine':
		case 'accouchement-date':
		case 'cesarienne':
		case 'perinee':
		case 'chute':
		case 'appui-jambes':
		case 'jambes-actives':
		case 'debout-appui':
		case 'moelle':
		case 'prothese-jambe':
		case 'main-active':
			return health.details[id] !== undefined;
		default:
			return true;
	}
}

export const firstMissing = (draft: Draft, today: Day) =>
	stepsFor(draft, today).find((step) => !isAnswered(step.id, draft, today));

/** Matériel proposé : pas de charge extérieure avant l'âge prévu. */
export const allowedEquipment = (all: readonly Equipment[], birth: string, today: Day) =>
	ageOn(birth, today) < LIMITS.loadAge ? all.filter((item) => !LOADED.includes(item)) : [...all];

/** Profil complet, ou undefined s'il manque une réponse. */
export function finish(draft: Draft, today: Day, now: number): Profile | undefined {
	if (firstMissing(draft, today)) return undefined;
	const teen = isTeen({ birth: draft.birth! }, today);
	return {
		id: draft.id,
		name: draft.name!.trim(),
		createdAt: draft.createdAt ?? now,
		birth: draft.birth!,
		sex: draft.sex!,
		height: draft.height,
		weight: teen ? undefined : draft.weight,
		build: teen ? 'intermediaire' : draft.build!,
		legs: draft.legs!,
		arms: draft.arms!,
		level: draft.level!,
		goal: draft.goal!,
		places: draft.places!,
		equipment: allowedEquipment(draft.equipment ?? [], draft.birth!, today),
		...(draft.made?.length ? { made: draft.made } : {}),
		sessions: draft.sessions!,
		minutes: draft.minutes!,
		days: [...(draft.days ?? [])].sort((a, b) => a - b),
		health: draft.health
	};
}
