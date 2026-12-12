# 2.5 · Le potentiomètre

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 9 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** fabriquer un **variateur de lumière** pour ta LED, puis
découvrir le **pont diviseur**, qui sert partout en électronique.

!!! materiel "Matériel"
    - [ ] Un potentiomètre de 10 kΩ (avec un bouton ou une tige à tourner)
    - [ ] Une LED rouge et une résistance de 220 Ω
    - [ ] La pile plate 4,5 V, la plaque d'essai et des fils
    - [ ] Le multimètre

!!! danger "Sécurité"
    - La résistance de **220 Ω reste toujours** en série avec la LED. Sans elle, le
      bouton tourné à fond reviendrait à brancher la LED sans protection.

## Je découvre

!!! decouvre "Je découvre · dès 9 ans"
    Le potentiomètre, c'est une résistance qu'on règle avec un bouton, comme le volume
    d'une radio. On va s'en servir pour régler la lumière de la LED.

**Le variateur**

1. Regarde le potentiomètre : il a **trois pattes**. Celle du milieu s'appelle le
   **curseur**.
2. Plante le potentiomètre dans la plaque d'essai (chaque patte dans une rangée).
3. Relie le **+** de la pile à une patte **du bout** du potentiomètre.
4. Relie le **curseur** (patte du milieu) à la résistance de 220 Ω.
5. Relie l'autre patte de la résistance à la patte longue de la LED, et la patte courte
   au **−** de la pile.
6. Tourne doucement le bouton d'un côté à l'autre. **Observe** la LED.

**Le pont diviseur**

7. Débranche tout. Relie maintenant les **deux pattes du bout** du potentiomètre au +
   et au − de la pile.
8. Multimètre en **V⎓**, calibre 20. Pointe noire sur le **−** de la pile, pointe rouge
   sur le **curseur**.
9. Tourne le bouton en lisant l'écran. Quelle est la plus petite valeur ? Et la plus
   grande ?

<div class="sim" data-sim="potentiometre"></div>

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
    À l'intérieur du potentiomètre, il y a une **piste résistante** en arc de cercle, et
    un **curseur** qui glisse dessus quand on tourne le bouton.

**Dans le variateur**, le courant entre par un bout de la piste et ressort par le
curseur. Selon la position du bouton, il traverse **un long morceau** de piste (gros
frein, la LED brille peu) ou **un petit morceau** (petit frein, la LED brille fort).
La résistance de 220 Ω, elle, est toujours là pour que la LED reste protégée, même
quand le potentiomètre ne freine plus du tout.

**Dans le pont diviseur**, la pile est branchée sur toute la piste. Le curseur coupe
la piste en deux morceaux, et la tension de la pile se **partage** entre eux. Le
multimètre mesure la tension d'un des deux morceaux : de 0 V (curseur tout en bas) à
4,5 V (curseur tout en haut).

!!! question "À quoi ça sert ?"
    Un pont diviseur transforme la position d'un bouton en **tension**. C'est
    exactement comme ça qu'une Arduino ou une Pico « lit » un potentiomètre : elle
    mesure la tension du curseur. On s'en servira au module 6 !

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    La formule du pont diviseur, et pourquoi il a ses limites.

Deux résistances \(R_1\) (en haut) et \(R_2\) (en bas) en série sur une tension \(U\).
Le courant est le même dans les deux : \(I = U / (R_1 + R_2)\). La tension aux bornes
de \(R_2\) vaut donc :

\[
U_\text{sortie} = U \times \frac{R_2}{R_1 + R_2}
\]

Avec un potentiomètre de 10 kΩ, \(R_1 + R_2 = 10\ \text{k}\Omega\) toujours, et le
curseur fait varier le partage. Bouton au milieu : \(R_1 = R_2 = 5\ \text{k}\Omega\),
donc \(U_\text{sortie} = 4{,}5 / 2 = 2{,}25\ \text{V}\).

**Un pont diviseur ne sert pas à alimenter.** Si on branche une LED (avec sa résistance)
sur la sortie du pont, elle prend du courant, qui s'ajoute dans \(R_1\) : la tension
de sortie s'effondre. Le pont diviseur sert à **produire une tension de mesure**, pas
à alimenter quelque chose qui consomme. On dit qu'il doit travailler « à vide », ou
presque.

**Le capteur de lumière, en avant-première.** Remplace \(R_2\) par une
**photorésistance** (sa résistance baisse quand il y a de la lumière), et la tension de
sortie devient un **capteur de lumière**. On s'en servira au module 5 pour la
veilleuse automatique.

**Linéaire ou logarithmique ?** Un potentiomètre marqué **B** (ou « lin ») varie
régulièrement. Un potentiomètre marqué **A** (ou « log ») varie lentement au début puis
vite, ce qui convient mieux au volume d'un son, car notre oreille fonctionne comme ça.

## Défi

1. Pourquoi garde-t-on la résistance de 220 Ω dans le variateur ?
2. Avec une pile de 9 V et le curseur au milieu, combien mesure-t-on au curseur ?
3. Dans le variateur, la LED brille plus quand on tourne vers la gauche. Que faut-il
   changer pour que ce soit l'inverse ?

??? question "Réponses"
    1. Quand le potentiomètre est tourné à fond, il ne freine plus rien : sans la
       220 Ω, la LED serait branchée **sans protection** et grillerait.
    2. La moitié : **4,5 V**.
    3. Il suffit de relier le + de la pile à **l'autre patte du bout** du potentiomètre.

---

**Suite** : [Bilan du module 2](bilan.md)
