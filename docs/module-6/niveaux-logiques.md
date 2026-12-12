# 6.1 · Les niveaux logiques

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** découvrir comment un ordinateur parle avec des volts :
**0** et **1**, c'est juste « pas de tension » et « de la tension ».

!!! materiel "Matériel"
    - [ ] Une Arduino Uno et/ou une Raspberry Pi Pico, avec son câble USB
    - [ ] Le multimètre
    - [ ] Un ordinateur ou un chargeur USB pour alimenter la carte

!!! danger "Sécurité"
    - On mesure seulement, sans rien brancher sur les broches.
    - Attention à ne pas toucher deux broches voisines en même temps avec une pointe
      du multimètre.

## Je découvre

!!! decouvre "Je découvre · dès 8 ans"
    Les ordinateurs ne connaissent que deux chiffres : **0** et **1**. Mais dans un
    fil, il n'y a pas de chiffres, il n'y a que de l'électricité. Alors comment
    font-ils ?

1. Branche la carte en USB. Une petite LED s'allume dessus : elle est alimentée.
2. Mets le multimètre sur **20 V** continu.
3. **Arduino** : pointe noire sur une broche **GND**, pointe rouge sur la broche
   **5V**. Puis sur la broche **3.3V**. Note les valeurs.
4. **Pico** : pointe noire sur une broche **GND** (il y en a plusieurs), pointe rouge
   sur la broche **3V3(OUT)** (broche 36). Note la valeur.

<div class="sim" data-sim="niveaux"></div>

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
    Pour un microcontrôleur, **0** veut dire « presque 0 V » et **1** veut dire
    « presque la tension d'alimentation ».

| Carte | Le 0 (on dit « LOW ») | Le 1 (on dit « HIGH ») |
|---|---|---|
| Arduino Uno | 0 V | **5 V** |
| Raspberry Pi Pico | 0 V | **3,3 V** |

C'est comme l'interrupteur et l'ampoule du module 1 : **éteint** ou **allumé**, rien
entre les deux. Avec des milliers de ces « éteint / allumé », un ordinateur peut
écrire des nombres, des lettres, des images…

Et pour être sûr de ne pas se tromper, il y a une **marge** : une tension un peu
au-dessus de 0 V est encore lue comme un 0, une tension un peu en dessous de 5 V
(ou 3,3 V) est encore lue comme un 1. Entre les deux, il y a une **zone floue** où la
carte ne sait pas trop : on évite d'y être.

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : c'est pour ça que l'Arduino et la Pico ne sont pas toujours
compatibles ! Un 1 d'Arduino (5 V) est **trop fort** pour la Pico, qui supporte au
maximum 3,3 V sur ses broches. On ne les relie jamais directement.
</div>

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    Les seuils exacts, d'après les fiches techniques.

**Les seuils d'entrée.** Une entrée numérique lit un 0 tant que la tension reste sous
\(V_{IL}\), et un 1 dès qu'elle dépasse \(V_{IH}\) :

| Puce | Alimentation | \(V_{IL}\) max (encore un 0) | \(V_{IH}\) min (déjà un 1) |
|---|---|---|---|
| ATmega328P (Arduino Uno R3) | 5 V | 1,5 V (0,3 × 5 V) | 3 V (0,6 × 5 V) |
| RP2040 (Pico, Pico W) | 3,3 V | 0,8 V | 2 V |

Entre les deux, le résultat n'est pas garanti. Les entrées ont en plus une petite
**hystérésis** (deux seuils, comme le seau de la fiche 4.4) pour ne pas hésiter
quand la tension passe lentement d'un niveau à l'autre.

**Un 3,3 V vers une Arduino** ? 3,3 V est au-dessus des 3 V de \(V_{IH}\) : ça passe,
de justesse. **Un 5 V vers une Pico**, en revanche, dépasse sa tension maximale : il
faut un **adaptateur de niveau** (un pont diviseur, ou… un transistor !).

**Pourquoi seulement deux niveaux ?** Parce qu'il est bien plus facile de distinguer
« beaucoup » de « presque rien » que dix niveaux différents, malgré les parasites,
les fils longs et les composants imparfaits. C'est ce qui rend le **numérique**
fiable. Un chiffre 0 ou 1 s'appelle un **bit** ; huit bits font un **octet**, qui
peut représenter un nombre de 0 à 255.

## Défi

1. Sur une Pico, quelle tension correspond à un 1 ?
2. Une Arduino lit 0,4 V sur une entrée. Est-ce un 0 ou un 1 ?
3. Pourquoi ne faut-il jamais envoyer le 5 V d'une Arduino sur une broche de Pico ?

??? question "Réponses"
    1. **3,3 V**.
    2. Un **0** : c'est bien en dessous de 1,5 V.
    3. Parce que la Pico ne supporte que **3,3 V** sur ses broches : 5 V risquerait de
       l'abîmer.

---

**Fiche suivante** : [6.2 · Une broche, un interrupteur piloté](gpio.md)
