# Bilan du module 2

<div class="duo-scene" markdown>
![Le renard et la hase se tapent dans la main](../assets/mascottes/duo-tope.webp)
</div>

Bravo ! Tu sais maintenant freiner le courant, le calculer, et protéger une LED.

<div class="parcours" data-fiche="2.bilan" data-module="2" data-badge="Dompteurs de courant" markdown>

<div class="etape" data-titre="Ce qu'on a découvert ensemble" markdown>

<div class="bulle hase" markdown>
![La hase prend des notes](../assets/mascottes/hase-carnet.webp)

**La hase** : on fait le point avant le quiz. Je relis mon carnet, dites-moi si j'oublie quelque chose.
{ .v-kids }

**La hase** : on fait le point avant le quiz. Je relis mon carnet. Renard, tu peux te taire deux minutes ? Merci.
{ .v-friends }

**La hase** : on fait le point avant le quiz. Je relis mon carnet, les enfants vérifient que je n'invente rien.
{ .v-sk-fr }
</div>

- Une **résistance** freine le courant. Sa valeur est en **ohms** (Ω), lue grâce aux
  **anneaux de couleur**.
- La **loi d'Ohm** : \(U = R \times I\), ou \(I = U / R\). Plus de résistance, moins de
  courant.
- Une **LED** se branche **toujours avec une résistance**, patte longue vers le +.
- **En série**, les résistances s'additionnent. **En parallèle**, la résistance totale
  diminue.
- Un **potentiomètre** est une résistance réglable. Monté en **pont diviseur**, il
  produit une tension réglable.

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : et moi, je retiens surtout qu'il ne faut jamais faire confiance à mon intuition sans vérifier. Deux freins côte à côte qui freinent moins… je ne m'en remets pas !
{ .v-kids }

**Le renard** : et moi, je retiens qu'il ne faut jamais faire confiance à mon intuition sans vérifier. Deux freins côte à côte qui freinent moins… La hase dit que c'est vrai pour à peu près toutes mes intuitions.
{ .v-friends }

**Le renard** : et moi, je retiens qu'il ne faut jamais faire confiance à mon intuition sans vérifier. Deux freins côte à côte qui freinent moins… Les enfants l'avaient deviné avant moi. Je ne m'en remets pas !
{ .v-sk-fr }
</div>

</div>

<div class="etape" data-titre="Le quiz, première manche" markdown>

<div class="quiz" markdown>
**1. Que veulent dire les anneaux rouge, rouge, marron ?**

- [ ] 221 Ω :: Le troisième anneau donne le nombre de zéros, pas un chiffre.
- [x] 220 Ω :: 2, 2, et un zéro : 220 Ω.
- [ ] 22 Ω :: Marron, c'est un zéro à ajouter : 220 Ω.
</div>

<div class="quiz" markdown>
**2. Une pile de 9 V et une résistance de 1 kΩ : quel courant ?**

- [x] 9 mA :: 9 ÷ 1 000 = 0,009 A = 9 mA.
- [ ] 9 A :: 1 kΩ, c'est 1 000 Ω : 9 ÷ 1 000 = 9 mA.
- [ ] 90 mA :: 9 ÷ 1 000 = 0,009 A, soit 9 mA.
</div>

<div class="quiz" markdown>
**3. Pourquoi ne branche-t-on jamais une LED sans résistance ?**

- [x] Le courant serait trop fort et elle grillerait :: La LED ne freine presque pas : sans résistance, le courant monterait à des centaines de mA.
- [ ] Elle ne s'allumerait pas :: Elle s'allumerait… un instant, avant de griller.
- [ ] Elle s'allumerait à l'envers :: Le sens, c'est une autre histoire : sans résistance, le courant est trop fort.
</div>

</div>

<div class="etape" data-titre="Le quiz, deuxième manche" markdown>

<div class="quiz" markdown>
**4. Deux résistances de 470 Ω en série : combien au total ?**

- [x] 940 Ω :: En série, on additionne : 470 + 470 = 940 Ω.
- [ ] 235 Ω :: Ça, c'est en parallèle (la moitié). En série, on additionne : 940 Ω.
</div>

<div class="quiz" markdown>
**5. Comment reconnaît-on la patte + d'une LED ?**

- [x] C'est la plus longue :: La patte longue, c'est le + (l'anode). Le côté plat du bord est du côté du −.
- [ ] C'est la plus courte :: C'est l'inverse : la courte est le −.
- [ ] Elle est marquée d'un + :: Rien n'est écrit sur une LED : on regarde la longueur des pattes.
</div>

<div class="quiz" markdown>
**6. À quoi sert le curseur d'un potentiomètre ?**

- [x] À régler la résistance :: Il glisse sur la piste résistante : on règle la résistance, ou la tension en pont diviseur.
- [ ] À l'allumer et l'éteindre :: Ce n'est pas un interrupteur : il règle la résistance.
</div>

</div>

<div class="etape" data-titre="Mini-projet : la veilleuse réglable" markdown>

!!! decouvre "Le défi"
    Fabrique une petite veilleuse à deux LED dont on peut régler la lumière avec un
    seul bouton.

**Matériel** : la pile plate, un potentiomètre de 10 kΩ, deux LED (la couleur de ton
choix), deux résistances de 220 Ω, la plaque d'essai.

1. Monte le potentiomètre en variateur, comme dans la fiche 2.5 : le + de la pile sur
   une patte du bout, le curseur vers le reste du montage.
2. Depuis le curseur, fais **deux branches en parallèle** : chacune contient **une
   résistance de 220 Ω et une LED**.
3. Relie les pattes courtes des deux LED au − de la pile.
4. Tourne le bouton : les deux LED varient ensemble.
5. **Bonus** : pose un pot de yaourt retourné ou une balle de ping-pong coupée sur les
   LED pour diffuser la lumière.

??? tip "Une seule LED s'allume ?"
    Vérifie le sens de l'autre LED (patte longue côté résistance) et qu'elle a bien sa
    propre résistance. Avec deux LED de couleurs différentes, l'une peut s'allumer
    avant l'autre quand on tourne le bouton : c'est normal, elles n'ont pas la même
    tension de seuil. C'est justement le sujet du module 3 !

<div class="bulle renard" markdown>
![Le renard branche la plaque d'essai](../assets/mascottes/renard-plaque.webp)

**Le renard** : la mienne a deux LED de couleurs différentes, et la verte s'allume plus tard que la rouge quand je tourne. Elle est fatiguée ?
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : ou alors chaque couleur a besoin d'une poussée différente pour s'allumer… On garde la question pour le module 3 !
</div>

</div>

<div class="etape fin" data-titre="Module 2 réussi !" markdown>

<div class="badge-gagne" markdown>
![Le renard et la hase](../assets/mascottes/renard-plaque.webp)
Badge « Dompteurs de courant »
</div>

<span class="quiz-score" hidden></span>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : on sait freiner le courant, le calculer et protéger une LED. On devient de vrais électroniciens !
{ .v-kids }

**La hase** : on sait freiner le courant, le calculer et protéger une LED. Pas mal, pour une hase et un renard qui parle trop.
{ .v-friends }

**La hase** : on sait freiner le courant, le calculer et protéger une LED. La famille entière devient électronicienne !
{ .v-sk-fr }
</div>

<div class="bulle renard" markdown>
![Le renard perplexe](../assets/mascottes/renard-perplexe.webp)

**Le renard** : au module 3, on regarde la LED de plus près. Je veux comprendre pourquoi ma verte s'allumait en retard !
{ .v-kids }

**Le renard** : au module 3, on regarde la LED de plus près. Je veux comprendre pourquoi ma verte s'allumait en retard. Elle me snobait, j'en suis sûr.
{ .v-friends }

**Le renard** : au module 3, on regarde la LED de plus près. Les enfants veulent savoir pourquoi la verte s'allumait en retard. Moi aussi, mais je fais semblant de savoir.
{ .v-sk-fr }
</div>

[Module 3 : les diodes et les LED →](../module-3/index.md){ .md-button .md-button--primary }

</div>

</div>
