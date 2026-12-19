# 10.4 · Programmer en binaire

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans
:material-clock-outline: **Durée** : 45 min
:material-signal-cellular-2: **Difficulté** : moyen
</div>

**Dans cette fiche, tu vas** écrire ton premier programme en langage machine, sur
une mémoire vide. Le but : faire calculer **3 × 4** à un processeur qui ne sait
qu'additionner.

<div class="parcours" data-fiche="10.4" data-module="10" markdown>

<div class="etape" data-titre="Un processeur qui ne sait pas multiplier" markdown>

<div class="bulle renard" markdown>
![Le renard perplexe](../assets/mascottes/renard-perplexe.webp)

**Le renard** : je veux calculer 3 × 4. Mais il n'y a pas d'instruction pour multiplier ! Notre processeur est nul en tables de multiplication.
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : 3 × 4, c'est 3 + 3 + 3 + 3. Et additionner, il sait faire. Il suffit de lui dire d'ajouter 3 plusieurs fois.
</div>

<div class="quiz hypothese" markdown>
**Combien d'instructions ADD faut-il, si A commence à 3 ?**

- [ ] 4 :: On essaie !
- [ ] 3 :: On essaie !
- [ ] 12 :: On essaie !
</div>

</div>

<div class="etape" data-titre="Écrire le programme" markdown>

Dans le simulateur, chaque case de la mémoire a un menu pour choisir l'instruction,
et un autre pour choisir le numéro (de 0 à 15). Pour ranger un simple **nombre**
dans une case, choisis « nombre ».

Voici un plan, à toi de le recopier dans la mémoire :

| Case | Instruction | Pourquoi |
|:-:|:-:|---|
| 0 | LDI 3 | A commence à 3 |
| 1 | ADD 15 | A + 3 = 6 |
| 2 | ADD 15 | A + 3 = 9 |
| 3 | ADD 15 | A + 3 = 12 |
| 4 | OUT | on affiche A |
| 5 | HLT | stop |
| 15 | nombre 3 | le 3 qu'on ajoute |

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : trois ADD, pas quatre : A commence déjà à 3. Encore un pari perdu, mais je l'ai trouvé tout seul, celui-là !
</div>

</div>

<div class="etape" data-titre="À toi de programmer" data-defi="cpu-12" markdown>

<div class="defi" markdown>
**Défi** : écris le programme dans la mémoire vide, puis lance-le. L'afficheur doit
montrer **12**.
</div>

<div class="sim" data-sim="cpu" data-programmes="libre"></div>

<div class="reaction" data-quand="cpu-instruction" markdown>
<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : si l'afficheur ne montre pas 12, avance phase par phase et lis les messages : on voit tout de suite quelle instruction ne fait pas ce qu'on croyait. Chercher une erreur dans un programme, ça s'appelle **déboguer**.
</div>
</div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : 12 ! J'ai écrit mon premier programme en langage machine. En vrai binaire, comme les pionniers de l'informatique !
{ .v-kids }

**Le renard** : 12. Mon premier programme en langage machine. La hase dit que les pionniers de l'informatique faisaient ça avec des cartes perforées. Moi, j'avais des menus déroulants. On ne va pas chipoter.
{ .v-friends }
</div>

</div>

</div>

<div class="etape" data-titre="Avec une boucle" data-niveau="2" markdown>

Notre programme fait trois ADD à la suite. Pour 3 × 15, il en faudrait 14 : la
mémoire serait presque pleine ! Les vrais programmeurs utilisent une **boucle** qui
compte combien de fois il reste à ajouter.

Avec un seul registre A, c'est un peu acrobatique : on range les nombres en mémoire
avec **STA**, et on les reprend avec **LDA**. Voici une multiplication 3 × 4 en
boucle :

| Case | Instruction | Pourquoi |
|:-:|:-:|---|
| 0 | LDA 13 | A ← le résultat (au début 0) |
| 1 | ADD 15 | on ajoute 3 |
| 2 | STA 13 | on range le résultat |
| 3 | LDA 14 | A ← combien de fois il reste |
| 4 | SUB 12 | on retire 1 |
| 5 | STA 14 | on range le compte |
| 6 | JZ 8 | s'il ne reste rien, on a fini |
| 7 | JMP 0 | sinon, un tour de plus |
| 8 | LDA 13 | A ← le résultat |
| 9 | OUT | on l'affiche |
| 10 | HLT | stop |
| 12 | nombre 1 | pour retirer 1 |
| 13 | nombre 0 | le résultat |
| 14 | nombre 4 | combien de fois |
| 15 | nombre 3 | ce qu'on ajoute |

Essaie-le dans le simulateur ci-dessus : il affiche aussi 12, mais en changeant
seulement les cases 14 et 15, il calcule n'importe quelle multiplication (tant que
le résultat ne dépasse pas 15).

</div>

<div class="etape" data-titre="Des millions de lignes" data-niveau="3" markdown>

**Les limites de notre processeur.** 16 cases de mémoire, des nombres de 0 à 15, un
seul registre : on touche vite les limites. Les vrais processeurs ont des registres
de 32 ou 64 bits, des milliards de cases mémoire, et des instructions pour
multiplier, diviser, comparer, appeler des sous-programmes (avec une **pile**)…

**La pile.** Pour réutiliser un morceau de programme (une **fonction**), il faut se
souvenir d'où on vient pour y revenir. Le processeur range cette adresse de retour
dans une zone de mémoire appelée la **pile**. Sur le Cortex-M0+, l'instruction `BL`
saute à une fonction en gardant l'adresse de retour dans le registre **LR** (R14).

**Combien de lignes ?** Le programme de la Pico qui fait tourner MicroPython compte
des dizaines de milliers de lignes de C, traduites en centaines de milliers
d'instructions. Chacune est cherchée, décodée et exécutée, exactement comme nos
LDA et nos ADD.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Notre processeur ne sait pas multiplier. Comment calcule-t-il 3 × 4 ?**

- [x] En additionnant 3 plusieurs fois :: 3 + 3 + 3 + 3 = 12 : une multiplication, ce sont des additions répétées.
- [ ] Il ne peut pas :: Il peut ! Avec des additions répétées, ou une boucle.
</div>

<div class="quiz" markdown>
**Que veut dire « déboguer » un programme ?**

- [x] Chercher et corriger ses erreurs :: Par exemple en avançant pas à pas pour voir où il se trompe.
- [ ] Le rendre plus rapide :: Déboguer, c'est trouver et corriger les erreurs, les « bugs ».
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : tu sais maintenant comment un processeur fonctionne, et comment on le programme. Un dernier défi, et on ouvre enfin la puce de la Pico !
</div>

[Suite : le bilan du module 10 →](bilan.md){ .md-button .md-button--primary }

</div>

</div>
