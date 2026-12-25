# Séance guidée et mini-séances

Le moteur est dans `src/lib/engine/` : `player.ts` (déroulé et minuteurs), `pain.ts` (douleur), `mini.ts` (mini-séances) et `week.ts` (jours actifs).

**Les consignes de santé n’ont pas été relues par un professionnel de santé.** Cette relecture reste nécessaire avant une diffusion publique.

## Ce qui vient d’une source

| Règle | Dans l’application | Source |
| --- | --- | --- |
| Signes d’alerte à l’effort | Douleur dans la poitrine, malaise, vertige, palpitations, essoufflement anormal | [HAS][has] |
| Conduite à tenir | Se mettre au repos et appeler les secours | [Fédération Française de Cardiologie et pompiers][ffc] |
| Signes propres à la grossesse | Saignement, perte de liquide, contractions douloureuses, mal de tête, vertige, faiblesse, douleur au mollet | [HAS, grossesse][has-g] |
| Bouger au travail | Marcher 5 minutes toutes les 30 minutes | [Anses][anses] |

## Ce qui est un choix de l’application

- **Un signe d’alerte bloque les séances aussitôt**, avant tout appel, jusqu’à l’accord d’un médecin. Un bouton permet d’annuler une erreur.
- **Une douleur retire de la suite tout ce qui sollicite la zone.** Les remplaçants sont sûrs, épargnent la zone et ne sont pas plus difficiles. La prochaine séance baisse l’objectif de l’exercice arrêté.
- **La fin de séance ne dépend d’aucun geste** : si le dernier exercice va au bout du minuteur, l’écran de fin s’affiche seul.
- **Rien ne se compte tout seul.** Après une mise en veille, la série suivante attend. Une série chronométrée quittée en cours est à refaire.
- **Chaque action est enregistrée aussitôt.** La séance reprend à la même série après une fermeture.
- **Mini-séances** : sans matériel ni bruit ; au travail, jamais au sol. Elles évitent les zones des séances voisines et les gestes des jours précédents. Dès 65 ans, elles commencent par un exercice d’équilibre avec appui.
- **Jours actifs** : la série s’affiche à partir de deux jours et sa fin n’est jamais signalée.

## Limites

- L’écran reste allumé seulement si le navigateur le permet.
- L’iPhone ne permet pas les vibrations depuis une application web.
- Le son exige un premier appui sur l’écran. Téléphone verrouillé, il peut être coupé par le système.
- La rotation est bloquée par le manifeste dans l’application installée sur Android. Ailleurs, le web ne le permet pas : un message demande de redresser le téléphone.

[has]: https://www.has-sante.fr/jcms/c_2876894/fr/
[has-g]: https://www.has-sante.fr/jcms/p_3360251/fr/
[ffc]: https://www.pompiers.fr/sites/default/files/publications/file/zzzoups_-_depliant_-_malaise_cardiaque_-_2017_2.pdf
[anses]: https://www.anses.fr/fr/actualite/marcher-regulierement-5-minutes-preserver-sa-sante
