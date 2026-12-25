# Règles du programme

Ce document dit d’où viennent les chiffres du programme de 26 semaines. Le code est dans `src/lib/engine/` : `split.ts` (jours et répartition), `dose.ts` (séries), `program.ts` (construction) et `progress.ts` (progression et absences).

**Ces règles n’ont pas été relues par un professionnel du sport ou de la santé.** Cette relecture reste nécessaire avant une diffusion publique.

## Ce qui vient d’une source

| Règle | Valeur dans l’application | Source |
| --- | --- | --- |
| Fréquence | Au moins 2 séances par semaine, tous les grands muscles | [ACSM 2026][acsm26], [HAS et OMS][has] |
| Séries par exercice | 2 à 4. Au moins 2 séries sont conseillées ; au-delà de 2 ou 3, le gain diminue | [ACSM 2026][acsm26] |
| Séries par muscle et par semaine | Plafond de 12, 16 ou 20 selon le niveau. Le gain plafonne vers 18 à 20 | [ACSM 2026][acsm26] |
| Répétitions en réserve | 2 en général, 3 au début. L’échec n’est pas nécessaire | [ACSM 2026][acsm26] |
| Repos | Plus de 60 s pour le muscle (90 s ici) ; peu de gain visible au-delà de 90 s | [Singer et al. 2024][singer] |
| Hausse de charge | 2,5 à 5 %, après deux séances de suite en haut de la fourchette. La source donne 2 à 10 % | [ACSM, Progression Models][acsm02] |
| Semaines allégées | Une toutes les 4 semaines, moins de séries. En pratique : toutes les 4 à 6 semaines, environ 7 jours | [Bell et al. 2023][bell] |
| Échauffement | 5 à 8 min ; jusqu’à 10 min dès 65 ans, avec de l’asthme ou de l’hypertension. La HAS demande au moins 5 à 10 min | [HAS][has] |
| Grossesse | Jusqu’à 10 min avant et après. La HAS demande 10 à 15 min | [HAS, grossesse][has-g] |
| Charges avant 16 ans | Aucune. La HAS les réserve à l’après-puberté | [HAS, enfant et ado][has-ado] |

## Ce qui est un choix de l’application

Ces points viennent du cahier des charges ou de la prudence. Aucune des sources lues ne les prouve.

- **Découpage en quatre phases.** L’ACSM 2026 ne trouve pas d’avantage net aux programmes à phases pour un adulte en bonne santé. Elles servent ici à apprendre d’abord, puis à varier.
- **Baisse de 40 % pendant les semaines allégées.** Les experts s’accordent pour baisser le volume, sans chiffre commun.
- **48 h entre deux séances intenses de la même zone.** Le corps est séparé en deux zones, haut et bas ; le centre du corps compte avec le bas. La HAS demande au moins un jour de repos entre deux séances d’activité physique adaptée.
- **Tempo.** Il aide à contrôler le geste. L’ACSM 2026 ne trouve pas d’effet de la vitesse sur la prise de muscle.
- **Fourchettes de répétitions par objectif** : 5 à 8 pour la force, jusqu’à 15 à 20 pour l’endurance. Jamais moins de 8 pour un ado ou en cas de problème de santé, et jamais moins de 12 avec une charge « légère ».
- **Absences** : décaler dès 4 jours, alléger dès 14 jours, proposer un nouveau départ après 30 jours. Les études lues suivent surtout des arrêts de plusieurs mois ([revue de 2022][detrain]) : elles ne fixent pas ces seuils.

## Limites connues

- **Séances de 15 min** : l’échauffement et le retour au calme en prennent plus de la moitié. Il reste 2 ou 3 exercices.
- **Grossesse avec des séances courtes** : l’échauffement est limité au tiers de la séance, donc sous les 10 min demandées en dessous de 30 min.
- **Équilibre à partir de 65 ans** : l’OMS conseille un travail d’équilibre 3 fois par semaine. Le programme n’a pas encore de bloc dédié.
- **Endurance** : avec un objectif de force ou de muscle, le programme n’atteint pas à lui seul les 150 min de cardio par semaine de l’OMS.
- **Sources non lues** : les textes de la NSCA et du consensus international de 2014 sur la musculation des jeunes n’étaient pas accessibles. Les règles pour ados s’appuient sur la HAS et sur le cahier des charges.

## Vérifications automatiques

`tests/unit/program-sweep-*.test.ts` construit plus de 1 000 programmes pour des profils tirés au hasard. Il échoue si un programme contient un exercice interdit, sans le bon matériel ou sous l’âge minimum, une séance trop longue, moins de 48 h de récupération, trop de séries, ou pas assez de réserve. Un autre test plante ces fautes exprès, pour vérifier qu’elles sont bien repérées.

[acsm26]: https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823
[acsm02]: https://sfu.ca/~ryand/kin343/ACSMresistance.pdf
[singer]: https://www.frontiersin.org/articles/10.3389/fspor.2024.1429789/full
[bell]: https://pmc.ncbi.nlm.nih.gov/articles/PMC10511399/
[detrain]: https://www.mdpi.com/2813-0413/1/1/1
[has]: https://www.has-sante.fr/jcms/c_2876894/fr/
[has-g]: https://www.has-sante.fr/jcms/p_3360251/fr/
[has-ado]: https://www.has-sante.fr/jcms/p_3702017/fr/
