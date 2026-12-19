# 8.3 · L'additionneur 4 bits

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans, avec un adulte
:material-clock-outline: **Durée** : 45 min
:material-signal-cellular-2: **Difficulté** : moyen
</div>

**Dans cette fiche, tu vas** construire un additionneur **complet**, qui tient compte
de la retenue, puis en enchaîner quatre pour additionner des nombres de 0 à 15. Et
tu brancheras une puce qui fait tout ça d'un coup : la 74HC283.

<div class="parcours" data-fiche="8.3" data-module="8" markdown>

<div class="etape" data-titre="Trois bits à additionner" markdown>

<div class="bulle hase" markdown>
![La hase avec son carnet](../assets/mascottes/hase-carnet.webp)

**La hase** : dans une colonne du milieu, on additionne **trois** bits : A, B, et la retenue qui arrive de la droite (on l'appelle **Re**). Le résultat va de 0 à 3 : il faut une somme **S** et une retenue qui part vers la gauche (**Rs**).
</div>

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : un demi-additionneur sait faire A + B. Si j'en mets un deuxième pour ajouter Re au résultat… ça devrait marcher, non ?
</div>

<div class="quiz hypothese" markdown>
**Combien font 1 + 1 + 1 en binaire ?**

- [ ] 3 :: On vérifie !
- [ ] 11 :: On vérifie !
- [ ] 10 :: On vérifie !
</div>

</div>

<div class="etape" data-titre="L'additionneur complet" data-defi="ac-111" markdown>

Le circuit de l'idée du renard : un premier demi-additionneur fait A + B, un deuxième
ajoute Re. Chacun peut produire une retenue ; une porte **OU** les réunit.

<div class="defi" markdown>
**Défi** : calcule 1 + 1 + 1.
</div>

<div class="sim" data-sim="add-complet"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : 1 + 1 + 1 = 11 : on pose 1, on retient 1. Mon idée marchait ! Deux demi-additionneurs et un OU, ça fait un additionneur complet.
{ .v-kids }

**Le renard** : 1 + 1 + 1 = 11 : on pose 1, on retient 1. Mon idée marchait. La hase, je te laisse le noter dans ton carnet, je suis trop ému.
{ .v-friends }
</div>

</div>

</div>

<div class="etape" data-titre="Quatre additionneurs en chaîne" data-defi="add-5-3" markdown>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : on met maintenant **quatre** additionneurs complets côte à côte, un par colonne. La retenue qui sort de chacun entre dans son voisin de gauche, comme quand on pose une addition. Ça fait un additionneur **4 bits**.
</div>

<div class="defi" markdown>
**Défi** : calcule **5 + 3**. Regarde bien les retenues qui passent de colonne en
colonne.
</div>

<div class="sim" data-sim="additionneur"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : 0101 + 0011 = 1000 ! La retenue a traversé trois colonnes d'un coup, comme des dominos. 5 + 3 = 8, la puce ne s'est pas trompée.
</div>

</div>

</div>

<div class="etape" data-titre="Trop grand !" data-defi="add-deborde" markdown>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : et si j'additionne deux très grands nombres ? 15 + 15, par exemple. Je parie que ça fait exploser l'additionneur.
</div>

<div class="defi" markdown>
**Défi** : trouve une addition dont le résultat ne tient pas sur 4 bits.
</div>

<div class="sim" data-sim="additionneur"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase eurêka](../assets/mascottes/hase-eureka.webp)

**La hase** : rien n'explose ! La dernière retenue sort simplement à gauche : c'est un **cinquième bit**, qui vaut 16. On dit que l'addition **déborde**. Si on l'oublie, le résultat est faux. Les ordinateurs gardent cette retenue pour savoir s'il y a eu un débordement.
</div>

</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Une **74HC283** (16 pattes)
    - [ ] Cinq LED et cinq résistances de **1 kΩ**
    - [ ] La pile plate 4,5 V, la plaque d'essai, beaucoup de fils

!!! danger "Sécurité"
    - Pile **débranchée** pendant le montage.
    - Puce à 16 pattes : **patte 16 au +**, **patte 8 au −**.
    - Les 9 entrées (A1 à A4, B1 à B4, C0) vont **toutes** au + ou au −, avec un fil.
      Aucune en l'air.

</div>

<div class="etape" data-titre="On monte la 74HC283" markdown>

La 74HC283 contient les quatre additionneurs complets, déjà reliés. Ses bits sont
numérotés de 1 (le poids 1) à 4 (le poids 8) :

| Patte | Rôle | Patte | Rôle |
|:-:|---|:-:|---|
| 5, 6 | A1, B1 (poids 1) | 16 | **+** |
| 3, 2 | A2, B2 (poids 2) | 8 | **−** |
| 14, 15 | A3, B3 (poids 4) | 7 | C0, la retenue qui entre : au **−** |
| 12, 11 | A4, B4 (poids 8) | 9 | C4, la retenue qui sort (poids 16) |
| 4, 1, 13, 10 | sorties S1, S2, S3, S4 | | |

1. Plante la puce à cheval sur la rainure, encoche à gauche. Patte 16 au +, patte 8
   au −, patte 7 (C0) au −.
2. Branche une LED avec sa résistance de 1 kΩ sur chaque sortie : S1 (patte 4), S2
   (patte 1), S3 (patte 13), S4 (patte 10) et C4 (patte 9). Range-les dans l'ordre
   C4, S4, S3, S2, S1, de gauche à droite.
3. Écris A = 5 (0101) : A1 (patte 5) au +, A2 (patte 3) au −, A3 (patte 14) au +, A4
   (patte 12) au −.
4. Écris B = 3 (0011) : B1 (patte 6) au +, B2 (patte 2) au +, B3 (patte 15) au −, B4
   (patte 11) au −.
5. Branche la pile : les LED affichent **01000**, soit 8.

<div class="bulle renard" markdown>
![Le renard sur sa plaque d'essai](../assets/mascottes/renard-plaque.webp)

**Le renard** : les pattes ne sont pas du tout dans l'ordre ! A1 sur la patte 5, A2 sur la 3… Je me suis trompé deux fois. Heureusement, une erreur d'entrée donne juste un mauvais résultat : rien ne grille.
</div>

</div>

<div class="etape" data-titre="Additionner, et soustraire ?" data-niveau="2" markdown>

Notre additionneur 4 bits fonctionne comme toi à l'école : colonne par colonne, de
droite à gauche, en passant la retenue. Les vrais processeurs font la même chose, mais
sur **32 ou 64 bits** d'un coup.

Et pour **soustraire** ? Une astuce célèbre : au lieu de calculer A − B, on calcule
A + (−B), avec une façon spéciale d'écrire les nombres négatifs, le **complément à
deux**. Résultat : le même additionneur sert à additionner **et** à soustraire. On le
retrouvera dans le processeur du module 10.

</div>

<div class="etape" data-titre="La retenue qui se propage" data-niveau="3" markdown>

**Les équations de l'additionneur complet.**
\(S = A \oplus B \oplus R_e\) et \(R_s = A \cdot B + R_e \cdot (A \oplus B)\).

**Le temps de propagation.** Chaque porte met quelques nanosecondes à réagir. Dans
notre additionneur, la retenue doit traverser les colonnes **l'une après l'autre** :
avec 64 bits, ce serait très lent. C'est un additionneur à **propagation de retenue**
(*ripple carry*). La 74HC283 triche intelligemment : elle calcule les retenues en
avance avec un peu plus de portes (*carry look-ahead*), et donne son résultat en une
vingtaine de nanosecondes.

**Le complément à deux.** Sur 4 bits, \(-B\) s'écrit \(\overline{B} + 1\) : on inverse
tous les bits et on ajoute 1. Par exemple \(-3 = \overline{0011} + 1 = 1100 + 1 =
1101\). Et \(5 + (-3) = 0101 + 1101 = 1\,0010\) : en oubliant la retenue de sortie,
il reste 0010 = 2. Pour soustraire avec la 74HC283, on inverse B avec une 74HC04 et
on met C0 au + : c'est le « + 1 ».

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Combien d'entrées a un additionneur complet ?**

- [x] Trois : A, B et la retenue qui arrive :: C'est ce qui le distingue du demi-additionneur, qui n'en a que deux.
- [ ] Deux : A et B :: Ça, c'est le demi-additionneur. Le complet a aussi la retenue qui arrive de la colonne de droite.
</div>

<div class="quiz" markdown>
**Que se passe-t-il quand on additionne 12 + 6 avec un additionneur 4 bits ?**

- [x] Il déborde : la retenue de sortie vaut 1 :: 18 dépasse 15 : la retenue de sortie vaut 16, et les 4 bits donnent 2.
- [ ] Il grille :: Rien ne grille ! Le résultat ne tient pas sur 4 bits : la retenue de sortie s'allume.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle hase" markdown>
![La hase perplexe](../assets/mascottes/hase-perplexe.webp)

**La hase** : 01000, c'est juste, mais je dois réfléchir à chaque fois pour lire le résultat. Une vraie calculatrice affiche des **chiffres**…
</div>

[Suite : 8.4 · L'afficheur 7 segments →](sept-segments.md){ .md-button .md-button--primary }

</div>

</div>
