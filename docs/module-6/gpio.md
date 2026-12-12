# 6.2 · Une broche, un interrupteur piloté

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** ouvrir (en imagination !) une broche d'Arduino ou de
Pico, et découvrir qu'elle cache deux interrupteurs… des transistors.

<div class="parcours" data-fiche="6.2" data-module="6" markdown>

<div class="etape" data-titre="Des broches à tout faire" markdown>

<div class="bulle renard" markdown>
![Le renard tient la carte](../assets/mascottes/renard-carte.webp)

**Le renard** : sur le bord de la carte, il y a des dizaines de broches. Celles marquées GPIO, le programme peut les commander. Comment une broche peut-elle allumer une LED ?
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : si un 1, c'est 5 V… alors une broche à 1, c'est comme le + d'une pile. Et une broche à 0, comme le − ?
</div>

<div class="quiz hypothese" markdown>
**Une LED est branchée entre le + et une broche. Pour l'allumer, la broche doit être…**

- [ ] À HIGH (1) :: On teste !
- [ ] À LOW (0) :: On teste !
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Aucun matériel nécessaire : tout se passe dans le simulateur
    - [ ] Pour le bonus : la carte, une LED rouge, une résistance de 220 Ω (Arduino)
      ou 330 Ω (Pico), la plaque d'essai et deux fils

!!! danger "Sécurité"
    - Carte débranchée de l'USB pendant qu'on câble.
    - La LED garde sa résistance.

</div>

<div class="etape" data-titre="Une broche, deux positions" data-defi="gpio-vcc-low" markdown>

GPIO veut dire *General Purpose Input/Output* : « entrée/sortie à tout faire ».
Une broche GPIO en **sortie**, c'est comme un **interrupteur à deux positions** que le
programme bascule :

- en position **HIGH** (1), la broche est reliée au **+** de la carte ;
- en position **LOW** (0), la broche est reliée au **−** (GND).

Joue avec le simulateur : bascule la broche, et regarde ce qui se passe à l'intérieur
et dans la LED. Essaie les deux façons de brancher la LED.

<div class="defi" markdown>
**Défi** : allume la LED avec le montage « entre broche et GND », puis trouve comment l'allumer avec la broche à **LOW**.
</div>

<div class="sim" data-sim="gpio"></div>

<div class="reaction" data-quand="gpio-high" markdown>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : broche à HIGH, LED allumée : la broche pousse comme le + d'une pile. Facile !
</div>

</div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase ravi](../assets/mascottes/hase-eureka.webp)

**La hase** : avec la LED entre le + et la broche, c'est LOW qui l'allume ! La broche relie au −, et le courant passe du + à travers la LED.
</div>

<div class="bulle renard" markdown>
![Le renard étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : donc HIGH ne veut pas toujours dire « allumé ». Tout dépend de comment on branche !
</div>

</div>

</div>

<div class="etape" data-titre="Bonus avec la carte" markdown>

**Bonus avec la carte** : relie la broche **13** (Arduino) ou **GP15** (Pico) à la
résistance, puis à la LED (patte longue côté résistance), et la patte courte à
**GND**. Pour l'instant la LED reste éteinte : la broche attend son programme. On
l'écrira à la fiche 6.4 !

</div>

<div class="etape" data-titre="La pile et l'interrupteur du programme" data-niveau="2" markdown>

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

</div>

<div class="etape" data-titre="Push-pull et transistors CMOS" data-niveau="3" markdown>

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

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Que veut dire GPIO ?**

- [x] General Purpose Input/Output :: Entrée/sortie à tout faire.
- [ ] Grande Puissance d'Intensité de sortie :: Bien trouvé, mais c'est de l'anglais : General Purpose Input/Output, entrée/sortie à tout faire.
</div>

<div class="quiz" markdown>
**Quel composant du module 5 se cache derrière chaque broche ?**

- [x] Des transistors :: Deux par broche, qui servent d'interrupteurs commandés.
- [ ] Des condensateurs :: Ce sont des transistors : les interrupteurs commandés du module 5.
- [ ] Des potentiomètres :: Ce sont des transistors : les interrupteurs commandés du module 5.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle hase" markdown>
![La hase avec ses lunettes](../assets/mascottes/hase-lunettes.webp)

**La hase** : une broche à HIGH, c'est une petite pile. Et une LED sur une pile, sans résistance… on sait ce que ça donne depuis le module 2 !
</div>

[Suite : 6.3 · Pourquoi la résistance reste indispensable →](resistance-broche.md){ .md-button .md-button--primary }

</div>

</div>
