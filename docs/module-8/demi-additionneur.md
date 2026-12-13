# 8.2 · Le demi-additionneur

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans, avec un adulte
:material-clock-outline: **Durée** : 35 min
:material-signal-cellular-2: **Difficulté** : moyen
</div>

**Dans cette fiche, tu vas** fabriquer le plus petit calculateur du monde : il
additionne deux bits. Il ne faut que deux portes, que tu connais déjà.

<div class="parcours" data-fiche="8.2" data-module="8" markdown>

<div class="etape" data-titre="Combien font 1 + 1 ?" markdown>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : facile : 1 + 1 = 2 ! Sauf qu'en binaire, le chiffre 2 n'existe pas. Alors… la puce plante ?
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : en décimal, 5 + 5 = 10 : on pose 0 et on **retient** 1. En binaire, c'est pareil, mais dès 1 + 1. Il faut donc **deux** sorties : la **somme** (le chiffre qu'on pose) et la **retenue**.
</div>

<div class="quiz hypothese" markdown>
**En binaire, 1 + 1 s'écrit…**

- [ ] 2 :: On vérifie !
- [ ] 10 :: On vérifie !
- [ ] 11 :: On vérifie !
</div>

</div>

<div class="etape" data-titre="Les quatre additions" markdown>

Avec deux bits A et B, il n'y a que quatre additions possibles :

| A | + B | = | Retenue R | Somme S |
|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 2 | **1** | **0** |

<div class="bulle renard" markdown>
![Le renard étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : attends… la colonne S, c'est 0, 1, 1, 0. C'est la table du **OU exclusif** de la fiche 7.4 ! Et la colonne R, 0, 0, 0, 1… c'est la porte **ET** !
</div>

<div class="bulle hase" markdown>
![La hase eurêka](../assets/mascottes/hase-eureka.webp)

**La hase** : exactement. Un OU exclusif pour la somme, un ET pour la retenue : voilà un **demi-additionneur**. Je t'avais dit de noter le OU exclusif dans ton carnet !
</div>

</div>

<div class="etape" data-titre="Le simulateur" data-defi="da-table" markdown>

<div class="defi" markdown>
**Défi** : essaie les quatre additions et remplis la table.
</div>

<div class="sim" data-sim="demi-add"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : 1 + 1 = 10 : la LED de la retenue s'allume, celle de la somme s'éteint. Ma première addition faite par des portes !
</div>

</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Une **74HC86** (4 OU exclusifs) et une **74HC08** (4 ET)
    - [ ] Deux **boutons-poussoirs** et deux résistances de **10 kΩ**
    - [ ] Une LED jaune (la somme), une LED rouge (la retenue), deux résistances de
      **1 kΩ**
    - [ ] La pile plate 4,5 V, la plaque d'essai, des fils

!!! danger "Sécurité"
    - Pile **débranchée** pendant le montage.
    - Pour **chaque** puce : patte 14 au +, patte 7 au −. Vérifie deux fois.
    - Les entrées inutilisées des deux puces vont au −.

</div>

<div class="etape" data-titre="On monte le demi-additionneur" markdown>

La 74HC86 a exactement le même plan de pattes que la 74HC08 : porte 1 sur les pattes
1, 2 (entrées) et 3 (sortie).

1. Plante les deux puces à cheval sur la rainure, encoches à gauche, et branche leur
   alimentation (14 au +, 7 au −).
2. **Bouton A** : du + vers une ligne de la plaque. Sur cette ligne, une résistance de
   10 kΩ vers le −, un fil vers la patte **1 de la 74HC86** et un fil vers la patte
   **1 de la 74HC08**.
3. **Bouton B** : pareil, vers les pattes **2** des deux puces.
4. Patte **3 de la 74HC86** → 1 kΩ → LED **jaune** → −. C'est la **somme**.
5. Patte **3 de la 74HC08** → 1 kΩ → LED **rouge** → −. C'est la **retenue**.
6. Branche la pile et fais les quatre additions.

<div class="bulle hase" markdown>
![La hase avec son matériel](../assets/mascottes/hase-materiel.webp)

**La hase** : A et B vont **chacun** vers deux puces à la fois. Un même signal peut commander plusieurs entrées : c'est très courant.
</div>

</div>

<div class="etape" data-titre="Pourquoi « demi » ?" data-niveau="2" markdown>

Pose une addition de deux nombres à plusieurs chiffres, en binaire, comme à l'école :

```text
   retenues   1 1
          A     0 1 1   (3)
        + B     0 1 1   (3)
        ─────────────
        = S     1 1 0   (6)
```

Dans la colonne de droite, on additionne **deux** bits : 1 + 1 = 10, on pose 0 et on
retient 1. Mais dans la colonne du milieu, il faut additionner **trois** bits : A, B
**et la retenue** qui arrive de droite. 1 + 1 + 1 = 11 : on pose 1, on retient 1.

Notre demi-additionneur ne sait additionner que **deux** bits. Il suffit pour la
première colonne, pas pour les suivantes. D'où son nom : c'est la **moitié** de ce
qu'il faut. L'additionneur **complet**, avec trois entrées, c'est la fiche suivante.

</div>

<div class="etape" data-titre="L'addition, c'est de la logique" data-niveau="3" markdown>

**Les équations.** Avec les notations de Boole (fiche 7.1) :
\(S = A \oplus B\) et \(R = A \cdot B\).

**Sans OU exclusif.** Si tu n'as pas de 74HC86, tu peux fabriquer le OU exclusif avec
une 74HC08, une 74HC32 et une 74HC04 : \(A \oplus B = (A + B) \cdot \overline{A \cdot
B}\), « A ou B, mais pas les deux ». Le ET (A · B) sert alors deux fois : pour la
retenue, et pour le « pas les deux ».

**Une addition sans calcul.** Remarque que le circuit ne « sait » rien de
l'addition : il applique seulement deux règles de logique. Toutes les opérations d'un
ordinateur (soustraire, multiplier, comparer…) se ramènent ainsi à des portes.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Quelle porte calcule la somme S d'un demi-additionneur ?**

- [x] Le OU exclusif :: Elle donne 1 quand un seul des deux bits vaut 1.
- [ ] La porte OU :: Avec un OU, 1 + 1 donnerait S = 1 : faux. Il faut un OU exclusif, qui donne 0.
</div>

<div class="quiz" markdown>
**Quand la retenue R d'un demi-additionneur vaut-elle 1 ?**

- [x] Quand A et B valent 1 tous les deux :: 1 + 1 = 10 : c'est le seul cas où l'on retient. C'est une porte ET.
- [ ] Quand A ou B vaut 1 :: 1 + 0 = 1 tient sur un seul chiffre. On ne retient que pour 1 + 1.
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

**Le renard** : additionner 1 et 1, c'est bien. Mais moi, je veux additionner 7 et 5. Il me faut plus de colonnes !
</div>

[Suite : 8.3 · L'additionneur 4 bits →](additionneur.md){ .md-button .md-button--primary }

</div>

</div>
