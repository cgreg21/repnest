const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count > 1 ? many : one}`;
const number = (value: number) => String(Math.round(value * 10) / 10).replace('.', ',');

export const frProgress = {
	number,
	empty: 'Tes progrès s’afficheront ici dès ta première séance ou mini-séance.',
	emptyAction: 'Voir ma journée',
	level: (level: number) => `Niveau ${level}`,
	points: (points: number, to: number) => `${points} sur ${to} points`,
	levelText: 'Une séance rapporte 10 points, une mini-séance 3. Un jour de repos n’en retire jamais.',
	totals: { sessions: 'Séances', minis: 'Mini-séances', hours: 'Heures' },
	muscles: {
		title: 'Muscles travaillés',
		text: 'Ces 7 derniers jours, en séries.',
		none: 'Rien ces 7 derniers jours. Le repos compte aussi.',
		front: 'Muscles travaillés, vus de face',
		back: 'Muscles travaillés, vus de dos',
		legend: 'Vif : muscle principal. Sombre : muscle qui aide.'
	},
	range: 'Période',
	ranges: { 13: '3 mois', 26: '6 mois' } as Record<13 | 26, string>,
	weekOf: (day: string) => `Semaine du ${day}`,
	thisWeek: 'Cette semaine',
	review: {
		span: (from: string, to: string) => `Du ${from} au ${to}`,
		done: (count: number): string => (count > 1 ? 'séances terminées' : 'séance terminée'),
		time: 'd’entraînement',
		minis: (count: number) => `et ${plural(count, 'mini-séance')}`
	},
	regularity: 'Régularité',
	activeDays: (count: number) => plural(Math.round(count), 'jour actif', 'jours actifs'),
	volume: 'Volume',
	volumeBy: 'Mesure du volume',
	sets: 'Séries',
	minutes: 'Minutes',
	setsValue: (count: number) => `${plural(Math.round(count), 'série')} de renforcement`,
	minutesValue: (count: number) => `${plural(Math.round(count), 'minute')} d’activité`,
	numbers: 'Voir les chiffres',
	week: 'Semaine',
	date: 'Date',
	value: 'Valeur',
	exercise: {
		title: 'Évolution par exercice',
		last: 'Dernière fois',
		curve: 'Toute la courbe',
		recent: (name: string) => `Dernières fois, ${name}`,
		choose: 'Exercice',
		none: 'La courbe apparaît quand un exercice a été fait deux fois avec l’application.',
		reps: (value: number) => plural(Math.round(value), 'répétition'),
		since: (first: string) => `Au départ : ${first}`,
		chart: (name: string) => `Évolution, ${name}`
	},
	records: {
		title: 'Records',
		none: 'Ton premier record arrivera quand tu feras mieux que la première fois.',
		before: (value: string) => `Avant : ${value}`,
		more: (count: number) => `Voir ${plural(count, 'autre record', 'autres records')}`
	},
	tests: {
		title: 'Bilans',
		text: 'Mesurés aux semaines 1, 13 et 26, toujours avec de la marge.',
		none: 'Les résultats de ton premier bilan s’afficheront ici.',
		change: (value: string) => `${value} depuis le premier`,
		same: 'Pareil qu’au premier'
	},
	/** « 8 × 12 kg », « 12 répétitions », « 45 s ». */
	best: ({ amount, load }: { amount: number; load?: string }, unit: 'reps' | 'secondes', duration: (seconds: number) => string) => {
		const value = unit === 'reps' ? plural(amount, 'répétition') : duration(amount);
		return load ? `${unit === 'reps' ? `${amount} ×` : `${value},`} ${load}` : value;
	}
};
export type ProgressMessages = typeof frProgress;
