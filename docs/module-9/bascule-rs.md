# 9.1 · La bascule qui se souvient

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyen
</div>

**Dans cette fiche, tu vas** fabriquer ta première mémoire : une LED qui reste
allumée quand on lâche le bouton, avec seulement deux portes NON-OU.

<div class="parcours" data-fiche="9.1" data-module="9" markdown>

<div class="etape" data-titre="Le bouton qu'on lâche" markdown>

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : avec tous nos montages, c'est pareil : j'appuie, la LED s'allume ; je lâche, elle s'éteint. Je voudrais un montage où j'appuie **un instant** et la LED reste allumée, comme l'interrupteur de la lumière.
</div>

<div class="bulle hase" markdown>
![La hase avec son carnet](../assets/mascottes/hase-carnet.webp)

**La hase** : l'astuce, c'est de **reboucler** : la sortie d'une porte revient sur l'entrée de l'autre, et inversement. Les deux portes se tiennent par la main. On appelle ça une **bascule RS** : **S** pour *set* (mettre à 1), **R** pour *reset* (remettre à 0).
</div>

<div class="quiz hypothese" markdown>
**On appuie un instant sur S, puis on lâche. La LED…**

- [ ] S'éteint, comme d'habitude :: On essaie !
- [ ] Reste allumée :: On essaie !
- [ ] Clignote :: On essaie !
</div>

</div>

<div class="etape" data-titre="Appuie et lâche" data-defi="rs-allume" markdown>

<div class="defi" markdown>
**Défi** : allume la LED avec S, et vérifie qu'elle reste allumée une fois le bouton
lâché.
</div>

<div class="sim" data-sim="bascule-rs"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : je lâche… et elle reste allumée ! Le circuit se **souvient** que j'ai appuyé.
</div>

<div class="bulle hase" markdown>
![La hase eurêka](../assets/mascottes/hase-eureka.webp)

**La hase** : regarde les fils orange : Q = 1 revient sur la porte du bas, qui donne Q̄ = 0 ; ce 0 revient sur la porte du haut, qui garde Q = 1. Les deux portes se maintiennent l'une l'autre. Pas besoin du bouton !
</div>

</div>

</div>

<div class="etape" data-titre="Et pour éteindre ?" data-defi="rs-eteint" markdown>

<div class="defi" markdown>
**Défi** : éteins la LED, et vérifie qu'elle **reste** éteinte.
</div>

<div class="sim" data-sim="bascule-rs"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : R remet à 0, et la bascule garde ce 0. Elle se souvient de la **dernière** chose qu'on lui a dite : c'est **1 bit de mémoire**.
</div>

</div>

</div>

<div class="etape" data-titre="Les deux à la fois" data-defi="rs-deux" markdown>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : et si j'appuie sur S **et** sur R en même temps ? Allumer et éteindre à la fois… Je veux voir la tête de la bascule.
{ .v-kids }

**Le renard** : et si j'appuie sur S et R en même temps ? Allumer et éteindre à la fois. C'est le genre de question qui énerve les profs, donc c'est une bonne question.
{ .v-friends }
</div>

<div class="defi" markdown>
**Défi** : appuie sur les deux en même temps.
</div>

<div class="sim" data-sim="bascule-rs"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard oups](../assets/mascottes/renard-oups.webp)

**Le renard** : Q et Q̄ valent 0 tous les deux, ce qui n'a pas de sens. Et quand je lâche, la bascule choisit au hasard ! Bon, rien n'a grillé, mais elle ne sait plus ce qu'elle doit retenir.
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : c'est l'état **interdit** de la bascule RS. On ne l'utilise jamais : on appuie sur S **ou** sur R, pas les deux.
</div>

</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Une **74HC02** (4 portes NON-OU)
    - [ ] Deux **boutons-poussoirs** et deux résistances de **10 kΩ**
    - [ ] Une LED rouge et une résistance de **1 kΩ**
    - [ ] La pile plate 4,5 V, la plaque d'essai, des fils

!!! danger "Sécurité"
    - Pile **débranchée** pendant le montage, patte 14 au +, patte 7 au −.
    - Attention : la 74HC02 n'a **pas** le même plan que la 74HC08. Sur la 74HC02,
      la **sortie** de la porte 1 est la patte **1**, ses entrées les pattes 2 et 3.

</div>

<div class="etape" data-titre="On monte la bascule" markdown>

| Patte | Rôle | Patte | Rôle |
|:-:|---|:-:|---|
| 1 | sortie de la porte 1 (**Q**) | 4 | sortie de la porte 2 (**Q̄**) |
| 2, 3 | entrées de la porte 1 | 5, 6 | entrées de la porte 2 |
| 7 | **−** | 14 | **+** |

1. Plante la puce, encoche à gauche : patte 14 au +, patte 7 au −. Relie les entrées
   inutilisées (8, 9, 11, 12) au −.
2. Les mains qui se tiennent : relie la patte **1** (Q) à la patte **5**, et la
   patte **4** (Q̄) à la patte **3**.
3. **R** : un bouton du + vers la patte **2**, et une résistance de 10 kΩ de la
   patte 2 vers le −.
4. **S** : un bouton du + vers la patte **6**, et une résistance de 10 kΩ de la
   patte 6 vers le −.
5. Patte **1** (Q) → 1 kΩ → patte longue de la LED, patte courte au −.
6. Branche la pile. Appuie sur S, lâche : la LED reste allumée. Appuie sur R : elle
   s'éteint.

<div class="bulle renard" markdown>
![Le renard sur sa plaque d'essai](../assets/mascottes/renard-plaque.webp)

**Le renard** : au démarrage, ma LED était allumée sans que j'appuie ! Normal, d'après la hase : au moment où on branche la pile, les deux portes font la course, et l'une gagne au hasard. C'est pour ça qu'on appuie sur R avant de commencer.
</div>

</div>

<div class="etape" data-titre="La mémoire, c'est une boucle" data-niveau="2" markdown>

Toutes les mémoires électroniques reposent sur la même idée : un circuit qui **se
nourrit de sa propre sortie**. Une fois lancé dans un état, il y reste.

| S | R | Q après |
|:-:|:-:|---|
| 0 | 0 | **ne change pas** (mémoire) |
| 1 | 0 | 1 (mise à 1) |
| 0 | 1 | 0 (remise à 0) |
| 1 | 1 | interdit |

Remarque la première ligne : avec les mêmes entrées (S = 0, R = 0), la sortie peut
valoir 0 **ou** 1, selon ce qui s'est passé **avant**. C'est la grande différence
avec la logique **combinatoire** du module 8. On parle de logique **séquentielle**.

Et quand on coupe la pile ? La bascule **oublie** tout. La mémoire vive de la Pico
(la RAM) est faite de bascules : elle se vide quand on débranche la carte. C'est pour
ça que le programme est rangé ailleurs, dans une mémoire **flash**, qui garde ses
données sans courant.

</div>

<div class="etape" data-titre="Bascules et SRAM" data-niveau="3" markdown>

**Avec des NON-ET.** On peut aussi faire une bascule avec deux portes NON-ET (une
74HC00). Ses entrées sont alors **actives à 0** : on les tire vers le + avec des
résistances de 10 kΩ, et les boutons les relient au −. On les note \(\overline{S}\)
et \(\overline{R}\).

**La SRAM.** Une case de mémoire vive statique (SRAM) est une bascule faite de deux
inverseurs rebouclés, plus deux transistors pour la lire et l'écrire : **6
transistors** par bit. Les 264 kilo-octets de SRAM du RP2040 représentent environ
2,2 millions de bits, soit plus de 13 millions de transistors rien que pour ça.

**Les rebonds.** Un bouton mécanique ne se ferme pas proprement : son contact
« rebondit » plusieurs fois en quelques millisecondes. Une bascule RS s'en moque
(une fois à 1, des impulsions de S en plus ne changent rien) : c'est d'ailleurs un
montage classique **anti-rebond**. On en reparle à la fiche 9.4.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Pourquoi la LED reste-t-elle allumée quand on lâche S ?**

- [x] La sortie Q revient sur l'autre porte et se maintient :: Les deux portes se tiennent : chacune garde l'autre dans son état.
- [ ] Un condensateur garde la charge :: Il n'y a pas de condensateur ! C'est la boucle entre les deux portes qui garde l'état.
</div>

<div class="quiz" markdown>
**Combien de bits garde une bascule RS ?**

- [x] Un seul :: Un 0 ou un 1. Pour garder un nombre de 4 bits, il faut 4 bascules.
- [ ] Deux, Q et Q̄ :: Q̄ est toujours l'inverse de Q : il n'y a qu'un bit d'information.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : dans un ordinateur, des milliards de bascules doivent changer **en même temps**, au bon moment. Il leur faut un chef d'orchestre…
</div>

[Suite : 9.2 · L'horloge →](horloge.md){ .md-button .md-button--primary }

</div>

</div>
