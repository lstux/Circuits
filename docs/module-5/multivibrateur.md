# 5.4 · Le multivibrateur

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans, avec un adulte
:material-clock-outline: **Durée** : 45 min
:material-signal-cellular-3: **Difficulté** : plus dur (beaucoup de fils)
</div>

**Dans cette fiche, tu vas** construire un **clignotant entièrement fait main** : deux
transistors, deux condensateurs, et deux LED qui s'allument chacune leur tour.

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

## Je découvre

!!! decouvre "Je découvre · dès 8 ans"
    Le montage est symétrique : deux moitiés identiques qui se « parlent » à travers
    les condensateurs. Prends ton temps, et coche chaque fil posé.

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

<div class="sim" data-sim="multivibrateur"></div>

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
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

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    La période, et pourquoi on reste sur 4,5 V.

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

## Défi

1. Comment faire clignoter le montage deux fois plus vite ?
2. Que se passe-t-il si on remplace un seul des deux condensateurs par un 47 µF ?
3. Pourquoi ce montage s'appelle-t-il un « clignotant sans cerveau » ?

??? question "Réponses"
    1. Diviser R × C par deux : par exemple deux condensateurs de **10 µF** (ou deux
       résistances de 22 kΩ).
    2. Une des LED reste allumée environ **deux fois plus longtemps** que l'autre.
    3. Parce qu'il n'y a **aucun programme** : c'est la charge des condensateurs (le
       temps RC) et les transistors (les interrupteurs commandés) qui créent le rythme.

---

**Fiche suivante** : [Bilan du module 5](bilan.md)
