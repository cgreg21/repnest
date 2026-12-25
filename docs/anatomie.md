# Vérification anatomique des silhouettes

Les silhouettes restent des dessins stylisés, utiles pour montrer un mouvement et les muscles visés. Ce n'est pas un document médical. Seuls les points ci-dessous ont été comparés à des mesures.

## Sources

- **ANSUR II** : mesures corporelles de 4 082 hommes et 1 986 femmes de l'armée américaine. Fichiers publics : <https://www.openlab.psu.edu/ansur2/>. Moyennes recalculées sur les personnes d'IMC 20 à 25 (1 002 hommes, 868 femmes), chaque mesure étant ramenée à une taille de 174 cm.
- **OpenSim Gait2392** : modèle musculo-squelettique de recherche, avec les coordonnées des attaches musculaires. <https://github.com/opensim-org/opensim-models> (`Models/Gait2392_Simbody`).
- **Descriptions des muscles** : [grand fessier](https://www.ncbi.nlm.nih.gov/books/NBK538193/), [moyen fessier](https://www.ncbi.nlm.nih.gov/books/NBK557509/).

## Proportions (cm, taille de 174 cm)

| Mesure | Homme mesuré | Homme dessiné | Femme mesurée | Femme dessinée |
| --- | --- | --- | --- | --- |
| Hauteur de la hanche (grand trochanter) | 89,6 | 92,8 (avec chaussure) | 90,2 | 92,8 (avec chaussure) |
| Largeur aux épaules, bras compris | 47,5 | 49,2 | 46,3 | 44,6 |
| Largeur du bassin | 32,2 | 34 | 36,3 | 36 |
| Rayon moyen de la cuisse | 8,9 | 9 | 9,9 | 9,8 |
| Rayon moyen du mollet | 5,8 | 6 | 6,1 | 6 |
| Rayon moyen du cou | 5,9 | 5,9 | 5,5 | 5,3 |
| Longueur du pied | 26,6 | 27,2 (chaussure) | 26,2 | 27,2 (chaussure) |

Les longueurs des segments sont les mêmes pour les trois corps, pour qu'une pose écrite une fois reste juste. La taille des femmes et la profondeur du ventre sont plus fines que la moyenne : c'est un choix de style.

## Hanche (cm depuis le centre de l'articulation)

| Repère | Donnée | Dessin |
| --- | --- | --- |
| Grand fessier, attaches sur le fémur | 5,7 à 14,2 vers le genou | 5,5 à 13,7 |
| Grand fessier, attache haute sur le bassin | 12,7 au-dessus | 12 |
| Moyen fessier, attache sur le grand trochanter | 0,5 à 1,2 sous le centre | 1,4 |
| Moyen fessier, bord supérieur (crête iliaque) | 15,8 au-dessus du trochanter | 13,4 |
| Point le plus saillant de la fesse | 1,3 sous le trochanter | 0,6 sous le centre |

Les tests correspondants sont dans `tests/unit/anatomy-data.test.ts`.

## Non vérifié sur des mesures

Le contour des autres muscles (bras, dos, abdominaux, jambes) suit leur position anatomique générale, mais il a été dessiné à l'œil. Les amplitudes de gonflement sont exagérées volontairement.
