# 10.2 · Le programme en mémoire

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans
:material-clock-outline: **Durée** : 35 min
:material-signal-cellular-2: **Difficulté** : moyen
</div>

**Dans cette fiche, tu vas** apprendre à lire le **langage machine** : des
instructions qui ne sont que des nombres. Et tu modifieras un programme.

<div class="parcours" data-fiche="10.2" data-module="10" markdown>

<div class="etape" data-titre="Une instruction, c'est un nombre" markdown>

<div class="bulle hase" markdown>
![La hase avec la loupe](../assets/mascottes/hase-loupe.webp)

**La hase** : chaque case de la mémoire contient 8 bits. Pour une instruction, on les coupe en deux : les **4 premiers** (en rouge dans le simulateur) disent **quoi faire**, c'est le **code** ; les **4 derniers** disent **avec quoi** : un numéro de case ou un nombre.
</div>

| Code | Nom | Ce que fait l'instruction |
|:-:|:-:|---|
| 0001 | **LDA** n | charger dans A le nombre de la case n |
| 0010 | **ADD** n | ajouter à A le nombre de la case n |
| 0011 | **SUB** n | retirer à A le nombre de la case n |
| 0100 | **STA** n | ranger A dans la case n |
| 0101 | **LDI** n | mettre le nombre n dans A |
| 0110 | **JMP** n | sauter à la case n |
| 0111 | **JC** n | sauter à la case n s'il y a eu une retenue |
| 1000 | **JZ** n | sauter à la case n si A vaut 0 |
| 1110 | **OUT** | copier A sur l'afficheur |
| 1111 | **HLT** | arrêter le processeur |
| 0000 | NOP | ne rien faire |

Par exemple, `0010 1111` : le code 0010, c'est **ADD**, et 1111, c'est 15. Donc
« ajouter à A le nombre de la case 15 ».

<div class="quiz" markdown>
**Que veut dire `0001 1110` ?**

- [x] LDA 14 :: 0001 = LDA, 1110 = 14 : charger dans A le nombre de la case 14.
- [ ] ADD 14 :: ADD, c'est 0010. Ici le code est 0001 : LDA 14.
</div>

</div>

<div class="etape" data-titre="Le langage machine et l'assembleur" markdown>

Les 0 et les 1, c'est le **langage machine** : le seul que le processeur comprend.
Pour les humains, c'est illisible. Alors on écrit plutôt des petits mots : `LDA 14`,
`ADD 15`, `OUT`, `HLT`. C'est l'**assembleur**. Un programme (lui aussi appelé
assembleur) traduit ensuite chaque mot en 0 et en 1.

Le programme « Addition », dans les deux langues :

| Case | Langage machine | Assembleur | En français |
|:-:|:-:|:-:|---|
| 0 | 0001 1110 | LDA 14 | A ← case 14 |
| 1 | 0010 1111 | ADD 15 | A ← A + case 15 |
| 2 | 1110 0000 | OUT | afficher A |
| 3 | 1111 0000 | HLT | stop |
| 14 | 0000 0011 | 3 | un nombre |
| 15 | 0000 0100 | 4 | un nombre |

<div class="bulle renard" markdown>
![Le renard perplexe](../assets/mascottes/renard-perplexe.webp)

**Le renard** : la case 14 contient 0000 0011. C'est le nombre 3… mais c'est aussi l'instruction NOP 3 ! Comment le processeur sait que c'est un nombre ?
</div>

<div class="bulle hase" markdown>
![La hase eurêka](../assets/mascottes/hase-eureka.webp)

**La hase** : il ne le sait pas ! Il exécute ce que le compteur de programme lui montre, et il lit comme un nombre ce que LDA ou ADD lui désignent. Si le programme sautait par erreur dans la case 14, il exécuterait le nombre 3 comme une instruction. C'est au programmeur de ranger les choses au bon endroit.
</div>

</div>

<div class="etape" data-titre="Change les données" data-defi="cpu-add9" markdown>

<div class="defi" markdown>
**Défi** : sans toucher aux instructions, modifie les **nombres** de la mémoire pour
que le programme affiche **9**. Puis redémarre et lance.
</div>

<div class="sim" data-sim="cpu"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : 4 + 5, ou 3 + 6, ou 2 + 7… le même programme calcule une autre addition. Le programme ne change pas, seules les **données** changent.
</div>

</div>

</div>

<div class="etape" data-titre="Programme et données, même mémoire" data-niveau="2" markdown>

Ranger le programme et les données dans **la même mémoire**, c'est une idée de 1945,
qu'on attribue au mathématicien **John von Neumann**. Avant, on programmait certains
ordinateurs en rebranchant des câbles ! Avec un programme en mémoire, changer de
programme, c'est juste écrire d'autres nombres.

C'est ce qui se passe quand tu envoies un programme à la Pico avec Thonny : tu écris
des nombres dans sa mémoire flash. Au démarrage, son compteur de programme va les
chercher, un par un.

</div>

<div class="etape" data-titre="Du Python au langage machine" data-niveau="3" markdown>

**Les langages de haut niveau.** Personne n'écrit un gros programme en assembleur.
On écrit en **C**, en **Python**, en **Rust**… Un **compilateur** traduit ensuite le
programme en langage machine. L'instruction C `a = b + c;` devient, pour un
Cortex-M0+, quelque chose comme `LDR r0, [b]` ; `LDR r1, [c]` ; `ADDS r0, r0, r1` ;
`STR r0, [a]`. Exactement comme nos LDA, ADD, STA !

**Et MicroPython ?** Sur la Pico, MicroPython est lui-même un programme en langage
machine (écrit en C et compilé), qui lit ton code Python et l'exécute ligne par
ligne : c'est un **interpréteur**. C'est plus lent, mais on peut changer le
programme sans rien compiler.

**Encodage d'instructions.** Le Cortex-M0+ utilise des instructions **Thumb** de
16 bits. Par exemple `ADDS r0, r0, r1` s'écrit `0001 1000 0100 0000` : là aussi, les
premiers bits disent quoi faire, les suivants désignent les registres.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Dans une instruction de 8 bits de notre processeur, que disent les 4 premiers bits ?**

- [x] Quelle instruction faire (le code) :: Les 4 suivants disent avec quelle case ou quel nombre.
- [ ] Le numéro de la case :: C'est le rôle des 4 derniers bits. Les 4 premiers sont le code de l'instruction.
</div>

<div class="quiz" markdown>
**Comment le processeur sait-il qu'une case contient un nombre et pas une instruction ?**

- [x] Il ne le sait pas : c'est le programme qui décide :: Une case est une instruction si le compteur de programme y arrive, un nombre si LDA ou ADD la désignent.
- [ ] Les nombres sont écrits en rouge :: Dans la mémoire, tout est 0 et 1. C'est le programme qui décide comment lire chaque case.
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

**Le renard** : notre programme fait 4 instructions, puis s'arrête. Mais le Blink, lui, ne s'arrête jamais ! Il faut pouvoir revenir en arrière…
</div>

[Suite : 10.3 · Les sauts et les boucles →](boucles.md){ .md-button .md-button--primary }

</div>

</div>
