# 1.1 · Allumer une ampoule

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** allumer une ampoule avec une pile, et découvrir la règle la
plus importante de toute l'électronique : **le courant a besoin d'une boucle**.

<div class="parcours" data-fiche="1.1" data-module="1" markdown>

<div class="etape" data-titre="Le défi du jour" markdown>

<div class="bulle renard" markdown>
![Le renard, tout content](../assets/mascottes/renard-content.webp)

**Le renard** : regarde ce que j'ai trouvé dans le tiroir : une pile, une petite ampoule et des fils avec des pinces au bout. On essaie de l'allumer ?
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : d'accord ! Mais je me demande combien de fils il faut. Un seul, ça devrait suffire, non ? L'électricité sort de la pile, elle va dans l'ampoule…
</div>

<div class="quiz hypothese" markdown>
**Et toi, qu'est-ce que tu en penses ? Combien de fils faut-il au minimum ?**

- [ ] Un seul fil :: C'est aussi ce que pense la hase. On va vérifier !
- [ ] Deux fils :: C'est noté. On va vérifier !
- [ ] Trois fils ou plus :: Pourquoi pas ! On va vérifier.
</div>

Pas de mauvaise réponse ici : c'est une **hypothèse**. Les scientifiques en font tout le
temps, puis ils vérifient par l'expérience.

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] 1 pile plate 4,5 V
    - [ ] 1 ampoule 3,5 V ou 4,5 V vissée dans sa douille
    - [ ] 2 ou 3 fils à pinces crocodiles
    - [ ] 1 interrupteur (facultatif)

    Pas de matériel ? Pas grave : chaque expérience a son simulateur.

!!! danger "Sécurité"
    - Ne relie **jamais** directement les deux lamelles de la pile avec un seul fil :
      c'est un **court-circuit**, le fil et la pile chauffent.
    - Si l'ampoule ne s'allume pas, ne force rien : relis les étapes et vérifie chaque
      pince.

<div class="bulle hase" markdown>
![La hase, contente](../assets/mascottes/hase-content.webp)

**La hase** : on lit l'encadré rouge **avant** de commencer. Même le renard, qui a toujours envie de foncer.
</div>

</div>

<div class="etape" data-titre="Premier essai : un seul fil" markdown>

Le renard fait l'expérience. Fais-la avec lui si tu as le matériel.

1. Regarde la pile plate : elle a deux lamelles. La courte est marquée **+**,
   la longue est marquée **−**.
2. Accroche une pince crocodile sur la lamelle **+**, et l'autre bout de ce fil sur
   une des deux vis de la douille.
3. **Observe** : l'ampoule s'allume-t-elle ?

<div class="bulle renard" markdown>
![Le renard, déçu](../assets/mascottes/renard-oups.webp)

**Le renard** : rien. Pas la moindre lueur. Elle est cassée, cette ampoule ?
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-etonnee.webp)

**La hase** : attends. Le fil part du **+**… mais l'autre lamelle, le **−**, ne touche rien du tout. Et la deuxième vis de la douille non plus. Et si on les reliait ?
</div>

4. Prends un deuxième fil. Accroche-le sur la lamelle **−**, et l'autre bout sur la
   deuxième vis de la douille.
5. **Observe** : et maintenant ?

</div>

<div class="etape" data-titre="À toi de jouer" data-defi="circuit-ferme" markdown>

Dans le simulateur, les deux fils sont déjà branchés. Mais il y a un **interrupteur** sur
le chemin, et il est ouvert.

<div class="defi" markdown>
**Défi** : allume l'ampoule.
</div>

<div class="sim" data-sim="circuit"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase, ravie](../assets/mascottes/hase-eureka.webp)

**La hase** : elle brille ! Je m'étais trompée : un fil ne suffit pas. Il faut que le chemin fasse **tout le tour**, de la pile à l'ampoule, et retour à la pile.
</div>

<figure markdown>
![À gauche, un fil est débranché et l'ampoule reste éteinte. À droite, la boucle est complète et l'ampoule brille.](../assets/img/circuit-ouvert-ferme.svg){ .schema width="600" }
<figcaption>Un chemin qui fait tout le tour : de la pile, à l'ampoule, et retour à la pile.</figcaption>
</figure>

</div>

</div>

<div class="etape" data-titre="Et si on coupe ailleurs ?" data-defi="circuit-pince-coupee" markdown>

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : j'ai une idée. Si je décroche la pince **en bas**, très loin de l'ampoule, l'électricité a déjà eu le temps d'arriver en haut. Je parie que l'ampoule reste allumée !
</div>

<div class="quiz hypothese" markdown>
**Et toi, tu paries quoi ?**

- [ ] L'ampoule reste allumée :: Comme le renard. On vérifie ?
- [ ] L'ampoule s'éteint :: Comme la hase, qui n'est pas convaincue. On vérifie ?
- [ ] Elle brille moins fort :: Intéressant ! On vérifie ?
</div>

<div class="defi" markdown>
**Défi** : allume l'ampoule, puis **décroche la pince** sans toucher à l'interrupteur.
</div>

<div class="sim" data-sim="circuit"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard, étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : perdu ! Elle s'est éteinte d'un coup, alors que la pince est tout au bout du circuit.
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : donc si la boucle est coupée **n'importe où**, le courant s'arrête **partout**. Ce n'est pas une file d'attente, c'est une ronde : si quelqu'un lâche la main, toute la ronde s'arrête.
</div>

Avec ton vrai matériel : décroche une seule pince, n'importe laquelle. Que se passe-t-il ?
Raccroche-la.

!!! tip "Bonus : l'interrupteur"
    Si tu as un interrupteur, place-le sur un des deux fils (il faudra alors un
    troisième fil). Appuie dessus : tu ouvres et tu fermes la boucle sans toucher aux
    pinces. C'est exactement ce que fait l'interrupteur de ta chambre !

</div>

</div>

<div class="etape" data-titre="Pourquoi ça marche ?" data-niveau="2" markdown>

L'électricité ne s'allume pas « dans » l'ampoule : elle **circule**. Elle sort de la
pile par une borne, traverse l'ampoule, et **revient** à la pile par l'autre borne.

Ce chemin en boucle s'appelle un **circuit électrique** (comme un circuit de course :
on revient toujours au point de départ).

- Quand la boucle est complète, on dit que le circuit est **fermé** : le courant passe,
  l'ampoule brille.
- Quand la boucle est coupée quelque part, le circuit est **ouvert** : le courant
  s'arrête **partout**, pas seulement à l'endroit de la coupure.

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : attends, je suis perdu avec les mots. Quand j'allume la lumière de ma chambre, j'**ouvre** le circuit, non ? Comme on ouvre un robinet ?
</div>

<div class="quiz" markdown>
**Aide le renard : « allumer la lumière », c'est…**

- [ ] Ouvrir le circuit :: Ce serait logique avec un robinet… mais un circuit ouvert, c'est une boucle coupée : le courant ne passe pas. Réessaie !
- [x] Fermer le circuit :: Exactement. Un interrupteur est un **pont** : allumer, c'est baisser le pont et fermer la boucle. Les mots sont un peu trompeurs, mais c'est comme ça !
</div>

<div class="bulle hase" markdown>
![La hase, contente](../assets/mascottes/hase-content.webp)

**La hase** : et je viens de lire un truc génial : quand une Arduino allume une LED, elle fait **exactement la même chose**. Elle ferme un circuit. Son interrupteur est juste électronique et minuscule.
</div>

</div>

<div class="etape" data-titre="Ce qui se passe dans le fil" data-niveau="3" data-defi="circuit-electrons" markdown>

**Que se passe-t-il dans le fil ?** Un fil de cuivre contient des milliards de
milliards d'**électrons libres**, de minuscules particules chargées négativement qui
peuvent se déplacer d'atome en atome. La pile agit comme une pompe : elle les pousse
d'un côté et les récupère de l'autre.

- Les électrons sortent de la borne **−** et rentrent par la borne **+**.
- Pourtant, par convention, on dit que **le courant va du + vers le −**. Cette
  convention a été choisie au XIX^e^ siècle, avant que l'on découvre les électrons,
  et on l'a gardée. Sur un schéma, la flèche du courant va donc toujours du + au −.

<div class="defi" markdown>
**Défi** : ferme le circuit et coche « Montrer le sens des électrons ». Dans quel sens
tournent-ils ?
</div>

<div class="sim" data-sim="circuit"></div>

<div class="reussite" markdown>
<div class="bulle renard" markdown>
![Le renard, étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : ils tournent à l'envers de la flèche officielle ! Les savants du XIX^e^ siècle ont parié sur le mauvais sens, et on a gardé leur pari.
</div>
</div>

</div>

<div class="etape" data-titre="Le schéma, la vitesse, le court-circuit" data-niveau="3" markdown>

**Le schéma électrique.** Plutôt que de dessiner des pinces et des douilles, les
électroniciens utilisent des **symboles** normalisés. Le même montage, avec
l'interrupteur, se dessine comme ceci :

<figure markdown>
![Schéma électrique : une pile, un interrupteur ouvert et une lampe reliés en boucle.](../assets/img/schema-pile-interrupteur-lampe.svg){ .schema width="420" }
<figcaption>La pile (grand trait = +), l'interrupteur (ici ouvert) et la lampe (cercle avec une croix).</figcaption>
</figure>

**Une surprise de vitesse.** Les électrons eux-mêmes avancent très lentement dans le
fil, de l'ordre d'une fraction de millimètre par seconde. Pourtant l'ampoule s'allume
instantanément. C'est parce que le fil est déjà **plein** d'électrons : quand la pile
pousse à un bout, toute la file se met en mouvement d'un coup, comme des billes dans un
tuyau rempli. La « poussée » se propage presque à la vitesse de la lumière.

<div class="bulle hase" markdown>
![La hase, étonnée](../assets/mascottes/hase-etonnee.webp)

**La hase** : alors c'est pour ça que le pari du renard était perdu : quand on décroche la pince, toute la file de billes s'arrête en même temps.
</div>

**Le court-circuit, expliqué.** Si l'on relie le + et le − avec un fil seul, il n'y a
plus d'ampoule pour « freiner » le courant. Le courant devient très grand, et toute
l'énergie de la pile se transforme en chaleur dans le fil et dans la pile. On verra au
module 2 comment calculer ce courant, sans jamais avoir à le faire en vrai.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : la hase m'a posé une colle. Avec une pile, une ampoule et **un seul** fil, elle dit qu'on peut quand même allumer l'ampoule. Moi, je dis que c'est impossible, on vient de voir qu'il en faut deux !
</div>

<div class="quiz" markdown>
**Qui a raison ?** (Indice : l'ampoule a deux contacts, le culot sur le côté et le petit plot dessous.)

- [ ] Le renard, c'est impossible :: Pas si vite ! Que se passe-t-il si on pose l'ampoule directement **sur** une borne de la pile ?
- [x] La hase, c'est possible :: Oui ! On pose le plot de l'ampoule directement sur une borne de la pile, et le fil relie le culot à l'autre borne. Le « fil manquant », c'est le contact direct. Ce qui compte, c'est la **boucle**, pas le nombre de fils.
</div>

Et deux questions pour finir :

1. Dans ta maison, cite trois objets qui contiennent un interrupteur.
2. Ton circuit est fermé mais l'ampoule ne s'allume pas. Donne deux raisons possibles.

??? question "Réponses"
    1. Par exemple : la lampe de chevet, la télécommande (chaque bouton est un petit
       interrupteur), la lampe de poche, le grille-pain, la sonnette…
    2. La pile est vide, l'ampoule est grillée (filament cassé), une pince touche mal,
       l'ampoule est mal vissée, ou un fil est cassé à l'intérieur de sa gaine.

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !** Tous les trois, vous avez découvert la règle n° 1 de l'électronique :
**le courant a besoin d'une boucle fermée**.

<div class="bulle renard" markdown>
![Le renard, content](../assets/mascottes/renard-content.webp)

**Le renard** : maintenant, je me demande pourquoi l'ampoule brillait si fort avec la grosse pile… On essaie avec une petite ?
</div>

[Fiche suivante : 1.2 · Tension et courant →](tension-courant.md){ .md-button .md-button--primary }

</div>

</div>
