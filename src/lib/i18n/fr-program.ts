import type { RepPart } from '../engine/tempo.ts';
import type { Hold } from '../engine/load.ts';
import type { Pattern } from '../data/types.ts';
import type { MoveRefusal, Step } from '../engine/progress.ts';
import type { Item, Phase, Rating } from '../engine/program-types.ts';

const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count > 1 ? many : one}`;
/** « 45 s », « 1 min 30 », « 12 min », avec des espaces insécables : la valeur ne se coupe pas en fin de ligne. */
const duration = (seconds: number) => {
	const minutes = Math.floor(seconds / 60);
	const rest = Math.round(seconds % 60);
	if (minutes === 0) return `${rest}\u00a0s`;
	return rest === 0 ? `${minutes}\u00a0min` : `${minutes}\u00a0min\u00a0${String(rest).padStart(2, '0')}`;
};
const between = ([min, max]: Item['amount']) => (min === max ? `${min}` : `${min} à ${max}`);

const phases: Record<Phase, { name: string; text: string }> = {
	adaptation: { name: 'Adaptation', text: 'Tu apprends les mouvements, avec peu de séries et de la marge.' },
	construction: { name: 'Construction', text: 'Le nombre de séries monte petit à petit.' },
	intensification: { name: 'Intensification', text: 'Les séries deviennent plus difficiles, sans jamais aller à l’échec.' },
	consolidation: { name: 'Consolidation', text: 'Deux sélections d’exercices alternent pour varier et garder tes progrès.' }
};
const efforts: Record<NonNullable<Item['effort']>, { name: string; text: string }> = {
	leger: { name: 'Léger', text: 'Tu pourrais chanter.' },
	modere: { name: 'Modéré', text: 'Tu peux parler, mais pas chanter.' },
	soutenu: { name: 'Soutenu', text: 'Tu ne peux dire que quelques mots.' }
};
const patterns: Record<Pattern, string> = {
	pousser: 'pousser',
	tirer: 'tirer',
	squat: 'squat',
	charniere: 'charnière de hanche',
	fente: 'fente',
	gainage: 'gainage',
	rotation: 'rotation',
	porter: 'porter une charge',
	isolation: 'travail ciblé',
	cardio: 'cardio',
	mobilite: 'mobilité',
	equilibre: 'équilibre'
};
const holds: Record<Hold, (load: string) => string> = {
	un: (load) => `un haltère de ${load}`,
	deux: (load) => `deux haltères de ${load} chacun`,
	kettlebell: (load) => `une kettlebell de ${load}`,
	barre: (load) => `${load} en tout, barre comprise`,
	machine: (load) => `${load} sur la machine`,
	sac: (load) => `un sac de ${load}`,
	bouteille: (load) => `une bouteille pleine, environ ${load}`,
	bouteilles: (load) => `deux bouteilles pleines, environ ${load} chacune`,
	bidon: (load) => `un bidon rempli à environ ${load}`,
	cabas: (load) => `deux sacs de courses, ${load} chacun`,
	boudin: (load) => `un boudin de ${load}`,
	chevilleres: (load) => `environ ${load} à la cheville`,
	enrouleur: (load) => `une bouteille d’environ ${load} au bout de la corde`
};
const steps: Record<Step, (amount: string, load?: string) => string> = {
	debut: (amount) => `Première fois : vise ${amount}.`,
	allege: (amount) => `Semaine allégée : reste à ${amount}.`,
	maintien: (amount) => `Refais la même chose : vise ${amount}.`,
	repetitions: (amount) => `Un peu plus que la dernière fois : vise ${amount}.`,
	charge: (amount, load) => `Augmente la charge${load ? ` : ${load}` : ' d’un cran'}, et repars à ${amount}.`,
	variante: () => 'Tu maîtrises cet exercice : passe à une variante plus difficile.',
	baisse: (amount, load) => `On réduit un peu${load ? ` : ${load}` : ''}, et vise ${amount}.`,
	'plus-facile': () => 'Choisis une variante plus facile, puis reviens à celle-ci.'
};
const ratings: Record<Rating, string> = { facile: 'Facile', bien: 'Bien', dur: 'Trop dur' };
const refusals: Record<MoveRefusal, string> = {
	passe: 'Jour passé',
	occupe: 'Déjà une séance',
	recuperation: 'Moins de 48 h de récupération'
};
export const frProgram = {
	phases,
	efforts,
	ratings,
	refusals,
	duration,
	create: {
		text: 'Un programme construit avec tes réponses, qui s’adapte si elles changent.',
		frame: (sessions: number, minutes: number) => `${sessions} séances par semaine, ${minutes} min chacune`,
		start: 'Quand commencer ?',
		today: 'Aujourd’hui',
		tomorrow: 'Demain',
		monday: 'Lundi',
		button: 'Créer mon programme',
		busy: 'Calcul en cours…',
		weeks: (from: number, to: number) => `Semaines ${from} à ${to}`
	},
	week: (index: number) => `Semaine ${index}`,
	weekOf: (index: number) => `Semaine ${index} sur 26`,
	weeks: 'Choisir une semaine',
	before: 'Semaine précédente',
	after: 'Semaine suivante',
	current: 'semaine en cours',
	lightText: 'Environ 40 % de séries en moins, pour récupérer.',
	testText: 'Trois mesures simples pour suivre tes progrès, sans charge maximale.',
	doneCount: (done: number, total: number) => `${done} sur ${plural(total, 'séance faite', 'séances faites')}`,
	noSession: 'Pas de séance cette semaine.',
	legend: 'Trait : semaine allégée. Point : bilan.',
	adapted: 'Ton programme suit tes nouvelles réponses. Les séances déjà faites n’ont pas changé.',
	ok: 'Compris',
	notices: {
		title: 'Bon à savoir',
		materiel: (pattern: Pattern) => `Aucun exercice pour « ${patterns[pattern]} » avec ton matériel et ton lieu.`,
		sante: (pattern: Pattern) => `Aucun exercice pour « ${patterns[pattern]} » : ta situation de santé les écarte.`,
		courte: 'Certaines séances sont plus courtes que prévu : il y a trop peu d’exercices adaptés. Ajoute du matériel ou un lieu dans ton profil.',
		equilibre: 'À partir de 65 ans, l’OMS conseille l’équilibre au moins 3 fois par semaine. Ajoute une mini-séance un autre jour : elle en contient toujours.',
		'bilan-partiel': 'Le bilan est incomplet : une partie ne convient pas à ta situation.',
		pause: 'Le programme s’arrête avant la fin : tes réponses de santé devront être mises à jour.'
	},
	restart: 'Recommencer à la semaine 1',
	restartTitle: 'Recommencer le programme ?',
	restartText: 'Un nouveau programme démarre aujourd’hui. Ce que tu as déjà fait reste dans ton historique.',
	cancel: 'Annuler',
	session: {
		unknown: 'Cette séance n’existe pas.',
		doneOn: (day: string, rating: string) => `Faite le ${day}. Ressenti : ${rating.toLowerCase()}.`,
		undo: 'Annuler',
		tests: 'Bilan',
		warmup: 'Échauffement',
		count: (count: number) => plural(count, 'exercice'),
		balance: 'Équilibre',
		balanceText: 'Garde un appui solide à portée de main. Si tu vacilles, tiens-toi ou repose le pied.',
		main: 'Séance',
		cooldown: 'Retour au calme',
		move: 'Déplacer',
		moveTitle: 'Choisir un autre jour',
		moveText: 'Il faut 48 h entre deux séances qui travaillent les mêmes muscles.',
		noDay: 'Aucun jour proche ne laisse assez de récupération. Si tu ne peux pas la faire, saute cette séance.',
		close: 'Fermer',
		swap: 'Remplacer',
		swapTitle: (name: string) => `Remplacer « ${name} »`,
		swapText: 'Le changement vaut pour toutes les séances à venir.',
		noSwap: 'Aucun autre exercice adapté avec ton matériel.',
		details: 'Détail de la série',
		see: 'Voir l’exercice',
		finishText: 'On note les séries telles que prévues. Dis comment c’était : la suite en tiendra compte.',
		short: 'Séance plus courte que prévu : il y a trop peu d’exercices adaptés.',
		guide: 'Comment lire une série',
		guideText: [
			'Reste dans la fourchette indiquée. Quand tu atteins le haut à chaque série, l’exercice devient plus difficile.',
			'Garde des répétitions en réserve : arrête-toi avant l’échec.',
			'Une douleur n’est pas un effort normal : arrête l’exercice.'
		]
	},
	/** Rythme d'une répétition, montré avec la silhouette. */
	pace: {
		title: 'Tempo',
		phases: { retiens: 'Retiens', pause: 'Pause', pousse: 'Pousse', tire: 'Tire', effort: 'Effort' } as Record<RepPart, string>,
		seconds: (time: number) => `${time} s`,
		hint: 'Retiens : freine le mouvement, sans élan.',
		tenu: 'Tiens la position en respirant.',
		lent: 'Lentement : environ 2 secondes à l’aller, 2 secondes au retour.',
		vif: 'Mouvement vif, mais toujours contrôlé.',
		regulier: 'À vitesse régulière, du début à la fin.'
	},
	set: {
		title: 'Ta série',
		from: (when: string) => `Prévue ${when}`,
		advice: 'Dosage conseillé pour toi cette semaine.',
		sets: 'Séries',
		reps: 'Répétitions',
		time: 'Durée',
		rest: 'Repos',
		/** Résumé sur une ligne : « 3 × 10 à 15 ». */
		line: (item: Item) =>
			item.most
				? item.unit === 'secondes' && item.amount[0] === item.amount[1]
					? `Le plus de répétitions en ${duration(item.amount[1])}`
					: 'Une série, le plus possible'
				: `${item.sets > 1 ? `${item.sets} × ` : ''}${item.unit === 'reps' ? `${between(item.amount)} répétitions` : item.amount[0] === item.amount[1] ? duration(item.amount[0]) : `${between(item.amount)} s`}`,
		amount: (item: Item) =>
			item.unit === 'reps' ? between(item.amount) : item.amount[0] === item.amount[1] ? duration(item.amount[0]) : `${between(item.amount)} s`,
		perSide: 'par côté',
		onlySide: { gauche: 'côté gauche seulement', droite: 'côté droit seulement' },
		most: 'Le plus possible',
		tempo: 'Tempo',
		tempoText: ([down, pause, up]: NonNullable<Item['tempo']>) =>
			`${down} s pour revenir, ${pause > 0 ? `${pause} s de pause, ` : 'sans pause, '}${up} s d’effort`,
		reserve: 'Réserve',
		reserveText: (reps: number) => `Arrête quand tu pourrais encore en faire ${reps}.`,
		reserveTime: 'Arrête dès que ta position se relâche.',
		load: 'Charge',
		loadFind: (reps: number, reserve: number) =>
			`Choisis un poids avec lequel tu pourrais faire ${reps + reserve} répétitions, pas plus.`,
		/** Poids proposé tant qu'aucun n'a été noté. */
		loadStart: (hold: Hold, load: string) => `Pour commencer : ${holds[hold](load)}.`,
		loadCheck: (reps: number) => `C’est une estimation prudente. Le bon poids : celui avec lequel tu pourrais faire ${reps} répétitions, pas plus.`,
		loadCarry: 'C’est une estimation prudente : prends plus léger si ton dos ne reste pas droit.',
		loadMachine: 'Les machines diffèrent beaucoup : essaie d’abord un cran plus léger.',
		loadLight: 'Trop léger ? Fais plus de répétitions, ou passe au sac à dos rempli.',
		loadRough: 'Avec ton poids dans le profil, l’estimation serait plus juste.',
		loadUse: (load: string) => `Utiliser ${load}`,
		loadLast: (load: string) => `Comme la dernière fois : ${load}.`,
		loadNew: (load: string) => `Passe à ${load}.`,
		loadRamp: 'À peu près la moitié de ta charge de travail.',
		band: 'Élastique',
		bandText: 'Prends un élastique qui rend les 3 dernières répétitions difficiles.',
		effort: 'Effort',
		ramp: 'Série de préparation',
		last: 'Dernière fois',
		lastText: (sets: number, amount: string, rating: Rating) => `${sets} × ${amount}, ${ratings[rating].toLowerCase()}`,
		first: 'Première fois',
		target: 'Objectif',
		step: (step: Step, amount: string, load?: string) => steps[step](amount, load),
		repsValue: (count: number) => plural(count, 'répétition')
	}
};
export type ProgramMessages = typeof frProgram;
