# 8.1 · Compter en binaire

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** découvrir comment une puce, qui ne connaît que 0 et 1,
écrit tous les nombres. Avec quatre lampes, puis avec tes doigts.

<div class="parcours" data-fiche="8.1" data-module="8" markdown>

<div class="etape" data-titre="Seulement deux chiffres" markdown>

<div class="bulle renard" markdown>
![Le renard perplexe](../assets/mascottes/renard-perplexe.webp)

**Le renard** : une puce ne connaît que 0 et 1. Mais la calculatrice affiche 1 234 ! Comment elle fait, avec deux chiffres seulement ?
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : nous, on a dix chiffres, de 0 à 9. Quand on arrive à 9, on passe à **10** : on remet un 0 et on ajoute un 1 à gauche. Avec deux chiffres, on fait pareil… mais beaucoup plus tôt.
</div>

<div class="quiz hypothese" markdown>
**Avec quatre lampes, chacune allumée (1) ou éteinte (0), combien de nombres différents peut-on écrire ?**

- [ ] 4 :: C'est le pari du renard. On vérifie !
- [ ] 8 :: On vérifie !
- [ ] 16 :: On vérifie !
</div>

</div>

<div class="etape" data-titre="Des lampes qui valent double" data-defi="bin-5" markdown>

Dans le simulateur, chaque lampe a un **poids** écrit dessous : 1, 2, 4, 8. Chacune
vaut **le double** de sa voisine de droite. Pour lire le nombre, on additionne les
poids des lampes allumées.

<div class="defi" markdown>
**Défi** : allume les lampes qu'il faut pour écrire **5**.
</div>

<div class="sim" data-sim="binaire"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard eurêka](../assets/mascottes/renard-eureka.webp)

**Le renard** : 4 + 1 = 5 ! En binaire, ça s'écrit **0101**. Les lampes de 4 et de 1 allumées, les autres éteintes.
</div>

</div>

</div>

<div class="etape" data-titre="Plus grand" data-defi="bin-13" markdown>

<div class="defi" markdown>
**Défi** : écris **13**. Astuce : commence par la plus grosse lampe qui rentre.
</div>

<div class="sim" data-sim="binaire"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase eurêka](../assets/mascottes/hase-eureka.webp)

**La hase** : 13, c'est 8 + 4 + 1 : **1101**. On prend la lampe de 8, il reste 5 ; celle de 4, il reste 1 ; et celle de 1.
</div>

</div>

</div>

<div class="etape" data-titre="Le plus grand de tous" data-defi="bin-max" markdown>

<div class="defi" markdown>
**Défi** : écris le plus **grand** nombre possible avec quatre lampes.
</div>

<div class="sim" data-sim="binaire"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard oups](../assets/mascottes/renard-oups.webp)

**Le renard** : 8 + 4 + 2 + 1 = 15. Et avec le 0, ça fait **16** nombres en tout, pas 4. Encore un pari perdu !
{ .v-kids }

**Le renard** : 8 + 4 + 2 + 1 = 15. Plus le 0, ça fait **16** nombres, pas 4. Je commence à croire que mes paris perdus sont eux aussi infinis.
{ .v-friends }
</div>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : chaque lampe de plus **double** le nombre de possibilités : 2, 4, 8, 16. Chaque lampe, c'est un **bit**.
</div>

</div>

</div>

<div class="etape" data-titre="Compter sur ses doigts" markdown>

Pas besoin de lampes : tes **doigts** suffisent ! Pose ta main droite à plat, paume
vers toi :

- le **pouce** vaut 1, l'**index** 2, le **majeur** 4, l'**annulaire** 8, le
  **petit doigt** 16 ;
- un doigt levé, c'est 1 ; baissé, c'est 0.

Essaie : lève le pouce et l'index, ça fait 3. Le pouce, l'index et le majeur, 7.
Tous les doigts : 16 + 8 + 4 + 2 + 1 = **31**. Avec une seule main ! (Évite de
montrer le 4 à quelqu'un, c'est le majeur tout seul…)

<div class="bulle renard" markdown>
![Le renard avec ses doigts](../assets/mascottes/renard-doigts.webp)

**Le renard** : 1, 2, 3… aïe, le 6 me fait mal aux doigts ! Mais j'arrive à 31 sur une main. Et avec les deux mains, alors ?
</div>

<div class="bulle hase" markdown>
![La hase avec son carnet](../assets/mascottes/hase-carnet.webp)

**La hase** : dix doigts, dix bits : 1 023. Plus de mille, avec deux mains !
</div>

</div>

<div class="etape" data-titre="Le compteur qui fait +1" data-niveau="2" data-defi="bin-compte" markdown>

Regarde ce qui se passe quand on ajoute **1**, encore et encore :

| Décimal | Binaire | | Décimal | Binaire |
|:-:|:-:|---|:-:|:-:|
| 0 | 0000 | | 8 | 1000 |
| 1 | 0001 | | 9 | 1001 |
| 2 | 0010 | | 10 | 1010 |
| 3 | 0011 | | 11 | 1011 |
| 4 | 0100 | | 12 | 1100 |
| 5 | 0101 | | 13 | 1101 |
| 6 | 0110 | | 14 | 1110 |
| 7 | 0111 | | 15 | 1111 |

La lampe de **1** change à chaque fois. Celle de **2**, une fois sur deux. Celle de
**4**, une fois sur quatre… Chaque lampe clignote **deux fois moins vite** que sa
voisine de droite. On s'en resservira au module 9 pour fabriquer un compteur.

<div class="defi" markdown>
**Défi** : avec le bouton « +1 », fais défiler les **16** nombres, de 0 à 15.
</div>

<div class="sim" data-sim="binaire"></div>

</div>

<div class="etape" data-titre="Bits, octets et hexadécimal" data-niveau="3" data-defi="bin-100" markdown>

**La base 2.** En décimal, les poids des colonnes sont \(1, 10, 100, 1000\)… des
puissances de 10. En binaire, ce sont des puissances de 2 :
\(1101_2 = 1 \times 2^3 + 1 \times 2^2 + 0 \times 2^1 + 1 \times 2^0 = 13\).
Avec \(n\) bits, on écrit \(2^n\) nombres, de 0 à \(2^n - 1\).

**L'octet.** Huit bits forment un **octet** (*byte* en anglais) : de 0 à 255. Un
kilo-octet, c'est environ mille octets ; la Pico a 264 kilo-octets de mémoire vive, on
la visitera au module 11.

**L'hexadécimal.** Les longues suites de 0 et de 1 sont pénibles à lire. On les coupe
en paquets de 4 bits, et chaque paquet (de 0 à 15) s'écrit avec un seul signe :
0 à 9, puis **A** (10), **B** (11), **C** (12), **D** (13), **E** (14), **F** (15).
Ainsi \(1101\,0110_2\) = **D6** en hexadécimal = 214. Les programmeurs écrivent
souvent `0xD6`.

<div class="defi" markdown>
**Défi** : avec **8 bits**, écris **100**.
</div>

<div class="sim" data-sim="binaire" data-bits="8"></div>

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Que vaut 1010 en binaire ?**

- [x] 10 :: 8 + 2 = 10. Amusant : « dix » s'écrit 1010.
- [ ] 1 010 :: En binaire, les colonnes valent 8, 4, 2, 1 : 1010, c'est 8 + 2 = 10.
</div>

<div class="quiz" markdown>
**Avec 4 bits, quel est le plus grand nombre qu'on peut écrire ?**

- [x] 15 :: 1111 = 8 + 4 + 2 + 1. Avec le 0, ça fait 16 nombres.
- [ ] 16 :: Il y a bien 16 nombres, mais le premier est 0 : le plus grand est 15 (1111).
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : je sais écrire les nombres en binaire. Maintenant, je veux les additionner avec des portes. Combien font 1 + 1, pour une puce ?
</div>

[Suite : 8.2 · Le demi-additionneur →](demi-additionneur.md){ .md-button .md-button--primary }

</div>

</div>
