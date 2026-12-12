# 5.4 · Le multivibrateur

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans, avec un adulte
:material-clock-outline: **Durée** : 45 min
:material-signal-cellular-3: **Difficulté** : plus dur (beaucoup de fils)
</div>

**Dans cette fiche, tu vas** construire un **clignotant entièrement fait main** : deux
transistors, deux condensateurs, et deux LED qui s'allument chacune leur tour.

<div class="parcours" data-fiche="5.4" data-module="5" markdown>

<div class="etape" data-titre="Deux transistors qui se parlent" markdown>

<div class="bulle renard" markdown>
![Le renard chronomètre](../assets/mascottes/renard-chrono.webp)

**Le renard** : au module 4, on avait une LED clignotante toute faite. Cette fois, on fabrique le clignotant nous-mêmes, avec deux transistors et deux condensateurs !
</div>

<div class="bulle hase" markdown>
![La hase prend des notes](../assets/mascottes/hase-carnet.webp)

**La hase** : le schéma est symétrique : chaque transistor éteint l'autre à travers un condensateur. On pose les fils un par un, et on coche.
</div>

<div class="quiz hypothese" markdown>
**Si on met deux condensateurs de tailles différentes, les deux LED…**

- [ ] Restent allumées le même temps :: On teste !
- [ ] Ne restent pas allumées le même temps :: On teste !
- [ ] Ne clignotent plus :: On teste !
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Deux transistors NPN **BC547**
    - [ ] Deux condensateurs chimiques de **22 µF**, 16 V ou plus
    - [ ] Deux LED (une rouge, une verte) et deux résistances de **470 Ω**
    - [ ] Deux résistances de **47 kΩ** (jaune, violet, orange)
    - [ ] La pile plate **4,5 V** (pas la pile de 9 V, voir « Pour aller plus loin »),
      la plaque d'essai, beaucoup de fils

!!! danger "Sécurité"
    - Vérifie **deux fois** le sens des condensateurs : patte longue (+) du côté du
      **collecteur**, patte courte (−) du côté de la **base** de l'autre transistor.
    - Chaque base reçoit son courant par une résistance de **47 kΩ** : jamais de fil
      direct.

</div>

<div class="etape" data-titre="On câble, fil par fil" markdown>

Commence par placer les deux transistors face plate vers toi, assez loin l'un de
l'autre. Pour chacun (on les appelle **T1** à gauche et **T2** à droite) :

- [ ] Émetteur → ligne **−**.
- [ ] Ligne **+** → résistance de **470 Ω** → **LED** (patte longue côté résistance)
  → **collecteur**. Rouge pour T1, verte pour T2.
- [ ] Ligne **+** → résistance de **47 kΩ** → **base**.

Puis on croise avec les condensateurs :

- [ ] Condensateur 1 : patte **+** sur le **collecteur de T1**, patte **−** sur la
  **base de T2**.
- [ ] Condensateur 2 : patte **+** sur le **collecteur de T2**, patte **−** sur la
  **base de T1**.

Branche la pile : les LED clignotent chacune leur tour, environ une fois par seconde !
Si rien ne se passe, revérifie les pattes des transistors et le sens des condensateurs.

</div>

<div class="etape" data-titre="À toi de régler le rythme" data-defi="mv-2x" markdown>

<div class="defi" markdown>
**Défi** : fais clignoter le montage **deux fois plus vite** qu'au départ (47 kΩ et 22 µF), avec deux condensateurs identiques.
</div>

<div class="sim" data-sim="multivibrateur"></div>

<div class="reaction" data-quand="mv-asym" markdown>

<div class="bulle renard" markdown>
![Le renard étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : avec deux condensateurs différents, une LED reste allumée bien plus longtemps que l'autre ! Chaque condensateur règle le temps d'une LED.
</div>

</div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase ravi](../assets/mascottes/hase-eureka.webp)

**La hase** : R × C divisé par deux, et le rythme double. C'est toujours la constante de temps du module 4 qui commande !
</div>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : un clignotant sans programme, fabriqué de nos mains. Le module 6 n'a qu'à bien se tenir !
</div>

</div>

</div>

<div class="etape" data-titre="La balançoire" data-niveau="2" markdown>

Les deux transistors jouent à la **balançoire** : quand l'un s'allume, il éteint
l'autre pour un moment. Puis c'est l'autre qui reprend la main.

1. T1 s'ouvre : la LED rouge s'allume. En s'ouvrant, T1 tire d'un coup son
   collecteur vers le −. À travers le condensateur 1, ça **pousse la base de T2 sous
   zéro** : T2 se ferme, la LED verte s'éteint.
2. Le condensateur 1 se recharge doucement à travers la résistance de 47 kΩ (la
   constante de temps RC du module 4 !). Petit à petit, la base de T2 remonte.
3. Quand elle atteint 0,7 V, **T2 s'ouvre** : la LED verte s'allume. Et c'est T2 qui,
   à travers le condensateur 2, éteint T1.
4. Et ainsi de suite, tant que la pile est branchée.

Chaque moitié est un **seau qui bascule** (fiche 4.4), et chaque seau fait basculer
l'autre. Le temps de chaque éclair est réglé par R × C : plus de résistance ou plus de
capacité, et ça clignote plus lentement.

<div class="bulle hase" markdown>
![La hase applaudit](../assets/mascottes/hase-bravo.webp)

**La hase** : tu viens de fabriquer ce que fait une Arduino avec le programme *Blink*…
mais sans programme ! Au module 6, on verra que l'Arduino utilise aussi des
transistors, simplement commandés par du code.
</div>

</div>

<div class="etape" data-titre="Le multivibrateur astable" data-niveau="3" markdown>

**La période.** La base de T2 part d'environ \(-U_\text{alim} + 0{,}7\) V et remonte
vers \(+U_\text{alim}\) à travers \(R_B\). Elle atteint 0,7 V à peu près à mi-chemin,
soit après \(t \approx R_B C \ln 2 \approx 0{,}69\,R_B C\). La période complète vaut
donc :

$$
T \approx 2 \times 0{,}69 \times R_B \times C \approx 1{,}4\,R_B C
$$

Avec 47 kΩ et 22 µF : \(T \approx 1{,}4 \times 47\,000 \times 0{,}000\,022 \approx
1{,}4\) s. Chaque LED reste allumée environ 0,7 s. Avec des valeurs différentes à
gauche et à droite, on obtient des éclairs courts et des pauses longues : c'est un
**multivibrateur astable asymétrique**.

**Pourquoi 4,5 V et pas 9 V ?** Au moment où un transistor bascule, la base de l'autre
descend à environ \(-U_\text{alim}\). Or la jonction base-émetteur d'un BC547 ne
supporte que **6 V** en inverse (\(V_{EBO}\) dans la fiche technique). Avec 9 V, on
dépasserait cette limite : le montage marche souvent quand même, mais il abîme peu à
peu les transistors. Sur ce site, on ne fait pas ça. Avec 4,5 V, on reste dans les
clous.

**Pourquoi « astable » ?** Parce que le montage n'a aucun état stable : il bascule
sans cesse. Il existe aussi le **monostable** (un seul état stable : une minuterie,
voir le bilan) et le **bistable** (deux états stables : une **mémoire** d'un bit, la
brique de base de la mémoire des ordinateurs).

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Pourquoi ce montage s'appelle-t-il un « clignotant sans cerveau » ?**

- [x] Il n'y a aucun programme :: Ce sont les condensateurs (le temps RC) et les transistors qui créent le rythme.
- [ ] Il clignote au hasard :: Son rythme est très régulier : il est fixé par R × C.
</div>

<div class="quiz" markdown>
**On remplace un seul des deux condensateurs par un 47 µF (l'autre reste à 22 µF). Que se passe-t-il ?**

- [x] Une LED reste allumée environ deux fois plus longtemps :: Chaque condensateur fixe la durée d'une des deux LED.
- [ ] Le montage s'arrête :: Il continue de clignoter, mais de façon déséquilibrée.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle hase" markdown>
![La hase content](../assets/mascottes/hase-content.webp)

**La hase** : le module 5 est presque fini ! Il reste le bilan, avec une minuterie qui coupe net. Et un badge !
</div>

[Suite : Bilan du module 5 →](bilan.md){ .md-button .md-button--primary }

</div>

</div>
