import type { Alarm } from '../engine/pain.ts';
import type { Part, RunItem } from '../engine/player.ts';

const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count > 1 ? many : one}`;
const parts: Record<Part, string> = {
	warmup: 'Échauffement',
	balance: 'Équilibre',
	tests: 'Bilan',
	main: 'Séance',
	cooldown: 'Retour au calme'
};
const alarms: Record<Alarm, string> = {
	poitrine: 'Douleur ou pression dans la poitrine',
	malaise: 'Malaise, vertige ou palpitations',
	souffle: 'Essoufflement anormal, qui ne passe pas'
};
export const frPlayer = {
	parts,
	title: 'Séance',
	mini: 'Mini-séance',
	quit: 'Quitter',
	quitHint: 'La séance reste enregistrée. Tu pourras la reprendre.',
	stop: 'Terminer',
	set: (set: number, total: number) => `Série ${set} sur ${total}`,
	side: (side: 1 | 2): string => (side === 1 ? 'Premier côté' : 'Autre côté'),
	ramp: 'Série de préparation',
	exercise: (index: number, total: number) => `Exercice ${index} sur ${total}`,
	reps: (count: number) => plural(count, 'répétition'),
	most: 'Le plus possible',
	mostReps: 'Arrête-toi quand tu pourrais encore en faire 2, ou dès que le geste se dégrade.',
	mostTime: 'Arrête-toi dès que ta position se relâche.',
	mostMinute: 'Compte tes répétitions pendant une minute.',
	begin: 'Démarrer',
	done: 'Série faite',
	finished: 'J’ai fini',
	stopTime: 'Arrêter',
	ready: 'Prépare-toi',
	work: 'C’est parti',
	hold: 'Pause',
	resume: 'Reprendre',
	skip: 'Passer',
	rest: 'Repos',
	settle: 'Installe-toi',
	breathe: 'Tiens et respire',
	switchSide: 'Change de côté',
	more: '+ 15 s',
	next: 'Continuer',
	after: 'À suivre',
	max: 'Max',
	how: 'Comment faire',
	timer: (seconds: string) => `Temps : ${seconds}`,
	madeReps: 'Répétitions',
	madeRepsDone: 'Répétitions faites',
	count: 'Combien de répétitions ?',
	save: 'Enregistrer',
	load: (unit: string) => `Charge en ${unit}`,
	noLoad: 'Libre',
	less: (label: string) => `${label} : moins`,
	plus: (label: string) => `${label} : plus`,
	pain: {
		button: 'J’ai mal',
		title: 'Que se passe-t-il ?',
		urgent: 'Urgent',
		urgentText: 'Un de ces signes : arrête tout.',
		pregnancy: 'Autre signe d’alerte de grossesse',
		where: 'J’ai mal quelque part',
		whereText: 'Arrête ce mouvement et montre la zone.',
		other: 'Un muscle ou autre',
		side: 'De quel côté ?',
		cancel: 'Tout va bien, je reprends',
		nextTitle: 'On change d’exercice',
		nextText: 'Ces exercices épargnent la zone. Arrête si la douleur revient.',
		none: 'Aucun exercice sûr ne remplace celui-ci. Mieux vaut passer ou t’arrêter là.',
		skip: 'Passer à la suite',
		skipText: 'Ce qui sollicite la zone est retiré.',
		end: 'Terminer la séance',
		back: 'Retour'
	},
	alarm: {
		alarms,
		title: 'Arrête-toi maintenant',
		steps: [
			'Assieds-toi ou allonge-toi, et ne reste pas seul·e.',
			'Appelle le 15 ou le 112 tout de suite et décris ce que tu ressens.',
			'Ne reprends pas l’effort, même si cela passe.'
		],
		/** Numéros d'urgence là où l'on parle cette langue, le plus utile d'abord. */
		calls: [
			{ number: '15', label: 'Appeler le 15' },
			{ number: '112', label: 'Appeler le 112' }
		],
		/** Autre moyen d'appeler à l'aide. `href` : ce que le téléphone ouvre. */
		other: { text: 'Tu ne peux pas parler ou entendre ? Envoie un SMS au 114.', href: 'sms:114' } as { text: string; href?: string },
		blocked: 'Les séances sont bloquées jusqu’à l’accord d’un médecin.',
		close: 'Fermer la séance',
		mistake: 'C’était une erreur',
		pregnancyTitle: 'Arrête ta séance',
		pregnancySigns: [
			'Saignement ou perte de liquide',
			'Contractions régulières et douloureuses',
			'Mal de tête, vertige',
			'Faiblesse qui gêne l’équilibre',
			'Douleur ou gonflement d’un mollet'
		],
		pregnancySteps: [
			'Contacte ta maternité, ta sage-femme ou ton médecin sans attendre.',
			'En cas de douleur dans la poitrine, de malaise ou de saignement abondant, appelle le 15 ou le 112.'
		]
	},
	end: {
		title: 'Séance terminée',
		mini: 'Mini-séance faite',
		stats: (done: number, total: number) => `${done} sur ${plural(total, 'série')}`,
		sets: 'Séries faites',
		poses: 'Postures faites',
		minutes: 'Minutes',
		how: 'Comment c’était ?',
		howText: 'La prochaine séance en tiendra compte.',
		save: 'Enregistrer',
		empty: 'Aucune série faite : rien ne sera enregistré.',
		leave: 'Quitter la séance',
		goOn: 'Continuer la séance',
		painTitle: 'Après la douleur',
		painText: 'Si elle dure ou revient, parles-en à un médecin ou à un kiné.',
		painProfile: 'Ajouter la zone à mon profil santé',
		swap: (from: string, to: string) => `Remplacer aussi « ${from} » par « ${to} » dans les prochaines séances`,
		swapped: 'Remplacé dans les prochaines séances.'
	},
	amount: ({ item, goal }: RunItem, duration: (seconds: number) => string) =>
		item.unit === 'reps' ? plural(goal, 'répétition') : duration(goal)
};
export type PlayerMessages = typeof frPlayer;
