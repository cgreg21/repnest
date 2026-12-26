import type { Condition, Impact, Intensity, Posture, Strain } from './types.ts';

/**
 * Règles de santé. Toute modification doit être reportée dans docs/regles-sante.md avec
 * `npm run docs:sante`, et relue par un professionnel avant une diffusion publique.
 */
export type Status = 'interdit' | 'adapter';
/** Ce que la position demande, et ses mélanges à risque pour qui a une aide pour marcher. */
export type PostureFactor =
	| Posture
	/** Debout sans se tenir, avec un poids dans les mains ou en équilibre. */
	| 'debout-charge'
	| 'debout-equilibre'
	/** En équilibre, même en se tenant : pieds en ligne, sur une jambe, à reculons. */
	| 'appui-equilibre'
	/** Marcher avec sa propre canne, ses béquilles ou son déambulateur. */
	| 'avec-aide'
	/** Assise de machine, de vélo ou de rameur : il faut quitter le fauteuil. */
	| 'transfert';
/** Bras et jambes nécessaires. Les jambes ne comptent qu'au sol et assis : debout, la position suffit. */
export type LimbFactor = 'une-main' | 'deux-mains' | 'une-jambe' | 'deux-jambes';
export type Factor = Strain | PostureFactor | LimbFactor | `impact-${Exclude<Impact, 'faible'>}` | `intensite-${Exclude<Intensity, 'legere'>}`;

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
	'partenaire-doux',
	'partenaire-tire',
	'garde-appui',
	'releve',
	'tiens-toi',
	'plutot-assis',
	'jambes',
	'freins',
	'transfert',
	'fauteuil-derriere',
	'autre-aide',
	'deux-bras',
	'bras-valide',
	'cote-faible',
	'bras-aide',
	'deux-jambes',
	'jambe-valide',
	'installe-toi',
	/* Douleur d'un seul côté : l'exercice reste possible avec l'autre. */
	'bras-gauche-seul',
	'bras-droit-seul',
	'jambe-gauche-seule',
	'jambe-droite-seule',
	/* Propres à un exercice. */
	'tourne-sans-elan',
	'tourne-sans-forcer',
	'incline-peu',
	'main-tabouret',
	'fourmis',
	'coussin-dessous',
	'regard-devant',
	'creuse-fragile',
	'creuse-bas',
	'appuie-disques',
	'pieds-au-sol',
	'monte-peu',
	'resistance-faible'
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
	oms: {
		title: 'OMS, Lignes directrices sur l’activité physique et la sédentarité, dont les personnes en situation de handicap (2020)',
		url: 'https://www.who.int/publications/i/item/9789240015128'
	},
	moelle: {
		title: 'Martin Ginis et al., activité physique et lésion de la moelle épinière, recommandations internationales (Spinal Cord, 2018)',
		url: 'https://www.nature.com/articles/s41393-017-0017-3'
	},
	epaules: {
		title: 'Programme STOMPS, étirer et renforcer les épaules en fauteuil roulant (université de Washington)',
		url: 'https://sci.washington.edu/spasticity/Paraplegic%20shld%20therex%20instructions%20(STOMPS)-%20part%201.pdf'
	},
	assis: {
		title: 'NHS, Sitting exercises : exercices assis pour les personnes à mobilité réduite',
		url: 'https://www.nhs.uk/live-well/exercise/sitting-exercises/'
	},
	avc: {
		title: 'HAS, Référentiel d’aide à la prescription d’activité physique, accidents vasculaires cérébraux',
		url: 'https://has-sante.fr/jcms/c_2876896/en/referentiel-de-prescription-d-activite-physique-et-sportive-accidents-vasculaires-cerebraux'
	},
	'avc-chronique': {
		title: 'HAS, Rééducation à la phase chronique de l’AVC de l’adulte (2022)',
		url: 'https://www.has-sante.fr/jcms/p_3150692/'
	},
	'avc-epaule': {
		title: 'Recommandations canadiennes pour les AVC : épaule douloureuse après un AVC',
		url: 'https://www.strokebestpractices.ca/recommendations/stroke-rehabilitation-delivery/2-shoulder-pain-and-complex-regional-pain-syndrome'
	},
	amputation: {
		title: 'NHS (North Cumbria), exercices après une amputation au-dessus du genou',
		url: 'https://www.ncic.nhs.uk/patients-visitors/patient-information-leaflets/amputee-physiotherapy-exercises-following-trans-femoral-above-knee-amputation'
	},
	bras: {
		title: 'VA/DoD, Rééducation après une amputation du membre supérieur (2022)',
		url: 'https://www.healthquality.va.gov/guidelines/Rehab/ULA/ULARWithinReachBooklet16Dec2022508c.pdf'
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
			partenaire: adapt('partenaire-doux'),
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
			partenaire: no('partenaire-tire'),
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
			partenaire: adapt('partenaire-doux'),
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
			partenaire: adapt('partenaire-doux'),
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
			partenaire: adapt('partenaire-doux'),
			suspension: no(),
			coude: adapt('coude-doux'),
			'epaule-etiree': no()
		}
	},
	poignet: {
		sources: ['prudence'],
		rules: { partenaire: adapt('partenaire-doux'), 'appui-mains': no(), charge: adapt('poignet-neutre'), suspension: adapt('poignet-neutre') }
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
			partenaire: adapt('partenaire-doux'),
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
			partenaire: no('partenaire-tire'),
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
			partenaire: adapt('partenaire-doux'),
			'intensite-elevee': no(),
			'impact-eleve': no('impact'),
			enroulement: no(),
			charge: adapt('souffle'),
			statique: adapt('court')
		}
	},
	canne: {
		sources: ['oms', 'prudence'],
		rules: {
			partenaire: no('partenaire-tire'),
			debout: adapt('appui-proche'),
			appui: adapt('tiens-toi'),
			sol: adapt('releve'),
			'debout-charge': no('plutot-assis'),
			'debout-equilibre': no('garde-appui'),
			'sans-appui': no('garde-appui'),
			suspension: no(),
			'impact-eleve': no('impact'),
			'impact-moyen': no('impact'),
			chien: no('chien-tire')
		}
	},
	deambulateur: {
		sources: ['oms', 'assis', 'prudence'],
		rules: {
			debout: no('garde-appui'),
			appui: adapt('tiens-toi'),
			'appui-equilibre': no('plutot-assis'),
			sol: no('plutot-assis'),
			'sans-appui': no('garde-appui'),
			'impact-eleve': no('impact'),
			'impact-moyen': no('impact')
		}
	},
	bequilles: {
		sources: ['oms', 'assis', 'prudence'],
		rules: {
			debout: no('plutot-assis'),
			appui: adapt('tiens-toi'),
			'appui-equilibre': no('plutot-assis'),
			sol: no('plutot-assis'),
			'sans-appui': no('garde-appui'),
			'impact-eleve': no('impact'),
			'impact-moyen': no('impact')
		}
	},
	fauteuil: {
		sources: ['oms', 'moelle', 'epaules', 'assis', 'prudence'],
		rules: {
			debout: no('plutot-assis'),
			sol: no('plutot-assis'),
			appui: adapt('fauteuil-derriere'),
			'appui-equilibre': no('plutot-assis'),
			assis: adapt('freins'),
			'assis-jambes': adapt('freins'),
			transfert: adapt('transfert'),
			'sans-appui': no('garde-appui'),
			'impact-eleve': no('impact'),
			'impact-moyen': no('impact')
		}
	},
	'un-bras': {
		sources: ['bras', 'prudence'],
		rules: {
			'deux-mains': no('deux-bras'),
			'appui-mains': no('deux-bras'),
			suspension: no('deux-bras'),
			'une-main': adapt('bras-valide')
		}
	},
	/** Avec une prothèse. Sans elle, « sans-prothese » s'ajoute. */
	'amputation-jambe': {
		sources: ['oms', 'amputation', 'prudence'],
		rules: {
			partenaire: no('partenaire-tire'),
			debout: adapt('appui-proche'),
			appui: adapt('tiens-toi'),
			sol: adapt('releve'),
			'debout-charge': no('plutot-assis'),
			'debout-equilibre': no('garde-appui'),
			'sans-appui': no('garde-appui'),
			'genou-profond': no(),
			'appui-genoux': no(),
			suspension: no(),
			'une-jambe': adapt('jambe-valide'),
			'impact-eleve': no('impact'),
			'impact-moyen': no('impact'),
			chien: no('chien-tire')
		}
	},
	/** Toujours avec un accord médical. */
	hemiplegie: {
		sources: ['avc', 'avc-chronique', 'avc-epaule', 'prudence'],
		rules: {
			partenaire: no('partenaire-tire'),
			debout: adapt('appui-proche'),
			appui: adapt('tiens-toi'),
			sol: adapt('releve'),
			'debout-charge': no('plutot-assis'),
			'debout-equilibre': no('garde-appui'),
			'sans-appui': no('garde-appui'),
			suspension: no(),
			'epaule-etiree': no(),
			'tete-basse': no(),
			'bras-leves': adapt('bras-aide'),
			transfert: adapt('installe-toi'),
			'intensite-elevee': no(),
			'impact-eleve': no('impact'),
			'impact-moyen': no('impact'),
			chien: no('chien-tire')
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
			partenaire: no('partenaire-tire'),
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
			partenaire: adapt('partenaire-doux'),
			equilibre: adapt('appui-proche'),
			'impact-eleve': adapt('progressif'),
			chien: adapt('chien-calme'),
			'chien-attache': no('chien-tire')
		}
	},
	/** Chute dans l'année : jamais sans se tenir, et pas de chien qui peut tirer. */
	chute: {
		sources: ['has-chutes', 'chiens-chutes', 'prudence'],
		rules: { partenaire: no('partenaire-tire'), 'sans-appui': no('garde-appui'), chien: no('chien-tire') }
	},
	/** Béquilles, une jambe ne doit pas porter. */
	'appui-jambes': {
		sources: ['prudence'],
		rules: { appui: no('jambes'), 'avec-aide': no('jambes'), 'assis-jambes': no('jambes') }
	},
	/** Fauteuil, jambes qui ne bougent pas. */
	'jambes-actives': {
		sources: ['prudence'],
		rules: { 'assis-jambes': no('jambes') }
	},
	/** Fauteuil, sans pouvoir tenir debout avec un appui. */
	'debout-appui': {
		sources: ['prudence'],
		rules: { appui: no('plutot-assis') }
	},
	/** Une jambe amputée, sans prothèse pour marcher. */
	'sans-prothese': {
		sources: ['amputation', 'prudence'],
		rules: {
			debout: no('plutot-assis'),
			appui: no('plutot-assis'),
			'avec-aide': no('deux-jambes'),
			'deux-jambes': no('deux-jambes'),
			transfert: adapt('installe-toi')
		}
	},
	/** Hémiplégie, sans pouvoir tenir debout avec un appui. */
	'reste-assis': {
		sources: ['avc', 'prudence'],
		rules: {
			debout: no('plutot-assis'),
			appui: no('plutot-assis'),
			'avec-aide': no('plutot-assis'),
			sol: no('plutot-assis')
		}
	},
	/** Hémiplégie, la main faible peut tenir et pousser. */
	'main-active': {
		sources: ['avc-chronique', 'prudence'],
		rules: { 'deux-mains': adapt('cote-faible'), 'une-main': adapt('cote-faible') }
	},
	/** Hémiplégie, la main faible ne peut ni tenir ni pousser. */
	'main-inactive': {
		sources: ['avc-epaule', 'prudence'],
		rules: { 'deux-mains': no('deux-bras'), 'appui-mains': no('deux-bras'), 'une-main': adapt('bras-valide') }
	}
} as const satisfies Record<string, RuleSet>;
