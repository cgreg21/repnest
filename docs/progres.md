# Progrès, sauvegarde et agenda

Le code est dans `src/lib/engine/` : `stats.ts` (calculs), `backup.ts` (format et contrôle), `backup-due.ts` (rappel) et `calendar.ts` (agenda).

## Ce qui est compté

| Mesure | Règle |
| --- | --- |
| Jour actif | Une séance, guidée ou composée comprise, une mini-séance ou une série faite. La semaine va du lundi au dimanche |
| Bilan de la semaine | Séances terminées (programme, guidées et composées), mini-séances à part, et minutes additionnées, depuis lundi |
| Séries | Renforcement et musculation seulement, sans les bilans |
| Minutes | Durée réelle si la séance a été guidée, sinon durée prévue |
| Muscles travaillés | 7 derniers jours. Chaque série compte pour les muscles principaux ; la mobilité n’est pas comptée |
| Record | La charge la plus lourde, puis le plus de répétitions ou de secondes. La première fois n’est pas un record |
| Exclus des records | Séances faites sans l’application, exercices arrêtés par une douleur, bilans |
| Bilans | Comparés seulement au même exercice |

Les anciens programmes comptent toujours, même après un nouveau départ.

## Niveaux

Une séance, guidée ou composée comprise, rapporte 10 points et une mini-séance 3, une seule fois par jour chacune : s’entraîner deux fois ne rapporte rien. Le repos ne retire jamais de points. Les niveaux commencent à 0, 20, 60, 120, 200 points, et ainsi de suite. **Cette règle est un choix de l’application**, sans valeur sportive ou médicale.

## Sauvegarde

- Un fichier JSON avec tous les profils, programmes, séances, historiques, mini-séances, la séance en cours et les réglages. Le brouillon du questionnaire n’y est pas.
- **Il n’est pas chiffré et contient des réponses de santé.** L’application le dit avant de le créer.
- À la restauration, tout est contrôlé avant d’écrire : format, dates, liens entre les données, exercices connus. Un fichier douteux est refusé en entier.
- La restauration remplace tout, après confirmation. Si elle échoue, rien n’a changé.
- `version` augmente si le format change. Une sauvegarde plus récente que l’application est refusée avec un message clair.
- Version 2 : ajoute les séances composées (`customs`). Un fichier de version 1 se lit toujours.
- Le rappel s’affiche à l’ouverture, 30 jours après la dernière sauvegarde, et seulement s’il y a du nouveau. « Plus tard » le repousse de 7 jours.

## Agenda

- Fichier `.ics` avec les séances à venir, sur 4 semaines ou jusqu’à la fin.
- Le titre est toujours « Séance de sport » : beaucoup d’agendas sont copiés en ligne.
- L’heure n’a pas de fuseau : elle reste la même en voyage.
- Chaque séance garde le même identifiant, pour être mise à jour au lieu d’être doublée. Certains agendas ne respectent pas cette règle.

## Limites

- Sur iPhone, le fichier passe par la feuille de partage. Ce trajet n’a pas été essayé sur un appareil réel.
- Une séance déplacée dans l’application ne bouge pas toute seule dans l’agenda.
