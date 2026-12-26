import type { FlowId, FlowKind, FlowPlan } from '../data/flows.ts';

const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count > 1 ? many : one}`;
const names: Record<FlowId, { name: string; text: string }> = {
	reveil: { name: 'Réveil en douceur', text: 'Des gestes lents, puis quelques étirements.' },
	'yoga-debout': { name: 'Yoga debout', text: 'Des postures qui tonifient les jambes, puis on relâche.' },
	'yoga-complet': { name: 'Yoga complet', text: 'Tout le corps, avec une détente pour finir.' },
	dos: { name: 'Dos en douceur', text: 'Le dos s’arrondit, tourne et se repose.' },
	hanches: { name: 'Hanches et jambes', text: 'Hanches, cuisses et mollets.' },
	souplesse: { name: 'Souplesse complète', text: 'Tout le corps, des épaules aux chevilles.' },
	soir: { name: 'Détente du soir', text: 'Des postures calmes, sans forcer.' },
	'yoga-chaise': { name: 'Yoga assis', text: 'Sur une chaise ou dans ton fauteuil.' },
	epaules: { name: 'Épaules et nuque', text: 'Pour relâcher le haut du corps.' },
	abdos: { name: 'Abdos', text: 'Ventre, taille et bas du dos, sans forcer sur la nuque.' },
	'jambes-fessiers': { name: 'Jambes et fessiers', text: 'Cuisses, fessiers et mollets.' },
	'haut-du-corps': { name: 'Haut du corps', text: 'Bras, poitrine, épaules et dos.' },
	'corps-entier': { name: 'Corps entier', text: 'Un exercice pour chaque grand groupe de muscles.' },
	'renfo-assis': { name: 'Renfo assis', text: 'Bras, ventre et jambes, sur une chaise ou dans ton fauteuil.' },
	'a-deux': { name: 'À deux', text: 'Des exercices face à face, pour bouger ensemble.' },
	'cardio-doux': { name: 'Cardio sans saut', text: 'Le souffle monte, un pied reste toujours au sol.' },
	'cardio-assis': { name: 'Cardio assis', text: 'Le souffle monte avec les bras, sans te lever.' }
};
const positions: Record<FlowPlan['positions'][number], string> = { debout: 'Debout', sol: 'Au sol', assis: 'Assis' };

export const frFlows = {
	names,
	positions,
	title: 'Séances guidées',
	lead: 'Choisis une séance : tout s’enchaîne sans toucher le téléphone.',
	kinds: { yoga: 'Yoga', souplesse: 'Souplesse', renfo: 'Renfo', cardio: 'Cardio' } satisfies Record<FlowKind, string>,
	unknown: 'Cette séance ne convient pas à ta situation.',
	time: 'Combien de temps ?',
	/** Espaces insécables : la durée ne se coupe pas en fin de ligne. */
	minutes: (values: readonly number[]) =>
		(values.length > 1 ? `${values.slice(0, -1).join(', ')} ou ${values.at(-1)} min` : `${values[0]} min`).replaceAll(' ', '\u00a0'),
	poses: (count: number) => plural(count, 'posture'),
	exercises: (count: number) => plural(count, 'exercice'),
	start: 'Commencer',
	needs: 'Il te faut',
	list: 'Contenu de la séance',
	adapted: (replaced: number, removed: number) =>
		`Adaptée à ta santé : ${[
			...(replaced ? [plural(replaced, 'exercice remplacé', 'exercices remplacés')] : []),
			...(removed ? [plural(removed, replaced ? 'retiré' : 'exercice retiré', replaced ? 'retirés' : 'exercices retirés')] : [])
		].join(' et ')}.`,
	how: 'Comment ça se passe',
	howText: [
		'Pose ton téléphone à portée de vue. Un son annonce chaque changement.',
		'Étire-toi jusqu’à sentir une tension légère, jamais une douleur.',
		'Respire lentement, sans bloquer l’air.',
		'Besoin de plus de temps ? Touche « Pause ».'
	],
	/** Séances de renforcement et de cardio. */
	howEffort: [
		'Pose ton téléphone à portée de vue. Un son annonce chaque changement.',
		'Travaille à ton rythme : tu dois pouvoir dire une phrase courte.',
		'Souffle pendant l’effort, sans jamais bloquer l’air.',
		'Trop dur ? Ralentis, ou touche « Pause ». Arrête en cas de douleur.'
	]
};
export type FlowsMessages = typeof frFlows;
