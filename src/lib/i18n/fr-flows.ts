import type { FlowId, FlowPlan } from '../data/flows.ts';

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
	epaules: { name: 'Épaules et nuque', text: 'Pour relâcher le haut du corps.' }
};
const positions: Record<FlowPlan['positions'][number], string> = { debout: 'Debout', sol: 'Au sol', assis: 'Assis' };

export const frFlows = {
	names,
	positions,
	title: 'Yoga et souplesse',
	lead: 'Choisis une séance : les postures s’enchaînent toutes seules.',
	kinds: { yoga: 'Yoga', souplesse: 'Souplesse' },
	back: 'Toutes les séances',
	unknown: 'Cette séance ne convient pas à ta situation.',
	time: 'Combien de temps ?',
	/** Espaces insécables : la durée ne se coupe pas en fin de ligne. */
	minutes: (values: readonly number[]) =>
		(values.length > 1 ? `${values.slice(0, -1).join(', ')} ou ${values.at(-1)} min` : `${values[0]} min`).replaceAll(' ', '\u00a0'),
	poses: (count: number) => plural(count, 'posture'),
	start: 'Commencer',
	needs: 'Il te faut',
	list: 'Postures de la séance',
	adapted: (replaced: number, removed: number) =>
		`Adaptée à ta santé : ${[
			...(replaced ? [plural(replaced, 'posture remplacée', 'postures remplacées')] : []),
			...(removed ? [plural(removed, replaced ? 'retirée' : 'posture retirée', replaced ? 'retirées' : 'postures retirées')] : [])
		].join(' et ')}.`,
	how: 'Comment ça se passe',
	howText: [
		'Pose ton téléphone à portée de vue. Un son annonce chaque changement.',
		'Étire-toi jusqu’à sentir une tension légère, jamais une douleur.',
		'Respire lentement, sans bloquer l’air.',
		'Besoin de plus de temps ? Touche « Pause ».'
	]
};
export type FlowsMessages = typeof frFlows;
