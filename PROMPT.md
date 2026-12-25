# Prompt : application de sport PWA, 100 % hors ligne

## 1. Mission

Tu es développeur front-end senior, spécialiste des PWA offline-first. Construis une application de sport complète pour téléphone uniquement, en portrait, installable, qui fonctionne entièrement sans réseau après le premier chargement.

L'application propose musculation, renforcement musculaire, cardio et mobilité, avec ou sans matériel. Elle s'adresse aux adolescents (13 ans et plus) et aux adultes, femmes et hommes. Elle adapte les exercices à l'âge, à la morphologie, au niveau, au matériel disponible et aux problèmes de santé déclarés.

Interface en français, textes centralisés dans un fichier de traduction pour permettre d'autres langues.

## 2. Règles non négociables

1. **Données uniquement locales.** Aucun compte, serveur, API, outil d'analyse, CDN ou police distante. Aucune requête réseau hors du chargement des fichiers de l'application elle-même.
2. **Hors ligne complet.** Toutes les fonctions, illustrations et données d'exercices sont disponibles en mode avion.
3. **La sécurité prime.** Un exercice contre-indiqué pour le profil n'est jamais proposé, ni dans un programme, ni comme remplacement, ni dans une séance quotidienne.
4. **Moteur déterministe.** Les programmes sont produits par des règles explicites et testées, sans IA. Le même profil et la même graine donnent le même programme.
5. **Chaque exercice a son illustration en silhouette et le détail de ses séries.** Pas d'image de remplacement ni de contenu « à venir ».

## 3. Stack technique

- **Svelte 5** (runes) + **SvelteKit** avec `adapter-static`, en mode SPA
- **TypeScript** strict
- **Vite** + **vite-plugin-pwa** (Workbox, precache de tous les fichiers)
- **IndexedDB** via **Dexie**, avec schéma versionné et migrations
- **Tailwind CSS** avec variables CSS pour les thèmes
- **Zod** pour valider les données d'exercices et les sauvegardes importées
- **Vitest** pour le moteur, **Playwright** pour les parcours et le mode hors ligne

Utilise les versions stables actuelles et vérifie leur documentation en cas de doute. N'ajoute une dépendance que si elle évite un travail important. Dessine les graphiques en SVG, sans bibliothèque.

**Objectifs mesurables**
- Lighthouse mobile : 95 ou plus en performance, accessibilité et bonnes pratiques
- JavaScript initial inférieur à 100 Ko gzip ; routes chargées à la demande, mais toutes en precache
- Animations fluides à 60 i/s sur un téléphone milieu de gamme
- Génération d'un programme de 26 semaines en moins de 500 ms

## 4. Profil utilisateur

Le premier lancement ouvre un questionnaire court, une question par écran, modifiable ensuite. Plusieurs profils peuvent coexister sur le même appareil.

| Donnée | Valeurs |
|---|---|
| Âge | 13 ans minimum ; tranches 13-15, 16-17, 18-39, 40-59, 60 et plus |
| Sexe | Femme, homme, non précisé |
| Taille et poids | Poids facultatif |
| Morphologie | Longiligne, intermédiaire, robuste ; proportions des jambes et des bras (courtes, moyennes, longues) |
| Niveau | Débutant, intermédiaire, avancé |
| Objectif | Force, prise de muscle, endurance, remise en forme, mobilité et posture |
| Matériel | Aucun, élastiques, haltères, kettlebell, barre et banc, barre de traction, machines de salle, tapis, vélo, rameur |
| Disponibilité | 2 à 6 séances par semaine, 15 à 75 minutes, jours préférés |
| Lieu | Maison, salle, travail, extérieur |
| Santé | Voir section 5 |

La morphologie ajuste les variantes, l'amplitude et les conseils de placement. Exemple : fémurs longs, donc squat goblet ou box squat avec talons surélevés avant le squat barre. Elle ne sert jamais à juger un corps ni à prédire des résultats.

Le sexe ne limite jamais l'accès à un exercice. Il sert à la silhouette affichée par défaut et aux questions de santé pertinentes, comme la grossesse.

## 5. Santé et sécurité

**Questionnaire préalable.** Pose des questions simples sur : douleur thoracique, malaise ou perte de connaissance à l'effort, maladie cardiaque, opération récente, avis médical défavorable au sport. Une réponse positive bloque la génération de programme et invite à consulter un médecin. Le déblocage exige que l'utilisateur confirme avoir obtenu un accord médical.

**Conditions prises en compte**
- Articulations : lombaires, hernie discale, cervicales, épaule, coude, poignet, hanche, genou, cheville
- Général : hypertension, asthme, diabète, surpoids important, arthrose, ostéoporose
- Grossesse et post-partum : accord médical requis, puis sélection d'exercices dédiée

**Fonctionnement**
- Chaque exercice déclare, par condition, un statut `interdit` ou `adapter`, avec la consigne d'adaptation.
- Le filtre de santé s'applique avant toute autre règle. En cas de conditions multiples, la règle la plus restrictive l'emporte.
- Si le filtre laisse trop peu d'exercices, réduis la séance et explique pourquoi. Ne contourne jamais le filtre.
- Pendant la séance, un bouton « J'ai mal » toujours visible arrête l'exercice et propose une alternative sûre ou la fin de séance. Pour une douleur thoracique, un malaise ou un essoufflement anormal, il affiche la consigne d'arrêter et d'appeler le 15 ou le 112.

**Adolescents (13-17 ans)**
- Priorité à la technique, au poids du corps et aux charges légères à modérées
- Pas de test de charge maximale ni de série jusqu'à l'échec ; toujours garder au moins 2 répétitions en réserve
- Aucun IMC, objectif de poids, calcul de calories ou message sur l'apparence
- Recommandation d'un encadrement adulte pour les exercices avec charge

Affiche au premier lancement, puis dans les réglages, que l'application ne remplace pas un avis médical. Consigne dans `docs/regles-sante.md` toutes les règles de santé et leurs sources, et signale celles qui doivent être relues par un professionnel avant une diffusion publique.

## 6. Catalogue d'exercices

Fournis au moins **120 exercices** entièrement renseignés :

| Catégorie | Minimum |
|---|---|
| Musculation avec matériel | 45 |
| Renforcement au poids du corps | 35 |
| Cardio avec et sans appareil | 15 |
| Mobilité et étirements | 15 |
| Exercices discrets au bureau | 10 |

Couvre tous les grands mouvements : pousser, tirer, squat, charnière de hanche, fente, gainage, rotation, porter. Chaque mouvement doit avoir au moins une version sans matériel et une version douce pour les articulations. Si le tirage est impossible sans matériel, dis-le à l'utilisateur et propose un substitut honnête.

```ts
interface Exercise {
  id: string;
  name: string;
  category: 'musculation' | 'renforcement' | 'cardio' | 'mobilite';
  pattern: MovementPattern;
  primaryMuscles: Muscle[];
  secondaryMuscles: Muscle[];
  equipment: Equipment[];            // vide = sans matériel
  places: ('maison' | 'salle' | 'travail' | 'exterieur')[];
  level: 1 | 2 | 3;
  minAge: number;
  impact: 'faible' | 'moyen' | 'eleve';
  discreet: boolean;                 // faisable au bureau en tenue de ville
  health: Partial<Record<Condition, { status: 'interdit' | 'adapter'; note: string }>>;
  morphologyTips: Partial<Record<MorphologyTrait, string>>;
  steps: string[];                   // 3 à 5 étapes
  breathing: string;
  commonMistakes: string[];
  easierId?: string;
  harderId?: string;
  alternativeIds: string[];
  measure: 'repetitions' | 'duree' | 'distance';
  unilateral: boolean;
  illustration: Illustration;
}
```

## 7. Illustrations en silhouette

N'utilise aucune image externe. Crée un **moteur de silhouettes SVG** :

- Un squelette 2D articulé : tête, cou, tronc, bassin, bras, avant-bras, mains, cuisses, jambes, pieds.
- Chaque exercice est décrit par 2 à 4 **poses clés** en JSON (angles des articulations, point d'appui, vue de face ou de profil).
- Un composant `<Silhouette>` dessine un corps plein et arrondi, crédible, et non un bonhomme bâton. Les membres du second plan sont plus clairs.
- L'animation interpole entre les poses au tempo de l'exercice, avec pause et vue fixe « départ / arrivée ». Respecte `prefers-reduced-motion`.
- Style : écorché anatomique, fait de plaques musculaires gris ardoise séparées par de fines fentes, sur un socle lumineux.
- Silhouettes féminine, masculine et neutre issues du même squelette, sans mise en avant du corps.
- Les muscles principaux s'allument en dégradé cyan, les secondaires en turquoise foncé, avec une légende en texte.
- Pendant l'animation, les muscles gonflent quand ils se contractent et s'affinent quand ils s'étirent, sans à-coup.
- Une carte des muscles, face et dos, sert aux fiches d'exercice et au questionnaire de santé.
- Le matériel (haltère, barre, banc, élastique, chaise, machine) est dessiné en SVG et rattaché aux mains ou au sol.

Crée une page de développement `/dev/silhouettes` qui affiche toutes les poses en grille. Vérifie-les visuellement avec des captures d'écran : appuis au sol, articulations plausibles, matériel bien tenu. Corrige toute pose fausse avant de continuer.

## 8. Détail des séries

Chaque exercice d'une séance affiche :
- nombre de séries et de répétitions, ou durée
- charge conseillée, ou niveau d'effort si la charge est inconnue
- tempo (exemple : 3 s descente, 1 s pause, 1 s montée)
- repos entre les séries
- répétitions en réserve, expliquées simplement : « arrête quand tu pourrais encore en faire 2 »
- rappel de la performance précédente

## 9. Programme semestriel

Génère un programme de **26 semaines** :

| Phase | Semaines | But |
|---|---|---|
| 1. Adaptation | 1 à 4 | Technique, habitude, volume faible |
| 2. Construction | 5 à 12 | Hausse progressive du volume |
| 3. Intensification | 13 à 20 | Charge ou difficulté plus élevée, adaptée à l'objectif |
| 4. Consolidation | 21 à 26 | Variété, maintien, bilan final |

- Semaines allégées : 4, 8, 12, 16, 20 et 24, avec environ 40 % de volume en moins.
- Bilans simples et sans charge maximale en semaines 1, 13 et 26 (exemples : pompes propres, gainage, assis-debout en 1 minute).
- Répartition selon la fréquence : corps entier pour 2 ou 3 séances, haut/bas pour 4, répartition équilibrée pour 5 ou 6.
- Au moins 48 h entre deux séances intenses du même groupe musculaire.
- Chaque séance contient échauffement, partie principale, retour au calme, et respecte la durée choisie.
- **Progression** : augmente d'abord les répétitions, puis la charge ou la variante. Si une séance est ratée deux fois ou jugée trop dure, réduis.
- **Absence** : décale après quelques jours, reprends plus léger après deux semaines, propose un nouveau départ après un mois.
- L'utilisateur peut déplacer une séance, remplacer un exercice et changer de matériel sans perdre son historique.

## 10. Exercices quotidiens

Chaque jour, propose une mini-séance de **3 à 10 minutes**, indépendante du programme :
- **Maison** : renforcement ou mobilité, sans matériel, peu bruyant
- **Travail** : assis ou debout près du bureau, en tenue de ville, sans s'allonger ni transpirer

La sélection tient compte de la séance du jour ou de la veille, évite les répétitions sur 7 jours et reste faisable un jour de repos. Montre une série de jours actifs, sans culpabiliser en cas d'oubli.

## 11. Écrans

1. **Aujourd'hui** : séance du jour, mini-séance, progression de la semaine
2. **Programme** : vue des 26 semaines, détail par semaine et par séance
3. **Séance en cours** : grande silhouette animée, série actuelle, saisie rapide, minuteur de repos, exercice suivant, bouton « J'ai mal »
4. **Exercices** : recherche, filtres (muscle, matériel, lieu, niveau), fiche détaillée
5. **Progrès** : régularité, volume, records personnels, bilans
6. **Profil et réglages** : profil, santé, matériel, thème, sons, sauvegarde

**Séance en cours**
- Écran maintenu allumé avec Wake Lock, si disponible
- Minuteurs calculés à partir de l'heure réelle, donc justes après un passage en arrière-plan
- Signal sonore généré avec Web Audio et vibration si disponible
- Chaque série est enregistrée aussitôt ; une séance interrompue se reprend au même endroit

## 12. Design

- Mobile d'abord, utilisable à une main ; boutons d'au moins 48 px, plus grands pendant la séance
- Téléphone uniquement : une colonne, rotation de l'écran bloquée en portrait
- Direction visuelle inspirée de l'étude de cas « Ready Player Fit » (Phenomenon Studio) : fond bleu nuit rayé, dégradé cyan-turquoise, titres larges inclinés en capitales, étiquettes à contour, progression segmentée, boutons losanges. Ne reprendre ni logo, ni avatars, ni images de la source.
- Niveaux et séries de jours actifs calculés sur l'appareil. Pas de multijoueur ni de boutique, qui exigeraient un serveur. Pas de calories.
- Thèmes sombre (par défaut), clair et automatique
- Accessibilité WCAG 2.2 AA : contraste, clavier, lecteur d'écran, texte agrandi à 200 %
- Ton simple, encourageant, tutoiement, sans jargon non expliqué

## 13. PWA et données locales

- Manifeste complet, icônes maskable, raccourcis « Séance du jour » et « Mini-séance »
- Aide à l'installation pour Android et pour iOS (Partager, puis Sur l'écran d'accueil)
- Mise à jour proposée à l'utilisateur, jamais appliquée pendant une séance
- Demande de stockage persistant avec `navigator.storage.persist()`
- **Export et import** d'une sauvegarde JSON versionnée, validée avant import, avec confirmation avant remplacement
- Rappel de sauvegarde mensuel, car effacer les données du navigateur supprime tout
- Suppression complète des données d'un profil ou de l'application
- Politique CSP bloquant toute connexion externe
- Les notifications programmées ne sont pas fiables dans une PWA sans serveur. N'en promets pas : affiche les rappels à l'ouverture et propose l'export des séances au format `.ics` pour l'agenda du téléphone.

## 14. Architecture

```
src/
  lib/
    engine/        # filtre santé, sélection, périodisation, progression (TypeScript pur)
    data/          # exercices et poses, validés par Zod
    db/            # Dexie, migrations, sauvegarde
    silhouette/    # squelette, interpolation, rendu SVG
    components/
    i18n/
  routes/
tests/
docs/
```

Le moteur ne dépend ni de Svelte, ni de la base, ni de l'horloge : la date et la graine sont passées en paramètres.

## 15. Étapes de travail

Avance dans cet ordre. À la fin de chaque étape, lance les tests, vérifie le résultat dans le navigateur, puis résume en quelques lignes ce qui marche et ce qui reste.

1. **Socle** : projet, thème, navigation, PWA hors ligne, base locale
2. **Silhouettes** : moteur et 10 exercices variés, à me montrer avant de produire les autres
3. **Profil et santé** : questionnaire, filtre, tests
4. **Catalogue** : 120 exercices avec leurs poses
5. **Programme** : génération des 26 semaines, progression, absences
6. **Séance** : lecteur, minuteurs, reprise, mini-séances
7. **Progrès et sauvegarde** : graphiques, export, import, `.ics`
8. **Finition** : accessibilité, performance, documentation

Si un point est ambigu, choisis l'option la plus simple et la plus sûre, puis note-la dans `docs/decisions.md`. Interromps-toi seulement pour la validation de l'étape 2 ou pour un choix qui change le produit.

## 16. Critères d'acceptation

- [ ] Après une première visite, toute l'application fonctionne en mode avion, y compris après redémarrage
- [ ] Un test Playwright confirme l'absence de requête vers un domaine externe
- [ ] Sur au moins 1 000 profils générés aléatoirement, aucun programme ne contient d'exercice interdit, de matériel absent ou d'exercice sous l'âge minimum
- [ ] Les règles propres aux 13-17 ans sont couvertes par des tests
- [ ] Les 120 exercices passent la validation : poses, étapes, erreurs fréquentes, règles de santé, liens valides entre variantes
- [ ] Une séance fermée brutalement reprend à la bonne série
- [ ] Un export suivi d'un import restaure exactement les données
- [ ] L'interface est vérifiée à 360 × 640, 360 × 800 et 430 × 932, et reste en portrait
- [ ] Les objectifs de la section 3 sont mesurés et leurs résultats indiqués dans le README

Commence par l'étape 1.
