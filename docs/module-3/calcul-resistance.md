# 3.3 · Calculer la résistance d'une LED

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** apprendre à calculer la bonne résistance pour **n'importe
quelle LED** sur **n'importe quelle pile**. C'est exactement le calcul qu'on fera au
module 6 pour l'Arduino et la Pico.

!!! materiel "Matériel"
    - [ ] Une LED rouge et une LED jaune ou verte
    - [ ] Des résistances : 150 Ω, 220 Ω, 330 Ω, 470 Ω
    - [ ] La pile plate 4,5 V, la plaque d'essai et des fils
    - [ ] Le multimètre (pour vérifier le courant)

!!! danger "Sécurité"
    - Si ton calcul donne une valeur qui n'existe pas, on prend toujours la valeur
      **juste au-dessus**, jamais en dessous.
    - Pour mesurer le courant, multimètre en **mA⎓**, en série, comme à la fiche 2.2.

## Je découvre

!!! decouvre "Je découvre · dès 10 ans"
    La recette tient en trois étapes. On va la suivre pour une LED rouge sur la pile
    plate, puis vérifier avec le multimètre.

**La recette**

1. **Ce que pousse la pile** : 4,5 V.
2. **Ce que garde la LED** : la LED rouge garde environ **1,8 V**.
3. **Ce qui reste pour la résistance** : 4,5 − 1,8 = **2,7 V**.
4. **Le courant voulu** : choisissons **10 mA**, soit 0,01 A. La LED brillera bien et ne
   chauffera pas.
5. **La loi d'Ohm** : R = 2,7 ÷ 0,01 = **270 Ω**.
6. 270 Ω n'est pas dans ta boîte ? Prends la valeur **juste au-dessus** : **330 Ω**.

**Vérifier**

7. Monte la LED rouge avec la résistance de 330 Ω sur la pile plate.
8. Mesure le courant avec le multimètre en série (mA⎓). Tu devrais trouver autour de
   **8 mA**. Le calcul marche !

<div class="sim" data-sim="calcul-led"></div>

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
    La pile pousse, la LED garde sa part, et **la résistance prend tout le reste**.
    En choisissant la résistance, on choisit le courant.

Imagine que la tension de la pile est un gâteau à partager entre la LED et la
résistance. La LED prend toujours **la même part** (sa tension de seuil). La résistance
prend **le reste**. Et la loi d'Ohm dit quel courant passe dans la résistance avec ce
reste. Comme c'est le même courant qui traverse la LED, on contrôle la LED !

Pourquoi arrondir **au-dessus** ? Une résistance un peu plus grande donne un courant un
peu plus petit : la LED brille un poil moins, mais elle est en sécurité. L'inverse
pourrait la fatiguer.

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    La formule générale, les cas de l'Arduino et de la Pico, et la puissance.

**La formule**, à connaître par cœur :

\[
R = \frac{U_\text{alim} - U_\text{LED}}{I_\text{LED}}
\]

**Quelques cas classiques** (pour environ 10 mA) :

| Alimentation | LED | Calcul | Valeur normalisée |
|---|---|---|---|
| Arduino, 5 V | rouge (1,8 V) | (5 − 1,8) / 0,01 = 320 Ω | 330 Ω |
| Arduino, 5 V | bleue (3 V) | (5 − 3) / 0,01 = 200 Ω | 220 Ω |
| Pico, 3,3 V | rouge (1,8 V) | (3,3 − 1,8) / 0,01 = 150 Ω | 150 Ω |
| Pico, 3,3 V | bleue (3 V) | (3,3 − 3) / 0,01 = 30 Ω | 33 Ω (marge très faible !) |
| Pile 9 V | rouge (1,8 V) | (9 − 1,8) / 0,01 = 720 Ω | 820 Ω |

Tu comprends maintenant pourquoi on voit si souvent des résistances de **220 Ω ou
330 Ω** à côté des LED dans les montages Arduino.

**Le problème de la LED bleue sur 3,3 V.** Il ne reste que 0,3 V pour la résistance.
Or la tension de seuil varie d'une LED à l'autre (2,8 à 3,3 V) et avec la température.
Le courant peut alors varier énormément, voire tomber à zéro. Pour une LED bleue ou
blanche sur une Pico, on accepte une luminosité plus faible, ou on utilise un
transistor et une tension plus élevée (module 5).

**La puissance dans la résistance** : \(P = (U_\text{alim} - U_\text{LED}) \times I\).
Pour le cas de la pile 9 V : \(7{,}2 \times 0{,}01 = 0{,}072\ \text{W}\), aucun souci
pour une résistance de ¼ W.

**Les LED modernes sont très efficaces** : beaucoup brillent déjà nettement à 2 ou
5 mA. Pas besoin de pousser jusqu'à 20 mA pour un simple témoin lumineux.

## Défi

1. LED rouge sur 2 piles AA (3 V), 10 mA voulus : quelle résistance ?
2. LED jaune (2 V) sur la pile plate (4,5 V), 15 mA voulus : quelle résistance ? Quelle
   valeur normalisée ?
3. Pourquoi est-ce difficile d'allumer une LED blanche avec une seule pile AA, même avec
   une petite résistance ?

??? question "Réponses"
    1. \((3 - 1{,}8) / 0{,}01 = 120\ \Omega\) : on prend **120 Ω** (c'est une valeur
       normalisée).
    2. \((4{,}5 - 2) / 0{,}015 \approx 167\ \Omega\) : on prend **180 Ω**.
    3. 1,5 V est sous le seuil de la LED blanche (environ 3 V) : même sans résistance, la
       pile ne pousse pas assez fort. Aucune résistance ne peut **ajouter** de la tension.

---

**Fiche suivante** : [3.4 · Le détrompeur de polarité](detrompeur.md)
