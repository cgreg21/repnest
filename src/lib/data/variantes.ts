import { mirrorLimb, mixPose } from '../silhouette/skeleton.ts';
import type { Beat, Gear, Illustration, LimbPose, Pose } from '../silhouette/types.ts';
import type { Exercise } from './types.ts';

/**
 * Variantes d'entraînement courantes d'un exercice : autre rythme, autre amplitude, autre prise. Chacune
 * reprend les règles de santé de son exercice, jamais plus souples, et change vraiment le dessin.
 * Leurs textes sont composés dans i18n, à partir de ceux de l'exercice.
 */
export const TWISTS = [
	'lente', 'pause', 'une-et-demie', 'demi', 'arret', 'rapide', 'tenue', 'impulsions',
	'alterne', 'un-bras', 'mains-tete', 'bras-hauts', 'bras-croises', 'leste', 'kettlebell',
	'intervalles', 'quarante-vingt', 'tabata', 'pyramide', 'douce', 'endurance', 'progressive',
	'contracter', 'dynamique', 'longue', 'regard', 'coussin', 'bras-mobiles'
] as const;
export type Twist = (typeof TWISTS)[number];

const LISTS: Record<Twist, string> = {
	lente: `curl-assis-bouteilles curl-bouteilles elevations-laterales-bouteilles developpe-epaules-bouteilles rowing-penche-bouteilles squat-bidon
		squat-sac rowing-sac curl-sac developpe-sac developpe-sol-sac souleve-roumain-sac developpe-sol-bouteilles
		squat-goblet souleve-roumain-halteres developpe-sol-halteres developpe-epaules-halteres elevations-laterales rowing-haltere
		curl-halteres extension-triceps-haltere mollets-halteres squat-bulgare-halteres squat-kettlebell rowing-kettlebell developpe-couche
		developpe-incline-halteres squat-barre souleve-roumain rowing-barre developpe-militaire hip-thrust rowing-australien presse-cuisses
		extension-jambes-machine flexion-jambes-machine tirage-vertical-machine developpe-machine triceps-poulie curl-marteau
		developpe-couche-halteres pullover-haltere squat-avant curl-barre developpe-serre developpe-epaules-machine tirage-bras-tendus-poulie
		barre-front-halteres oiseau-halteres elevations-frontales rowing-penche-halteres squat-sumo-haltere pont-fessier-haltere curl-concentre
		curl-poulie mollets-presse fente-arriere-halteres fente-kettlebell traction-supination developpe-epaules-assis elevations-assises
		curl-assis triceps-assis curl-inverse-halteres mollets-barre squat-elastique curl-elastique
		squat squat-sumo pompe pompe-genoux pompe-mur pompe-inclinee pompe-declinee pompe-pike dips-chaise fente-appui fente-arriere
		fente-laterale squat-bulgare montee-marche pont-fessier pont-une-jambe mollets-debout crunch crunch-inverse releve-genoux-suspendu
		pompe-serree pompe-large mollets-une-jambe pont-banc squat-cosaque fente-statique mini-squat-appui pompe-bureau mollets-appui`,
	pause: `curl-assis-bouteilles curl-bouteilles rowing-penche-bouteilles oiseau-bouteilles squat-bidon squat-sac rowing-sac curl-sac haussement-cabas mollets-cabas
		squat-goblet squat-kettlebell squat-barre squat-avant squat-elastique developpe-couche developpe-couche-halteres rowing-haltere
		rowing-barre rowing-penche-halteres rowing-kettlebell tirage-elastique-assis tirage-vertical-elastique ecarte-elastique
		tirage-horizontal-machine tirage-vertical-machine tirage-visage-poulie tirage-visage-elastique rowing-poulie-debout
		rowing-penche-elastique rowing-australien curl-halteres curl-marteau curl-barre curl-poulie curl-elastique elevations-laterales
		oiseau-halteres hip-thrust pont-fessier-haltere souleve-roumain-halteres souleve-roumain charniere-elastique extension-jambes-machine
		flexion-jambes-machine mollets-halteres mollets-presse mollets-barre kickback-halteres kickback-elastique haussement-epaules-halteres
		fente-arriere-halteres squat-bulgare-halteres squat-sumo-haltere abduction-elastique adduction-elastique tirage-assis ecarte-assis
		tirage-haut-assis curl-assis elevations-assises
		squat squat-sumo squat-bulgare fente-arriere fente-laterale fente-statique fente-appui pompe pompe-genoux pompe-inclinee
		pont-fessier pont-une-jambe pont-banc mollets-debout mollets-une-jambe superman crunch crunch-jambes-levees crunch-inverse
		extension-hanche-sol abduction-allongee coquille mini-squat-appui rameur-assis`,
	'une-et-demie': `curl-bouteilles curl-sac squat-sac elevations-laterales-bouteilles squat squat-goblet squat-barre squat-sumo squat-kettlebell squat-bulgare fente-arriere fente-statique pompe pompe-genoux
		pompe-inclinee developpe-couche developpe-couche-halteres developpe-epaules-halteres rowing-haltere rowing-australien curl-halteres
		curl-barre curl-marteau elevations-laterales pont-fessier hip-thrust pont-fessier-haltere presse-cuisses extension-jambes-machine
		tirage-vertical-machine mollets-debout mollets-halteres crunch souleve-roumain-halteres squat-elastique curl-elastique`,
	demi: `squat squat-sumo squat-goblet squat-kettlebell squat-elastique squat-bulgare squat-cosaque pompe pompe-genoux pompe-inclinee
		pompe-pike fente-arriere fente-laterale fente-statique dips-chaise abaisse-jambes presse-cuisses`,
	arret: `squat squat-barre squat-goblet developpe-couche developpe-couche-halteres souleve-de-terre souleve-roumain pompe rowing-barre
		curl-barre curl-halteres developpe-militaire hip-thrust traction dips-chaise fente-arriere elevations-laterales presse-cuisses
		tirage-vertical-machine developpe-epaules-halteres`,
	rapide: `squat squat-goblet squat-barre squat-elastique pompe pompe-inclinee hip-thrust pont-fessier developpe-couche
		developpe-couche-halteres developpe-militaire developpe-epaules-halteres souleve-de-terre rowing-barre montee-marche
		montee-marche-halteres presse-cuisses mollets-debout`,
	tenue: `elevations-laterales-bouteilles curl-bouteilles squat-sac squat squat-sumo squat-goblet squat-bulgare fente-statique pont-fessier pont-une-jambe hip-thrust pompe pompe-genoux curl-halteres
		elevations-laterales rowing-australien rowing-penche-halteres crunch superman mollets-debout coquille abduction-allongee
		extension-jambes-machine extension-dos-sol traction ecarte-assis elevations-assises abaisse-jambes`,
	impulsions: `squat-sumo squat-goblet squat-bulgare fente-statique pont-fessier pont-une-jambe pont-banc abduction-allongee
		adduction-allongee coquille extension-hanche-sol extension-hanche-bureau abduction-bureau hanche-appui mollets-debout crunch
		crunch-jambes-levees superman elevations-laterales pompe kickback-elastique abduction-elastique`,
	alterne: `curl-bouteilles developpe-epaules-bouteilles elevations-laterales-bouteilles curl-assis-bouteilles elevations-assises-bouteilles
		curl-halteres curl-marteau curl-assis curl-elastique curl-inverse-halteres developpe-epaules-halteres developpe-epaules-assis
		elevations-laterales elevations-assises elevations-frontales developpe-sol-halteres developpe-couche-halteres
		developpe-incline-halteres developpe-elastique developpe-assis developpe-epaules-elastique rowing-penche-halteres
		barre-front-halteres poussee-haute-assise`,
	'un-bras': `curl-bouteilles developpe-epaules-bouteilles curl-halteres curl-marteau curl-elastique curl-poulie developpe-epaules-halteres developpe-epaules-elastique elevations-laterales
		elevations-frontales developpe-sol-halteres developpe-couche-halteres developpe-elastique triceps-poulie extension-triceps-elastique
		rowing-poulie-debout rowing-penche-elastique kickback-halteres tirage-visage-elastique`,
	'mains-tete': 'squat fente-arriere fente-statique montee-marche squat-bulgare charniere-hanche mollets-debout descente-marche',
	'bras-hauts': 'squat fente-arriere fente-statique montee-marche mollets-debout marche-gainee squat-bulgare',
	'bras-croises': 'squat fente-arriere fente-statique pont-fessier pont-une-jambe charniere-hanche crunch montee-marche une-jambe pieds-ligne',
	leste: 'fente-statique descente-marche pont-une-jambe mollets-une-jambe squat-pulse squat-mollets fente-avant squat-une-jambe-chaise squat-cosaque fente-croisee',
	kettlebell: `extension-triceps-haltere squat-sumo-haltere pont-fessier-haltere fente-laterale-halteres squat-bulgare-halteres
		montee-marche-halteres mollets-halteres crunch-haltere haussement-epaules-halteres pullover-haltere marche-fermier
		souleve-roumain-halteres curl-marteau developpe-sol-halteres`,
	intervalles: `marche-sur-place marche-rapide montees-genoux talons-fesses jumping-jack pas-lateral patineur corde-imaginaire boxe step
		grimpeur pas-chasses marche-nordique marche-cote marche-ours moulinets-assis boxe-assise pantin-assis pantin-bras-assis crawl-assis
		uppercuts-assis corde-assise ski-assis coude-genou squat-bras-leves jack-sans-saut genoux-marches talons-fesses-marches talons-avant
		velo-danseuse montee-escalier talons-pointes-assis pas-croises squat-boxe coups-de-pied`,
	'quarante-vingt': `jumping-jack montees-genoux talons-fesses patineur corde-imaginaire boxe step grimpeur pas-chasses squat-boxe squat-bras-leves
		coude-genou jack-sans-saut boxe-assise crawl-assis ski-assis moulinets-assis burpee-marche marche-ours coups-de-pied rameur velo`,
	tabata: `burpee squat-saute montees-genoux grimpeur jumping-jack velo rameur patineur corde-imaginaire fente-sautee boxe talons-fesses
		saut-etoile saut-groupe`,
	pyramide: `jumping-jack montees-genoux boxe corde-imaginaire grimpeur step velo rameur elliptique course boxe-assise crawl-assis
		moulinets-assis patineur talons-fesses marche-rapide pas-chasses marche-nordique`,
	douce: 'velo rameur elliptique course marche-nordique marche-chien boxe step crawl-assis moulinets-assis pas-lateral',
	endurance: 'velo rameur elliptique course marche-rapide marche-nordique marche-cote marche-chien propulsion-fauteuil',
	progressive: 'course marche-rapide velo rameur elliptique marche-nordique propulsion-fauteuil marche-cote marche-sur-place',
	contracter: `etirement-ischios-sol ischios-allonge etirement-ischios-debout etirement-quadriceps quadriceps-ventre etirement-mollets
		etirement-soleaire etirement-adducteurs papillon etirement-hanche fessier-allonge fessier-assis ischios-assis pectoraux-mur
		etirement-triceps epaule-croisee tete-genou ecart-assis demi-grand-ecart pigeon croissant-lune lezard etirement-poignets
		poitrine-assise genou-poitrine triceps-etire-assis`,
	dynamique: `etirement-ischios-sol etirement-adducteurs etirement-mollets etirement-soleaire etirement-quadriceps papillon cobra sphinx
		croissant-lune guerrier-un guerrier-deux triangle torsion-assise inclinaison-assise epaule-croisee pectoraux-mur squat-profond-tenu
		chien-tete-en-bas demi-pont pince-debout genou-poitrine ischios-allonge fessier-allonge torsion-allongee lezard deesse chaise-yoga
		angle-cote demi-grand-ecart ischios-assis etirement-triceps poitrine-assise dos-appui sauterelle fente-haute bras-au-ciel-assis
		etirement-hanche tete-genou dauphin`,
	longue: `papillon pigeon sphinx etirement-hanche jambes-au-mur bebe-heureux torsion-allongee demi-grand-ecart genou-poitrine ecart-assis
		tete-genou fessier-allonge etirement-ischios-sol quadriceps-ventre croissant-lune repos-ventre etirement-adducteurs lezard
		inclinaison-assise ischios-allonge inclinaison-tailleur`,
	regard: 'pieds-decales pieds-ligne-appui pieds-ligne une-jambe-appui une-jambe genou-leve-appui buste-sans-dossier',
	coussin: 'pieds-decales une-jambe-appui une-jambe genou-leve-appui',
	'bras-mobiles': 'une-jambe pieds-ligne'
};
/** Ces variantes ont leur propre nom d'exercice, plus naturel qu'un suffixe. */
const IDS: Partial<Record<Twist, (id: string) => string>> = {
	kettlebell: (id) => id.replace(/-halteres?$/, '').replace(/^curl-marteau$/, 'curl-marteau') + '-kettlebell'
};

export interface Variant {
	id: string;
	base: string;
	twist: Twist;
}
/** Toutes les variantes, sans dessin ni règle : les textes n'ont besoin que de cette liste. */
export const variants: readonly Variant[] = TWISTS.flatMap((twist) =>
	LISTS[twist].trim().split(/\s+/).map((base) => ({ id: IDS[twist]?.(base) ?? `${base}-${twist}`, base, twist }))
);

const [ALONG, HANG]: LimbPose[] = [{ a: [0, 0], end: 0 }, { a: [-92, -88] }];
/** Main libre : le long du corps au sol, sur la cuisse assis, sur la hanche debout. */
const idle = ({ posture, illustration }: Exercise): LimbPose =>
	illustration.view !== 'profil' ? mirrorLimb({ a: [-60, -140] }, -1) : posture === 'sol' ? ALONG! : posture.startsWith('assis') ? { a: [-74, -18] } : { a: [-118, -38] };
/** Même position de bras dans toutes les poses, qui suit l'inclinaison du buste. */
const arms = (poses: readonly Pose[], [upper, lower]: [number, number]): Pose[] =>
	poses.map(({ arm2: _arm2, ...pose }) => {
		const turn = pose.torso + (pose.curve ?? 0) - 90;
		return { ...pose, arm: { a: [upper + turn, lower + turn] } };
	});
/** Le même mouvement, à plusieurs vitesses de suite. */
const paces = (cycle: readonly Beat[], ...speeds: number[]): Beat[] =>
	speeds.flatMap((speed) => cycle.map(({ pose, move, hold }) => ({ pose, move: move / speed, ...(hold ? { hold: hold / speed } : {}) })));
const beat = (pose: number, move: number, hold?: number): Beat => ({ pose, move, ...(hold ? { hold } : {}) });

type Change = Partial<Omit<Exercise, 'id' | 'illustration'>> & { drawing?: Partial<Illustration>; add?: Exercise['strains'] };
const harder = ({ level }: Exercise) => Math.min(3, level + 1) as Exercise['level'];
const single = (gear: Gear[] | undefined) =>
	gear?.map((item) => (item.type === 'halteres' || item.type === 'kettlebell' || item.type === 'elastique' || item.type === 'poulie' ? { ...item, single: true } : item));
/** Un effort au moins modéré. */
const brisk = ({ intensity }: Exercise): Exercise['intensity'] => (intensity === 'legere' ? 'moderee' : intensity);

/** Ce que chaque variante change. Deux poses : `start` et `end` ; le retour freiné est le temps le plus long. */
function change(twist: Twist, base: Exercise): Change {
	const { illustration } = base;
	const { poses, cycle, gear } = illustration;
	const [start, end] = poses as [Pose, Pose];
	const [go, back] = cycle as [Beat, Beat];
	/** Le corps ou la charge descend d'abord : squat, pompe. Sinon il monte d'abord : curl, tirage. */
	const lowersFirst = go.move > back.move;
	const mid = (k: number) => mixPose(start, end, k);
	const up = { easierId: base.id, level: harder(base) } as const;
	switch (twist) {
		case 'lente':
			return { ...up, tempo: [4, 0, 1], drawing: { cycle: lowersFirst ? [{ ...go, move: 4 }, back] : [go, { ...back, move: 4 }] } };
		case 'pause':
			return { ...up, tempo: [2, 3, 1], drawing: { cycle: [{ ...go, hold: 3 }, back] } };
		case 'une-et-demie':
			return { ...up, tempo: [3, 0, 3], drawing: { poses: [start, end, mid(0.5)], cycle: [{ ...go, hold: 0.2 }, beat(2, 0.8, 0.1), beat(1, 0.8, 0.2), back] } };
		case 'demi':
			return { harderId: base.id, level: Math.max(1, base.level - 1) as Exercise['level'], drawing: { poses: [start, mid(0.6)] } };
		case 'arret':
			return {
				...up, tempo: [2, 2, 1],
				drawing: { poses: [start, end, mid(0.5)], cycle: lowersFirst ? [go, beat(2, 0.8, 2), beat(0, 0.7, back.hold)] : [beat(2, 0.8, 2), beat(1, 0.7, go.hold), back] }
			};
		case 'rapide':
			return {
				...up, tempo: [2, 0, 1], intensity: brisk(base), discreet: false,
				drawing: { cycle: lowersFirst ? [go, { ...back, move: 0.4 }] : [{ ...go, move: 0.4 }, back] }
			};
		case 'tenue':
			return { measure: 'duree', add: ['statique'], drawing: { poses: [start, end, mid(0.92)], cycle: [beat(1, 1.4, 1.6), beat(2, 1.2), beat(1, 1.2, 1.6), beat(0, 1.4, 0.8)] } };
		case 'impulsions':
			return { ...up, tempo: null, drawing: { poses: [start, end, mid(0.72)], cycle: [{ ...go, hold: 0.1 }, beat(2, 0.4), beat(1, 0.4), beat(2, 0.4), beat(1, 0.4), beat(2, 0.4), beat(1, 0.4), back] } };
		case 'alterne': {
			const other = (limb: LimbPose) => (illustration.view === 'profil' ? limb : mirrorLimb(limb, -1));
			const still = { ...start, arm2: other(start.arm) };
			return { drawing: { poses: [still, { ...still, arm: end.arm }, { ...still, arm2: other(end.arm) }], cycle: [go, back, { ...go, pose: 2 }, back] } };
		}
		case 'un-bras': {
			const rest = idle(base);
			return { unilateral: true, hands: 1, drawing: { poses: [{ ...start, arm2: rest }, { ...end, arm2: rest }], gear: single(gear) } };
		}
		case 'mains-tete':
			return { hands: 2, add: ['bras-leves'], discreet: false, drawing: { poses: arms(poses, [48, 158]) } };
		case 'bras-hauts':
			return { ...up, hands: 1, add: ['bras-leves'], discreet: false, drawing: { poses: arms(poses, [82, 88]) } };
		case 'bras-croises':
			return base.category === 'equilibre'
				? { ...up, add: ['equilibre', 'sans-appui'], drawing: { poses: [arms([start], [-92, -84])[0]!, arms([end], [-78, 70])[0]!] } }
				: { drawing: { poses: arms(poses, [-78, 70]) } };
		case 'leste':
			return {
				...up, category: 'musculation', equipment: [...base.equipment, 'halteres'], minAge: Math.max(16, base.minAge), hands: 1, add: ['charge'], discreet: false,
				intensity: brisk(base), maternity: undefined, places: base.places.filter((place) => place !== 'exterieur' && place !== 'travail'),
				drawing: {
					poses: base.posture === 'sol' ? poses.map((pose) => ({ ...pose, arm: { to: [pose.hip[0] + 4, pose.hip[1] + 16], ...(pose.hip[1] < 15 ? { scale: [0.85, 0.85] } : {}) } as LimbPose })) : poses.map(({ arm2: _arm2, ...pose }) => ({ ...pose, arm: illustration.view === 'profil' ? HANG! : { a: [-74, -84] } })),
					gear: [...(gear ?? []), { type: 'halteres', axis: 'long', ...(base.posture === 'sol' ? { single: true } : {}) }]
				}
			};
		case 'kettlebell':
			return {
				equipment: base.equipment.map((item) => (item === 'halteres' ? 'kettlebell' : item)),
				drawing: { gear: gear!.map((item) => (item.type === 'halteres' ? { type: 'kettlebell', ...(item.single ? { single: true } : {}) } : item)) }
			};
		case 'intervalles':
			return { ...up, intensity: brisk(base), discreet: false, dose: { sets: 8, work: 60, rest: 0 }, drawing: { cycle: paces(cycle, 0.95, 0.95, 0.95, 0.95, 0.6, 0.6) } };
		case 'quarante-vingt':
			return { ...up, intensity: brisk(base), discreet: false, dose: { sets: 8, work: 40, rest: 20 }, drawing: { cycle: paces(cycle, 0.96) } };
		case 'tabata':
			return { easierId: base.id, level: 3, intensity: 'elevee', discreet: false, maternity: undefined, dose: { sets: 8, work: 20, rest: 10 }, drawing: { cycle: paces(cycle, 1.08) } };
		case 'pyramide':
			return { ...up, intensity: brisk(base), discreet: false, dose: { sets: 5, work: 60, rest: 20 }, drawing: { cycle: paces(cycle, 0.7, 0.85, 0.95, 0.95, 0.85, 0.7) } };
		case 'douce':
			return { harderId: base.id, dose: { sets: 1, work: 600, rest: 30 }, drawing: { cycle: paces(cycle, 0.7) } };
		case 'endurance':
			return { ...up, dose: { sets: 1, work: 1800, rest: 30 }, drawing: { cycle: paces(cycle, 0.9) } };
		case 'progressive':
			return { ...up, intensity: brisk(base), discreet: false, dose: { sets: 1, work: 900, rest: 30 }, drawing: { cycle: paces(cycle, 0.65, 0.65, 0.85, 0.85, 1, 1) } };
		case 'contracter':
			return { dose: { sets: 2, work: 40, rest: 15 }, drawing: { poses: [start, mid(0.85), end], cycle: [beat(1, 1.6, 1.6), beat(2, 1.2, 3.4), beat(0, 1.6, 0.8)] } };
		case 'dynamique':
			return { harderId: base.id, measure: 'repetitions', drawing: { cycle: [beat(1, 1.5, 0.4), beat(0, 1.5, 0.4)] } };
		case 'longue':
			return { easierId: base.id, dose: { sets: 1, work: 90, rest: 10 }, drawing: { poses: [start, end, mid(0.94)], cycle: [beat(1, 2, 2.4), beat(2, 2.2), beat(1, 2.2, 1), beat(2, 2.2), beat(1, 2.2, 2.4), beat(0, 2, 0.8)] } };
		case 'regard': {
			const look = (tilt: number) => ({ ...end, head: (end.head ?? 0) + tilt });
			return { ...up, drawing: { poses: [start, end, look(20), look(-20)], cycle: [beat(1, 1.6, 0.6), beat(2, 1.1, 0.4), beat(3, 1.8, 0.4), beat(1, 1.1, 0.6), beat(0, 1.6, 0.8)] } };
		}
		case 'coussin': {
			const lift = (limb: LimbPose): LimbPose => ('to' in limb ? { ...limb, to: [limb.to[0], limb.to[1] + 7] } : limb);
			const feet = [end.leg, end.leg2 ?? end.leg].flatMap((leg) => ('to' in leg && leg.to[1] < 14 ? [leg.to[0] + 6] : []));
			const [from, to] = [Math.min(...feet), Math.max(...feet)];
			return {
				...up, props: [...base.props, 'coussin'],
				drawing: {
					poses: poses.map((pose) => ({ ...pose, hip: [pose.hip[0], pose.hip[1] + 7], leg: lift(pose.leg), ...(pose.leg2 ? { leg2: lift(pose.leg2) } : {}) })),
					gear: [...(gear ?? []), { type: 'coussin', at: [(from + to) / 2, 3.5], size: [(to - from) / 2 + 15, 3.5] }]
				}
			};
		}
		case 'bras-mobiles': {
			const [low, high]: LimbPose[] = [{ a: [-94, -84] }, { a: [4, 4] }];
			const at = (arm: LimbPose, arm2: LimbPose): Pose => ({ ...end, arm, arm2 });
			return {
				...up, add: ['equilibre', 'sans-appui', 'bras-horizontaux'],
				drawing: { poses: [{ ...start, arm: low!, arm2: low! }, at(low!, low!), at(high!, low!), at(low!, high!)], cycle: [beat(1, 1.6, 0.4), beat(2, 1, 0.4), beat(3, 1.4, 0.4), beat(1, 1, 0.4), beat(0, 1.6, 0.8)] }
			};
		}
	}
}

/** Construit les variantes à partir des exercices de base, dont elles gardent tout ce qui n'est pas changé. */
export const buildVariants = (find: (id: string) => Exercise | undefined): Exercise[] =>
	variants.map(({ id, base: from, twist }) => {
		const base = find(from);
		if (!base) throw new Error(`Variante d'un exercice inconnu : ${from}`);
		const { drawing, add = [], ...changes } = change(twist, base);
		const { easierId: _easier, harderId: _harder, ...rest } = base;
		return {
			...rest, ...changes, id, variantOf: from,
			strains: [...new Set([...base.strains, ...add])],
			illustration: { ...base.illustration, ...drawing }
		};
	});
