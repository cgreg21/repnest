# Règles de santé

> Fichier produit par `npm run docs:sante`. Ne pas le modifier à la main : changer `src/lib/engine/health-rules.ts`.

**Ces règles n’ont pas été relues par un professionnel de santé. Cette relecture est nécessaire avant toute diffusion publique**, en priorité pour les points signalés plus bas.

## Principe

Chaque exercice déclare les contraintes qu’il impose au corps (`genou-profond`, `charge`, `impact-eleve`…). Les règles ci-dessous portent sur ces contraintes. Un seul « interdit » suffit à écarter un exercice, quelles que soient les autres conditions. Un exercice peut ajouter une règle plus stricte, jamais en assouplir une.

Il déclare aussi la position du corps : `assis` (les jambes ne servent pas), `assis-jambes` (assis, les jambes travaillent), `appui` (debout en se tenant), `debout` (sans se tenir) ou `sol`. Les règles pour la canne, le déambulateur, les béquilles et le fauteuil roulant portent surtout sur elle. S’y ajoutent `debout-charge` et `debout-equilibre` (debout avec un poids, ou en équilibre), `appui-equilibre` (en équilibre, même en se tenant), `avec-aide` (marcher avec sa propre aide) et `transfert` (s’installer sur une machine ou un vélo).

Il déclare enfin les mains nécessaires (`une-main` : se fait aussi avec un seul bras ; `deux-mains`) et, au sol ou assis, les jambes nécessaires (`une-jambe`, `deux-jambes`). Le classement est relu à la main dans `src/lib/data/membres.ts` ; un exercice qui n’y figure pas demande deux mains et deux jambes.

## Une douleur d’un seul côté

Épaule, coude, poignet, hanche, genou et cheville peuvent être cochés à gauche, à droite ou des deux côtés. Si un seul côté fait mal, un exercice qui se fait d’un bras ou d’une jambe reste proposé, uniquement du côté sain ; tous les autres suivent la règle habituelle de l’articulation. Aucune facilité si les côtés douloureux diffèrent, ni avec un membre en moins, une hémiplégie, des béquilles ou un fauteuil roulant. **Cette règle est un choix de l’application, sans source, à faire relire.**

## Blocage avant tout programme

Inspiré du questionnaire Q-AAP+ et des signes d’alerte du guide de la HAS ([has-guide](#has-guide)). Un seul « oui » bloque tout, jusqu’à la confirmation d’un accord médical :

- Un médecin t’a-t-il déjà parlé d’un problème cardiaque ?
- Ressens-tu parfois une douleur ou un poids dans la poitrine ? Au repos, dans la journée ou pendant un effort.
- As-tu eu un malaise, des vertiges ou une perte de connaissance ? Au cours des 12 derniers mois.
- Es-tu essoufflé·e de façon anormale ? Au repos, pour un petit effort, ou avec le cœur qui s’emballe.
- As-tu eu une opération ou une hospitalisation récente ? Au cours des 6 derniers mois. Un accouchement est demandé plus loin.
- Un médecin t’a-t-il déconseillé le sport ? Ou conseillé de n’en faire que sous surveillance médicale.

Un accord médical est aussi exigé pour : une tension mal contrôlée ([has-hta](#has-hta)), une complication du diabète ([has-diabete](#has-diabete)), une fracture liée à l’ostéoporose ([bjsm](#bjsm)), des signes d’alerte du dos ou du cou ([has-lombalgie](#has-lombalgie)), une lésion haute de la moelle épinière ([moelle](#moelle)), une hémiplégie ([avc](#avc)), la grossesse et la première année après l’accouchement ([has-grossesse](#has-grossesse), [csep](#csep)).

Deux situations bloquent même avec un accord, tant que la réponse n’a pas changé : un asthme non contrôlé ([has-asthme](#has-asthme)) et une poussée d’arthrose ([has-arthrose](#has-arthrose)).

Les réponses sont redemandées au bout d’un an. Un nouveau risque déclaré annule l’accord précédent.

## Limites selon l’âge

- **Moins de 13 ans** : application refusée.
- **13 à 15 ans** : aucune charge extérieure (haltères, kettlebell, barre, machines). La HAS réserve le travail avec charge à l’après-puberté ([has-ado](#has-ado)).
- **16 et 17 ans** : charges légères, avec un adulte compétent.
- **Avant 18 ans** : pas de charge maximale, au moins 2 répétitions en réserve, aucune question sur le poids ou la corpulence.
- **65 ans et plus** : appui proche et travail d’équilibre à chaque séance ([has-chutes](#has-chutes)), au moins 2 répétitions en réserve.
- **70 ans et plus** : effort modéré au maximum. La HAS conseille un avis médical avant l’effort intense ([has-guide](#has-guide)).

## Autres limites

- Effort modéré au maximum : hypertension, grossesse, post-partum, ou accord médical requis.
- Effort léger au maximum : 6 premières semaines après l’accouchement, 10 après une césarienne ([has-grossesse](#has-grossesse)).
- Grossesse et post-partum : seuls les exercices marqués pour cette période sont proposés.

## Règles par condition

### Bas du dos

- **Interdit** : `enroulement`, `torsion`, `impact-eleve`
- **À adapter** : `partenaire` (L’autre pousse ou tire doucement, et s’arrête dès que tu le dis.), `impact-moyen` (Fais-le sans saut, un pied toujours au sol.), `charge-axiale` (Prends une charge légère, que tu contrôles du début à la fin.), `buste-penche` (Garde le dos droit et penche-toi à partir des hanches.), `dos-arrondi` (Réduis l’amplitude et reste dans la zone sans douleur.)
- **Sources** : [has-lombalgie](#has-lombalgie), [prudence](#prudence)

### Hernie discale

- **Interdit** : `partenaire`, `enroulement`, `torsion`, `charge-axiale`, `buste-penche`, `impact-eleve`, `impact-moyen`
- **À adapter** : `dos-arrondi` (Réduis l’amplitude et reste dans la zone sans douleur.), `charge` (Prends une charge légère, que tu contrôles du début à la fin.)
- **Sources** : [has-lombalgie](#has-lombalgie), [prudence](#prudence)

### Cou (cervicales)

- **Interdit** : `nuque`, `tete-basse`, `impact-eleve`, `charge-axiale`, `enroulement`
- **À adapter** : `partenaire` (L’autre pousse ou tire doucement, et s’arrête dès que tu le dis.), `bras-leves` (Prends une charge légère, que tu contrôles du début à la fin.)
- **Sources** : [prudence](#prudence)

### Épaule

- **Interdit** : `bras-leves`, `suspension`, `epaule-etiree`
- **À adapter** : `partenaire` (L’autre pousse ou tire doucement, et s’arrête dès que tu le dis.), `bras-horizontaux` (Ne monte pas les bras au-dessus de la zone sans douleur.), `appui-mains` (Réduis l’amplitude et reste dans la zone sans douleur.)
- **Sources** : [prudence](#prudence)

### Coude

- **Interdit** : `suspension`, `epaule-etiree`
- **À adapter** : `partenaire` (L’autre pousse ou tire doucement, et s’arrête dès que tu le dis.), `coude` (Charge légère, sans verrouiller le coude.)
- **Sources** : [prudence](#prudence)

### Poignet

- **Interdit** : `appui-mains`
- **À adapter** : `partenaire` (L’autre pousse ou tire doucement, et s’arrête dès que tu le dis.), `charge` (Garde le poignet dans l’axe de l’avant-bras.), `suspension` (Garde le poignet dans l’axe de l’avant-bras.)
- **Sources** : [prudence](#prudence)

### Hanche

- **Interdit** : `impact-eleve`
- **À adapter** : `impact-moyen` (Fais-le sans saut, un pied toujours au sol.), `hanche-profonde` (Descends moins bas, sans pincement à la hanche.), `equilibre` (Fais-le à côté d’un mur ou d’une chaise stable.)
- **Sources** : [has-arthrose](#has-arthrose), [prudence](#prudence)

### Genou

- **Interdit** : `genou-profond`, `impact-eleve`
- **À adapter** : `impact-moyen` (Fais-le sans saut, un pied toujours au sol.), `appui-genoux` (Mets un coussin ou un tapis épais sous les genoux.)
- **Sources** : [has-arthrose](#has-arthrose), [prudence](#prudence)

### Cheville

- **Interdit** : `impact-eleve`, `impact-moyen`
- **À adapter** : `cheville` (Réduis l’amplitude de la cheville.), `equilibre` (Fais-le à côté d’un mur ou d’une chaise stable.)
- **Sources** : [prudence](#prudence)

### Hypertension

- **Interdit** : `intensite-elevee`, `tete-basse`
- **À adapter** : `charge` (Souffle pendant l’effort, sans jamais bloquer ta respiration.), `statique` (Tiens moins longtemps, et respire en continu.)
- **Sources** : [has-hta](#has-hta), [prudence](#prudence)

### Asthme

- **Interdit** : rien
- **À adapter** : `intensite-elevee` (Échauffe-toi bien et augmente l’effort petit à petit.)
- **Sources** : [has-asthme](#has-asthme)

### Diabète

- **Interdit** : rien
- **À adapter** : `intensite-elevee` (Échauffe-toi bien et augmente l’effort petit à petit.)
- **Sources** : [has-diabete](#has-diabete)

### Surpoids important

- **Interdit** : `impact-eleve`
- **À adapter** : `impact-moyen` (Fais-le sans saut, un pied toujours au sol.), `appui-genoux` (Mets un coussin ou un tapis épais sous les genoux.)
- **Sources** : [has-surpoids](#has-surpoids), [prudence](#prudence)

### Arthrose

- **Interdit** : `impact-eleve`
- **À adapter** : `impact-moyen` (Fais-le sans saut, un pied toujours au sol.), `intensite-elevee` (Reste à un effort modéré : tu dois pouvoir parler.)
- **Sources** : [has-arthrose](#has-arthrose), [prudence](#prudence)

### Ostéoporose

- **Interdit** : `chien-attache`, `enroulement`, `dos-arrondi`, `torsion`
- **À adapter** : `partenaire` (L’autre pousse ou tire doucement, et s’arrête dès que tu le dis.), `chien` (Seulement avec un chien calme. Tiens la laisse à la main, sans l’enrouler : s’il tire fort, lâche-la.), `impact-eleve` (Échauffe-toi bien et augmente l’effort petit à petit.), `buste-penche` (Garde le dos droit et penche-toi à partir des hanches.), `equilibre` (Fais-le à côté d’un mur ou d’une chaise stable.)
- **Sources** : [bjsm](#bjsm), [chiens-chutes](#chiens-chutes)

### Grossesse

- **Interdit** : `partenaire`, `intensite-elevee`, `impact-eleve`, `impact-moyen`, `statique`, `equilibre`, `chien`, `suspension`, `enroulement`, `torsion`, `tete-basse`, `sur-le-ventre`
- **À adapter** : `sur-le-dos` (En cas de malaise sur le dos, passe sur le côté ou assis·e.), `debout-immobile` (Ne reste pas immobile debout : marche entre les séries.), `charge` (Souffle pendant l’effort, sans jamais bloquer ta respiration.)
- **Sources** : [has-grossesse](#has-grossesse), [prudence](#prudence)

### Accouchement il y a moins d’un an

- **Interdit** : `intensite-elevee`, `impact-eleve`, `enroulement`
- **À adapter** : `partenaire` (L’autre pousse ou tire doucement, et s’arrête dès que tu le dis.), `charge` (Souffle pendant l’effort, sans jamais bloquer ta respiration.), `statique` (Tiens moins longtemps, et respire en continu.)
- **Sources** : [has-grossesse](#has-grossesse), [csep](#csep), [prudence](#prudence)

### Canne

- **Interdit** : `partenaire`, `debout-charge`, `debout-equilibre`, `sans-appui`, `suspension`, `impact-eleve`, `impact-moyen`, `chien`
- **À adapter** : `debout` (Fais-le à côté d’un mur ou d’une chaise stable.), `appui` (Tiens-toi à un appui solide et fixe, jamais seulement sur ta canne ou ton déambulateur.), `sol` (Pose une chaise solide à côté, pour descendre au sol et te relever.)
- **Sources** : [oms](#oms), [prudence](#prudence)

### Déambulateur

- **Interdit** : `debout`, `appui-equilibre`, `sol`, `sans-appui`, `impact-eleve`, `impact-moyen`
- **À adapter** : `appui` (Tiens-toi à un appui solide et fixe, jamais seulement sur ta canne ou ton déambulateur.)
- **Sources** : [oms](#oms), [assis](#assis), [prudence](#prudence)

### Béquilles

- **Interdit** : `debout`, `appui-equilibre`, `sol`, `sans-appui`, `impact-eleve`, `impact-moyen`
- **À adapter** : `appui` (Tiens-toi à un appui solide et fixe, jamais seulement sur ta canne ou ton déambulateur.)
- **Sources** : [oms](#oms), [assis](#assis), [prudence](#prudence)

### Fauteuil roulant

- **Interdit** : `debout`, `sol`, `appui-equilibre`, `sans-appui`, `impact-eleve`, `impact-moyen`
- **À adapter** : `appui` (Freins serrés, ton fauteuil juste derrière toi, et quelqu’un à côté.), `assis` (Dans ton fauteuil : freins serrés sauf pour rouler, dos droit, et ceinture si ton buste manque d’appui.), `assis-jambes` (Dans ton fauteuil : freins serrés sauf pour rouler, dos droit, et ceinture si ton buste manque d’appui.), `transfert` (Il faut quitter ton fauteuil : freins serrés, et quelqu’un à côté si besoin.)
- **Sources** : [oms](#oms), [moelle](#moelle), [epaules](#epaules), [assis](#assis), [prudence](#prudence)

### Un seul bras valide

- **Interdit** : `deux-mains`, `appui-mains`, `suspension`
- **À adapter** : `une-main` (Fais-le avec ton bras valide, et un seul poids. Si un côté doit suivre l’autre, ne fais que celui-là.)
- **Sources** : [bras](#bras), [prudence](#prudence)

### Amputation d’une jambe

- **Interdit** : `partenaire`, `debout-charge`, `debout-equilibre`, `sans-appui`, `genou-profond`, `appui-genoux`, `suspension`, `impact-eleve`, `impact-moyen`, `chien`
- **À adapter** : `debout` (Fais-le à côté d’un mur ou d’une chaise stable.), `appui` (Tiens-toi à un appui solide et fixe, jamais seulement sur ta canne ou ton déambulateur.), `sol` (Pose une chaise solide à côté, pour descendre au sol et te relever.), `une-jambe` (Fais-le avec ta jambe valide. L’autre travaille aussi si elle bouge sans douleur.)
- **Sources** : [oms](#oms), [amputation](#amputation), [prudence](#prudence)

### Un côté faible ou paralysé (hémiplégie)

- **Interdit** : `partenaire`, `debout-charge`, `debout-equilibre`, `sans-appui`, `suspension`, `epaule-etiree`, `tete-basse`, `intensite-elevee`, `impact-eleve`, `impact-moyen`, `chien`
- **À adapter** : `debout` (Fais-le à côté d’un mur ou d’une chaise stable.), `appui` (Tiens-toi à un appui solide et fixe, jamais seulement sur ta canne ou ton déambulateur.), `sol` (Pose une chaise solide à côté, pour descendre au sol et te relever.), `bras-leves` (Ne lève pas le bras faible plus haut que l’épaule, et ne le laisse jamais tirer par une corde ou un poids.), `transfert` (Installe-toi lentement, avec quelqu’un à côté si besoin.)
- **Sources** : [avc](#avc), [avc-chronique](#avc-chronique), [avc-epaule](#avc-epaule), [prudence](#prudence)

## Règles ajoutées par une précision

### Diabète avec complication

- **Interdit** : `intensite-elevee`, `statique`, `tete-basse`, `impact-eleve`, `impact-moyen`, `sans-appui`
- **À adapter** : `charge` (Souffle pendant l’effort, sans jamais bloquer ta respiration.), `equilibre` (Fais-le à côté d’un mur ou d’une chaise stable.)
- **Sources** : [has-diabete](#has-diabete)

### Ostéoporose avec fracture

- **Interdit** : `partenaire`, `impact-eleve`, `impact-moyen`, `charge-axiale`, `sans-appui`, `chien`
- **À adapter** : `charge` (Prends une charge légère, que tu contrôles du début à la fin.)
- **Sources** : [bjsm](#bjsm)

### Grossesse, à partir de 24 semaines d’aménorrhée

- **Interdit** : `sur-le-dos`
- **À adapter** : rien
- **Sources** : [has-grossesse](#has-grossesse)

### Post-partum, rééducation du périnée non terminée

- **Interdit** : `impact-moyen`
- **À adapter** : rien
- **Sources** : [has-grossesse](#has-grossesse)

### 65 ans et plus

- **Interdit** : `chien-attache`
- **À adapter** : `partenaire` (L’autre pousse ou tire doucement, et s’arrête dès que tu le dis.), `equilibre` (Fais-le à côté d’un mur ou d’une chaise stable.), `impact-eleve` (Échauffe-toi bien et augmente l’effort petit à petit.), `chien` (Seulement avec un chien calme. Tiens la laisse à la main, sans l’enrouler : s’il tire fort, lâche-la.)
- **Sources** : [has-chutes](#has-chutes), [chiens-chutes](#chiens-chutes), [prudence](#prudence)

### Chute dans l’année, à partir de 65 ans

- **Interdit** : `partenaire`, `sans-appui`, `chien`
- **À adapter** : rien
- **Sources** : [has-chutes](#has-chutes), [chiens-chutes](#chiens-chutes), [prudence](#prudence)

### Béquilles, une jambe ne doit pas porter

- **Interdit** : `appui`, `avec-aide`, `assis-jambes`
- **À adapter** : rien
- **Sources** : [prudence](#prudence)

### Fauteuil roulant, jambes qui ne bougent pas

- **Interdit** : `assis-jambes`
- **À adapter** : rien
- **Sources** : [prudence](#prudence)

### Fauteuil roulant, sans pouvoir tenir debout avec un appui

- **Interdit** : `appui`
- **À adapter** : rien
- **Sources** : [prudence](#prudence)

### Amputation d’une jambe, sans prothèse pour marcher

- **Interdit** : `debout`, `appui`, `avec-aide`, `deux-jambes`
- **À adapter** : `transfert` (Installe-toi lentement, avec quelqu’un à côté si besoin.)
- **Sources** : [amputation](#amputation), [prudence](#prudence)

### Hémiplégie, sans pouvoir tenir debout avec un appui

- **Interdit** : `debout`, `appui`, `avec-aide`, `sol`
- **À adapter** : rien
- **Sources** : [avc](#avc), [prudence](#prudence)

### Hémiplégie, la main faible tient et pousse

- **Interdit** : rien
- **À adapter** : `deux-mains` (Fais travailler aussi ton côté faible, doucement et sans douleur. L’autre main peut l’aider.), `une-main` (Fais travailler aussi ton côté faible, doucement et sans douleur. L’autre main peut l’aider.)
- **Sources** : [avc-chronique](#avc-chronique), [prudence](#prudence)

### Hémiplégie, la main faible ne peut ni tenir ni pousser

- **Interdit** : `deux-mains`, `appui-mains`
- **À adapter** : `une-main` (Fais-le avec ton bras valide, et un seul poids. Si un côté doit suivre l’autre, ne fais que celui-là.)
- **Sources** : [avc-epaule](#avc-epaule), [prudence](#prudence)

## À relire en priorité par un professionnel

- Toutes les règles dont la source est `prudence` : cou, épaule, coude, poignet, hanche, genou, cheville, hernie discale. Elles limitent les gestes les plus contraignants, sans recommandation officielle qui le demande mot pour mot.
- Toutes les règles liées à une aide pour se déplacer. L’OMS recommande la même activité aux personnes en situation de handicap, sans dire quels exercices choisir : le tri par position du corps est un choix de l’application.
- Les conseils donnés pour une lésion haute de la moelle épinière (dysréflexie autonome, chaleur).
- L’âge de 16 ans comme repère de l’« après-puberté ».
- Le choix des exercices autorisés pendant la grossesse et le post-partum.
- La règle « accord médical déclaré par la personne », que l’application ne peut pas vérifier.
- Le délai de 6 mois après une opération.

## Sources

- <a id="has-guide"></a>**has-guide** : [HAS, Guide de consultation et prescription médicale d’activité physique (Q-AAP+, signes d’alerte)](https://www.has-sante.fr/jcms/c_2876894/fr/)
- <a id="has-hta"></a>**has-hta** : [HAS, Prescription d’activité physique, hypertension artérielle (2022)](https://www.has-sante.fr/jcms/p_3360237/fr/)
- <a id="has-diabete"></a>**has-diabete** : [HAS, Prescription d’activité physique, diabète de type 2 (2022)](https://www.has-sante.fr/jcms/p_3360221/fr/)
- <a id="has-asthme"></a>**has-asthme** : [HAS, Prescription d’activité physique, asthme (2022)](https://www.has-sante.fr/jcms/p_3360236/fr/)
- <a id="has-arthrose"></a>**has-arthrose** : [HAS, Prescription d’activité physique, arthroses périphériques (2022)](https://www.has-sante.fr/jcms/p_3360250/fr/)
- <a id="has-surpoids"></a>**has-surpoids** : [HAS, Prescription d’activité physique, surpoids et obésité de l’adulte (2022)](https://www.has-sante.fr/upload/docs/application/pdf/2022-08/synthese_aps_surpoids_obesite_vf.pdf)
- <a id="has-grossesse"></a>**has-grossesse** : [HAS, Prescription d’activité physique, grossesse et post-partum (2022)](https://www.has-sante.fr/jcms/p_3360251/fr/)
- <a id="has-lombalgie"></a>**has-lombalgie** : [HAS, Prise en charge du patient présentant une lombalgie commune (2019)](https://www.has-sante.fr/jcms/c_2961499/fr/)
- <a id="has-chutes"></a>**has-chutes** : [HAS, Prescription d’activité physique, personnes âgées à risque de chute (2024)](https://www.has-sante.fr/jcms/p_3506172/fr/)
- <a id="chiens-chutes"></a>**chiens-chutes** : [Pirruccio et al., fractures après une chute en promenant un chien en laisse, 65 ans et plus (JAMA Surgery, 2019)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6537776)
- <a id="has-ado"></a>**has-ado** : [HAS, Activité physique chez l’enfant et l’adolescent, synthèse (2025)](https://www.has-sante.fr/jcms/p_3702017/fr/)
- <a id="bjsm"></a>**bjsm** : [Strong, steady and straight, consensus britannique sur l’ostéoporose (BJSM, 2022)](https://pmc.ncbi.nlm.nih.gov/articles/PMC9304091/)
- <a id="csep"></a>**csep** : [Directive canadienne 2025 sur l’activité physique la première année après l’accouchement](https://pubmed.ncbi.nlm.nih.gov/40139673/)
- <a id="oms"></a>**oms** : [OMS, Lignes directrices sur l’activité physique et la sédentarité, dont les personnes en situation de handicap (2020)](https://www.who.int/publications/i/item/9789240015128)
- <a id="moelle"></a>**moelle** : [Martin Ginis et al., activité physique et lésion de la moelle épinière, recommandations internationales (Spinal Cord, 2018)](https://www.nature.com/articles/s41393-017-0017-3)
- <a id="epaules"></a>**epaules** : [Programme STOMPS, étirer et renforcer les épaules en fauteuil roulant (université de Washington)](https://sci.washington.edu/spasticity/Paraplegic%20shld%20therex%20instructions%20(STOMPS)-%20part%201.pdf)
- <a id="assis"></a>**assis** : [NHS, Sitting exercises : exercices assis pour les personnes à mobilité réduite](https://www.nhs.uk/live-well/exercise/sitting-exercises/)
- <a id="avc"></a>**avc** : [HAS, Référentiel d’aide à la prescription d’activité physique, accidents vasculaires cérébraux](https://has-sante.fr/jcms/c_2876896/en/referentiel-de-prescription-d-activite-physique-et-sportive-accidents-vasculaires-cerebraux)
- <a id="avc-chronique"></a>**avc-chronique** : [HAS, Rééducation à la phase chronique de l’AVC de l’adulte (2022)](https://www.has-sante.fr/jcms/p_3150692/)
- <a id="avc-epaule"></a>**avc-epaule** : [Recommandations canadiennes pour les AVC : épaule douloureuse après un AVC](https://www.strokebestpractices.ca/recommendations/stroke-rehabilitation-delivery/2-shoulder-pain-and-complex-regional-pain-syndrome)
- <a id="amputation"></a>**amputation** : [NHS (North Cumbria), exercices après une amputation au-dessus du genou](https://www.ncic.nhs.uk/patients-visitors/patient-information-leaflets/amputee-physiotherapy-exercises-following-trans-femoral-above-knee-amputation)
- <a id="bras"></a>**bras** : [VA/DoD, Rééducation après une amputation du membre supérieur (2022)](https://www.healthquality.va.gov/guidelines/Rehab/ULA/ULARWithinReachBooklet16Dec2022508c.pdf)
- <a id="prudence"></a>**prudence** : Choix de prudence de l’application, sans source directe
