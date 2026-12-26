import type { VariantMessages } from './variants.ts';

const STEADY = 'Respire calmement, sans jamais bloquer ton souffle.';
export const frVariants: VariantMessages = {
	twists: {
		lente: { name: 'descente lente', step: 'Version lente : compte 4 secondes pendant que ton corps ou la charge descend, puis remonte normalement.', mistake: 'Laisser tomber la fin de la descente' },
		pause: { name: 'pause de 3 secondes', step: 'Version avec pause : au bout du mouvement, reste 3 secondes immobile avant de revenir.', mistake: 'Relâcher les muscles pendant la pause', breathing: 'Respire doucement pendant la pause, souffle en revenant.' },
		'une-et-demie': { name: 'une répétition et demie', step: 'Fais le mouvement entier, reviens à moitié, retourne au bout, puis reviens au départ : cela compte pour une.', mistake: 'Accélérer sur la demi-répétition' },
		demi: { name: 'demi-amplitude', step: 'Version plus courte : arrête-toi un peu après la moitié du mouvement, sans aller plus loin.', mistake: 'Aller plus loin que ce que tu contrôles' },
		arret: { name: 'arrêt à mi-course', step: 'À la moitié de la montée, arrête-toi 2 secondes, puis finis le mouvement.', mistake: 'Repartir avec un à-coup après l’arrêt' },
		rapide: { name: 'montée rapide', step: 'Descends en 2 secondes, puis remonte aussi vite que possible, sans perdre la position.', mistake: 'Descendre vite aussi, ou décoller du sol' },
		tenue: { name: 'position tenue', step: 'Va jusqu’au bout du mouvement et restes-y jusqu’à la fin du temps, sans répéter.', mistake: 'Bloquer sa respiration', breathing: STEADY },
		impulsions: { name: 'petites impulsions', step: 'Au bout du mouvement, fais 3 petits allers-retours courts, puis reviens au départ : cela compte pour une.', mistake: 'Donner de l’élan au lieu de contrôler' },
		alterne: { name: 'un bras après l’autre', step: 'Alterne : un bras fait le mouvement pendant que l’autre attend. Un bras puis l’autre comptent pour une.', mistake: 'Pencher le buste vers le bras qui travaille' },
		'un-bras': { name: 'un seul bras', step: 'Travaille d’un seul bras, l’autre reste au repos. Finis la série, puis change de côté.', mistake: 'Tourner ou pencher le buste pour aider' },
		'mains-tete': { name: 'mains derrière la tête', step: 'Pose le bout des doigts derrière la tête, coudes ouverts, et garde-les ainsi.', mistake: 'Tirer sur la nuque' },
		'bras-hauts': { name: 'bras en l’air', step: 'Tends les bras au-dessus de la tête et garde-les là pendant tout le mouvement.', mistake: 'Creuser le bas du dos pour garder les bras en haut' },
		'bras-croises': { name: 'bras croisés', step: 'Croise les bras sur la poitrine : ils n’aident plus ni à l’élan, ni à l’équilibre.', mistake: 'Décoller les bras de la poitrine pour s’aider' },
		leste: { name: 'avec haltères', step: 'Prends des haltères légers, bras le long du corps, ou un seul posé sur le bassin si tu es au sol.', mistake: 'Prendre lourd avant de maîtriser le geste sans charge' },
		intervalles: { name: '30 s vif, 30 s doux', step: 'Alterne 30 secondes à allure vive et 30 secondes à allure douce, sans t’arrêter.', mistake: 'Partir trop vite et ne plus pouvoir ralentir sans s’arrêter' },
		'quarante-vingt': { name: '40 s d’effort, 20 s de repos', step: 'Travaille 40 secondes à bon rythme, repose-toi 20 secondes, et recommence.', mistake: 'Sauter les repos' },
		tabata: { name: '8 fois 20 secondes', step: 'Bien échauffé, donne beaucoup pendant 20 secondes, repose-toi 10 secondes, 8 fois de suite.', mistake: 'Commencer sans échauffement, ou continuer si le geste se dégrade' },
		pyramide: { name: 'en pyramide', step: 'Chaque minute, monte l’allure peu à peu jusqu’au milieu, puis redescends jusqu’à la fin.', mistake: 'Être déjà à fond au début de la minute' },
		douce: { name: 'allure douce', step: 'Garde une allure facile du début à la fin : tu dois pouvoir parler sans être essoufflé.', mistake: 'Accélérer parce que c’est facile : c’est le but' },
		endurance: { name: 'longue durée', step: 'Pars pour une demi-heure à allure régulière. Emporte de l’eau, et ralentis plutôt que de t’arrêter.', mistake: 'Partir plus vite que l’allure que tu peux tenir' },
		progressive: { name: 'allure qui monte', step: 'Divise le temps en trois : facile, puis régulier, puis soutenu. Finis plus vite que tu n’as commencé.', mistake: 'Accélérer dès le premier tiers' },
		contracter: { name: 'contracter-relâcher', step: 'En position, pousse 6 secondes contre le sol, l’appui ou tes mains, relâche, puis étire un peu plus loin.', mistake: 'Pousser de toutes tes forces : un effort léger suffit', breathing: 'Respire pendant la poussée, souffle longuement en relâchant.' },
		dynamique: { name: 'en mouvement', step: 'Version en mouvement : entre dans la position et ressors-en lentement, sans la tenir.', mistake: 'Donner des à-coups pour aller plus loin', breathing: 'Un mouvement par respiration, sans te presser.' },
		longue: { name: 'tenue longue', step: 'Version longue : reste une minute et demie ou plus, aux deux tiers de ce que tu peux faire, et relâche tout.', mistake: 'Aller au maximum dès le début', breathing: 'Respire lentement par le ventre, en allongeant chaque souffle.' },
		regard: { name: 'tête en mouvement', step: 'Une fois stable, lève puis baisse lentement la tête, en gardant l’équilibre.', mistake: 'Bouger la tête vite, ou continuer si la tête tourne' },
		coussin: { name: 'sur un coussin', step: 'Pose un coussin ferme sur un sol qui ne glisse pas, monte dessus, et garde l’appui à portée de main.', mistake: 'Prendre un coussin qui glisse ou trop épais' },
		'bras-mobiles': { name: 'bras en mouvement', step: 'Une fois stable, lève un bras devant toi, puis l’autre, sans perdre l’équilibre.', mistake: 'S’éloigner de l’appui' }
	},
	kettlebell: {
		names: {
			'extension-triceps-kettlebell': 'Extension des triceps à la kettlebell',
			'squat-sumo-kettlebell': 'Squat sumo à la kettlebell',
			'pont-fessier-kettlebell': 'Pont fessier avec kettlebell',
			'fente-laterale-kettlebell': 'Fente latérale aux kettlebells',
			'squat-bulgare-kettlebell': 'Squat bulgare aux kettlebells',
			'montee-marche-kettlebell': 'Montée sur marche aux kettlebells',
			'mollets-kettlebell': 'Montée sur pointes aux kettlebells',
			'crunch-kettlebell': 'Crunch avec kettlebell',
			'haussement-epaules-kettlebell': 'Haussement d’épaules aux kettlebells',
			'pullover-kettlebell': 'Pull-over à la kettlebell',
			'marche-fermier-kettlebell': 'Marche du fermier aux kettlebells',
			'souleve-roumain-kettlebell': 'Soulevé de terre roumain aux kettlebells',
			'curl-marteau-kettlebell': 'Flexion marteau aux kettlebells',
			'developpe-sol-kettlebell': 'Développé au sol aux kettlebells'
		},
		mistake: 'Laisser la kettlebell basculer sur le poignet',
		words: [
			['l’haltère', 'la kettlebell'], ['L’haltère', 'La kettlebell'], ['un haltère', 'une kettlebell'], ['Un haltère', 'Une kettlebell'],
			['aux haltères', 'aux kettlebells'], ['haltères', 'kettlebells'], ['haltère', 'kettlebell'], ['kettlebell posé ', 'kettlebell posée '], ['kettlebell tenu ', 'kettlebell tenue '], ['pour le descendre', 'pour la descendre']
		]
	}
};
