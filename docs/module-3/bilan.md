# Bilan du module 3

<div class="duo-scene" markdown>
![Le renard et la hase se tapent dans la main](../assets/mascottes/duo-tope.webp)
</div>

Bravo ! Tu connais maintenant les diodes et les LED sur le bout des doigts. Tu as tout
ce qu'il faut pour comprendre la LED qui clignote sur une Arduino.

<div class="parcours" data-fiche="3.bilan" data-module="3" data-badge="Maîtres de la lumière" markdown>

<div class="etape" data-titre="Ce qu'on a découvert ensemble" markdown>

<div class="bulle hase" markdown>
![La hase prend des notes](../assets/mascottes/hase-carnet.webp)

**La hase** : on relit nos notes du module 3 avant le quiz ?
{ .v-kids }

**La hase** : on relit nos notes du module 3 avant le quiz. Oui, renard, toutes les notes.
{ .v-friends }

**La hase** : on relit nos notes du module 3 avant le quiz ? Les miennes sont les plus complètes, évidemment.
{ .v-sk-fr }
</div>

- Une **diode** ne laisse passer le courant que dans un sens : de l'anode (sans anneau)
  vers la cathode (l'anneau).
- Une **LED** est une diode qui fait de la lumière. Patte **longue** = anode = **+**.
- Chaque LED a une **tension de seuil**, qui dépend de sa couleur : environ 2 V pour le
  rouge, 3 V pour le bleu et le blanc.
- La résistance d'une LED se calcule avec
  \(R = (U_\text{alim} - U_\text{LED}) / I\), et on arrondit **au-dessus**.
- Deux LED **tête-bêche** font un détrompeur de polarité.
- Une **LED RGB** mélange rouge, vert et bleu. En lumière, les trois donnent du blanc.

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : moi, je retiens que la lumière ne se mélange pas comme la peinture. Et que j'ai perdu au moins trois paris dans ce module !
{ .v-kids }

**Le renard** : moi, je retiens que la lumière ne se mélange pas comme la peinture. Et que j'ai perdu au moins trois paris dans ce module. La hase les a comptés, évidemment.
{ .v-friends }

**Le renard** : moi, je retiens que la lumière ne se mélange pas comme la peinture. Les enfants ont gagné tous leurs paris, moi aucun. On ne leur dit pas, sinon ils vont prendre la grosse tête.
{ .v-sk-fr }
</div>

</div>

<div class="etape" data-titre="Le quiz, première manche" markdown>

<div class="quiz" markdown>
**1. Une diode est branchée l'anneau vers le +. Le courant passe-t-il ?**

- [ ] Oui :: L'anneau (la cathode) doit être côté −. Ici, la diode est en sens bloquant.
- [x] Non :: L'anneau doit être côté − : ici la diode est en sens bloquant.
</div>

<div class="quiz" markdown>
**2. Pourquoi une LED bleue ne s'allume-t-elle pas avec une seule pile AA ?**

- [x] 1,5 V est sous son seuil :: La LED bleue a besoin d'environ 3 V pour s'allumer.
- [ ] Il manque une résistance :: Même sans résistance, 1,5 V est sous son seuil d'environ 3 V.
- [ ] Elle est montée à l'envers :: Même dans le bon sens, 1,5 V est sous son seuil.
</div>

<div class="quiz" markdown>
**3. Quelle résistance pour une LED rouge (1,8 V) sur 5 V à 10 mA ?**

- [x] 330 Ω :: (5 − 1,8) ÷ 0,01 = 320 Ω : on prend la valeur juste au-dessus, 330 Ω.
- [ ] 500 Ω :: On a oublié d'enlever la part de la LED : (5 − 1,8) ÷ 0,01 = 320 Ω, donc 330 Ω.
- [ ] 180 Ω :: Le courant serait trop fort : (5 − 1,8) ÷ 0,01 = 320 Ω, donc 330 Ω.
</div>

</div>

<div class="etape" data-titre="Le quiz, deuxième manche" markdown>

<div class="quiz" markdown>
**4. Dans le détrompeur, pourquoi une seule résistance suffit-elle ?**

- [x] Une seule LED est allumée à la fois :: Il n'y a jamais qu'une LED en sens passant : la résistance la protège.
- [ ] Les LED n'en ont pas besoin :: Une LED a toujours besoin d'une résistance ! Mais une seule est allumée à la fois.
</div>

<div class="quiz" markdown>
**5. Rouge + bleu, en lumière, ça donne…**

- [x] Du magenta :: Un rose violet.
- [ ] Du violet foncé :: En lumière, rouge + bleu donne du magenta, un rose violet lumineux.
- [ ] Du marron :: Ça, c'est avec la peinture ! En lumière, c'est du magenta.
</div>

<div class="quiz" markdown>
**6. Que veut dire LED ?**

- [x] Light Emitting Diode :: Une diode électroluminescente : une diode qui émet de la lumière.
- [ ] Lampe Électrique Durable :: Bien trouvé, mais c'est de l'anglais : Light Emitting Diode, une diode qui émet de la lumière.
</div>

</div>

<div class="etape" data-titre="Mini-projet : le testeur de piles" markdown>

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

<div class="bulle hase" markdown>
![La hase tient une LED](../assets/mascottes/hase-led.webp)

**La hase** : on teste nos piles du tiroir ! Celle-là, la rouge brille mais pas la bleue…
</div>

<div class="bulle renard" markdown>
![Le renard tient une pile](../assets/mascottes/renard-pile.webp)

**Le renard** : donc elle pousse encore 2 V, mais plus 3 V : elle est fatiguée. Le testeur a trouvé tout seul !
</div>

</div>

<div class="etape fin" data-titre="Module 3 réussi !" markdown>

<div class="badge-gagne" markdown>
![Le renard et la hase](../assets/mascottes/hase-led.webp)
Badge « Maîtres de la lumière »
</div>

<span class="quiz-score" hidden></span>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : diodes, seuils, calculs, mélanges de couleurs : la LED n'a plus de secret pour nous.
{ .v-kids }

**La hase** : diodes, seuils, calculs, mélanges de couleurs : la LED n'a plus de secret pour nous. Bon, presque.
{ .v-friends }

**La hase** : diodes, seuils, calculs, mélanges de couleurs : la LED n'a plus de secret pour nous. Pour moi, elle n'en avait déjà plus. Enfin, presque plus.
{ .v-sk-fr }
</div>

<div class="bulle renard" markdown>
![Le renard chronomètre](../assets/mascottes/renard-chrono.webp)

**Le renard** : au module 4, un petit réservoir d'électricité, et une LED qui clignote toute seule, sans programme. J'ai hâte !
{ .v-kids }

**Le renard** : au module 4, un petit réservoir d'électricité, et une LED qui clignote toute seule, sans programme. Si ça, ce n'est pas de la magie…
{ .v-friends }

**Le renard** : au module 4, un petit réservoir d'électricité, et une LED qui clignote toute seule, sans programme. Les enfants veulent en mettre dans toute la maison.
{ .v-sk-fr }
</div>

[Module 4 : le condensateur →](../module-4/index.md){ .md-button .md-button--primary }

</div>

</div>
