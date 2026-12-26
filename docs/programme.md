# Règles du programme

Ce document dit d’où viennent les chiffres du programme de 26 semaines. Le code est dans `src/lib/engine/` : `split.ts` (jours et répartition), `dose.ts` (séries), `load.ts` (poids de départ), `suit.ts` (échauffement et étirements), `program.ts` (construction) et `progress.ts` (progression et absences).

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
| Poids proposé la première fois | D’après ce que soulèvent une seule fois des pratiquants débutants ou réguliers, selon le sexe, le poids du corps et l’âge | [Strength Level][charges] |
| Du maximum à une série | Maximum ÷ (1 + répétitions ÷ 30), en comptant les répétitions gardées en réserve | [Formule d’Epley][epley] |
| Semaines allégées | Une toutes les 4 semaines, moins de séries. En pratique : toutes les 4 à 6 semaines, environ 7 jours | [Bell et al. 2023][bell] |
| Échauffement | 5 à 8 min ; jusqu’à 10 min dès 65 ans, avec de l’asthme ou de l’hypertension. La HAS demande au moins 5 à 10 min | [HAS][has] |
| Équilibre dès 65 ans | Un bloc dans chaque séance, et un exercice dans chaque mini-séance. L’OMS conseille au moins 3 fois par semaine | [OMS 2020][oms], [HAS, chutes][has-c] |
| Progression de l’équilibre | D’abord une main sur un appui, puis sans. Tenues de 10 s, jusqu’à 30 s ; 10 répétitions ; 2 séries | [Programme Otago][otago] |
| Chute dans l’année | Toujours un appui, et le conseil d’en parler à son médecin | [HAS, chutes][has-c] |
| Chien en laisse dès 65 ans | Chien calme seulement, jamais attaché à la taille. Aucun exercice avec un chien après une chute | [Pirruccio et al. 2019][chiens] |
| Vélo elliptique | Compté sans choc. Avec un genou fragile : résistance faible, car l’avant des cuisses et les genoux travaillent plus qu’en marchant | [Lu et al. 2007][elliptique] |
| Grossesse | Jusqu’à 10 min avant et après. La HAS demande 10 à 15 min | [HAS, grossesse][has-g] |
| Charges avant 16 ans | Aucune. La HAS les réserve à l’après-puberté | [HAS, enfant et ado][has-ado] |

## Ce qui est un choix de l’application

Ces points viennent du cahier des charges ou de la prudence. Aucune des sources lues ne les prouve.

- **Découpage en quatre phases.** L’ACSM 2026 ne trouve pas d’avantage net aux programmes à phases pour un adulte en bonne santé. Elles servent ici à apprendre d’abord, puis à varier.
- **Baisse de 40 % pendant les semaines allégées.** Les experts s’accordent pour baisser le volume, sans chiffre commun.
- **48 h entre deux séances intenses de la même zone.** Le corps est séparé en deux zones, haut et bas ; le centre du corps compte avec le bas. La HAS demande au moins un jour de repos entre deux séances d’activité physique adaptée.
- **Tempo.** Il aide à contrôler le geste. L’ACSM 2026 ne trouve pas d’effet de la vitesse sur la prise de muscle. L’ordre des temps (retenir puis pousser pour un squat, l’inverse pour un curl) vient du dessin (`tempo.ts`).
- **Fourchettes de répétitions par objectif** : 5 à 8 pour la force, jusqu’à 15 à 20 pour l’endurance. Jamais moins de 8 pour un ado ou en cas de problème de santé, et jamais moins de 12 avec une charge « légère ».
- **Poids proposé plus bas que le repère** (`load.ts`) : 85 % pour un niveau 1, 85 % aussi dès 65 ans ou avec un problème de santé, 70 % quand la charge doit rester légère. Le résultat est arrondi vers le bas à un poids qui existe. Le repère de chaque exercice sans tableau à lui (fente, crush, élévation assise…) est une part choisie d’un exercice voisin.
- **Échauffement et étirements suivent les muscles de la séance** (`suit.ts`). Chaque muscle compte selon ses séries ; un muscle qui aide compte pour 30 %. Le muscle le plus travaillé passe d’abord, puis le suivant, avec une préférence pour les mouvements qui en servent plusieurs. Un muscle à peine sollicité ne compte pas. Le temps qui reste sert à une deuxième série des plus utiles.
  - Une posture tenue en force (chaise, guerrier, demi-pont) ne compte pas comme un étirement.
  - Si un seul mouvement utile convient à la personne, un autre, doux, le complète.
  - La respiration et le repos allongé ferment la séance s’il reste du temps.
  - Les étirements ne sont pas là pour éviter les blessures ou les courbatures : [les experts les déconseillent dans ce but][bayreuth]. Ils entretiennent la souplesse.
- **Rien n’est noté tout seul** : la personne accepte le poids proposé, ou en choisit un autre. Ensuite, la progression part de ce qui a été fait.
- **Durée de l’équilibre** : 13 % de la séance, 8 min au plus, et une minute dans une séance de 15 min. Une partie est prise sur le retour au calme, qui garde au moins 5 min.
- **Exercices sans appui** : à partir de la semaine 13, et jamais pour un débutant. L’application ne voit pas la personne : elle rappelle de revenir à l’appui si la position tient moins de 10 s.
- **Course avec un chien** : harnais, longe élastique, croissance finie et avis du vétérinaire. Ce sont des conseils de pratiquants et de magasins de sport, qui ne s’accordent pas sur l’âge exact du chien.
- **Absences** : décaler dès 4 jours, alléger dès 14 jours, proposer un nouveau départ après 30 jours. Les études lues suivent surtout des arrêts de plusieurs mois ([revue de 2022][detrain]) : elles ne fixent pas ces seuils.

## Limites connues

- **Séances de 15 min** : l’échauffement et le retour au calme en prennent plus de la moitié. Il reste 2 ou 3 exercices.
- **Canne, déambulateur, béquilles, fauteuil** : aucune source lue ne dit quels exercices choisir pour chaque aide. Le tri par position du corps est une règle de prudence, à faire relire par un professionnel.
- **Fauteuil ou béquilles sans appui sur une jambe** : une quarantaine d’exercices sans matériel, neuf de plus avec un élastique et des haltères.
- **Bilan assis** : trois mesures d’une minute (bras, buste, souffle), à comparer seulement à soi-même. Ce ne sont pas des tests médicaux validés, et une plus grande vitesse peut améliorer le chiffre. Le test assis le mieux étudié mesure jusqu’où l’on se penche vers l’avant ([fiabilité de 0,78 à 0,99][mfrt]) ; il est écarté, car le faire seul peut faire tomber du fauteuil. En fauteuil, aucune mesure ne demande de se lever.
- **Grossesse avec des séances courtes** : l’échauffement est limité au tiers de la séance, donc sous les 10 min demandées en dessous de 30 min.
- **Équilibre avec 2 séances par semaine** : le programme n’en donne que 2 fois. Il conseille alors une mini-séance un autre jour, mais ne peut pas vérifier qu’elle est faite.
- **Poids proposés** : les tableaux de Strength Level viennent de pratiquants qui notent eux-mêmes leurs charges, donc plus motivés que la moyenne. La formule d’Epley peut se tromper de 10 % ou plus, surtout pour un débutant. Les machines ne se comparent pas d’une salle à l’autre. C’est un point de départ, pas un objectif.
- **Lieu et matériel** : une séance se fait à un seul endroit. Une sortie avec un chien n’apparaît donc que si la séance a lieu dehors.
- **Endurance** : avec un objectif de force ou de muscle, le programme n’atteint pas à lui seul les 150 min de cardio par semaine de l’OMS.
- **Sources non lues** : les textes de la NSCA et du consensus international de 2014 sur la musculation des jeunes n’étaient pas accessibles. Les règles pour ados s’appuient sur la HAS et sur le cahier des charges.

## Vérifications automatiques

`tests/unit/program-sweep-*.test.ts` construit plus de 1 000 programmes pour des profils tirés au hasard. Il échoue si un programme contient un exercice interdit, sans le bon matériel ou sous l’âge minimum, une séance trop longue, moins de 48 h de récupération, trop de séries, ou pas assez de réserve. `tests/unit/suit.test.ts` vérifie sur plus de 10 000 séances que l’échauffement et les étirements servent aux muscles travaillés : le plus sollicité est étiré dans plus de 98 % des cas où un étirement sûr existe. Un dernier test plante des fautes exprès dans un programme, pour vérifier qu’elles sont bien repérées.

[mfrt]: https://doaj.org/article/5cb3a0cde5404771922c24f0fed689d0
[acsm26]: https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823
[acsm02]: https://sfu.ca/~ryand/kin343/ACSMresistance.pdf
[charges]: https://strengthlevel.com/strength-standards
[epley]: https://en.wikipedia.org/wiki/One-repetition_maximum
[singer]: https://www.frontiersin.org/articles/10.3389/fspor.2024.1429789/full
[bell]: https://pmc.ncbi.nlm.nih.gov/articles/PMC10511399/
[bayreuth]: https://www.uni-bayreuth.de/en/press-release/scientific-recommendations-stretching
[detrain]: https://www.mdpi.com/2813-0413/1/1/1
[has]: https://www.has-sante.fr/jcms/c_2876894/fr/
[has-g]: https://www.has-sante.fr/jcms/p_3360251/fr/
[has-ado]: https://www.has-sante.fr/jcms/p_3702017/fr/
[oms]: https://pmc.ncbi.nlm.nih.gov/articles/PMC7719906/table/T4
[has-c]: https://www.has-sante.fr/jcms/p_3506172/fr/
[otago]: https://www.med.unc.edu/aging/cgwep/wp-content/uploads/sites/865/2024/04/Otago-Guide-for-PT_April-2024-update.pdf
[chiens]: https://pmc.ncbi.nlm.nih.gov/articles/PMC6537776
[elliptique]: https://pubmed.ncbi.nlm.nih.gov/17805099/
