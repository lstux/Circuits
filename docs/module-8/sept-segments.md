# 8.4 · L'afficheur 7 segments

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 9 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyen
</div>

**Dans cette fiche, tu vas** dessiner des chiffres avec sept petites LED, puis
confier ce travail à un **décodeur**, une puce qui transforme un nombre binaire en
chiffre lisible.

<div class="parcours" data-fiche="8.4" data-module="8" markdown>

<div class="etape" data-titre="Le chiffre en morceaux" markdown>

<div class="bulle renard" markdown>
![Le renard avec sa carte](../assets/mascottes/renard-carte.webp)

**Le renard** : regarde ce composant : un petit rectangle avec un **8** dessiné dessus, en sept bâtonnets. Il y a même un point en bas. On dirait l'écran d'un vieux réveil !
</div>

<div class="bulle hase" markdown>
![La hase avec la loupe](../assets/mascottes/hase-loupe.webp)

**La hase** : chaque bâtonnet est une **LED** allongée, un **segment**. On les nomme par des lettres : **a** en haut, puis **b**, **c**, **d**, **e**, **f** en tournant, et **g** au milieu. En allumant les bons, on dessine n'importe quel chiffre.
</div>

<div class="quiz hypothese" markdown>
**Combien de segments faut-il allumer pour dessiner un 1 ?**

- [ ] 1 :: On essaie !
- [ ] 2 :: On essaie !
- [ ] 3 :: On essaie !
</div>

</div>

<div class="etape" data-titre="Dessine un 3" data-defi="7s-trois" markdown>

<div class="defi" markdown>
**Défi** : allume les segments qu'il faut pour dessiner un **3**.
</div>

<div class="sim" data-sim="sept-segments"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard eurêka](../assets/mascottes/renard-eureka.webp)

**Le renard** : a, b, c, d et g : un 3 ! Et pour le 1, il en faut seulement deux, b et c, sur le côté droit.
</div>

</div>

</div>

<div class="etape" data-titre="Le chiffre le plus gourmand" data-defi="7s-huit" markdown>

<div class="defi" markdown>
**Défi** : dessine le chiffre qui allume le plus de segments.
</div>

<div class="sim" data-sim="sept-segments"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : le **8** allume les sept segments. C'est pour ça qu'on teste un afficheur en affichant 8 : si un segment est grillé, ça se voit tout de suite.
</div>

</div>

</div>

<div class="etape" data-titre="Le décodeur" data-defi="7s-sept" markdown>

<div class="bulle renard" markdown>
![Le renard perplexe](../assets/mascottes/renard-perplexe.webp)

**Le renard** : notre additionneur donne un résultat en **binaire**, sur 4 fils. L'afficheur, lui, veut **7** fils, un par segment. Il faut traduire !
</div>

<div class="bulle hase" markdown>
![La hase eurêka](../assets/mascottes/hase-eureka.webp)

**La hase** : c'est le travail du **décodeur** 74HC4511. Il reçoit un nombre binaire sur ses 4 entrées (D, C, B, A), et il allume les bons segments. À l'intérieur, il y a des dizaines de portes : une petite table de vérité pour chaque segment.
</div>

<div class="defi" markdown>
**Défi** : passe en mode « décodeur » et affiche un **7**.
</div>

<div class="sim" data-sim="sept-segments" data-mode="decodeur"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : 0111, et le décodeur allume a, b et c. Plus besoin de réfléchir, il traduit tout seul !
</div>

</div>

</div>

<div class="etape" data-titre="Et après 9 ?" data-defi="7s-blanc" markdown>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : avec 4 bits, on va jusqu'à 15. Mais il n'y a pas de chiffre « 12 » sur un seul afficheur. Je parie que le décodeur va dessiner un truc bizarre.
</div>

<div class="defi" markdown>
**Défi** : donne au décodeur un nombre plus grand que 9.
</div>

<div class="sim" data-sim="sept-segments" data-mode="decodeur"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : il éteint tout ! La 74HC4511 ne connaît que les chiffres de 0 à 9. Pour 10 à 15, ses concepteurs ont choisi d'éteindre l'afficheur plutôt que de dessiner n'importe quoi.
</div>

</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Une **74HC4511** (16 pattes)
    - [ ] Un **afficheur 7 segments à cathode commune** (par exemple 5161AS)
    - [ ] Sept résistances de **1 kΩ**
    - [ ] La pile plate 4,5 V, la plaque d'essai, des fils

!!! danger "Sécurité"
    - Pile **débranchée** pendant le montage.
    - 74HC4511 : **patte 16 au +**, **patte 8 au −**.
    - **Chaque segment** a sa résistance de 1 kΩ, entre la puce et l'afficheur.
      Une seule résistance pour tous, c'est non : les segments allumés se
      partageraient le courant et brilleraient plus ou moins selon le chiffre.

</div>

<div class="etape" data-titre="On monte le décodeur" markdown>

| Patte | Rôle | Patte | Rôle |
|:-:|---|:-:|---|
| 7, 1, 2, 6 | entrées A (poids 1), B (2), C (4), D (8) | 16 | **+** |
| 3 | test des lampes (LT) : au **+** | 8 | **−** |
| 4 | extinction (BL) : au **+** | 13, 12, 11, 10 | sorties a, b, c, d |
| 5 | mémoire (LE) : au **−** | 9, 15, 14 | sorties e, f, g |

1. Plante la puce et l'afficheur, chacun à cheval sur la rainure.
2. Puce : patte 16 au +, 8 au −, 3 au +, 4 au +, 5 au −.
3. Afficheur : ses deux **pattes communes** (cathodes, au milieu de chaque rangée,
   souvent 3 et 8) au **−**.
4. Relie chaque sortie de la puce (a à g) au segment du même nom **à travers une
   résistance de 1 kΩ**. Le plan des pattes de l'afficheur est dans sa fiche
   technique ; pour un 5161AS : a = 7, b = 6, c = 4, d = 2, e = 1, f = 9, g = 10.
5. Relie les entrées A, B, C, D au + ou au − avec des fils. Essaie 0111 : D au −, C,
   B et A au +. L'afficheur montre **7** !

<div class="bulle renard" markdown>
![Le renard sur sa plaque d'essai](../assets/mascottes/renard-plaque.webp)

**Le renard** : onze fils pour afficher un seul chiffre ! Mais quand le 7 s'est allumé du premier coup, j'ai poussé un cri. Mon voisin a cru que j'avais gagné au loto.
</div>

</div>

<div class="etape" data-titre="Les afficheurs autour de toi" data-niveau="2" markdown>

Les afficheurs 7 segments sont partout : réveils, fours, pompes à essence, tableaux
de score… Pour afficher plusieurs chiffres, on met plusieurs afficheurs côte à côte.

Il en existe deux sortes :

- **cathode commune** : toutes les pattes − des segments sont reliées ensemble, on
  allume un segment en lui envoyant du + (c'est le cas avec la 74HC4511) ;
- **anode commune** : toutes les pattes + sont reliées, on allume un segment en
  reliant sa patte au −.

Le **point** (dp, pour *decimal point*) est un huitième segment, qu'on commande à
part.

</div>

<div class="etape" data-titre="Sept tables de vérité" data-niveau="3" markdown>

**Un décodeur, c'est sept fonctions logiques.** Chaque sortie a sa table de vérité à
4 entrées (16 lignes). Par exemple, le segment **e** n'est allumé que pour 0, 2, 6
et 8 : \(e = 1\) pour \(DCBA \in \{0000, 0010, 0110, 1000\}\). Avec un peu
d'algèbre de Boole, on simplifie chaque table en quelques portes : c'est ce que les
électroniciens font avec les **tableaux de Karnaugh**.

**Le 6 et le 9 de la 4511.** Regarde bien : la 74HC4511 dessine le 6 **sans** le
segment a, et le 9 **sans** le segment d. Ce sont des chiffres « sans queue ».
D'autres décodeurs (comme la 74LS47) font autrement. Le choix a été fait une fois
pour toutes par les concepteurs, et gravé dans les portes.

**La mémoire LE.** La patte 5 (*latch enable*) permet de **figer** l'affichage : à
1, la puce garde le dernier chiffre même si les entrées changent. C'est notre
premier contact avec la **mémoire**… le sujet du module 9.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Quels segments faut-il allumer pour écrire un 1 ?**

- [x] b et c :: Les deux segments du côté droit.
- [ ] a et d :: Ce sont les segments du haut et du bas. Le 1, c'est b et c, à droite.
</div>

<div class="quiz" markdown>
**Que fait le décodeur 74HC4511 ?**

- [x] Il transforme un nombre binaire en segments allumés :: 4 entrées en binaire, 7 sorties, une par segment.
- [ ] Il additionne deux nombres :: Ça, c'est l'additionneur 74HC283. Le décodeur traduit un nombre binaire en chiffre dessiné.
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

**Le renard** : un additionneur, un décodeur, un afficheur… Si je branche les trois ensemble, j'ai une calculatrice !
</div>

[Suite : le bilan du module 8 →](bilan.md){ .md-button .md-button--primary }

</div>

</div>
