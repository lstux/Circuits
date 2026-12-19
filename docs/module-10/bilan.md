# Bilan du module 10

<div class="duo-scene" markdown>
![Le renard et la hase se tapent dans la main](../assets/mascottes/duo-tope.webp)
</div>

**Bravo !** Tu as compris comment fonctionne un processeur : des portes, un
additionneur, des registres, une horloge, et un programme rangé dans la mémoire qui
dit, à chaque instruction, quoi faire. Plus rien n'est magique.

<div class="parcours" data-fiche="10.bilan" data-module="10" data-badge="Architectes de processeur" markdown>

<div class="etape" data-titre="Ce qu'on a découvert ensemble" markdown>

<div class="bulle hase" markdown>
![La hase prend des notes](../assets/mascottes/hase-carnet.webp)

**La hase** : je relis mon carnet ?
{ .v-kids }

**La hase** : je relis mon carnet. Renard, ton processeur s'appelle toujours Renard-1. Je n'ai pas fait de recours. Pour l'instant.
{ .v-friends }
</div>

- Un processeur est fait d'une **UAL** (l'additionneur), de **registres**, d'un
  **compteur de programme**, d'un **registre d'instruction**, d'une **mémoire** et
  d'une **horloge**.
- À chaque instruction : **chercher** (lire la case du compteur de programme),
  **décoder** (lire le code), **exécuter**.
- Une instruction est un **nombre** : le code dit quoi faire, le reste dit avec quoi.
  C'est le **langage machine**. L'**assembleur** l'écrit avec des mots (LDA, ADD…).
- Programme et données sont dans **la même mémoire**.
- Les **sauts** font des boucles (JMP) et prennent des décisions (JZ, JC). Le Blink,
  c'est une boucle : mettre à 1, mettre à 0, recommencer.

</div>

<div class="etape" data-titre="Le quiz, première manche" markdown>

<div class="quiz" markdown>
**1. Quelles sont les trois phases d'une instruction ?**

- [x] Chercher, décoder, exécuter :: Et on recommence avec l'instruction suivante.
- [ ] Additionner, ranger, afficher :: Ce sont des instructions. Chaque instruction passe par trois phases : chercher, décoder, exécuter.
</div>

<div class="quiz" markdown>
**2. Que contient le compteur de programme ?**

- [x] Le numéro de la case de la prochaine instruction :: Il avance d'une case à chaque instruction, ou change lors d'un saut.
- [ ] Le résultat du calcul :: Le résultat est dans le registre A. Le compteur de programme indique où lire la prochaine instruction.
</div>

<div class="quiz" markdown>
**3. Que veut dire `0101 0111` pour notre processeur ?**

- [x] LDI 7 :: 0101 = LDI, 0111 = 7 : mettre le nombre 7 dans A.
- [ ] LDA 7 :: LDA, c'est 0001. 0101, c'est LDI : mettre 7 dans A.
</div>

</div>

<div class="etape" data-titre="Le quiz, deuxième manche" markdown>

<div class="quiz" markdown>
**4. Pourquoi le programme Blink tourne-t-il sans fin ?**

- [x] Parce que sa dernière instruction est un saut au début :: JMP 0 renvoie le compteur de programme à la case 0 : c'est le while True.
- [ ] Parce que la LED est allumée :: C'est le saut JMP 0 qui fait recommencer le programme, encore et encore.
</div>

<div class="quiz" markdown>
**5. Quelle instruction permet de faire un « si… alors » ?**

- [x] Un saut conditionnel (JZ, JC) :: Il saute seulement si une condition est vraie.
- [ ] OUT :: OUT affiche. Pour décider, il faut un saut conditionnel.
</div>

<div class="quiz" markdown>
**6. Comment s'appelle la pièce du processeur qui fait les calculs ?**

- [x] L'UAL (unité arithmétique et logique) :: C'est l'additionneur du module 8, avec un peu plus de logique.
- [ ] Le registre A :: Le registre A garde un nombre. Les calculs, c'est l'UAL.
</div>

</div>

<div class="etape" data-titre="Mini-projet : la table de 3" data-defi="cpu-table3" markdown>

!!! decouvre "Le défi"
    Écris un programme qui affiche la **table de 3** : 3, 6, 9, 12… sans fin.
    Indice : regarde le programme « Compter » de la fiche 10.3, et change une seule
    chose.

<div class="defi" markdown>
**Défi** : sur la page blanche, fais afficher 3, 6, 9 et 12.
</div>

<div class="sim" data-sim="cpu" data-programmes="libre"></div>

??? tip "Un coup de pouce ?"
    Le programme « Compter » ajoute le nombre de la case 15, qui vaut 1. Si la case
    15 vaut 3…

    | Case | Instruction |
    |:-:|:-:|
    | 0 | LDI 0 |
    | 1 | ADD 15 |
    | 2 | OUT |
    | 3 | JMP 1 |
    | 15 | nombre 3 |

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : 3, 6, 9, 12, 15… et puis 2 ? Ah oui : 18 ne tient pas sur 4 bits, il reste 18 − 16 = 2. Mon processeur est un peu petit pour la table de 3 en entier, mais il a du cœur.
</div>

</div>

??? tip "Pour aller plus loin"
    - Fais un programme qui affiche 1, 2, 4, 8 (chaque nombre est le double du
      précédent : il suffit d'ajouter A à lui-même, avec STA puis ADD).
    - Fais un chenillard : la LED du bit 1 qui clignote deux fois plus lentement
      que dans le Blink (indice : des OUT en double).
    - Pour les passionnés : cherche « SAP-1 » ou « ordinateur 8 bits sur plaque
      d'essai ». Des gens construisent de vrais processeurs avec des puces 74HC,
      comme celles de ce parcours !

</div>

<div class="etape fin" data-titre="Module 10 réussi !" markdown>

<div class="badge-gagne" markdown>
![Le renard et la hase](../assets/mascottes/duo-atelier.webp)
Badge « Architectes de processeur »
</div>

<span class="quiz-score" hidden></span>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : on a construit un processeur, pièce par pièce. Il ne reste qu'une chose à faire : ouvrir la puce de la Pico, et y retrouver tout ce qu'on connaît.
</div>

<div class="bulle renard" markdown>
![Le renard avec sa carte](../assets/mascottes/renard-carte.webp)

**Le renard** : direction la Pico ! Je parie qu'on va y retrouver notre Blink.
</div>

[Retour au parcours →](../plan.md){ .md-button .md-button--primary }

</div>

</div>
