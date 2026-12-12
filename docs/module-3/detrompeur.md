# 3.4 · Le détrompeur de polarité

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 9 ans, avec un adulte
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** fabriquer un petit appareil qui dit, d'un coup d'œil, de
quel côté est le **+** d'une pile : rouge dans un sens, vert dans l'autre.

<div class="parcours" data-fiche="3.4" data-module="3" markdown>

<div class="etape" data-titre="Où est le + ?" markdown>

<div class="bulle renard" markdown>
![Le renard tient une pile](../assets/mascottes/renard-pile.webp)

**Le renard** : j'ai trouvé une pile dans un tiroir, mais l'étiquette est effacée. Impossible de savoir où est le +.
</div>

<div class="bulle hase" markdown>
![La hase tient une LED](../assets/mascottes/hase-led.webp)

**La hase** : on pourrait monter deux LED dans des sens opposés : une rouge et une verte. Selon le sens de la pile, une seule s'allumerait.
</div>

<div class="quiz hypothese" markdown>
**Avec deux LED « tête-bêche » branchées sur une pile, que se passe-t-il ?**

- [ ] Les deux s'allument :: On teste !
- [ ] Une seule s'allume :: On teste !
- [ ] Aucune ne s'allume :: On teste !
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Une LED rouge et une LED verte
    - [ ] Une résistance de 220 Ω
    - [ ] La pile plate 4,5 V, la plaque d'essai et 2 fils à pinces crocodiles

!!! danger "Sécurité"
    - Le détrompeur s'utilise sur des **piles** uniquement, jamais sur une prise.
    - Ici, **une seule** résistance suffit pour les deux LED, car elles ne s'allument
      jamais en même temps. On explique pourquoi plus bas.

</div>

<div class="etape" data-titre="On monte le détrompeur" markdown>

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

</div>

<div class="etape" data-titre="À toi de jouer" data-defi="detr-vert" markdown>

<div class="defi" markdown>
**Défi** : fais allumer la LED **verte**.
</div>

<div class="sim" data-sim="detrompeur"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : rouge dans un sens, vert dans l'autre. Il y a toujours une LED dans le bon sens et une qui bloque.
</div>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : notre premier vrai instrument fait maison ! On l'appelle le **détrompeur**.
</div>

</div>

</div>

<div class="etape" data-titre="Pourquoi ça marche" data-niveau="2" markdown>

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

</div>

<div class="etape" data-titre="Pour aller plus loin" data-niveau="3" markdown>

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

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Le détrompeur s'allume en vert. De quel côté est le + ?**

- [ ] Sur la sonde A :: Avec le + sur la sonde A, c'est la rouge qui s'allume.
- [x] Sur la sonde B :: La verte est montée dans l'autre sens : elle s'allume quand le + est sur la sonde B.
</div>

<div class="quiz" markdown>
**On touche une pile usée à 0,9 V. Que se passe-t-il ?**

- [x] Aucune LED ne s'allume :: 0,9 V est sous le seuil des deux LED. Le détrompeur sert aussi de mini-testeur de pile !
- [ ] Les deux s'allument faiblement :: Une seule LED peut être dans le bon sens, et 0,9 V est sous son seuil de toute façon.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle hase" markdown>
![La hase tient une LED](../assets/mascottes/hase-led.webp)

**La hase** : trois LED dans une seule, ça existe ? J'ai vu une LED à quatre pattes dans la boîte…
</div>

[Suite : 3.5 · La LED RGB →](led-rgb.md){ .md-button .md-button--primary }

</div>

</div>
