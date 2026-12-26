# RepNest

Application de sport pour téléphone, installable, entièrement hors ligne. Les données restent sur l'appareil. Le cahier des charges est dans [PROMPT.md](PROMPT.md), les choix techniques dans [docs/decisions.md](docs/decisions.md).

## Commandes

| Commande | Effet |
|---|---|
| `npm install` | Installe les dépendances |
| `npm run dev` | Lance le serveur de développement (sans mode hors ligne) |
| `npm run build` puis `npm run serve` | Construit et sert la version finale, hors ligne compris |
| `npm run check` | Vérifie les types |
| `npm test` | Teste le moteur et les poses |
| `npm run test:e2e` | Teste le dossier `build/` dans Chromium ; construire avant |
| `npm run measure` | Mesure le poids, la vitesse et la fluidité du dossier `build/` |
| `npm run icons` | Régénère les icônes PNG |
| `npm run docs:sante` | Réécrit `docs/regles-sante.md` à partir des règles du moteur |

Le premier lancement des tests navigateur demande `npx playwright install chromium`.

`npm run check` et `npm run build` ne doivent pas tourner en même temps : ils écrivent dans le même dossier.

## Avancement

- [x] 1. Socle
- [x] 2. Silhouettes : moteur et 10 exercices
- [x] 3. Profil et santé : questionnaire par étapes, filtre de santé, plusieurs profils. Les [règles](docs/regles-sante.md) restent à faire relire par un professionnel.
- [x] 4. Catalogue : 1 097 exercices, soit 466 exercices de base et 631 variantes (autre rythme, autre prise, autre amplitude, un seul bras…) : crunchs et abdominaux, musculation avec et sans matériel, avec des bouteilles d’eau, un sac à dos, un bidon ou un balai (assouplissements, yoga, remise en forme, versions assises, un seul bras, une jambe amputée, un côté faible, équilibre, vélo elliptique, sorties avec ou sans chien, 19 exercices à deux compris) avec poses, consignes, erreurs fréquentes et conseils de morphologie ; filtres et fiches ([planche](docs/catalogue.png) des 357 premiers)
- [x] 5. Programme : 26 semaines en quatre phases, semaines allégées, bilans, détail de chaque série, progression, reprise après une absence, déplacement et remplacement ([règles et sources](docs/programme.md), à faire relire par un professionnel)
- [x] 6. Séance : lecteur guidé avec minuteurs et reprise, bouton « J’ai mal », mini-séances maison et travail, 161 séances guidées (musculation par partie du corps, renforcement, cardio, yoga, souplesse), 12 accessoires à fabriquer chez soi ([règles et sources](docs/seance.md), à faire relire par un professionnel)
- [x] 7. Progrès et sauvegarde : niveaux, muscles travaillés, graphiques, records, bilans, sauvegarde et restauration, rappel mensuel, séances vers l’agenda ([règles et format](docs/progres.md))
- [x] 8. Finition : accessibilité vérifiée écran par écran, texte à 200 %, mesures ci-dessous
- [x] 9. Langues : français, anglais et espagnol, selon la langue du téléphone ou au choix. Traductions à faire relire, surtout les consignes de santé
- [x] 10. Sources : une page dans le profil, avec un lien et une description pour chacune
- [x] 11. Confort : consignes lues par la voix du téléphone, livres et pouces, contraste renforcé, gros chiffres, dessins décrits avec des mots
- [x] 12. Mes séances : composer sa propre séance, toujours filtrée par la santé

## Objectifs et mesures

Mesuré le 26 décembre 2026 sur un ordinateur, avec un processeur bridé quatre fois pour imiter un téléphone moyen. **Aucune mesure n'a encore été faite sur un téléphone réel.**

| Objectif | Résultat |
|---|---|
| Lighthouse mobile, 95 ou plus | Performance 78 au tout premier lancement, qui reçoit toute l'application d'un coup (mesuré sur une machine occupée ; 88 avec 427 exercices). Ensuite 95 sur l'accueil et 97 sur les exercices, mesurés avec 427 exercices. Accessibilité et bonnes pratiques 100 |
| Toute l'application hors ligne dès la première page | 575 Ko gzip en tout, code, styles, polices et trois langues compris. La limite de 100 Ko du cahier des charges est levée |
| Animations à 60 images/s | 60 images/s pendant une série. Entre deux pages, une image en retard au plus sur 25 |
| Programme de 26 semaines, moins de 500 ms | 438 ms, affichage compris, pour le profil le plus chargé, avec 1 097 exercices (machine au calme) |

Lighthouse 13.9 ne fait pas partie du projet : `npx lighthouse http://127.0.0.1:4173 --form-factor=mobile` pendant que `npm run serve` tourne.

## Critères d'acceptation

| Critère | Vérifié par |
|---|---|
| Tout fonctionne en mode avion, même après redémarrage, et réseau coupé juste après la première page | `tests/e2e/shell.test.ts` |
| Une image sur les écrans à bannière, en version assise pour une personne en fauteuil | `tests/unit/scenes.test.ts`, `tests/e2e/shell.test.ts` |
| Le site publié dans un sous-dossier : navigation, installation, hors ligne | `tests/pages/pages.test.ts` |
| Aucune requête vers un domaine externe | `tests/e2e/shell.test.ts` |
| Plus de 1 000 programmes au hasard sans exercice interdit, matériel absent ni âge non respecté | `tests/unit/program-sweep-*.test.ts` |
| Canne, déambulateur, béquilles, fauteuil, un seul bras, une jambe amputée, un côté faible : exercices, programmes et mini-séances sûrs | `tests/unit/aides.test.ts`, `tests/e2e/aides.test.ts` |
| Règles des 13-17 ans | `tests/unit/health.test.ts`, `tests/unit/program.test.ts` |
| Catalogue valide : poses, étapes, erreurs, santé, variantes | `tests/unit/catalog.test.ts`, `tests/unit/drawing-*.test.ts` |
| Une séance fermée brutalement reprend à la bonne série | `tests/unit/player.test.ts`, `tests/e2e/player.test.ts` |
| Exporter puis importer rend les mêmes données | `tests/unit/backup.test.ts`, `tests/e2e/progress.test.ts` |
| Interface à 360 × 640, 360 × 800 et 430 × 932, en portrait | `tests/e2e/shell.test.ts`, `tests/e2e/player.test.ts` |
| Transitions entre pages, page déjà dessinée à l'arrivée, retour au même endroit d'une liste, « réduire les animations » | `tests/unit/motion.test.ts`, `tests/e2e/motion.test.ts` |
| Séances guidées : enchaînements sûrs, à la durée annoncée, sans toucher le téléphone | `tests/unit/flow.test.ts`, `tests/e2e/flow.test.ts` |
| Équilibre à chaque séance dès 65 ans, appui gardé après une chute | `tests/unit/program.test.ts`, `tests/unit/mini.test.ts`, `tests/e2e/program.test.ts` |
| Barre du bas : aucun nom coupé, de 320 à 430 px et jusqu'à 200 % | `tests/e2e/shell.test.ts` |
| Une seule action principale sur l'accueil, reprise avec l'avancée réelle, minuteur à place fixe, « À suivre » au repos | `tests/unit/player.test.ts`, `tests/e2e/ecrans.test.ts` |
| Exercices : raccourcis cumulables, compteur juste, filtre retiré en un geste | `tests/e2e/ecrans.test.ts` |
| La barre flottante ne cache jamais la fin d'une page, à 320 × 568 et jusqu'à 200 % | `tests/e2e/ecrans.test.ts` |
| Exercices à deux : seulement avec un partenaire, jamais placés d'office, deux silhouettes justes | `tests/unit/duo.test.ts`, `tests/unit/silhouette.test.ts`, `tests/e2e/duo.test.ts` |
| Échauffement et étirements choisis pour les muscles de chaque séance | `tests/unit/suit.test.ts` |
| Affichage simple par défaut, avancé au choix ; consignes de santé dans les deux | `tests/e2e/display.test.ts` |
| Contrastes des quatorze palettes, en sombre et en clair | `tests/e2e/shell.test.ts` |
| Anglais et espagnol : tous les textes traduits, aucun débordement, numéros d'urgence adaptés | `tests/unit/languages.test.ts`, `tests/e2e/langues.test.ts` |
| Chaque source citée par les règles et la documentation figure dans l'application | `tests/unit/languages.test.ts` |
| Séance composée : jamais d'exercice interdit, réglages dans les bornes, enregistrement immédiat, historique | `tests/unit/custom.test.ts`, `tests/e2e/perso.test.ts` |
| Voix : seulement celles installées sur le téléphone, rien de dit si elle est coupée | `tests/unit/announce.test.ts`, `tests/e2e/confort.test.ts`, avec une voix simulée |
| Un poids de départ existe pour chaque exercice avec charge ; il suit le profil et n’est jamais noté sans accord | `tests/unit/load.test.ts`, `tests/e2e/confort.test.ts` |
| Une charge, une taille ou un poids saisis en livres ou en pouces se relisent tels quels | `tests/unit/units.test.ts`, `tests/e2e/confort.test.ts` |
| Contraste renforcé : 7 pour 1 au moins sur chaque texte, dans les deux thèmes | `tests/e2e/confort.test.ts` |
| Chaque dessin a une description, dans les trois langues | `tests/unit/describe.test.ts` |
| WCAG 2.2 AA, dans les deux thèmes, les trois langues et avec le texte à 200 % | `tests/e2e/a11y.test.ts`. L'outil automatique ne remplace pas un essai avec TalkBack ou VoiceOver |

## Mettre en ligne et installer

### GitHub Pages, automatiquement

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) vérifie puis publie l'application à chaque envoi sur la branche `main`. Si un test échoue, rien n'est publié.

1. Créer un dépôt sur GitHub et y envoyer le projet, sur la branche `main`. Avec un compte gratuit, le dépôt doit être public.
2. Dans le dépôt : **Settings → Pages → Source → GitHub Actions**. À faire avant le premier envoi, sinon relancer l'action ensuite depuis l'onglet **Actions**.
3. L'adresse du site s'affiche à la fin de l'action.

Le sous-dossier du site (`/nom-du-depot`) est trouvé tout seul. Pour essayer la même chose sur l'ordinateur :

```sh
export BASE_PATH=/nom-du-depot
npm run build:pages && npm run test:pages
npm run serve   # puis http://127.0.0.1:4173/nom-du-depot/
unset BASE_PATH && npm run build   # revenir à la version normale
```

Changer le nom du dépôt ou ajouter un domaine change l'adresse : sauvegarder ses données avant, puis réinstaller l'application.

### Un autre hébergeur

Le dossier `build/` contient tout : n'importe quel hébergeur de fichiers statiques convient. Deux conditions :

- **HTTPS**, sinon le téléphone refuse l'installation et le mode hors ligne ;
- **toute adresse inconnue doit renvoyer `index.html`**, sinon `/programme` ouvert directement donne une erreur.

L'hébergeur sert seulement les fichiers de l'application. Les données de la personne restent sur son téléphone, liées à cette adresse : en changer demande une sauvegarde puis une restauration.

## Reste à faire avant une diffusion publique

- Faire relire les règles de santé et d'entraînement par un professionnel.
- Faire relire l'anglais et l'espagnol par des personnes dont c'est la langue.
- Essayer sur de vrais téléphones, Android et iPhone : installation, rotation, sons, voix, écran allumé, sauvegarde, agenda, lecteur d'écran.
