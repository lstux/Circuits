# 1.3 · Le multimètre

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 9 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** apprendre à te servir de l'outil préféré des
électroniciens : le **multimètre**. Avec lui, on peut enfin « voir » l'électricité.

<div class="parcours" data-fiche="1.3" data-module="1" markdown>

<div class="etape" data-titre="Un drôle d'appareil" markdown>

<div class="bulle hase" markdown>
![La hase, contente](../assets/mascottes/hase-content.webp)

**La hase** : regarde ce qu'on m'a prêté : un **multimètre** ! Il paraît qu'il peut mesurer la tension d'une pile. Plus besoin de croire ce qui est écrit dessus.
</div>

<div class="bulle renard" markdown>
![Le renard, étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : il y a une grosse molette, plein de symboles, deux cordons… Je tourne la molette au hasard et on voit ce que ça fait ?
</div>

<div class="quiz" markdown>
**Tourner la molette au hasard, c'est une bonne idée ?**

- [ ] Oui, on ne risque rien :: Pas tout à fait : certaines positions sont dangereuses pour l'appareil quand les pointes touchent une pile.
- [x] Non, on lit d'abord ce que veut dire chaque position :: Bien vu. Le renard range sa patte, et vous lisez la suite ensemble.
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] 1 multimètre avec ses deux cordons (un noir, un rouge)
    - [ ] Des piles : une AA neuve, une AA usée, la pile plate 4,5 V, une pile 9 V si tu en as
    - [ ] Le circuit de la fiche 1.1
    - [ ] 1 fil à pinces crocodiles

!!! danger "Sécurité"
    - Le multimètre sert **uniquement sur nos piles**. On ne met jamais ses pointes
      dans une prise de courant.
    - Avant de toucher une pile avec les pointes, on **vérifie toujours la position
      du sélecteur**. Dans cette fiche, on utilise seulement deux positions : **V⎓**
      (tension) et **continuité** (le symbole qui ressemble à une onde sonore 🔊).
    - On ne pose jamais les deux pointes sur une pile quand le sélecteur est sur
      **A** ou **mA** (courant) : ça revient à faire un court-circuit à travers
      l'appareil.

</div>

<div class="etape" data-titre="On allume le multimètre" data-defi="mm-allume" markdown>

1. Branche le cordon **noir** dans la prise marquée **COM**.
2. Branche le cordon **rouge** dans la prise marquée **V** (souvent « VΩmA »).
   Attention, n'utilise pas la prise **10A**.
3. Tourne le sélecteur sur **V⎓** (V avec un trait plein et des pointillés, c'est
   la tension « continue », celle des piles). S'il y a plusieurs calibres, choisis
   **20**.

<figure markdown>
![Le cordon noir va de la prise COM au moins de la pile. Le cordon rouge va de la prise V au plus de la pile. Le sélecteur est sur V continu 20, l'écran affiche 1.58.](../assets/img/multimetre-tension.svg){ .schema width="520" }
<figcaption>Rouge sur le +, noir sur le −, sélecteur sur V⎓.</figcaption>
</figure>

<div class="defi" markdown>
**Défi** : dans le multimètre virtuel, tourne le sélecteur sur **V⎓**.
</div>

<div class="sim" data-sim="multimetre"></div>

<div class="reussite" markdown>
<div class="bulle renard" markdown>
![Le renard, ravi](../assets/mascottes/renard-eureka.webp)

**Le renard** : un nombre s'affiche ! Les pointes touchent déjà la pile AA neuve. Elle fait 1,60 V… pas 1,5 V comme c'est écrit dessus ?
</div>
</div>

</div>

<div class="etape" data-titre="La pile de la télécommande" data-defi="mm-neuve-et-usee" markdown>

<div class="bulle renard" markdown>
![Le renard, embêté](../assets/mascottes/renard-oups.webp)

**Le renard** : la télécommande ne marche presque plus depuis que je lui ai rendu sa pile. Je l'ai cassée ?
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : ou alors la pile est fatiguée. On compare avec une pile neuve ?
</div>

4. Pose la pointe **rouge** sur le **+** de la pile AA neuve, et la pointe **noire**
   sur le **−**.
5. Lis l'écran et note le nombre.
6. Recommence avec la pile usée, la pile plate et la pile 9 V.

<div class="defi" markdown>
**Défi** : sélecteur sur **V⎓**, mesure la **pile AA neuve**, puis la **pile AA usée**.
</div>

<div class="sim" data-sim="multimetre"></div>

<div class="reaction" data-quand="mm-ampere-pile" markdown>
![Le renard tient le multimètre qui fume, la hase lui tend un fusible neuf et son porte-monnaie](../assets/mascottes/gag-fusible.webp){ .gag-image loading=lazy }

<div class="bulle renard" markdown>
![Le renard, embêté](../assets/mascottes/renard-oups.webp)

**Le renard** : j'ai mis la molette sur **A** avec les pointes sur la pile… *Clac !* Dans l'histoire, le fusible de mon multimètre a grillé, et la hase a dû aller en racheter un avec son argent de poche. Le simulateur, lui, affiche STOP. C'était exactement la position interdite de l'encadré rouge !
{ .v-kids }

**Le renard** : molette sur **A**, pointes sur la pile… *Clac !* Dans l'histoire, le fusible de mon multimètre a grillé. La hase a soupiré « les renards, ça ne lit jamais les encadrés rouges » et elle est allée en racheter un. Le simulateur, lui, affiche STOP. C'était exactement la position interdite !
{ .v-friends }

**Le renard** : molette sur **A**, pointes sur la pile… *Clac !* Dans l'histoire, le fusible du multimètre a grillé, et les enfants m'ont montré l'encadré rouge du doigt, sans un mot. Le simulateur, lui, affiche STOP. C'était exactement la position interdite !
{ .v-sk-fr }
</div>
</div>

<div class="reussite" markdown>
<div class="bulle hase" markdown>
![La hase, ravie](../assets/mascottes/hase-eureka.webp)

**La hase** : 1,60 V pour la neuve, 1,21 V pour l'usée. La télécommande n'est pas cassée, renard : sa pile ne pousse plus assez fort !
</div>

| Pile | Écrit sur la pile | Mesuré |
|---|---|---|
| AA neuve | 1,5 V | … |
| AA usée | 1,5 V | … |
| Pile plate | 4,5 V | … |
| Pile 9 V | 9 V | … |
</div>

</div>

<div class="etape" data-titre="Les pointes à l'envers" data-defi="mm-inverse" markdown>

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : et si je mets le rouge sur le **−** et le noir sur le **+** ? C'est la catastrophe ?
</div>

<div class="quiz hypothese" markdown>
**Qu'est-ce qui va se passer, à ton avis ?**

- [ ] Le multimètre va s'abîmer :: C'est la peur du renard. On vérifie ?
- [ ] L'écran va afficher quelque chose de bizarre :: C'est l'intuition de la hase. On vérifie ?
- [ ] Rien ne va changer :: Possible. On vérifie ?
</div>

<div class="defi" markdown>
**Défi** : sélecteur sur **V⎓**, choisis une pile et coche « Inverser les pointes ».
</div>

<div class="sim" data-sim="multimetre"></div>

<div class="reussite" markdown>
<div class="bulle hase" markdown>
![La hase, étonnée](../assets/mascottes/hase-etonnee.webp)

**La hase** : un **signe moins** apparaît devant le nombre ! Le multimètre nous dit juste : « attention, le + est de l'autre côté ». La mesure reste bonne, et rien ne s'abîme.
</div>
</div>

</div>

<div class="etape" data-titre="La chasse au fil cassé" data-defi="mm-fil-coupe" markdown>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : un de nos fils ne marche plus, et pourtant il a l'air tout neuf. Le multimètre a une position pour ça : la **continuité**.
</div>

8. Tourne le sélecteur sur le symbole **continuité** (🔊).
9. Touche les deux pointes l'une contre l'autre : le multimètre **bipe**.
10. Pose une pointe à chaque bout d'un fil à pinces crocodiles : s'il bipe, le fil est
    bon. S'il reste muet, le fil est coupé à l'intérieur !

<div class="defi" markdown>
**Défi** : trouve le fil coupé grâce à la position **continuité**.
</div>

<div class="sim" data-sim="multimetre"></div>

<div class="reussite" markdown>
<div class="bulle renard" markdown>
![Le renard, ravi](../assets/mascottes/renard-eureka.webp)

**Le renard** : pas de bip, l'écran affiche « 1 » : coupable trouvé ! Le cuivre est cassé à l'intérieur, et la gaine en plastique cachait tout.
</div>
</div>

</div>

<div class="etape" data-titre="Ce que disent nos mesures" data-niveau="2" markdown>

Le multimètre, c'est **plusieurs appareils de mesure en un** (d'où son nom). On choisit ce
qu'on veut mesurer avec le sélecteur.

- En position **V⎓**, c'est un **voltmètre** : il mesure la **tension**, la « force de
  poussée » entre ses deux pointes.
- En position **continuité**, il vérifie si le courant **peut passer** d'une pointe à
  l'autre, et il bipe si c'est le cas. C'est parfait pour trouver un fil cassé.

**Ce que disent nos mesures :**

- Une pile AA **neuve** affiche souvent un peu **plus** que 1,5 V (autour de 1,6 V).
  C'est normal : 1,5 V est une valeur « moyenne ».
- Une pile **usée** affiche **moins** (1,3 V, 1,2 V, voire moins). Elle pousse moins
  fort, et c'est pour ça que les jouets ralentissent quand les piles faiblissent.
- Quand on inverse les pointes, un **signe moins** apparaît. Ça n'abîme rien.

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : j'ai essayé un truc : j'ai mesuré la pile plate **pendant** que l'ampoule était allumée. Elle affichait un peu moins qu'au repos. C'est normal ?
</div>

!!! tip "La mesure à vide"
    Oui ! Une pile un peu fatiguée peut afficher une tension correcte quand elle ne fait
    rien, et baisser dès qu'elle doit allumer quelque chose. Pour le voir, mesure
    la tension de la pile plate **pendant** que l'ampoule est allumée : pose les pointes
    sur les deux lamelles, sans rien débrancher.

</div>

<div class="etape" data-titre="Pourquoi la position A est interdite sur une pile" data-niveau="3" data-defi="mm-ampere-pile" markdown>

**Tension : en parallèle.** Pour mesurer une tension, on pose les pointes **de part et
d'autre** de l'élément, sans rien débrancher. Le voltmètre est « à côté » du circuit,
en **parallèle**. Il est conçu pour ne laisser passer presque aucun courant.

**Courant : en série.** Pour mesurer le courant, il faut que le courant **traverse**
l'appareil. On doit donc **ouvrir** le circuit et y insérer le multimètre, comme un
compteur d'eau qu'on intercale dans le tuyau. En position ampèremètre, l'appareil se
comporte presque comme un simple fil.

<div class="defi" markdown>
**Défi** (dans le simulateur seulement !) : mets le sélecteur sur **A⎓** avec une pile
entre les pointes, et lis ce que répond le multimètre virtuel.
</div>

<div class="sim" data-sim="multimetre"></div>

<div class="reussite" markdown>
<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : un multimètre qui se comporte comme un fil, posé directement sur une pile… c'est le **court-circuit** de la fiche 1.1. En vrai, son fusible grillerait. On l'a vu, on ne le fera pas.
</div>
</div>

</div>

<div class="etape" data-titre="Mesurer le courant en vrai" data-niveau="3" markdown>

**Mesurer le courant de l'ampoule** (pour les plus grands, avec prudence) :

1. Circuit **débranché**. Déplace le cordon rouge dans la prise **10A** (la plus
   costaude, une ampoule consomme trop pour la prise mA de beaucoup de multimètres).
2. Sélecteur sur **10A⎓** (ou A⎓).
3. Décroche le fil qui va de la pile au **+** de la douille. Relie : pile **+** →
   pointe **rouge**, puis pointe **noire** → douille. Le multimètre fait maintenant
   partie de la boucle.
4. L'ampoule s'allume, l'écran affiche le courant : typiquement **0,2 à 0,3 A** pour
   une petite ampoule de lampe de poche.
5. **Important** : quand tu as fini, remets **tout de suite** le cordon rouge dans la
   prise **V** et le sélecteur sur **V⎓**. Oublier le cordon dans la prise A est
   l'erreur classique qui fait griller le fusible du multimètre à la mesure suivante.

Avec la tension mesurée aux bornes de l'ampoule et ce courant, tu peux calculer sa
puissance : \(P = U \times I\). Par exemple \(4{,}2\ \text{V} \times 0{,}25\ \text{A}
\approx 1\ \text{W}\).

**Les autres positions** que tu verras sur ton multimètre :

| Symbole | Mesure | Module |
|---|---|---|
| V⎓ | Tension continue (piles, USB) | 1 |
| V~ | Tension alternative (secteur : **on ne s'en sert pas**) | – |
| A⎓, mA⎓ | Courant continu | 1, 2 |
| Ω | Résistance | 2 |
| ▶\| | Test de diode | 3 |
| 🔊 | Continuité | 1 |

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : j'ai mesuré une pile et l'écran affiche **−1.48**. La hase dit que la pile est bonne, moi je dis qu'elle est à l'envers à l'intérieur !
</div>

<div class="quiz" markdown>
**Que s'est-il passé ?**

- [ ] La pile est cassée :: Non : une pile cassée afficherait presque 0.
- [x] Les pointes sont inversées, la pile est bonne :: Oui : rouge sur le −. La pile fait 1,48 V, un peu fatiguée mais utilisable.
- [ ] Le multimètre est en panne :: Il marche très bien : il signale juste quelque chose.
</div>

**Et une enquête pour les détectives** : ta lampe de poche ne marche plus, mais les piles
affichent 1,55 V chacune. Avec la position continuité, comment chercherais-tu la panne ?

??? question "Réponse"
    On teste chaque morceau du chemin, **piles retirées** : les fils et lamelles,
    l'interrupteur (il doit biper en position « marche » et rester muet en position
    « arrêt »), et l'ampoule (une ampoule dont le filament est cassé ne bipe pas).

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Super !** Vous savez mesurer une tension, et trouver un fil cassé. Vous voilà équipés
comme de vrais électroniciens.

<div class="bulle renard" markdown>
![Le renard, content](../assets/mascottes/renard-content.webp)

**Le renard** : le fil cassé ne laissait plus passer le courant… Et les autres objets de la maison, ils le laissent passer ? J'ai une cuillère, une gomme, un crayon…
</div>

[Fiche suivante : 1.4 · Conducteurs et isolants →](conducteurs-isolants.md){ .md-button .md-button--primary }

</div>

</div>
