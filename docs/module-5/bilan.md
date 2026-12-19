# Bilan du module 5

<div class="duo-scene" markdown>
![Le renard et la hase se tapent dans la main](../assets/mascottes/duo-tope.webp)
</div>

Bravo ! Tu maîtrises la brique de base de toute l'électronique moderne. Avec un
transistor, un petit courant commande un gros : c'est ce qui permet à un
microcontrôleur de piloter le monde réel.

<div class="parcours" data-fiche="5.bilan" data-module="5" data-badge="Chefs d'orchestre du transistor" markdown>

<div class="etape" data-titre="Ce qu'on a découvert ensemble" markdown>

<div class="bulle hase" markdown>
![La hase prend des notes](../assets/mascottes/hase-carnet.webp)

**La hase** : on relit nos notes sur le transistor avant le quiz ?
{ .v-kids }

**La hase** : on relit nos notes sur le transistor avant le quiz. Le renard a promis de ne pas commenter chaque ligne. On verra.
{ .v-friends }

**La hase** : on relit nos notes sur le transistor avant le quiz ? Je les ai mises au propre pour les enfants.
{ .v-sk-fr }
</div>

- Un transistor NPN a trois pattes : **base**, **collecteur**, **émetteur**. L'ordre
  dépend du modèle !
- Un petit courant dans la **base** laisse passer un courant bien plus grand entre le
  **collecteur** et l'**émetteur** : c'est un **interrupteur commandé**.
- Le **gain** \(\beta\) (100 à 800) multiplie le courant de base, jusqu'à la
  **saturation**, où le transistor est ouvert en grand.
- La base se branche **toujours** à travers une résistance.
- Une **photorésistance** dans un pont diviseur peut commander un transistor : la
  veilleuse automatique.
- Deux transistors et deux condensateurs croisés forment un **multivibrateur** :
  un clignotant sans programme, de période \(T \approx 1{,}4\,RC\).

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : moi je retiens qu'un tout petit courant peut en commander un gros. Même mon doigt peut allumer une LED !
{ .v-kids }

**Le renard** : moi je retiens qu'un tout petit courant peut en commander un gros. Un peu comme une petite remarque de la hase qui me fait changer d'avis.
{ .v-friends }

**Le renard** : moi je retiens qu'un tout petit courant peut en commander un gros. Même le doigt d'un enfant peut allumer une LED !
{ .v-sk-fr }
</div>

</div>

<div class="etape" data-titre="Le quiz, première manche" markdown>

<div class="quiz" markdown>
**1. Par quelle patte arrive le petit courant de commande ?**

- [x] La base :: C'est le bouton magique du transistor.
- [ ] Le collecteur :: Le collecteur est sur le chemin de la LED. La commande arrive par la base.
- [ ] L'émetteur :: L'émetteur va au −. La commande arrive par la base.
</div>

<div class="quiz" markdown>
**2. Pourquoi faut-il une résistance sur la base ?**

- [x] Sinon le courant de base ne serait pas limité et le transistor grillerait :: La base se comporte comme une diode : il lui faut une résistance, comme une LED.
- [ ] Pour que la LED brille plus :: Elle protège le transistor : sans elle, le courant de base ne serait pas limité.
</div>

<div class="quiz" markdown>
**3. Un transistor de gain 200 reçoit 0,05 mA dans sa base. Quel courant maximal peut-il laisser passer ?**

- [x] 10 mA :: 200 × 0,05 = 10 mA.
- [ ] 200 mA :: 200 × 0,05 mA = 10 mA.
- [ ] 0,25 mA :: On multiplie : 200 × 0,05 = 10 mA.
</div>

</div>

<div class="etape" data-titre="Le quiz, deuxième manche" markdown>

<div class="quiz" markdown>
**4. Dans le noir, la résistance d'une photorésistance…**

- [x] Augmente :: Elle peut monter jusqu'à 1 MΩ environ.
- [ ] Diminue :: C'est l'inverse : elle augmente dans le noir.
</div>

<div class="quiz" markdown>
**5. Dans le multivibrateur, quels composants fixent le rythme ?**

- [x] Les résistances de base et les condensateurs :: Le rythme dépend de R × C (T ≈ 1,4 RC).
- [ ] Les LED :: Les LED ne font qu'afficher : le rythme vient de R × C.
</div>

<div class="quiz" markdown>
**6. Pourquoi le multivibrateur est-il alimenté en 4,5 V et pas en 9 V ?**

- [x] Pour ne pas dépasser ce que supporte la base en inverse :: Environ 6 V : à 9 V, on risquerait d'abîmer les transistors. On n'abîme rien !
- [ ] Parce que les LED ne supportent pas 9 V :: Avec la bonne résistance, une LED supporte 9 V. Ici, c'est la base des transistors qu'on protège.
</div>

</div>

<div class="etape" data-titre="Mini-projet : la minuterie qui coupe net" markdown>

!!! decouvre "Le défi"
    Au module 4, la veilleuse faiblissait doucement. Fabrique une veilleuse qui reste
    **bien allumée**, puis s'éteint **d'un coup**.

**Matériel** : un BC547, un condensateur de 1000 µF, un bouton poussoir, des
résistances de 100 Ω, 47 kΩ et 470 Ω, une LED.

1. Monte la LED et sa résistance de 470 Ω sur le collecteur du transistor (fiche 5.1).
2. Relie le **+** du condensateur à la base **à travers la résistance de 47 kΩ**. Le
   − du condensateur va au − de la pile.
3. Comme au module 4, charge le condensateur avec le bouton et la résistance de 100 Ω.
4. Appuie, lâche, chronomètre !

**Ce qui se passe** : tant que le condensateur pousse assez pour donner un petit
courant de base, le transistor reste saturé et la LED brille à fond. Quand le
condensateur descend sous environ 0,7 V + un peu, le transistor se ferme
rapidement. Le condensateur se vide 50 fois plus lentement qu'au module 4, car il ne
fournit que le petit courant de base !

??? tip "Pour aller plus loin"
    Remplace le BC547 par deux transistors en **Darlington** (l'émetteur du premier
    sur la base du second) : le gain est multiplié, le condensateur se vide encore
    plus lentement, et l'extinction est encore plus nette.

<div class="bulle renard" markdown>
![Le renard chronomètre](../assets/mascottes/renard-chrono.webp)

**Le renard** : ma minuterie coupe net au bout de 20 secondes, pas tout doucement comme la veilleuse du module 4 !
</div>

<div class="bulle hase" markdown>
![La hase ravi](../assets/mascottes/hase-eureka.webp)

**La hase** : c'est le transistor : tant que le condensateur pousse assez sur la base, il reste ouvert en grand. Puis il se ferme d'un coup.
</div>

</div>

<div class="etape fin" data-titre="Module 5 réussi !" markdown>

<div class="badge-gagne" markdown>
![Le renard et la hase](../assets/mascottes/duo-atelier.webp)
Badge « Chefs d'orchestre du transistor »
</div>

<span class="quiz-score" hidden></span>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : le transistor, c'est l'interrupteur commandé. Avec lui, on a fabriqué une veilleuse automatique et un clignotant.
{ .v-kids }

**La hase** : le transistor, c'est l'interrupteur commandé. Avec lui, on a fabriqué une veilleuse automatique et un clignotant. Sans rien griller cette fois. Ou presque.
{ .v-friends }

**La hase** : le transistor, c'est l'interrupteur commandé. Avec lui, on a fabriqué une veilleuse automatique et un clignotant. Les enfants en ont mis un dans leur cabane.
{ .v-sk-fr }
</div>

<div class="bulle renard" markdown>
![Le renard tient la carte](../assets/mascottes/renard-carte.webp)

**Le renard** : au module 6, on rencontre enfin l'Arduino et la Pico. Et je parie qu'il y a des transistors dedans !
{ .v-kids }

**Le renard** : au module 6, on rencontre enfin l'Arduino et la Pico. Je parie qu'il y a des transistors dedans. La hase, ne dis rien, laisse-moi gagner un pari.
{ .v-friends }

**Le renard** : au module 6, on rencontre enfin l'Arduino et la Pico. Les enfants parient qu'il y a des transistors dedans. Moi aussi, pour une fois on est d'accord.
{ .v-sk-fr }
</div>

[Module 6 : vers le microcontrôleur →](../module-6/index.md){ .md-button .md-button--primary }

</div>

</div>
