# Module 7 · Les portes logiques

Bienvenue dans la **deuxième partie** du parcours ! Dans la première, on est allé de
la pile jusqu'au Blink. Mais une question est restée en suspens : **comment une puce
fait-elle pour « réfléchir » ?** Pour lire un programme, compter, décider ?

La réponse tient en un mot : des **portes logiques**. Ce sont de minuscules circuits,
faits de transistors (module 5), qui prennent des 0 et des 1 (module 6) et en
fabriquent d'autres. Avec seulement trois portes, ET, OU et NON, on peut construire…
un ordinateur entier. C'est ce qu'on va faire, module après module, jusqu'à la Pico.

<div class="bulle renard" markdown>
![Le renard dit bonjour](../assets/mascottes/renard-salut.webp)

**Le renard** : alors c'est reparti ? Cette fois, je veux savoir ce qu'il y a **dans** la puce noire de la Pico. Il paraît qu'elle a des millions de transistors. Je vais tous les compter !
{ .v-kids }

**Le renard** : alors c'est reparti ? Cette fois, je veux savoir ce qu'il y a **dans** la puce de la Pico. Des millions de transistors, paraît-il. La hase dit que je ne finirai jamais de les compter. Elle a sûrement raison, mais j'aime bien les défis perdus d'avance.
{ .v-friends }
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : on va plutôt comprendre comment **trois** transistors bien rangés savent déjà prendre une décision. Après, des millions, ce n'est que la même idée, répétée.
{ .v-kids }

**La hase** : on va plutôt comprendre comment **trois** transistors bien rangés prennent déjà une décision. Des millions, c'est la même idée en plus grand. Et en plus petit. Bref, tu verras.
{ .v-friends }
</div>

<div class="progression-module" data-module="7" data-fiches="7.1 7.2 7.3 7.4 7.bilan" data-badge="Badge « Gardiens des portes »" data-image="../assets/mascottes/duo-atelier.webp"></div>

!!! abstract "À la fin de ce module, tu sauras…"
    - ce que font les portes **ET**, **OU** et **NON**, et lire leur **table de vérité** ;
    - fabriquer ces portes avec des **boutons**, puis avec des **transistors** ;
    - utiliser une **puce de portes logiques** de la famille **74HC** (alimentation,
      numéro des pattes, entrées jamais « en l'air ») ;
    - reconnaître les portes **NON-ET**, **NON-OU** et **OU exclusif**, et en démasquer
      une qui se cache.

## Les fiches du module

| Fiche | Ce qu'on fait | Durée |
|---|---|---|
| [7.1 · Deux boutons, deux idées](et-ou.md) | ET et OU avec deux boutons et une LED | 30 min |
| [7.2 · Des portes en transistors](portes-transistors.md) | Les portes NON, ET, OU faites main | 45 min |
| [7.3 · Les portes en puce](puces.md) | Une puce 74HC08 sur la plaque d'essai | 40 min |
| [7.4 · La famille des portes](famille.md) | NON-ET, NON-OU, OU exclusif, et la porte mystère | 30 min |
| [Bilan](bilan.md) | Quiz et mini-projet : le coffre-fort à code | 40 min |

## Le matériel du module

!!! materiel "À préparer"
    - [ ] Deux **boutons-poussoirs** pour plaque d'essai (et un troisième pour le bilan)
    - [ ] Deux transistors NPN **BC547** (ceux du module 5)
    - [ ] Une puce **74HC08** (4 portes ET) et une puce **74HC04** (6 portes NON) ;
      en bonus, une **74HC32** (OU) et une **74HC00** (NON-ET)
    - [ ] Des LED rouges et vertes
    - [ ] Des résistances : 470 Ω (×2), 1 kΩ (×2), 10 kΩ (×4)
    - [ ] La pile plate 4,5 V (ou 3 piles AA : 4,5 V), la plaque d'essai, des fils

!!! danger "Les règles du module"
    - Les puces **74HC** fonctionnent entre **2 et 6 V** : la pile de 4,5 V est
      parfaite. **Jamais de pile de 9 V** sur une puce 74HC : elle grillerait.
    - On branche **toujours** l'alimentation de la puce : patte **14 au +**, patte **7
      au −**. Inversée, la puce chauffe et meurt : vérifie deux fois avant de brancher
      la pile.
    - Une LED sur une sortie de puce a **toujours** sa résistance (1 kΩ).
    - On ne relie jamais une **sortie** directement au + ou au −.

??? info "Pourquoi « 74HC » ?"
    Les puces de portes logiques existent depuis les années 1960. La famille **74**
    numérote chaque puce : 7400 (NON-ET), 7404 (NON), 7408 (ET), 7432 (OU)… Les
    lettres du milieu disent comment elles sont fabriquées : **HC** signifie
    *High-speed CMOS*, une version moderne qui consomme très peu et accepte de 2 à
    6 V. On en trouve partout pour quelques dizaines de centimes.
