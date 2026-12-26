import { ageOn, daysBetween, weeksSince } from './dates.ts';
import { LIMITS } from './limits.ts';
import {
	ADAPTED,
	GENERAL,
	JOINTS,
	MATERNITY,
	SCREENING,
	type Condition,
	type Day,
	type Detail,
	type Intensity,
	type Profile,
	type ScreeningQuestion
} from './types.ts';

/** Ce qui décide des règles de santé. */
export type Person = Pick<Profile, 'birth' | 'sex' | 'health'>;

/** Raisons de ne pas proposer de programme. */
export type Block =
	| 'trop-jeune'
	| 'incomplet'
	| 'a-refaire'
	| 'accord'
	| 'urgence-dos'
	| 'asthme'
	| 'poussee'
	| 'terme-depasse';

/** Conditions sans conseil général : leurs consignes sont données exercice par exercice. */
const QUIET = ['hernie', 'epaule', 'coude', 'poignet', 'hanche', 'genou', 'cheville'] as const;
type Quiet = (typeof QUIET)[number];

export type Advice =
	| Exclude<Condition, Quiet>
	| 'diabete-hypo'
	| 'ado'
	| 'ado-charge'
	| 'senior'
	| 'chute'
	| 'moelle'
	| 'reprise';

export interface Assessment {
	age: number;
	/** Vide : l'application peut proposer des exercices. */
	blocks: Block[];
	/** Réponses qui exigent un accord médical, même s'il a déjà été confirmé. */
	needsClearance: (ScreeningQuestion | Condition | 'moelle')[];
	maxIntensity: Intensity;
	/** Répétitions à toujours garder en réserve. */
	minReserve: number;
	loads: 'aucune' | 'legeres' | 'normales';
	/** Interdit les tests de charge maximale et les séries jusqu'à l'échec. */
	noMax: boolean;
	advice: Advice[];
}

export const isTeen = (person: Pick<Person, 'birth'>, today: Day) =>
	ageOn(person.birth, today) < LIMITS.adultAge;

/** Conditions à proposer : la grossesse ne concerne pas les hommes, et on ne parle pas de poids aux ados. */
export function askedConditions(person: Pick<Person, 'birth' | 'sex'>, today: Day): Condition[] {
	return [
		...JOINTS,
		...GENERAL.filter((item) => item !== 'surpoids' || !isTeen(person, today)),
		...(person.sex === 'homme' ? [] : MATERNITY),
		...ADAPTED
	];
}

/** Précisions à demander, dans l'ordre. */
export function askedDetails(person: Person, today: Day): Detail[] {
	const { conditions } = person.health;
	const has = (condition: Condition) => conditions.includes(condition);
	const list: [Detail, boolean][] = [
		['dos-alerte', has('lombaires') || has('hernie') || has('cervicales')],
		['hypertension-stable', has('hypertension')],
		['asthme-controle', has('asthme')],
		['diabete-hypo', has('diabete')],
		['diabete-complication', has('diabete')],
		['arthrose-poussee', has('arthrose')],
		['osteoporose-fracture', has('osteoporose')],
		['grossesse-semaine', has('grossesse')],
		['accouchement-date', has('post-partum')],
		['cesarienne', has('post-partum')],
		['perinee', has('post-partum')],
		['appui-jambes', has('bequilles')],
		['jambes-actives', has('fauteuil')],
		['debout-appui', has('fauteuil') ? person.health.details['jambes-actives'] === true : has('hemiplegie')],
		['moelle', has('fauteuil')],
		['prothese-jambe', has('amputation-jambe')],
		['main-active', has('hemiplegie')],
		// Un fauteuil n'empêche pas de tomber, mais la question porte sur la marche.
		['chute', ageOn(person.birth, today) >= LIMITS.balanceAge && !has('fauteuil')]
	];
	return list.filter(([, asked]) => asked).map(([detail]) => detail);
}

export function assess(person: Person, today: Day): Assessment {
	const { health } = person;
	const { conditions, details, screening } = health;
	const has = (condition: Condition) => conditions.includes(condition);
	const age = ageOn(person.birth, today);
	const teen = age < LIMITS.adultAge;

	const needsClearance: Assessment['needsClearance'] = SCREENING.filter((item) => screening[item]);
	if (details['dos-alerte']) needsClearance.push(has('hernie') ? 'hernie' : has('lombaires') ? 'lombaires' : 'cervicales');
	if (has('hypertension') && !details['hypertension-stable']) needsClearance.push('hypertension');
	if (has('diabete') && details['diabete-complication']) needsClearance.push('diabete');
	if (has('osteoporose') && details['osteoporose-fracture']) needsClearance.push('osteoporose');
	if (has('fauteuil') && details.moelle) needsClearance.push('moelle');
	if (has('hemiplegie')) needsClearance.push('hemiplegie');
	for (const item of MATERNITY) if (has(item)) needsClearance.push(item);

	const blocks: Block[] = [];
	if (age < LIMITS.minAge) blocks.push('trop-jeune');
	const answered =
		SCREENING.every((item) => screening[item] !== undefined) &&
		askedDetails(person, today).every((item) => details[item] !== undefined);
	if (!answered || !health.answeredOn) blocks.push('incomplet');
	else if (daysBetween(health.answeredOn, today) > LIMITS.answersDays) blocks.push('a-refaire');
	if (details['dos-alerte'] && !health.clearedOn) blocks.push('urgence-dos');
	if (needsClearance.length > 0 && !health.clearedOn) blocks.push('accord');
	// Contre-indications temporaires : un accord médical ne les lève pas, seule la réponse le peut.
	if (has('asthme') && details['asthme-controle'] === false) blocks.push('asthme');
	if (has('arthrose') && details['arthrose-poussee']) blocks.push('poussee');
	const pregnancy = details['grossesse-semaine'];
	if (has('grossesse') && pregnancy && weeksSince(pregnancy, today) > LIMITS.pregnancyWeeks) {
		blocks.push('terme-depasse');
	}

	const birth = details['accouchement-date'];
	const early =
		has('post-partum') &&
		(!birth ||
			weeksSince(birth, today) <
				(details.cesarienne === false ? LIMITS.birthWeeks : LIMITS.cesareanWeeks));
	const moderate =
		needsClearance.length > 0 ||
		has('hypertension') ||
		age >= LIMITS.intenseAge ||
		has('grossesse') ||
		has('post-partum');
	const maxIntensity: Intensity = early ? 'legere' : moderate ? 'moderee' : 'elevee';

	const gentle = needsClearance.length > 0 || conditions.length > 0 || age >= LIMITS.balanceAge;
	const loads =
		age < LIMITS.loadAge ? 'aucune' : teen || needsClearance.length > 0 || early ? 'legeres' : 'normales';

	const advice: Advice[] = conditions.filter(
		(item): item is Exclude<Condition, Quiet> => !(QUIET as readonly Condition[]).includes(item)
	);
	if (has('hernie') && !has('lombaires')) advice.push('lombaires');
	if (has('diabete') && details['diabete-hypo']) advice.push('diabete-hypo');
	if (teen) advice.unshift('ado');
	if (teen && age >= LIMITS.loadAge) advice.push('ado-charge');
	if (age >= LIMITS.balanceAge && !has('fauteuil')) advice.push('senior');
	if (details.chute) advice.push('chute');
	if (has('fauteuil') && details.moelle) advice.push('moelle');
	if (needsClearance.length > 0) advice.push('reprise');

	return {
		age,
		blocks,
		needsClearance,
		maxIntensity,
		minReserve: has('grossesse') || early ? 3 : teen || gentle ? 2 : 1,
		loads,
		noMax: teen || gentle,
		advice
	};
}
