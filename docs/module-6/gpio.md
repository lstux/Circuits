# 6.2 · Une broche, un interrupteur piloté

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** ouvrir (en imagination !) une broche d'Arduino ou de
Pico, et découvrir qu'elle cache deux interrupteurs… des transistors.

!!! materiel "Matériel"
    - [ ] Aucun matériel nécessaire : tout se passe dans le simulateur
    - [ ] Pour le bonus : la carte, une LED rouge, une résistance de 220 Ω (Arduino)
      ou 330 Ω (Pico), la plaque d'essai et deux fils

!!! danger "Sécurité"
    - Carte débranchée de l'USB pendant qu'on câble.
    - La LED garde sa résistance.

## Je découvre

!!! decouvre "Je découvre · dès 8 ans"
    Sur le bord d'une Arduino ou d'une Pico, il y a des dizaines de petites
    **broches**. Certaines s'appellent **GPIO** : ce sont celles que le programme
    peut commander.

GPIO veut dire *General Purpose Input/Output* : « entrée/sortie à tout faire ».
Une broche GPIO en **sortie**, c'est comme un **interrupteur à deux positions** que le
programme bascule :

- en position **HIGH** (1), la broche est reliée au **+** de la carte ;
- en position **LOW** (0), la broche est reliée au **−** (GND).

Joue avec le simulateur : bascule la broche, et regarde ce qui se passe à l'intérieur
et dans la LED. Essaie les deux façons de brancher la LED.

<div class="sim" data-sim="gpio"></div>

**Bonus avec la carte** : relie la broche **13** (Arduino) ou **GP15** (Pico) à la
résistance, puis à la LED (patte longue côté résistance), et la patte courte à
**GND**. Pour l'instant la LED reste éteinte : la broche attend son programme. On
l'écrira à la fiche 6.4 !

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
    Une broche de sortie, c'est **la pile du module 1** avec **un interrupteur**
    commandé par le programme. Et cet interrupteur, ce sont des **transistors**,
    comme au module 5.

Dans la puce, derrière chaque broche, il y a deux petits transistors :

- un **en haut**, entre la broche et le + ;
- un **en bas**, entre la broche et le −.

Le programme en ouvre **un seul à la fois**. HIGH : celui du haut conduit, la broche
« fournit » du courant comme une pile. LOW : celui du bas conduit, la broche
« avale » le courant vers le −.

La LED peut donc être branchée de deux façons :

- **entre la broche et GND** : elle s'allume quand la broche est à **HIGH** (c'est le
  montage le plus courant) ;
- **entre le + et la broche** : elle s'allume quand la broche est à **LOW** ! C'est
  surprenant, mais logique : le courant va du + vers la broche, qui le laisse
  rejoindre le −.

<div class="bulle renard" markdown>
![Le renard regarde une carte microcontrôleur](../assets/mascottes/renard-carte.webp)

**Le renard** : ces transistors sont des milliers de fois plus petits que nos BC547.
Une Pico en contient des **millions**, presque tous pour faire des calculs. Mais le
principe, tu le connais : un interrupteur commandé.
</div>

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    L'étage de sortie CMOS « push-pull », et les autres modes d'une broche.

**Push-pull.** Les deux transistors de sortie sont des **MOSFET** (des transistors
commandés par une tension plutôt que par un courant) : un **canal P** en haut, un
**canal N** en bas. On parle de sortie **push-pull** (pousser-tirer) : elle pousse le
courant vers la charge (*source*) à HIGH, et le tire vers la masse (*sink*) à LOW.
Ce sont les mêmes briques que dans toute la logique **CMOS** : un inverseur, une
porte ET, une mémoire… tous faits de paires de MOSFET.

**Les autres modes d'une broche** :

| Mode | Ce qui se passe | Usage |
|---|---|---|
| Sortie (`OUTPUT`) | Push-pull, comme ci-dessus | LED, transistor, buzzer |
| Entrée (`INPUT`) | Les deux transistors sont bloqués ; la broche mesure seulement la tension | Lire un bouton, un capteur |
| Entrée avec *pull-up* (`INPUT_PULLUP`) | Une résistance interne d'environ 50 kΩ relie la broche au + | Un bouton relié à GND, sans résistance externe |
| PWM | La sortie bascule très vite entre HIGH et LOW | Régler la luminosité d'une LED, la vitesse d'un moteur |

**Pourquoi une broche en entrée « flotte »** : en mode entrée, sans rien de branché,
la broche n'est reliée à rien. Elle capte les parasites et lit des 0 et des 1 au
hasard. D'où les résistances de *pull-up* ou *pull-down*, qui la ramènent à un niveau
connu : encore un pont diviseur !

## Défi

1. Que veut dire GPIO ?
2. Une LED est branchée entre le + (5 V) et une broche, avec sa résistance. La broche
   passe à LOW. La LED s'allume-t-elle ?
3. Quel composant du module 5 se cache derrière chaque broche ?

??? question "Réponses"
    1. *General Purpose Input/Output* : entrée/sortie à tout faire.
    2. **Oui** : la broche est reliée au −, le courant passe du + à travers la LED.
    3. Des **transistors** (deux par broche), qui servent d'interrupteurs commandés.

---

**Fiche suivante** : [6.3 · Pourquoi la résistance reste indispensable](resistance-broche.md)
