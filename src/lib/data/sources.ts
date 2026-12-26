import { SOURCES } from '../engine/health-rules.ts';

/** Parties de la page « Sources ». */
export const SOURCE_GROUPS = ['exercices', 'programme', 'sante', 'silhouettes'] as const;
export type SourceGroup = (typeof SOURCE_GROUPS)[number];

/**
 * Tout ce qui a servi à choisir les exercices, le programme, les règles de santé et les dessins.
 * `by` : qui l'a publié, et quand. Le titre et la description sont dans i18n. Les adresses des
 * règles de santé viennent de `health-rules.ts` ; un test vérifie qu'aucune source n'est oubliée.
 */
export const REFERENCES = {
	assis: { group: 'exercices', by: 'NHS', url: SOURCES.assis.url },
	epaules: { group: 'exercices', by: 'University of Washington, STOMPS', url: SOURCES.epaules.url },
	amputation: { group: 'exercices', by: 'NHS North Cumbria', url: SOURCES.amputation.url },
	bras: { group: 'exercices', by: 'VA/DoD, 2022', url: SOURCES.bras.url },
	otago: { group: 'exercices', by: 'University of North Carolina, 2024', url: 'https://www.med.unc.edu/aging/cgwep/wp-content/uploads/sites/865/2024/04/Otago-Guide-for-PT_April-2024-update.pdf' },
	pompes: { group: 'exercices', by: 'Cogley et al., 2005', url: 'https://pubmed.ncbi.nlm.nih.gov/16095413/' },
	hanches: { group: 'exercices', by: 'Boren et al., 2011', url: 'https://pubmed.ncbi.nlm.nih.gov/22034614/' },
	abdos: { group: 'exercices', by: 'Escamilla et al., 2006', url: 'https://pubmed.ncbi.nlm.nih.gov/16494072/' },
	'crunch-inverse': { group: 'exercices', by: 'Escamilla et al., 2006', url: 'https://pubmed.ncbi.nlm.nih.gov/16649890/' },
	'bas-ventre': { group: 'exercices', by: 'Clark et al., 2003', url: 'https://pubmed.ncbi.nlm.nih.gov/12930172/' },
	'dos-menage': { group: 'exercices', by: 'University of Waterloo', url: 'https://uwaterloo.ca/kinesiology-health-sciences/hes-got-our-backs' },
	visage: { group: 'exercices', by: 'NASM', url: 'https://www.nasm.org/resource-center/exercise-library/face-pull' },
	pullover: { group: 'exercices', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Pullover_(exercise)' },
	elliptique: { group: 'exercices', by: 'Lu et al., 2007', url: 'https://pubmed.ncbi.nlm.nih.gov/17805099/' },
	etirements: { group: 'exercices', by: 'American Council on Exercise, 2026', url: 'https://www.acefitness.org/continuing-education/certified/april-2026/9104/new-expert-guidance-on-stretching-what-belongs-in-your-programs/' },
	'limites-etirements': { group: 'exercices', by: 'Universität Bayreuth', url: 'https://www.uni-bayreuth.de/en/press-release/scientific-recommendations-stretching' },
	duo: { group: 'exercices', by: 'Healthline, 2019', url: 'https://www.healthline.com/health/fitness-exercise/partner-workouts' },
	'duo-force': { group: 'exercices', by: 'BarBend, 2024', url: 'https://barbend.com/partner-exercises/' },
	'etirement-aide': { group: 'exercices', by: 'Cleveland Clinic, 2023', url: 'https://health.clevelandclinic.org/assisted-stretching' },
	nordique: { group: 'exercices', by: 'van Dyk et al., 2019', url: 'https://bjsm.bmj.com/content/early/2019/02/26/bjsports-2018-100045.long' },
	yoga: { group: 'exercices', by: 'Everyday Yoga', url: 'https://www.everydayyoga.com/blogs/guides/an-introduction-to-yoga-sequences' },

	force: { group: 'programme', by: 'ACSM, 2026', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823' },
	progression: { group: 'programme', by: 'ACSM', url: 'https://sfu.ca/~ryand/kin343/ACSMresistance.pdf' },
	charges: { group: 'programme', by: 'Strength Level', url: 'https://strengthlevel.com/strength-standards' },
	repetitions: { group: 'programme', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/One-repetition_maximum' },
	repos: { group: 'programme', by: 'Singer et al., 2024', url: 'https://www.frontiersin.org/articles/10.3389/fspor.2024.1429789/full' },
	allegees: { group: 'programme', by: 'Bell et al., 2023', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10511399/' },
	arret: { group: 'programme', by: 'Muscles (MDPI), 2022', url: 'https://www.mdpi.com/2813-0413/1/1/1' },
	oms: { group: 'programme', by: 'OMS / WHO, 2020', url: SOURCES.oms.url },
	marche: { group: 'programme', by: 'Anses', url: 'https://www.anses.fr/fr/actualite/marcher-regulierement-5-minutes-preserver-sa-sante' },
	portee: { group: 'programme', by: 'Journal of the Pakistan Medical Association, 2021', url: 'https://doaj.org/article/5cb3a0cde5404771922c24f0fed689d0' },

	'has-guide': { group: 'sante', by: 'HAS', url: SOURCES['has-guide'].url },
	urgence: { group: 'sante', by: 'Assurance maladie (ameli.fr)', url: 'https://www.ameli.fr/assure/sante/urgence/pathologies/infarctus-myocarde-reagir' },
	'has-hta': { group: 'sante', by: 'HAS, 2022', url: SOURCES['has-hta'].url },
	'has-asthme': { group: 'sante', by: 'HAS, 2022', url: SOURCES['has-asthme'].url },
	'has-diabete': { group: 'sante', by: 'HAS, 2022', url: SOURCES['has-diabete'].url },
	'has-surpoids': { group: 'sante', by: 'HAS, 2022', url: SOURCES['has-surpoids'].url },
	'has-lombalgie': { group: 'sante', by: 'HAS, 2019', url: SOURCES['has-lombalgie'].url },
	'has-arthrose': { group: 'sante', by: 'HAS, 2022', url: SOURCES['has-arthrose'].url },
	bjsm: { group: 'sante', by: 'Brooke-Wavell et al., 2022', url: SOURCES.bjsm.url },
	'yoga-os': { group: 'sante', by: 'Mayo Clinic', url: 'https://www.mayoclinic.org/medical-professionals/news/association-of-yoga-exercises-and-vertebral-compression-fractures/mac-20439187' },
	'has-grossesse': { group: 'sante', by: 'HAS, 2022', url: SOURCES['has-grossesse'].url },
	csep: { group: 'sante', by: 'Davenport et al., 2025', url: SOURCES.csep.url },
	'has-ado': { group: 'sante', by: 'HAS, 2025', url: SOURCES['has-ado'].url },
	'has-chutes': { group: 'sante', by: 'HAS, 2024', url: SOURCES['has-chutes'].url },
	'chiens-chutes': { group: 'sante', by: 'Pirruccio et al., 2019', url: SOURCES['chiens-chutes'].url },
	moelle: { group: 'sante', by: 'Martin Ginis et al., 2018', url: SOURCES.moelle.url },
	avc: { group: 'sante', by: 'HAS', url: SOURCES.avc.url },
	'avc-chronique': { group: 'sante', by: 'HAS, 2022', url: SOURCES['avc-chronique'].url },
	'avc-epaule': { group: 'sante', by: 'Canadian Stroke Best Practices', url: SOURCES['avc-epaule'].url },

	ansur: { group: 'silhouettes', by: 'ANSUR II, OPEN Design Lab', url: 'https://www.openlab.psu.edu/ansur2/' },
	opensim: { group: 'silhouettes', by: 'OpenSim, Gait2392', url: 'https://github.com/opensim-org/opensim-models' },
	'grand-fessier': { group: 'silhouettes', by: 'StatPearls, NCBI', url: 'https://www.ncbi.nlm.nih.gov/books/NBK538193/' },
	'moyen-fessier': { group: 'silhouettes', by: 'StatPearls, NCBI', url: 'https://www.ncbi.nlm.nih.gov/books/NBK557509/' }
} as const satisfies Record<string, { group: SourceGroup; by: string; url: string }>;
export type ReferenceId = keyof typeof REFERENCES;
export const REFERENCE_IDS = Object.keys(REFERENCES) as ReferenceId[];
