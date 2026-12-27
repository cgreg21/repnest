# Séance, mini-séances et séances guidées

Le moteur est dans `src/lib/engine/` : `player.ts` (déroulé et minuteurs), `pain.ts` (douleur), `mini.ts` (mini-séances), `flow.ts` (séances guidées), `custom.ts` (séances composées) et `week.ts` (jours actifs).

**Les consignes de santé n’ont pas été relues par un professionnel de santé.** Cette relecture reste nécessaire avant une diffusion publique.

## Ce qui vient d’une source

| Règle | Dans l’application | Source |
| --- | --- | --- |
| Signes d’alerte à l’effort | Douleur dans la poitrine, malaise, vertige, palpitations, essoufflement anormal | [HAS][has] |
| Conduite à tenir | Appeler les secours tout de suite et décrire les signes ; se mettre au repos | [Assurance maladie][ameli]. « Se mettre au repos » venait d’une brochure de 2017 de la Fédération Française de Cardiologie et des pompiers, retirée depuis |
| Signes propres à la grossesse | Saignement, perte de liquide, contractions douloureuses, mal de tête, vertige, faiblesse, douleur au mollet | [HAS, grossesse][has-g] |
| Durée des étirements | De 30 à 60 s par posture, une ou deux fois | [Consensus d’experts de 2025, résumé par l’ACE][etirements] : 2 ou 3 fois 30 à 120 s par muscle, chaque jour, pour gagner durablement en souplesse |
| Ordre d’une séance de yoga | Mise en route, debout, au sol, puis détente | [Everyday Yoga][yoga], qui précise qu’il n’y a pas d’ordre unique |
| Bouger au travail | Marcher 5 minutes toutes les 30 minutes | [Anses][anses] |

## Ce qui est un choix de l’application

- **Un signe d’alerte bloque les séances aussitôt**, avant tout appel, jusqu’à l’accord d’un médecin. Un bouton permet d’annuler une erreur.
- **Une douleur retire de la suite tout ce qui sollicite la zone.** Les remplaçants sont sûrs, épargnent la zone et ne sont pas plus difficiles. La prochaine séance baisse l’objectif de l’exercice arrêté.
- **La fin de séance ne dépend d’aucun geste** : si le dernier exercice va au bout du minuteur, l’écran de fin s’affiche seul.
- **Rien ne se compte tout seul.** Après une mise en veille, la série suivante attend. Une série chronométrée quittée en cours est à refaire.
- **Chaque action est enregistrée aussitôt.** La séance reprend à la même série après une fermeture.
- **L’accueil montre l’avancée réelle** : numéro de l’exercice, séries faites et temps restant estimé. Ce temps utilise le même calcul que la durée annoncée des séances ; il ne suit pas ton rythme du jour.
- **Mini-séances** : sans matériel ni bruit ; au travail, jamais au sol. Elles évitent les zones des séances voisines et les gestes des jours précédents. Dès 65 ans, elles commencent par un exercice d’équilibre avec appui.
- **Séances guidées** : 171 enchaînements (musculation, renforcement, cardio, yoga, souplesse) dans `src/lib/data/flows.ts`, `flows-plus.ts`, `flows-objets.ts` et `flows-muscu.ts`, en 10, 20 ou 30 minutes. Hors musculation, on ne revient jamais à une position quittée.
  - Une posture interdite par la santé est remplacée par une plus facile dans la même position, ou retirée. Si plus de la moitié change, l’enchaînement n’est pas proposé.
  - « À deux » n’apparaît qu’avec un partenaire dans le profil. Les deux personnes y font toujours le même geste au même moment : les exercices où l’une ne fait que tenir l’autre n’y sont pas.
  - Le temps en plus sert d’abord à ajouter des postures, puis à tenir plus longtemps, puis à refaire les essentielles. Une durée remplie à moins de 85 % n’est pas proposée.
  - Dans les séances de renforcement et de cardio, chaque exercice dure 30 à 40 s, suivi d’au moins 20 s de repos, 25 s dès 65 ans ou avec une aide pour marcher. Ces durées sont un choix de l’application.
  - En musculation, chaque étape cite des exercices par ordre de préférence : barre et machines, haltères et kettlebell, élastiques, objets de la maison, puis sans rien. L’application garde le premier possible avec le matériel, le lieu, le niveau et la santé. Maison ou salle se choisit sur la page.
  - En musculation : 30 à 40 s d’effort, au moins 40 s de repos, jusqu’à 4 séries, au moins 4 exercices d’effort, et un poids proposé pour commencer. Les séries se comptent en temps pour ne pas toucher le téléphone ; elles n’entrent pas dans les records. Choix de l’application.
  - Un exercice avec saut a toujours une version sans saut derrière lui.
  - Une posture qui demande un effort se tient 30 s au plus. Avec certains problèmes de santé, c’est 15 s.
  - Les postures s’enchaînent seules, avec 10 s pour s’installer et 20 s pour passer au sol ; 5 s de plus dès 65 ans ou avec une aide pour marcher.
  - L’application ne promet ni moins de blessures ni une meilleure récupération : le même consensus [déconseille les étirements dans ce but][bayreuth].
  - La durée de la détente finale (1, 2 ou 3 minutes) est un choix de l’application.
- **Séances composées** : jusqu’à 15 exercices, parmi ceux qui conviennent à la santé et au matériel. Ces règles sont des choix de l’application :
  - Sans réglage, le dosage est celui du programme et suit les progrès. Avec un nombre choisi, seule la charge progresse.
  - De 1 à 6 séries, de 5 à 30 répétitions, de 10 s à 2 minutes pour une position tenue, jusqu’à 1 heure pour un effort continu et 1 minute pour un effort intense. Si l’âge ou la santé limite les charges, on ne descend pas sous le nombre de répétitions conseillé, car des séries courtes invitent à charger.
  - L’échauffement et le retour au calme s’ajoutent seuls, choisis pour les muscles de la séance comme dans le programme ([règles](programme.md)), sauf si la séance ne contient que de la souplesse.
  - Si le programme fait travailler les mêmes muscles la veille, le jour même ou le lendemain, un message le signale sans rien interdire.
- **Voix** : elle annonce l’exercice, le nombre, les consignes de santé, le repos et la fin. Elle ne s’active que par choix.
- **Jours actifs** : la série s’affiche à partir de deux jours et sa fin n’est jamais signalée.

## Limites

- L’écran reste allumé seulement si le navigateur le permet.
- L’iPhone ne permet pas les vibrations depuis une application web.
- La voix dépend de celles installées sur le téléphone. Sa qualité varie d’un modèle à l’autre.
- Le son exige un premier appui sur l’écran. Téléphone verrouillé, il peut être coupé par le système.
- La rotation est bloquée par le manifeste dans l’application installée sur Android. Ailleurs, le web ne le permet pas : un message demande de redresser le téléphone.

[has]: https://www.has-sante.fr/jcms/c_2876894/fr/
[has-g]: https://www.has-sante.fr/jcms/p_3360251/fr/
[ameli]: https://www.ameli.fr/assure/sante/urgence/pathologies/infarctus-myocarde-reagir
[etirements]: https://www.acefitness.org/continuing-education/certified/april-2026/9104/new-expert-guidance-on-stretching-what-belongs-in-your-programs/
[bayreuth]: https://www.uni-bayreuth.de/en/press-release/scientific-recommendations-stretching
[yoga]: https://www.everydayyoga.com/blogs/guides/an-introduction-to-yoga-sequences
[anses]: https://www.anses.fr/fr/actualite/marcher-regulierement-5-minutes-preserver-sa-sante
