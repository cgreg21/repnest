import type { Condition, Impact, Intensity, Strain } from './types.ts';

/**
 * Règles de santé. Toute modification doit être reportée dans docs/regles-sante.md avec
 * `npm run docs:sante`, et relue par un professionnel avant une diffusion publique.
 */
export type Status = 'interdit' | 'adapter';
export type Factor = Strain | `impact-${Exclude<Impact, 'faible'>}` | `intensite-${Exclude<Intensity, 'legere'>}`;

/** Consignes affichées à l'utilisateur. Leur texte est dans i18n. */
export const NOTES = [
	'pas-pour-toi',
	'impact',
	'sans-saut',
	'dos-neutre',
	'petit-mouvement',
	'charge-legere',
	'souffle',
	'effort-modere',
	'bras-bas',
	'coude-doux',
	'poignet-neutre',
	'hanche-courte',
	'genou-court',
	'coussin',
	'cheville-courte',
	'appui-proche',
	'court',
	'cote-ou-assis',
	'bouge',
	'progressif',
	'chien-calme',
	'chien-tire',
	'garde-appui'
] as const;
export type Note = (typeof NOTES)[number];

export const SOURCES = {
	'has-guide': {
		title: 'HAS, Guide de consultation et prescription médicale d’activité physique (Q-AAP+, signes d’alerte)',
		url: 'https://www.has-sante.fr/jcms/c_2876894/fr/'
	},
	'has-hta': {
		title: 'HAS, Prescription d’activité physique, hypertension artérielle (2022)',
		url: 'https://www.has-sante.fr/jcms/p_3360237/fr/'
	},
	'has-diabete': {
		title: 'HAS, Prescription d’activité physique, diabète de type 2 (2022)',
		url: 'https://www.has-sante.fr/jcms/p_3360221/fr/'
	},
	'has-asthme': {
		title: 'HAS, Prescription d’activité physique, asthme (2022)',
		url: 'https://www.has-sante.fr/jcms/p_3360236/fr/'
	},
	'has-arthrose': {
		title: 'HAS, Prescription d’activité physique, arthroses périphériques (2022)',
		url: 'https://www.has-sante.fr/jcms/p_3360250/fr/'
	},
	'has-surpoids': {
		title: 'HAS, Prescription d’activité physique, surpoids et obésité de l’adulte (2022)',
		url: 'https://www.has-sante.fr/upload/docs/application/pdf/2022-08/synthese_aps_surpoids_obesite_vf.pdf'
	},
	'has-grossesse': {
		title: 'HAS, Prescription d’activité physique, grossesse et post-partum (2022)',
		url: 'https://www.has-sante.fr/jcms/p_3360251/fr/'
	},
	'has-lombalgie': {
		title: 'HAS, Prise en charge du patient présentant une lombalgie commune (2019)',
		url: 'https://www.has-sante.fr/jcms/c_2961499/fr/'
	},
	'has-chutes': {
		title: 'HAS, Prescription d’activité physique, personnes âgées à risque de chute (2024)',
		url: 'https://www.has-sante.fr/jcms/p_3506172/fr/'
	},
	'chiens-chutes': {
		title: 'Pirruccio et al., fractures après une chute en promenant un chien en laisse, 65 ans et plus (JAMA Surgery, 2019)',
		url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6537776'
	},
	'has-ado': {
		title: 'HAS, Activité physique chez l’enfant et l’adolescent, synthèse (2025)',
		url: 'https://www.has-sante.fr/jcms/p_3702017/fr/'
	},
	bjsm: {
		title: 'Strong, steady and straight, consensus britannique sur l’ostéoporose (BJSM, 2022)',
		url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9304091/'
	},
	csep: {
		title: 'Directive canadienne 2025 sur l’activité physique la première année après l’accouchement',
		url: 'https://pubmed.ncbi.nlm.nih.gov/40139673/'
	},
	prudence: {
		title: 'Choix de prudence de l’application, sans source directe',
		url: ''
	}
} as const;
export type Source = keyof typeof SOURCES;

export interface RuleSet {
	sources: readonly Source[];
	rules: Partial<Record<Factor, readonly [Status, Note]>>;
}

const no = (note: Note = 'pas-pour-toi') => ['interdit', note] as const;
const adapt = (note: Note) => ['adapter', note] as const;

export const RULES: Record<Condition, RuleSet> = {
	lombaires: {
		sources: ['has-lombalgie', 'prudence'],
		rules: {
			enroulement: no(),
			torsion: no(),
			'impact-eleve': no('impact'),
			'impact-moyen': adapt('sans-saut'),
			'charge-axiale': adapt('charge-legere'),
			'buste-penche': adapt('dos-neutre'),
			'dos-arrondi': adapt('petit-mouvement')
		}
	},
	hernie: {
		sources: ['has-lombalgie', 'prudence'],
		rules: {
			enroulement: no(),
			torsion: no(),
			'charge-axiale': no(),
			'buste-penche': no(),
			'impact-eleve': no('impact'),
			'impact-moyen': no('impact'),
			'dos-arrondi': adapt('petit-mouvement'),
			charge: adapt('charge-legere')
		}
	},
	cervicales: {
		sources: ['prudence'],
		rules: {
			nuque: no(),
			'tete-basse': no(),
			'impact-eleve': no('impact'),
			'charge-axiale': no(),
			'bras-leves': adapt('charge-legere'),
			enroulement: no()
		}
	},
	epaule: {
		sources: ['prudence'],
		rules: {
			'bras-leves': no(),
			suspension: no(),
			'epaule-etiree': no(),
			'bras-horizontaux': adapt('bras-bas'),
			'appui-mains': adapt('petit-mouvement')
		}
	},
	coude: {
		sources: ['prudence'],
		rules: {
			suspension: no(),
			coude: adapt('coude-doux'),
			'epaule-etiree': no()
		}
	},
	poignet: {
		sources: ['prudence'],
		rules: { 'appui-mains': no(), charge: adapt('poignet-neutre'), suspension: adapt('poignet-neutre') }
	},
	hanche: {
		sources: ['has-arthrose', 'prudence'],
		rules: {
			'impact-eleve': no('impact'),
			'impact-moyen': adapt('sans-saut'),
			'hanche-profonde': adapt('hanche-courte'),
			equilibre: adapt('appui-proche')
		}
	},
	genou: {
		sources: ['has-arthrose', 'prudence'],
		rules: {
			'genou-profond': no(),
			'impact-eleve': no('impact'),
			'impact-moyen': adapt('sans-saut'),
			'appui-genoux': adapt('coussin')
		}
	},
	cheville: {
		sources: ['prudence'],
		rules: {
			'impact-eleve': no('impact'),
			'impact-moyen': no('impact'),
			cheville: adapt('cheville-courte'),
			equilibre: adapt('appui-proche')
		}
	},
	hypertension: {
		sources: ['has-hta', 'prudence'],
		rules: {
			'intensite-elevee': no(),
			'tete-basse': no(),
			charge: adapt('souffle'),
			statique: adapt('court')
		}
	},
	asthme: {
		sources: ['has-asthme'],
		rules: { 'intensite-elevee': adapt('progressif') }
	},
	diabete: {
		sources: ['has-diabete'],
		rules: { 'intensite-elevee': adapt('progressif') }
	},
	surpoids: {
		sources: ['has-surpoids', 'prudence'],
		rules: {
			'impact-eleve': no('impact'),
			'impact-moyen': adapt('sans-saut'),
			'appui-genoux': adapt('coussin')
		}
	},
	arthrose: {
		sources: ['has-arthrose', 'prudence'],
		rules: {
			'impact-eleve': no('impact'),
			'impact-moyen': adapt('sans-saut'),
			'intensite-elevee': adapt('effort-modere')
		}
	},
	osteoporose: {
		sources: ['bjsm', 'chiens-chutes'],
		rules: {
			chien: adapt('chien-calme'),
			'chien-attache': no('chien-tire'),
			enroulement: no(),
			'dos-arrondi': no(),
			torsion: no(),
			'impact-eleve': adapt('progressif'),
			'buste-penche': adapt('dos-neutre'),
			equilibre: adapt('appui-proche')
		}
	},
	grossesse: {
		sources: ['has-grossesse', 'prudence'],
		rules: {
			'intensite-elevee': no(),
			'impact-eleve': no('impact'),
			'impact-moyen': no('impact'),
			statique: no(),
			equilibre: no(),
			chien: no('chien-tire'),
			suspension: no(),
			enroulement: no(),
			torsion: no(),
			'tete-basse': no(),
			'sur-le-ventre': no(),
			'sur-le-dos': adapt('cote-ou-assis'),
			'debout-immobile': adapt('bouge'),
			charge: adapt('souffle')
		}
	},
	'post-partum': {
		sources: ['has-grossesse', 'csep', 'prudence'],
		rules: {
			'intensite-elevee': no(),
			'impact-eleve': no('impact'),
			enroulement: no(),
			charge: adapt('souffle'),
			statique: adapt('court')
		}
	}
};

/** Règles ajoutées par une précision donnée dans le questionnaire. */
export const EXTRA_RULES = {
	/** Neuropathie, atteinte des yeux ou plaie du pied. */
	'diabete-complication': {
		sources: ['has-diabete'],
		rules: {
			'intensite-elevee': no(),
			statique: no(),
			'tete-basse': no(),
			'impact-eleve': no('impact'),
			'impact-moyen': no('impact'),
			charge: adapt('souffle'),
			equilibre: adapt('appui-proche'),
			'sans-appui': no('garde-appui')
		}
	},
	'osteoporose-fracture': {
		sources: ['bjsm'],
		rules: {
			'impact-eleve': no('impact'),
			'impact-moyen': no('impact'),
			'charge-axiale': no(),
			'sans-appui': no('garde-appui'),
			chien: no('chien-tire'),
			charge: adapt('charge-legere')
		}
	},
	'grossesse-24': {
		sources: ['has-grossesse'],
		rules: { 'sur-le-dos': no() }
	},
	'sans-perinee': {
		sources: ['has-grossesse'],
		rules: { 'impact-moyen': no('impact') }
	},
	/** 65 ans et plus. */
	equilibre: {
		sources: ['has-chutes', 'chiens-chutes', 'prudence'],
		rules: {
			equilibre: adapt('appui-proche'),
			'impact-eleve': adapt('progressif'),
			chien: adapt('chien-calme'),
			'chien-attache': no('chien-tire')
		}
	},
	/** Chute dans l'année : jamais sans se tenir, et pas de chien qui peut tirer. */
	chute: {
		sources: ['has-chutes', 'chiens-chutes', 'prudence'],
		rules: { 'sans-appui': no('garde-appui'), chien: no('chien-tire') }
	}
} as const satisfies Record<string, RuleSet>;

/** Seuils utilisés par health.ts. */
export const LIMITS = {
	minAge: 13,
	/** Âge des charges extérieures. La HAS dit « après la puberté » : 16 ans est notre repère. */
	loadAge: 16,
	adultAge: 18,
	balanceAge: 65,
	/** Au-delà, la HAS conseille un avis médical avant l'effort intense. */
	intenseAge: 70,
	/** Semaines d'aménorrhée à partir desquelles on évite la position allongée sur le dos. */
	supineWeeks: 24,
	pregnancyWeeks: 42,
	/** Reprise après avis médical : fin de la fourchette de la HAS. */
	birthWeeks: 6,
	cesareanWeeks: 10,
	/** Un an : durée du suivi post-partum de la directive canadienne. */
	postpartumWeeks: 52,
	/** Les réponses sont redemandées au bout d'un an. */
	answersDays: 365
} as const;
