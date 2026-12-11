# 2.3 · Pourquoi une LED a besoin d'une résistance

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** allumer ta première LED, et comprendre pourquoi elle a
**toujours** besoin d'une résistance pour la protéger.

!!! materiel "Matériel"
    - [ ] Une LED rouge de 5 mm
    - [ ] Des résistances de 220 Ω, 470 Ω, 1 kΩ et 10 kΩ
    - [ ] La pile plate 4,5 V, la plaque d'essai et des fils

!!! danger "Sécurité"
    - **Jamais de LED sans résistance**, même « juste une seconde pour voir ».
      Ce qui arriverait, on le découvre dans le simulateur, pas en vrai.
    - On ne regarde pas une LED allumée de très près, droit dans les yeux : c'est
      éblouissant.

## Je découvre

!!! decouvre "Je découvre · dès 8 ans"
    La LED est une petite lampe très économe. Mais elle est un peu capricieuse :
    elle a un sens, et elle a besoin d'un garde du corps.

**Repérer le sens de la LED**

1. Regarde les pattes : l'une est **plus longue** que l'autre. La patte longue, c'est
   le **+** (on l'appelle l'anode).
2. Regarde le bord de la LED : il y a un petit **côté plat** du côté de la patte
   courte, le **−** (la cathode).

**Le montage**

3. Plante la LED dans la plaque d'essai, chaque patte dans une rangée différente.
4. Plante la résistance de **220 Ω** : une patte dans la même rangée que la patte
   **longue** de la LED, l'autre patte dans une rangée libre.
5. Relie le **+** de la pile à la patte libre de la résistance.
6. Relie le **−** de la pile à la patte **courte** de la LED.
7. **Observe** : la LED s'allume !
8. Débranche, remplace la 220 Ω par la 470 Ω, puis la 1 kΩ, puis la 10 kΩ. Que devient
   la lumière ?
9. **Bonus** : retourne la LED (la patte longue côté −). Que se passe-t-il ? On verra
   pourquoi au module 3.

Et sans résistance ? C'est la question que tout le monde se pose. Essaie-la dans le
simulateur : il te montre ce qui arriverait, mais il coupe avant que la LED ne grille.

<div class="sim" data-sim="led-resistance"></div>

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
    Une LED ne freine presque pas le courant. Toute seule sur une pile, elle laisserait
    passer beaucoup trop de courant, et elle grillerait. La résistance est son
    **garde du corps** : elle limite le courant à une valeur sans danger.

Une LED de 5 mm est faite pour environ **20 mA** (on dit aussi 0,02 A). C'est très peu :
l'ampoule du module 1 en prenait plus de dix fois plus.

L'ampoule, elle, se protégeait toute seule : son filament est une résistance. La LED,
non. Une fois qu'elle s'allume, elle laisse passer presque tout ce que la pile envoie.
Sans résistance, le courant monterait à **plusieurs centaines de mA**, et la petite
puce à l'intérieur de la LED chaufferait jusqu'à se détruire, en une fraction de
seconde.

Avec la résistance, c'est la loi d'Ohm qui travaille pour nous : plus la résistance est
grande, plus le courant est petit, et plus la LED brille faiblement. Avec 220 Ω, on a
environ 12 mA : la LED brille bien, et elle peut rester allumée des années.

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    Calculer le courant d'une LED, et pourquoi « sans résistance » fait des centaines de mA.

**La LED « garde » une tension pour elle.** Quand une LED rouge est allumée, il y a
environ **1,8 V à 2 V** à ses bornes, quel que soit le courant (ou presque). C'est sa
**tension de seuil**, qu'on étudiera au module 3. Le reste de la tension de la pile se
retrouve aux bornes de la résistance.

Avec la pile de 4,5 V et la LED rouge (1,8 V), la résistance reçoit
\(4{,}5 - 1{,}8 = 2{,}7\ \text{V}\). La loi d'Ohm donne le courant :

\[
I = \frac{U_\text{pile} - U_\text{LED}}{R} = \frac{2{,}7}{220} \approx 12\ \text{mA}
\]

**Et sans résistance ?** Le calcul montre le problème : \(R = 0\), donc
\(I = 2{,}7 / 0\)… l'infini ! En réalité, le courant est limité seulement par la
toute petite résistance interne de la LED (quelques ohms) et celle de la pile. On
arrive facilement à **plusieurs centaines de mA**, soit 10 à 20 fois le maximum de la
LED. Elle grille en un instant. **On n'a pas besoin de le faire pour le savoir** : le
calcul suffit.

!!! warning "Attention aux idées reçues"
    On lit parfois « une LED sur une pile bouton de 3 V sans résistance, ça marche ».
    Ça marche parce que la pile bouton a une grosse résistance interne qui joue le rôle
    de la résistance. C'est une exception, pas une règle. Avec une pile normale, une
    alimentation ou une carte Arduino, la résistance est obligatoire.

## Défi

1. Avec la résistance de 10 kΩ, la LED brille-t-elle plus ou moins qu'avec 220 Ω ?
   Pourquoi ?
2. Comment reconnaître la patte + d'une LED neuve ? Et si les pattes ont été coupées
   à la même longueur ?
3. Calcule le courant dans une LED rouge alimentée par 4,5 V avec une résistance de
   470 Ω.

??? question "Réponses"
    1. **Moins** : une plus grande résistance freine plus, donc moins de courant, donc
       moins de lumière.
    2. C'est la patte **la plus longue**. Si elles sont coupées, on cherche le **côté
       plat** du bord de la LED : il est du côté du −.
    3. \(I = (4{,}5 - 1{,}8) / 470 \approx 0{,}0057\ \text{A}\), soit environ **5,7 mA**.

---

**Fiche suivante** : [2.4 · Série et parallèle](serie-parallele.md)
