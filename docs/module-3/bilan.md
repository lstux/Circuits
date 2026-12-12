# Bilan du module 3

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

Bravo ! Tu connais maintenant les diodes et les LED sur le bout des doigts. Tu as tout
ce qu'il faut pour comprendre la LED qui clignote sur une Arduino.

## Ce qu'il faut retenir

- Une **diode** ne laisse passer le courant que dans un sens : de l'anode (sans anneau)
  vers la cathode (l'anneau).
- Une **LED** est une diode qui fait de la lumière. Patte **longue** = anode = **+**.
- Chaque LED a une **tension de seuil**, qui dépend de sa couleur : environ 2 V pour le
  rouge, 3 V pour le bleu et le blanc.
- La résistance d'une LED se calcule avec
  \(R = (U_\text{alim} - U_\text{LED}) / I\), et on arrondit **au-dessus**.
- Deux LED **tête-bêche** font un détrompeur de polarité.
- Une **LED RGB** mélange rouge, vert et bleu. En lumière, les trois donnent du blanc.

## Le quiz

1. Une diode est branchée l'anneau vers le +. Le courant passe-t-il ?
2. Pourquoi une LED bleue ne s'allume-t-elle pas avec une seule pile AA ?
3. Calcule la résistance pour une LED rouge sur 5 V à 10 mA.
4. Dans le détrompeur, pourquoi une seule résistance suffit-elle ?
5. Rouge + bleu, en lumière, ça donne quoi ?
6. Que veut dire LED ?

??? question "Réponses"
    1. **Non** : l'anneau (la cathode) doit être côté −. Ici la diode est en sens
       bloquant.
    2. 1,5 V est bien en dessous de son **seuil** (environ 3 V).
    3. \((5 - 1{,}8) / 0{,}01 = 320\ \Omega\) : on prend **330 Ω**.
    4. Parce qu'une **seule LED est allumée à la fois**.
    5. Du **magenta** (rose violet).
    6. *Light Emitting Diode*, diode électroluminescente : une diode qui émet de la
       lumière.

## Mini-projet : le testeur de piles

!!! decouvre "Le défi"
    Fabrique un testeur qui dit si une pile de 4,5 V est **bonne**, **fatiguée** ou
    **vide**, avec deux LED.

**Matériel** : une LED rouge, une LED bleue (ou blanche), deux résistances de 150 Ω, la
plaque d'essai, deux fils à pinces crocodiles.

1. Monte deux branches **en parallèle** entre les deux fils : la LED rouge avec sa
   résistance, et la LED bleue avec sa résistance (pattes longues du même côté).
2. Le fil côté pattes longues va au **+** de la pile, l'autre au **−**.
3. Teste une pile neuve : les deux LED s'allument bien.
4. Teste ensuite des piles de plus en plus usées (ou deux piles AA, puis une seule).

**Comment lire le testeur ?** La LED bleue a besoin d'environ 3 V, la rouge d'environ
2 V. Si les deux brillent bien, la pile pousse fort. Si seule la rouge brille (ou si la
bleue faiblit beaucoup), la pile s'épuise. Si rien ne s'allume, la pile est à plat.

??? tip "Pour aller plus loin"
    Un vrai testeur de pile doit aussi faire **débiter** la pile, car une pile usée peut
    afficher une bonne tension à vide. Ajoute en parallèle une résistance de 100 Ω
    (quelques secondes seulement : elle prend environ 45 mA, soit 0,2 W, et tiédit un
    peu) et regarde si les LED faiblissent.

## Et la suite ?

Au [module 4](../module-4/index.md), on découvre le **condensateur**, un petit
réservoir d'électricité, et le principe d'un clignotant… sans aucun programme !
