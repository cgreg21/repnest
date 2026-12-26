// Écrit docs/regles-sante.md à partir des règles du moteur, pour que les deux ne divergent jamais.
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { EXTRA_RULES, RULES, SOURCES } from '../src/lib/engine/health-rules.ts';
import { LIMITS } from '../src/lib/engine/limits.ts';
import { frProfile } from '../src/lib/i18n/fr-profile.ts';
import { frHealth } from '../src/lib/i18n/fr-health.ts';
import { frCatalog } from '../src/lib/i18n/fr-catalog.ts';
import { frQuestions as q } from '../src/lib/i18n/fr-questions.ts';

const t = { ...frProfile, ...frHealth };
const EXTRA = {
	'diabete-complication': 'Diabète avec complication',
	'osteoporose-fracture': 'Ostéoporose avec fracture',
	'grossesse-24': `Grossesse, à partir de ${LIMITS.supineWeeks} semaines d’aménorrhée`,
	'sans-perinee': 'Post-partum, rééducation du périnée non terminée',
	equilibre: `${LIMITS.balanceAge} ans et plus`,
	chute: 'Chute dans l’année, à partir de ' + LIMITS.balanceAge + ' ans',
	'appui-jambes': 'Béquilles, une jambe ne doit pas porter',
	'jambes-actives': 'Fauteuil roulant, jambes qui ne bougent pas',
	'debout-appui': 'Fauteuil roulant, sans pouvoir tenir debout avec un appui',
	'sans-prothese': 'Amputation d’une jambe, sans prothèse pour marcher',
	'reste-assis': 'Hémiplégie, sans pouvoir tenir debout avec un appui',
	'main-active': 'Hémiplégie, la main faible tient et pousse',
	'main-inactive': 'Hémiplégie, la main faible ne peut ni tenir ni pousser'
};
const cite = (sources) => sources.map((id) => `[${id}](#${id})`).join(', ');
const section = (title, { sources, rules }) => {
	const line = (status) =>
		Object.entries(rules)
			.filter(([, rule]) => rule[0] === status)
			.map(([factor, rule]) => (status === 'adapter' ? `\`${factor}\` (${frCatalog.notes[rule[1]]})` : `\`${factor}\``))
			.join(', ') || 'rien';
	return `### ${title}\n\n- **Interdit** : ${line('interdit')}\n- **À adapter** : ${line('adapter')}\n- **Sources** : ${cite(sources)}\n`;
};

export const healthDoc = () => `# Règles de santé

> Fichier produit par \`npm run docs:sante\`. Ne pas le modifier à la main : changer \`src/lib/engine/health-rules.ts\`.

**Ces règles n’ont pas été relues par un professionnel de santé. Cette relecture est nécessaire avant toute diffusion publique**, en priorité pour les points signalés plus bas.

## Principe

Chaque exercice déclare les contraintes qu’il impose au corps (\`genou-profond\`, \`charge\`, \`impact-eleve\`…). Les règles ci-dessous portent sur ces contraintes. Un seul « interdit » suffit à écarter un exercice, quelles que soient les autres conditions. Un exercice peut ajouter une règle plus stricte, jamais en assouplir une.

Il déclare aussi la position du corps : \`assis\` (les jambes ne servent pas), \`assis-jambes\` (assis, les jambes travaillent), \`appui\` (debout en se tenant), \`debout\` (sans se tenir) ou \`sol\`. Les règles pour la canne, le déambulateur, les béquilles et le fauteuil roulant portent surtout sur elle. S’y ajoutent \`debout-charge\` et \`debout-equilibre\` (debout avec un poids, ou en équilibre), \`appui-equilibre\` (en équilibre, même en se tenant), \`avec-aide\` (marcher avec sa propre aide) et \`transfert\` (s’installer sur une machine ou un vélo).

Il déclare enfin les mains nécessaires (\`une-main\` : se fait aussi avec un seul bras ; \`deux-mains\`) et, au sol ou assis, les jambes nécessaires (\`une-jambe\`, \`deux-jambes\`). Le classement est relu à la main dans \`src/lib/data/membres.ts\` ; un exercice qui n’y figure pas demande deux mains et deux jambes.

## Une douleur d’un seul côté

Épaule, coude, poignet, hanche, genou et cheville peuvent être cochés à gauche, à droite ou des deux côtés. Si un seul côté fait mal, un exercice qui se fait d’un bras ou d’une jambe reste proposé, uniquement du côté sain ; tous les autres suivent la règle habituelle de l’articulation. Aucune facilité si les côtés douloureux diffèrent, ni avec un membre en moins, une hémiplégie, des béquilles ou un fauteuil roulant. **Cette règle est un choix de l’application, sans source, à faire relire.**

## Blocage avant tout programme

Inspiré du questionnaire Q-AAP+ et des signes d’alerte du guide de la HAS (${cite(['has-guide'])}). Un seul « oui » bloque tout, jusqu’à la confirmation d’un accord médical :

${['coeur', 'poitrine', 'malaise', 'souffle', 'operation', 'avis'].map((id) => `- ${q.questions[id].title} ${q.questions[id].help ?? ''}`.trim()).join('\n')}

Un accord médical est aussi exigé pour : une tension mal contrôlée (${cite(['has-hta'])}), une complication du diabète (${cite(['has-diabete'])}), une fracture liée à l’ostéoporose (${cite(['bjsm'])}), des signes d’alerte du dos ou du cou (${cite(['has-lombalgie'])}), une lésion haute de la moelle épinière (${cite(['moelle'])}), une hémiplégie (${cite(['avc'])}), la grossesse et la première année après l’accouchement (${cite(['has-grossesse', 'csep'])}).

Deux situations bloquent même avec un accord, tant que la réponse n’a pas changé : un asthme non contrôlé (${cite(['has-asthme'])}) et une poussée d’arthrose (${cite(['has-arthrose'])}).

Les réponses sont redemandées au bout d’un an. Un nouveau risque déclaré annule l’accord précédent.

## Limites selon l’âge

- **Moins de ${LIMITS.minAge} ans** : application refusée.
- **${LIMITS.minAge} à ${LIMITS.loadAge - 1} ans** : aucune charge extérieure (haltères, kettlebell, barre, machines). La HAS réserve le travail avec charge à l’après-puberté (${cite(['has-ado'])}).
- **${LIMITS.loadAge} et ${LIMITS.adultAge - 1} ans** : charges légères, avec un adulte compétent.
- **Avant ${LIMITS.adultAge} ans** : pas de charge maximale, au moins 2 répétitions en réserve, aucune question sur le poids ou la corpulence.
- **${LIMITS.balanceAge} ans et plus** : appui proche et travail d’équilibre à chaque séance (${cite(['has-chutes'])}), au moins 2 répétitions en réserve.
- **${LIMITS.intenseAge} ans et plus** : effort modéré au maximum. La HAS conseille un avis médical avant l’effort intense (${cite(['has-guide'])}).

## Autres limites

- Effort modéré au maximum : hypertension, grossesse, post-partum, ou accord médical requis.
- Effort léger au maximum : ${LIMITS.birthWeeks} premières semaines après l’accouchement, ${LIMITS.cesareanWeeks} après une césarienne (${cite(['has-grossesse'])}).
- Grossesse et post-partum : seuls les exercices marqués pour cette période sont proposés.

## Règles par condition

${Object.entries(RULES)
	.map(([id, set]) => section(t.conditions[id], set))
	.join('\n')}
## Règles ajoutées par une précision

${Object.entries(EXTRA_RULES)
	.map(([id, set]) => section(EXTRA[id], set))
	.join('\n')}
## À relire en priorité par un professionnel

- Toutes les règles dont la source est \`prudence\` : cou, épaule, coude, poignet, hanche, genou, cheville, hernie discale. Elles limitent les gestes les plus contraignants, sans recommandation officielle qui le demande mot pour mot.
- Toutes les règles liées à une aide pour se déplacer. L’OMS recommande la même activité aux personnes en situation de handicap, sans dire quels exercices choisir : le tri par position du corps est un choix de l’application.
- Les conseils donnés pour une lésion haute de la moelle épinière (dysréflexie autonome, chaleur).
- L’âge de ${LIMITS.loadAge} ans comme repère de l’« après-puberté ».
- Le choix des exercices autorisés pendant la grossesse et le post-partum.
- La règle « accord médical déclaré par la personne », que l’application ne peut pas vérifier.
- Le délai de 6 mois après une opération.

## Sources

${Object.entries(SOURCES)
	.map(([id, { title, url }]) => `- <a id="${id}"></a>**${id}** : ${url ? `[${title}](${url})` : title}`)
	.join('\n')}
`;

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
	writeFileSync(new URL('../docs/regles-sante.md', import.meta.url), healthDoc());
	console.log('docs/regles-sante.md écrit');
}
