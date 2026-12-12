# 1.1 · Allumer une ampoule

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** allumer une ampoule avec une pile, et découvrir la règle la
plus importante de toute l'électronique : **le courant a besoin d'une boucle**.

!!! materiel "Matériel"
    - [ ] 1 pile plate 4,5 V
    - [ ] 1 ampoule 3,5 V ou 4,5 V vissée dans sa douille
    - [ ] 2 ou 3 fils à pinces crocodiles
    - [ ] 1 interrupteur (facultatif)

!!! danger "Sécurité"
    - Ne relie **jamais** directement les deux lamelles de la pile avec un seul fil :
      c'est un **court-circuit**, le fil et la pile chauffent.
    - Si l'ampoule ne s'allume pas, ne force rien : relis les étapes et vérifie chaque
      pince.

## Je découvre

!!! decouvre "Je découvre · dès 8 ans"
    Le défi : faire briller l'ampoule. Tu as une pile, une ampoule et des fils.
    Combien de fils faut-il au minimum ?

1. Regarde ta pile plate : elle a deux lamelles. La courte est marquée **+**,
   la longue est marquée **−**.
2. Accroche une pince crocodile sur la lamelle **+**, et l'autre bout de ce fil sur
   une des deux vis de la douille.
3. **Observe** : l'ampoule s'allume-t-elle ?
4. Prends un deuxième fil. Accroche-le sur la lamelle **−**, et l'autre bout sur la
   deuxième vis de la douille.
5. **Observe** : et maintenant ?
6. Décroche une seule pince, n'importe laquelle. Que se passe-t-il ? Raccroche-la.

<figure markdown>
![À gauche, un fil est débranché et l'ampoule reste éteinte. À droite, la boucle est complète et l'ampoule brille.](../assets/img/circuit-ouvert-ferme.svg){ .schema width="600" }
<figcaption>Il faut que le chemin fasse tout le tour : de la pile, à l'ampoule, et retour à la pile.</figcaption>
</figure>

!!! tip "Pas de matériel sous la main ?"
    Fais l'expérience dans le simulateur ci-dessous. Et si tu as le matériel, fais-la aussi en vrai : c'est encore mieux !

<div class="sim" data-sim="circuit"></div>

!!! tip "Bonus : l'interrupteur"
    Si tu as un interrupteur, place-le sur un des deux fils (il faudra alors un
    troisième fil). Appuie dessus : tu ouvres et tu fermes la boucle sans toucher aux
    pinces. C'est exactement ce que fait l'interrupteur de ta chambre !

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
    L'électricité ne s'allume pas « dans » l'ampoule : elle **circule**. Elle sort de la
    pile par une borne, traverse l'ampoule, et **revient** à la pile par l'autre borne.

Ce chemin en boucle s'appelle un **circuit électrique** (comme un circuit de course :
on revient toujours au point de départ).

- Quand la boucle est complète, on dit que le circuit est **fermé** : le courant passe,
  l'ampoule brille.
- Quand la boucle est coupée quelque part, le circuit est **ouvert** : le courant
  s'arrête **partout**, pas seulement à l'endroit de la coupure.

C'est pour ça qu'un seul fil ne suffit pas : l'électricité a besoin d'un aller **et**
d'un retour.

!!! question "Et l'interrupteur, alors ?"
    Un interrupteur n'est rien d'autre qu'un **pont qu'on lève et qu'on baisse**.
    « Allumer la lumière », c'est **fermer** le circuit. « Éteindre », c'est
    l'**ouvrir**. Les mots sont un peu trompeurs, mais c'est comme ça !

Garde bien ça en tête : quand une Arduino allume une LED, elle fait exactement la même
chose. Elle ferme un circuit. Simplement, son interrupteur est électronique et
minuscule.

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    Le schéma électrique, et ce qui se passe vraiment dans les fils.

**Le schéma électrique.** Plutôt que de dessiner des pinces et des douilles, les
électroniciens utilisent des **symboles** normalisés. Le même montage, avec
l'interrupteur, se dessine comme ceci :

<figure markdown>
![Schéma électrique : une pile, un interrupteur ouvert et une lampe reliés en boucle.](../assets/img/schema-pile-interrupteur-lampe.svg){ .schema width="420" }
<figcaption>La pile (grand trait = +), l'interrupteur (ici ouvert) et la lampe (cercle avec une croix).</figcaption>
</figure>

**Que se passe-t-il dans le fil ?** Un fil de cuivre contient des milliards de
milliards d'**électrons libres**, de minuscules particules chargées négativement qui
peuvent se déplacer d'atome en atome. La pile agit comme une pompe : elle les pousse
d'un côté et les récupère de l'autre.

- Les électrons sortent de la borne **−** et rentrent par la borne **+**.
- Pourtant, par convention, on dit que **le courant va du + vers le −**. Cette
  convention a été choisie au XIX^e^ siècle, avant que l'on découvre les électrons,
  et on l'a gardée. Sur un schéma, la flèche du courant va donc toujours du + au −.

**Une surprise de vitesse.** Les électrons eux-mêmes avancent très lentement dans le
fil, de l'ordre d'une fraction de millimètre par seconde. Pourtant l'ampoule s'allume
instantanément. C'est parce que le fil est déjà **plein** d'électrons : quand la pile
pousse à un bout, toute la file se met en mouvement d'un coup, comme des billes dans un
tuyau rempli. La « poussée » se propage presque à la vitesse de la lumière.

**Le court-circuit, expliqué.** Si l'on relie le + et le − avec un fil seul, il n'y a
plus d'ampoule pour « freiner » le courant. Le courant devient très grand, et toute
l'énergie de la pile se transforme en chaleur dans le fil et dans la pile. On verra au
module 2 comment calculer ce courant, sans jamais avoir à le faire en vrai.

## Défi

1. Avec une pile, une ampoule et **un seul** fil, est-il possible d'allumer l'ampoule ?
   (Indice : la pile a deux bornes, et l'ampoule a deux contacts : le culot et le
   plot du dessous.)
2. Dans ta maison, cite trois objets qui contiennent un interrupteur.
3. Ton circuit est fermé mais l'ampoule ne s'allume pas. Donne deux raisons possibles.

??? question "Réponses"
    1. **Oui !** Si l'on pose le plot du dessous de l'ampoule directement sur une borne
       de la pile, et qu'on relie le culot à l'autre borne avec le fil, la boucle est
       complète. Le « fil manquant », c'est le contact direct. Ce qui compte, c'est la
       boucle, pas le nombre de fils.
    2. Par exemple : la lampe de chevet, la télécommande (chaque bouton est un petit
       interrupteur), la lampe de poche, le grille-pain, la sonnette…
    3. La pile est vide, l'ampoule est grillée (filament cassé), une pince touche mal,
       l'ampoule est mal vissée, ou un fil est cassé à l'intérieur de sa gaine.

---

**Fiche suivante** : [1.2 · Tension et courant](tension-courant.md)
