# Module 11 · La Pico vue de l'intérieur

Le voyage se termine là où il a commencé : la Pico et son Blink. Mais cette fois, on
ouvre la puce. Dedans, on retrouve tout ce qu'on a construit depuis le module 7 :
des portes, des additionneurs, des bascules, une horloge, des registres… et deux
processeurs, cousins de Renard-1, en bien plus gros.

<div class="duo-scene" markdown>
![Le renard et la hase devant la LED qui clignote, branchée à une carte et à un ordinateur](../assets/mascottes/duo-blink.webp)
</div>

<div class="bulle renard" markdown>
![Le renard avec la carte](../assets/mascottes/renard-carte.webp)

**Le renard** : je reprends ma Pico du module 6. Elle n'a pas changé. Mais moi, si : maintenant, je veux savoir ce qu'il y a dans le carré noir.
{ .v-kids }

**Le renard** : ma Pico du module 6. À l'époque, je croyais que `led.value(1)` était de la magie. Aujourd'hui, je sais que c'est de la magie avec des transistors.
{ .v-friends }
</div>

<div class="bulle hase" markdown>
![La hase avec sa loupe](../assets/mascottes/hase-loupe.webp)

**La hase** : on va la visiter bloc par bloc, puis suivre le Blink jusqu'au fond de la puce : jusqu'à un seul transistor.
</div>

<div class="progression-module" data-module="11" data-fiches="11.1 11.2 11.3 11.4 11.bilan" data-badge="Badge « Explorateurs de la Pico »" data-image="../assets/mascottes/duo-blink.webp"></div>

!!! abstract "À la fin de ce module, tu sauras…"
    - nommer les grands blocs de la puce **RP2040** : les deux **cœurs**, la
      **mémoire**, l'**horloge**, les **GPIO** et les autres périphériques ;
    - expliquer comment un programme commande une broche : en écrivant un **bit**
      dans un **registre**, à une **adresse** précise ;
    - lire le **Blink en langage machine** du processeur de la Pico, et calculer
      combien de temps dure une boucle d'attente ;
    - refaire le chemin complet, du programme jusqu'au **transistor**.

## Les fiches du module

| Fiche | Ce qu'on fait | Durée |
|---|---|---|
| [11.1 · La carte de la puce](puce.md) | Visiter le RP2040, bloc par bloc | 35 min |
| [11.2 · Les registres des broches](registres.md) | Allumer une LED en écrivant un bit | 45 min |
| [11.3 · Le Blink en langage machine](blink-machine.md) | Le Blink, instruction par instruction | 45 min |
| [11.4 · Du Blink au transistor](zoom.md) | Le grand zoom, et tout le chemin parcouru | 30 min |
| [Bilan](bilan.md) | Quiz et mini-projet : le Blink par les registres | 45 min |

## Le matériel du module

!!! materiel "À préparer"
    - [ ] Un ordinateur, une tablette ou un téléphone pour les simulateurs
    - [ ] Pour les vraies expériences : la **Raspberry Pi Pico** du module 6 (ou une
      Pico W, une Pico 2), son câble USB, un ordinateur avec **Thonny**
    - [ ] Une LED rouge, une résistance de **330 Ω**, la plaque d'essai et des fils
      (le montage de la fiche [6.5](../module-6/blink-pico.md), sur la broche GP15)
