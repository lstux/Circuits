# 11.4 · Du Blink au transistor

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 9 ans
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** zoomer dans la Pico, étage par étage, jusqu'à un seul
transistor. Et refaire d'un coup tout le chemin parcouru depuis le module 1.

<div class="parcours" data-fiche="11.4" data-module="11" markdown>

<div class="etape" data-titre="Tout au fond" markdown>

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : un cœur, c'est des registres et une UAL. Une UAL, c'est des additionneurs. Des additionneurs, c'est des portes. Et des portes, c'est…
</div>

<div class="quiz hypothese" markdown>
**À ton avis, qu'y a-t-il tout au fond de la puce, à la plus petite échelle ?**

- [ ] Des transistors :: On zoome pour voir !
- [ ] Des petites LED :: On zoome pour voir !
- [ ] Des fils, rien d'autre :: On zoome pour voir !
</div>

</div>

<div class="etape" data-titre="Le grand zoom" data-defi="zoom-fond" markdown>

<div class="defi" markdown>
**Défi** : zoome jusqu'au **dernier étage**. À chaque étage, lis de quel module tu le
connais.
</div>

<div class="sim" data-sim="zoom"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase étonnée](../assets/mascottes/hase-etonnee.webp)

**La hase** : un transistor. Comme celui du module 5, en 100 000 fois plus petit. Tout le reste, les portes, l'additionneur, les registres, le processeur, c'est **des transistors bien rangés**.
</div>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : et chacun est un interrupteur commandé, comme notre interrupteur du module 1. On a fait le tour complet !
{ .v-kids }

**Le renard** : donc mon Blink, c'est des millions d'interrupteurs qui s'allument et s'éteignent 125 millions de fois par seconde pour qu'une LED clignote une fois. C'est beau. C'est un peu excessif. Mais c'est beau.
{ .v-friends }
</div>

</div>

</div>

<div class="etape" data-titre="Tout le chemin" markdown>

Voici le voyage complet, du courant au programme. Chaque étage est construit avec
celui du dessous :

| Étage | Ce que c'est | Où on l'a vu |
|---|---|---|
| Le programme | `led.value(1)`, `time.sleep(0.5)` | modules 6 et 11 |
| Les instructions | des nombres en mémoire : chercher, décoder, exécuter | modules 10 et 11 |
| Le processeur | registres, UAL, compteur de programme, horloge | module 10 |
| La mémoire | bascules, registres, compteurs | module 9 |
| Le calcul | binaire, additionneurs, décodeurs | module 8 |
| Les portes | ET, OU, NON, faites de transistors | module 7 |
| Le transistor | un interrupteur commandé | module 5 |
| Le courant | tension, intensité, résistance, LED | modules 1 à 4 |

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : quand on a commencé, on voulait comprendre le Blink. Maintenant, on peut l'expliquer à tous les étages.
</div>

</div>

<div class="etape" data-titre="Combien de transistors ?" data-niveau="2" markdown>

Faisons le calcul pour la mémoire vive seulement. La SRAM de la RP2040 fait 264 Ko,
c'est-à-dire 264 × 1 024 × 8 = **2 162 688 bits**. Chaque bit est gardé par une
bascule de **6 transistors** (module 9). Donc :

\[
2\,162\,688 \times 6 \approx 13 \text{ millions de transistors}
\]

… rien que pour la mémoire vive ! Et il faut y ajouter les deux cœurs, la ROM, les
périphériques. Un processeur d'ordinateur ou de téléphone récent en contient, lui,
des **dizaines de milliards**.

</div>

<div class="etape" data-titre="Comment on fabrique une puce" data-niveau="3" markdown>

**La gravure.** Les puces sont fabriquées sur des disques de silicium très pur (des
*wafers*, de 30 cm de diamètre). On y dépose des couches de matériaux, puis on les
« photographie » à travers un masque avec de la lumière ultraviolette (la
*photolithographie*), et on creuse les zones éclairées. On recommence des dizaines
de fois, couche après couche. Un seul disque donne des milliers de RP2040.

**40 nanomètres.** La RP2040 est gravée en 40 nm : c'est l'ordre de grandeur de ses
plus petits détails. Un cheveu fait environ 70 000 nm d'épaisseur. Les puces les plus
récentes descendent à quelques nanomètres : quelques dizaines d'atomes !

**La loi de Moore.** En 1965, Gordon Moore a remarqué que le nombre de transistors
d'une puce doublait environ tous les deux ans. Cette « loi » a tenu pendant plus de
cinquante ans, et c'est pour ça qu'un petit carré de 7 mm à 4 € en fait aujourd'hui
autant qu'un ordinateur entier des années 1990.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**De quoi est fait, tout au fond, un processeur ?**

- [x] De transistors :: Des millions de transistors, rangés en portes, en additionneurs, en registres…
- [ ] De petits processeurs :: Non : à la fin du zoom, il n'y a plus que des transistors, des interrupteurs commandés.
</div>

<div class="quiz" markdown>
**Une porte NON-ET en CMOS utilise combien de transistors ?**

- [x] 4 :: 2 en parallèle vers le +, 2 en série vers le − (module 7).
- [ ] 1 :: Il en faut 4 : 2 en parallèle vers le +, 2 en série vers le −.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle renard" markdown>
![Le renard devant l'ordinateur](../assets/mascottes/renard-ordi.webp)

**Le renard** : il reste le bilan. Et un dernier Blink, écrit directement dans les registres de la vraie Pico !
</div>

[Suite : le bilan du module 11 →](bilan.md){ .md-button .md-button--primary }

</div>

</div>
