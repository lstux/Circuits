# Module 10 · Un mini processeur

Voici le grand moment : on assemble toutes les pièces fabriquées depuis le module 7
pour construire un **processeur**. Un tout petit, de **4 bits**, mais un vrai : il lit
un **programme** rangé dans sa mémoire, instruction après instruction, au rythme de
son horloge. Exactement comme le processeur de la Pico, en des millions de fois plus
simple.

Ce module se fait surtout dans le simulateur. Construire un processeur sur plaque
d'essai demande des dizaines de puces et des centaines de fils : c'est un beau projet
pour plus tard. Mais tu peux aussi **jouer au processeur** avec des cartes en papier !

<div class="bulle renard" markdown>
![Le renard eurêka](../assets/mascottes/renard-eureka.webp)

**Le renard** : notre processeur s'appelle **Renard-1**, c'est décidé. Il est petit, mais il est malin.
{ .v-kids }

**Le renard** : notre processeur s'appelle **Renard-1**. On a voté. La hase a perdu, à une voix près : la mienne.
{ .v-friends }
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : un additionneur (module 8), des registres et un compteur (module 9), une horloge, une mémoire. On a déjà tout. Il reste à comprendre **qui commande qui**.
</div>

<div class="progression-module" data-module="10" data-fiches="10.1 10.2 10.3 10.4 10.bilan" data-badge="Badge « Architectes de processeur »" data-image="../assets/mascottes/duo-atelier.webp"></div>

!!! abstract "À la fin de ce module, tu sauras…"
    - nommer les pièces d'un processeur : **UAL**, **registres**, **compteur de
      programme**, **registre d'instruction**, **mémoire** ;
    - expliquer le cycle **chercher, décoder, exécuter** ;
    - lire un programme écrit en **langage machine** (des 0 et des 1) et en
      **assembleur** (LDA, ADD, OUT…) ;
    - comprendre les **sauts** et les **boucles**, et pourquoi le Blink tourne sans
      fin ;
    - écrire ton propre programme pour le processeur 4 bits.

## Les fiches du module

| Fiche | Ce qu'on fait | Durée |
|---|---|---|
| [10.1 · Les pièces du processeur](pieces.md) | Le cycle chercher, décoder, exécuter | 40 min |
| [10.2 · Le programme en mémoire](programme.md) | Des instructions qui sont des nombres | 35 min |
| [10.3 · Les sauts et les boucles](boucles.md) | Compter, clignoter, décompter | 40 min |
| [10.4 · Programmer en binaire](programmer.md) | Ton premier programme, sur une page blanche | 45 min |
| [Bilan](bilan.md) | Quiz et mini-projet : la table de 3 | 40 min |

## Le matériel du module

!!! materiel "À préparer"
    - [ ] Un ordinateur, une tablette ou un téléphone pour le simulateur
    - [ ] Pour jouer au processeur (fiche 10.1) : du papier, des crayons, une
      calculatrice ou un boulier, et 3 ou 4 joueurs
    - [ ] Un carnet, pour écrire tes programmes
