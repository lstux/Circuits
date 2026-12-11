# 3.4 · Le détrompeur de polarité

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 9 ans, avec un adulte
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** fabriquer un petit appareil qui dit, d'un coup d'œil, de
quel côté est le **+** d'une pile : rouge dans un sens, vert dans l'autre.

!!! materiel "Matériel"
    - [ ] Une LED rouge et une LED verte
    - [ ] Une résistance de 220 Ω
    - [ ] La pile plate 4,5 V, la plaque d'essai et 2 fils à pinces crocodiles

!!! danger "Sécurité"
    - Le détrompeur s'utilise sur des **piles** uniquement, jamais sur une prise.
    - Ici, **une seule** résistance suffit pour les deux LED, car elles ne s'allument
      jamais en même temps. On explique pourquoi plus bas.

## Je découvre

!!! decouvre "Je découvre · dès 9 ans"
    Deux LED montées « tête-bêche », c'est-à-dire dans des sens opposés. Laquelle va
    s'allumer ?

1. Plante la LED **rouge** dans la plaque d'essai.
2. Plante la LED **verte** juste à côté, mais **dans l'autre sens** : la patte longue de
   la verte dans la même rangée que la patte **courte** de la rouge, et inversement.
3. Plante la résistance de 220 Ω : une patte dans la rangée où se trouve la patte longue
   de la rouge, l'autre dans une rangée libre.
4. Accroche un fil à pinces sur la patte libre de la résistance : c'est la **sonde A**.
5. Accroche un autre fil sur la rangée de la patte courte de la rouge : c'est la
   **sonde B**.
6. Touche le **+** de la pile avec la sonde A, et le **−** avec la sonde B. Quelle LED
   s'allume ?
7. Inverse : sonde A sur le −, sonde B sur le +. Et maintenant ?

<div class="sim" data-sim="detrompeur"></div>

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
    Chaque LED ne laisse passer le courant que dans un sens. Comme elles sont montées en
    sens opposés, il y en a toujours **une** dans le bon sens, et **une** qui bloque.

- Si le **+** est du côté de la sonde A, le courant peut traverser la LED **rouge**
  (patte longue côté +). La verte est à l'envers, elle bloque.
- Si le **+** est du côté de la sonde B, c'est l'inverse : la **verte** s'allume.

Il suffit donc de regarder la couleur pour savoir où est le + : **rouge = le + est sur
la sonde A**. Pratique pour une pile dont les marques sont effacées, ou pour vérifier
un boîtier de piles !

!!! question "Pourquoi une seule résistance, cette fois ?"
    Au module 2, on a dit « une résistance par LED ». C'était pour des LED allumées **en
    même temps**, côte à côte. Ici, une seule LED est allumée à la fois : la résistance
    ne protège qu'une LED à chaque instant. La règle est respectée !

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    La tension inverse, et des détrompeurs partout.

**La tension inverse maximale.** Une LED bloque le courant à l'envers, mais pas
indéfiniment : au-delà d'environ **5 V en inverse**, elle peut être détruite. Dans le
détrompeur, la LED éteinte reçoit en inverse exactement la tension de la LED allumée
(environ 2 V) : elle est largement protégée. C'est un joli effet du montage tête-bêche.

**Et sur 9 V ?** Le détrompeur marche aussi, mais avec 220 Ω le courant atteint
\((9 - 1{,}8) / 220 \approx 33\ \text{mA}\) : trop pour la LED. Pour un détrompeur
« toutes piles », on prend 470 Ω (environ 15 mA sur 9 V, et encore 6 mA sur 4,5 V).

**Bicolore en un seul boîtier.** Il existe des LED **bicolores à deux pattes** qui
contiennent exactement ce montage : une puce rouge et une verte tête-bêche. Si on les
alimente très vite dans un sens puis dans l'autre, on obtient… du jaune.

## Défi

1. Le détrompeur s'allume en vert. De quel côté est le + ?
2. Que se passe-t-il si on touche une pile usée à 0,9 V ?
3. Quelle résistance choisir pour utiliser le détrompeur sur une pile de 9 V ?

??? question "Réponses"
    1. Sur la **sonde B**.
    2. **Aucune** LED ne s'allume : 0,9 V est sous le seuil des deux LED. Le détrompeur
       sert aussi de mini-testeur de pile !
    3. Environ **470 Ω** : \((9 - 1{,}8) / 470 \approx 15\ \text{mA}\).

---

**Fiche suivante** : [3.5 · La LED RGB](led-rgb.md)
