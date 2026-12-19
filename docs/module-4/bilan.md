# Bilan du module 4

<div class="duo-scene" markdown>
![Le renard et la hase se tapent dans la main](../assets/mascottes/duo-tope.webp)
</div>

Bravo ! Grâce au condensateur, le **temps** est entré dans tes circuits : une LED qui
s'éteint doucement, une charge qu'on peut chronométrer, et le principe de tous les
clignotants.

<div class="parcours" data-fiche="4.bilan" data-module="4" data-badge="Gardiens du réservoir" markdown>

<div class="etape" data-titre="Ce qu'on a découvert ensemble" markdown>

<div class="bulle hase" markdown>
![La hase prend des notes](../assets/mascottes/hase-carnet.webp)

**La hase** : on relit nos notes sur le condensateur avant le quiz ?
{ .v-kids }

**La hase** : on relit nos notes sur le condensateur avant le quiz. C'est court, renard, promis.
{ .v-friends }

**La hase** : on relit nos notes sur le condensateur avant le quiz ? Les enfants ont fait des dessins dans les marges, ça compte aussi.
{ .v-sk-fr }
</div>

- Un **condensateur** est un réservoir d'électricité. Sa **capacité** se mesure en
  farads, en pratique en **microfarads** (µF).
- Un condensateur **chimique** a un sens : **patte longue = +**. On respecte aussi
  sa **tension maximale**.
- Il se **charge vite au début**, puis de plus en plus lentement. Il se décharge de
  la même façon.
- La **constante de temps** \(\tau = R \times C\) (en secondes) règle la vitesse :
  63 % de la charge après 1 τ, presque tout après 5 τ.
- Un **clignotant** : un condensateur qui se remplit (RC), et un interrupteur
  automatique qui le vide quand il est plein.

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : moi je retiens qu'il ne faut pas parier contre les courbes. Elles ont toujours raison !
{ .v-kids }

**Le renard** : moi je retiens qu'il ne faut pas parier contre les courbes. Elles ont toujours raison. Comme la hase, mais en plus poli.
{ .v-friends }

**Le renard** : moi je retiens qu'il ne faut pas parier contre les courbes. Elles ont toujours raison, comme les enfants quand ils me corrigent.
{ .v-sk-fr }
</div>

</div>

<div class="etape" data-titre="Le quiz, première manche" markdown>

<div class="quiz" markdown>
**1. Que veut dire « 1000 µF 16 V » ?**

- [x] 1000 microfarads, 16 V au maximum :: La capacité, puis la tension maximale.
- [ ] Il fournit 16 V pendant 1000 secondes :: Ce n'est pas une pile : c'est sa capacité et sa tension maximale.
</div>

<div class="quiz" markdown>
**2. On peut brancher un condensateur chimique dans n'importe quel sens.**

- [ ] Vrai :: Il a un sens : patte longue au +, sinon il peut chauffer et s'abîmer.
- [x] Faux :: Patte longue au +, sinon il peut chauffer et se détériorer.
</div>

<div class="quiz" markdown>
**3. Pourquoi la LED de la veilleuse faiblit-elle au lieu de s'éteindre d'un coup ?**

- [x] Le condensateur se vide progressivement :: Il pousse de moins en moins fort, donc le courant dans la LED baisse peu à peu.
- [ ] La LED refroidit :: C'est la tension du condensateur qui baisse peu à peu.
</div>

</div>

<div class="etape" data-titre="Le quiz, deuxième manche" markdown>

<div class="quiz" markdown>
**4. Combien vaut τ pour 10 kΩ et 100 µF ?**

- [x] 1 seconde :: 10 000 × 0,0001 = 1 s.
- [ ] 1 000 secondes :: 100 µF = 0,0001 F : 10 000 × 0,0001 = 1 s.
</div>

<div class="quiz" markdown>
**5. Combien de τ faut-il pour qu'un condensateur soit presque plein ?**

- [ ] 1 τ :: Après 1 τ, il n'est qu'à 63 %.
- [x] Environ 5 τ :: Après 5 τ, il est plein à plus de 99 %.
- [ ] 100 τ :: Pas besoin d'attendre si longtemps : 5 τ suffisent.
</div>

<div class="quiz" markdown>
**6. Quel composant manque pour fabriquer un clignotant soi-même ?**

- [x] Un interrupteur commandé par l'électricité :: C'est le transistor, au module 5.
- [ ] Une pile plus forte :: Il faut un interrupteur que l'électricité peut commander : le transistor.
</div>

</div>

<div class="etape" data-titre="Mini-projet : la veilleuse à minuterie" markdown>

!!! decouvre "Le défi"
    Fabrique une veilleuse qui reste allumée **au moins 10 secondes** après un appui
    sur le bouton.

**Matériel** : le montage de la fiche 4.2, deux condensateurs de 1000 µF, des
résistances de 1 kΩ et 2,2 kΩ.

1. Pars de la veilleuse de la fiche 4.2 (1000 µF, LED + 1 kΩ). Chronomètre.
2. Ajoute le deuxième condensateur de 1000 µF **en parallèle** du premier (patte
   longue avec patte longue). Les capacités s'additionnent : 2000 µF. Chronomètre.
3. Essaie la résistance de 2,2 kΩ pour la LED. Elle brille moins fort, mais combien
   de temps dure-t-elle ?
4. Trouve le meilleur compromis entre lumière et durée.

??? tip "Pour aller plus loin"
    La veilleuse « pure RC » a un défaut : la LED faiblit tout le temps. Une vraie
    minuterie garde la LED **bien allumée**, puis l'éteint d'un coup. Pour ça, il faut
    qu'un petit courant (celui du condensateur) commande un plus gros courant (celui
    de la LED)… avec un transistor. Rendez-vous au module 5 !

<div class="bulle renard" markdown>
![Le renard chronomètre](../assets/mascottes/renard-chrono.webp)

**Le renard** : ma veilleuse tient 40 secondes ! Avec deux condensateurs en parallèle, je parie qu'elle tiendra le double.
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : deux réservoirs côte à côte, c'est un réservoir deux fois plus grand. Logique ! On chronomètre ?
</div>

</div>

<div class="etape fin" data-titre="Module 4 réussi !" markdown>

<div class="badge-gagne" markdown>
![Le renard et la hase](../assets/mascottes/renard-chrono.webp)
Badge « Gardiens du réservoir »
</div>

<span class="quiz-score" hidden></span>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : on sait garder l'électricité, la vider doucement, et prévoir combien de temps ça dure.
{ .v-kids }

**La hase** : on sait garder l'électricité, la vider doucement, et prévoir combien de temps ça dure. Plus que ce que le renard sait faire avec son téléphone.
{ .v-friends }

**La hase** : on sait garder l'électricité, la vider doucement, et prévoir combien de temps ça dure. Utile pour la veilleuse des enfants !
{ .v-sk-fr }
</div>

<div class="bulle renard" markdown>
![Le renard perplexe](../assets/mascottes/renard-perplexe.webp)

**Le renard** : au module 5, un interrupteur qu'on commande avec l'électricité. Je me demande à quoi ça ressemble…
{ .v-kids }

**Le renard** : au module 5, un interrupteur qu'on commande avec l'électricité. Un interrupteur qui obéit, enfin quelqu'un qui m'écoute.
{ .v-friends }

**Le renard** : au module 5, un interrupteur qu'on commande avec l'électricité. La hase dit qu'elle connaît. Je vérifierai.
{ .v-sk-fr }
</div>

[Module 5 : le transistor →](../module-5/index.md){ .md-button .md-button--primary }

</div>

</div>
