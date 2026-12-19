# 10.1 · Les pièces du processeur

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 9 ans
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** découvrir les pièces d'un processeur, et le petit
ballet qu'elles dansent à chaque instruction : **chercher**, **décoder**,
**exécuter**.

<div class="parcours" data-fiche="10.1" data-module="10" markdown>

<div class="etape" data-titre="Le plan du processeur" markdown>

<div class="bulle hase" markdown>
![La hase avec son carnet](../assets/mascottes/hase-carnet.webp)

**La hase** : voici les pièces, et d'où elles viennent :

- la **mémoire** : 16 cases de 8 bits, qui gardent le programme et les nombres (des registres, module 9) ;
- le **compteur de programme** : un compteur (module 9) qui dit **quelle case** lire ;
- le **registre d'instruction** : il garde l'instruction en cours ;
- le **registre A** : il garde le nombre sur lequel on travaille ;
- l'**UAL** (unité arithmétique et logique) : l'additionneur du module 8, qui sait aussi soustraire ;
- l'**afficheur** du module 8, pour voir le résultat ;
- et l'**horloge** (module 9), qui fait tout avancer.
</div>

<div class="bulle renard" markdown>
![Le renard perplexe](../assets/mascottes/renard-perplexe.webp)

**Le renard** : d'accord, mais qui est le chef ? Qui dit à l'additionneur d'additionner ?
</div>

<div class="quiz hypothese" markdown>
**À ton avis, qui décide de ce que fait le processeur à chaque instant ?**

- [ ] L'horloge :: On va voir !
- [ ] Le programme rangé dans la mémoire :: On va voir !
- [ ] L'additionneur :: On va voir !
</div>

</div>

<div class="etape" data-titre="Chercher, décoder, exécuter" data-defi="cpu-instruction" markdown>

Le programme « Addition » est déjà rangé dans la mémoire. À chaque instruction, le
processeur fait **trois phases** :

1. **Chercher** : il lit la case indiquée par le compteur de programme, et la copie
   dans le registre d'instruction. Le compteur avance d'une case.
2. **Décoder** : il regarde les 4 premiers bits, le **code** de l'instruction, pour
   savoir quoi faire.
3. **Exécuter** : il le fait (charger un nombre, additionner, afficher…).

<div class="defi" markdown>
**Défi** : avance avec « Phase suivante » jusqu'à la fin de la première instruction,
en lisant bien chaque message.
</div>

<div class="sim" data-sim="cpu"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : chercher, décoder, exécuter… et on recommence ! Le chef, c'est le **programme** : chaque instruction dit au processeur quoi faire, et le compteur de programme le fait avancer de case en case.
</div>

</div>

</div>

<div class="etape" data-titre="Jusqu'au bout" data-defi="cpu-add7" markdown>

<div class="defi" markdown>
**Défi** : fais tourner le programme jusqu'au bout (tu peux utiliser « Lancer »).
Que montre l'afficheur ?
</div>

<div class="sim" data-sim="cpu"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase eurêka](../assets/mascottes/hase-eureka.webp)

**La hase** : 7 ! Le programme a chargé le 3 de la case 14, ajouté le 4 de la case 15, affiché le résultat et s'est arrêté. Quatre instructions, douze phases.
</div>

</div>

</div>

<div class="etape" data-titre="En vrai : jouez au processeur !" markdown>

Pas besoin de puces : avec 3 ou 4 joueurs, on peut **être** le processeur.

1. Sur 16 petits papiers numérotés de 0 à 15, écris le programme « Addition » :
   0 : `LDA 14`, 1 : `ADD 15`, 2 : `OUT`, 3 : `HLT`, 14 : `3`, 15 : `4`. Les
   autres papiers restent blancs. C'est la **mémoire**, posée sur la table.
2. Un joueur est le **compteur de programme** : il tient une ardoise avec le numéro
   de la case à lire. Il commence à 0.
3. Un joueur est le **registre A** : il a une ardoise où il écrit un nombre.
4. Un joueur est l'**UAL** : il fait les calculs que lui demande le registre A.
5. Le meneur de jeu est l'**horloge** : il tape dans ses mains. À chaque clap, on fait
   une phase : chercher (on prend le papier indiqué, et le compteur ajoute 1),
   décoder (on lit le papier à voix haute), exécuter (on fait ce qu'il dit).
6. Quand quelqu'un lit `OUT`, le registre A montre son ardoise à tout le monde. À
   `HLT`, tout le monde s'arrête.

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : j'étais le compteur de programme. J'ai oublié d'ajouter 1, et on a lu `LDA 14` dix fois de suite. Le meneur a tapé dans ses mains jusqu'à en avoir mal. Un vrai bug !
{ .v-kids }

**Le renard** : j'étais le compteur de programme. J'ai oublié d'ajouter 1, et on a relu `LDA 14` dix fois. La hase, qui faisait l'horloge, a tapé dans ses mains jusqu'à ce que je comprenne. Un vrai bug, et c'était moi.
{ .v-friends }
</div>

</div>

<div class="etape" data-titre="Le processeur de la Pico" data-niveau="2" markdown>

Le processeur de la Pico (un **ARM Cortex-M0+**, il y en a deux dans la puce RP2040)
est fait des mêmes pièces, en plus grand :

| | Notre processeur | Un cœur de la Pico |
|---|---|---|
| Taille des nombres | 4 bits | 32 bits |
| Registres | A | 16 registres (R0 à R15) |
| Mémoire | 16 cases | 264 kilo-octets de RAM, 2 Mo de flash |
| Instructions | 11 | une cinquantaine |
| Horloge | quelques tops par seconde | 125 millions par seconde |

Mais le principe ne change pas : chercher, décoder, exécuter, et recommencer.
Le compteur de programme du Cortex-M0+ s'appelle **PC** (*program counter*), c'est
son registre R15.

</div>

<div class="etape" data-titre="L'unité de contrôle" data-niveau="3" markdown>

**Qui fait les phases ?** Un bloc qu'on n'a pas dessiné : l'**unité de contrôle**.
C'est un petit circuit séquentiel (un compteur de phases, plus de la logique
combinatoire) qui reçoit le code de l'instruction et la phase en cours, et qui
active les bons signaux : « mémoire, donne ta case », « registre A, prends ce qui est
sur le bus », « UAL, soustrais »… Ces signaux s'appellent des **micro-instructions**.

**Le bus.** Dans un vrai processeur, les registres ne sont pas reliés chacun à
chacun : ils partagent un **bus**, une rangée de fils commune. À chaque phase, un
seul bloc a le droit d'écrire sur le bus (grâce à des sorties à trois états), et un
ou plusieurs blocs le lisent. Le célèbre ordinateur pédagogique **SAP-1**, et les
processeurs sur plaque d'essai qu'on trouve en vidéo, sont construits comme ça,
avec des puces 74HC comme les nôtres.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Que fait le processeur pendant la phase « chercher » ?**

- [x] Il lit l'instruction rangée dans la case du compteur de programme :: Et le compteur avance d'une case, pour la prochaine fois.
- [ ] Il additionne :: Le calcul, c'est pendant « exécuter ». « Chercher », c'est lire l'instruction dans la mémoire.
</div>

<div class="quiz" markdown>
**À quoi sert le compteur de programme ?**

- [x] À savoir quelle case de la mémoire lire ensuite :: Il avance d'une case à chaque instruction, sauf en cas de saut.
- [ ] À compter les tops d'horloge :: Il compte les cases du programme, pas les tops : il indique la prochaine instruction.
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

**Le renard** : dans la mémoire, les instructions sont écrites en 0 et en 1, comme les nombres. Comment le processeur fait-il la différence ?
</div>

[Suite : 10.2 · Le programme en mémoire →](programme.md){ .md-button .md-button--primary }

</div>

</div>
