# 7.1 · Deux boutons, deux idées

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** brancher deux boutons de deux façons différentes, et
découvrir que chacune « pense » à sa manière : c'est la naissance des portes **ET** et
**OU**.

<div class="parcours" data-fiche="7.1" data-module="7" markdown>

<div class="etape" data-titre="Le coffre à deux clés" markdown>

<div class="bulle renard" markdown>
![Le renard perplexe](../assets/mascottes/renard-perplexe.webp)

**Le renard** : dans les films, il y a des coffres qui ne s'ouvrent qu'avec **deux** clés tournées en même temps. Et des portes de maison qu'on ouvre avec **n'importe laquelle** des clés de la famille. C'est de l'électronique, ça ?
{ .v-kids }

**Le renard** : dans les films de casse, il y a toujours un coffre qui ne s'ouvre qu'avec **deux** clés tournées en même temps. Alors que chez moi, **n'importe quelle** clé de la famille ouvre la porte. Ou n'importe quelle fenêtre mal fermée, mais c'est une autre histoire.
{ .v-friends }
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : on peut faire pareil avec deux boutons et une LED. Il y a deux façons de les brancher : **l'un après l'autre** sur le fil, ou **côte à côte**.
</div>

<div class="quiz hypothese" markdown>
**Avec les deux boutons l'un après l'autre (en série), pour allumer la LED, il faut appuyer sur…**

- [ ] N'importe lequel des deux :: C'est le pari du renard. On teste !
- [ ] Les deux en même temps :: On teste !
- [ ] Aucun, elle est allumée tant qu'on n'appuie pas :: On teste !
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Deux **boutons-poussoirs** pour plaque d'essai
    - [ ] Une LED rouge et une résistance de **470 Ω** (jaune, violet, marron)
    - [ ] La pile plate 4,5 V, la plaque d'essai, des fils

!!! danger "Sécurité"
    - La LED garde **toujours** sa résistance de 470 Ω, quel que soit le montage.
    - Un bouton-poussoir de plaque d'essai a 4 pattes : elles sont reliées **deux par
      deux**. Le bouton relie les deux paires quand on appuie. Plante-le à cheval sur la
      rainure du milieu de la plaque.

</div>

<div class="etape" data-titre="Montage 1 : les boutons en série" markdown>

1. Relie le **+** de la pile à une patte du bouton **A**.
2. Relie l'autre côté du bouton A à une patte du bouton **B**.
3. Relie l'autre côté du bouton B à la résistance de 470 Ω, puis à la patte longue de
   la LED. La patte courte de la LED va au **−** de la pile.
4. **Observe** : appuie sur A seul, puis sur B seul, puis sur les deux.

</div>

<div class="etape" data-titre="À toi de remplir la table" data-defi="il-et" markdown>

<div class="defi" markdown>
**Défi** : dans le simulateur, en série, essaie les **quatre** combinaisons (aucun
bouton, A seul, B seul, les deux) et remplis toute la table.
</div>

<div class="sim" data-sim="inter-logique"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : perdu ! Avec un seul bouton, rien. Il faut appuyer sur A **ET** sur B. Le courant doit traverser les deux, l'un après l'autre : si un seul est ouvert, tout le chemin est coupé.
{ .v-kids }

**Le renard** : bon… évidemment que j'avais perdu. Il faut A **ET** B. Le courant traverse les deux, l'un après l'autre : un seul ouvert, et tout est coupé. C'est le coffre à deux clés.
{ .v-friends }
</div>

<div class="bulle hase" markdown>
![La hase eurêka](../assets/mascottes/hase-eureka.webp)

**La hase** : regarde la table : un seul **1** en sortie, tout en bas, quand A = 1 **et** B = 1. On vient de fabriquer une **porte ET** !
</div>

</div>

</div>

<div class="etape" data-titre="Montage 2 : les boutons côte à côte" markdown>

<div class="bulle hase" markdown>
![La hase avec son matériel](../assets/mascottes/hase-materiel.webp)

**La hase** : maintenant, on branche les deux boutons **côte à côte** (en parallèle), comme au module 2 avec les résistances.
</div>

1. Relie le **+** de la pile à une patte du bouton **A** **et** à une patte du bouton
   **B**.
2. Relie l'autre côté de A **et** l'autre côté de B à la résistance de 470 Ω.
3. La résistance va à la patte longue de la LED, la patte courte au **−**.
4. **Observe** : A seul, B seul, les deux.

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : je parie qu'avec les deux boutons appuyés, la LED brille **deux fois plus fort**. Deux chemins, deux fois plus de lumière !
</div>

</div>

<div class="etape" data-titre="La deuxième table" data-defi="il-ou" markdown>

<div class="defi" markdown>
**Défi** : passe le simulateur en « côte à côte » et remplis la nouvelle table.
</div>

<div class="sim" data-sim="inter-logique"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard oups](../assets/mascottes/renard-oups.webp)

**Le renard** : A suffit, B suffit… mais avec les deux, la LED ne brille pas plus fort. Encore un pari perdu ! C'est la résistance qui fixe le courant, pas le nombre de chemins.
{ .v-kids }

**Le renard** : A suffit, B suffit… et avec les deux, pas plus de lumière. Deux paris perdus dans la même fiche, c'est un record. C'est la résistance de 470 Ω qui fixe le courant, pas le nombre de chemins.
{ .v-friends }
</div>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : il suffit de A **OU** de B (ou des deux) pour allumer la LED : c'est une **porte OU**. Trois **1** dans la table, un seul **0**, tout en haut.
</div>

</div>

</div>

<div class="etape" data-titre="Les deux idées du jour" data-niveau="2" markdown>

On vient de voir que des boutons peuvent **prendre une décision**. On écrit 1 pour
« appuyé » (ou « allumée ») et 0 pour « relâché » (ou « éteinte »), comme les niveaux
logiques du module 6.

| A | B | **A ET B** (série) | **A OU B** (parallèle) |
|:-:|:-:|:-:|:-:|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | **1** | 1 |

Ce petit tableau s'appelle une **table de vérité**. Il donne la sortie pour **toutes**
les combinaisons d'entrées. Avec deux entrées, il y en a quatre ; avec trois, huit.

- **ET** : la sortie vaut 1 seulement si **toutes** les entrées valent 1. C'est le coffre
  à deux clés, ou la machine à laver qui ne démarre que si la porte est fermée **et**
  qu'on a appuyé sur « marche ».
- **OU** : la sortie vaut 1 si **au moins une** entrée vaut 1. C'est la sonnette qu'on
  peut actionner depuis la porte de devant **ou** celle de derrière.

<div class="bulle hase" markdown>
![La hase avec son carnet](../assets/mascottes/hase-carnet.webp)

**La hase** : le problème, c'est que nos boutons, il faut les appuyer avec le doigt. Pour qu'une puce prenne des décisions **toute seule**, il faudra remplacer les doigts par… des transistors. C'est la fiche suivante !
</div>

</div>

<div class="etape" data-titre="L'algèbre de Boole" data-niveau="3" markdown>

**Un peu d'histoire.** En 1847, le mathématicien anglais **George Boole** a inventé une
algèbre où les variables ne valent que **vrai** ou **faux**. En 1937, l'Américain
**Claude Shannon** a montré, dans son mémoire de fin d'études, que cette algèbre décrit
exactement les circuits à interrupteurs : série = ET, parallèle = OU. Tous les
ordinateurs reposent sur cette idée.

**Les notations.** On écrit souvent \(A \cdot B\) (ou \(A \land B\)) pour A ET B, et
\(A + B\) (ou \(A \lor B\)) pour A OU B. Attention : ici, \(1 + 1 = 1\) ! Le « + » de
Boole veut dire « au moins un », pas « additionner ».

**Quelques règles**, qu'on peut vérifier avec la table :

- \(A \cdot 1 = A\) et \(A \cdot 0 = 0\) : un ET avec un 0, c'est toujours 0 ;
- \(A + 0 = A\) et \(A + 1 = 1\) : un OU avec un 1, c'est toujours 1 ;
- \(A \cdot B = B \cdot A\) : l'ordre des boutons en série ne change rien.

**Combien de lignes ?** Avec \(n\) entrées, la table de vérité a \(2^n\) lignes : 2, 4,
8, 16… C'est la même raison qui fait qu'avec 8 bits on compte de 0 à 255 (\(2^8 = 256\)
valeurs). On s'en resservira au module 8.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Une alarme doit sonner si la porte OU la fenêtre s'ouvre. Comment brancher les deux capteurs ?**

- [x] Côte à côte (en parallèle) :: Il suffit qu'un seul des deux contacts se ferme pour déclencher l'alarme : c'est un OU.
- [ ] L'un après l'autre (en série) :: En série, il faudrait que la porte ET la fenêtre s'ouvrent en même temps : le voleur passerait par la fenêtre sans rien déclencher.
</div>

<div class="quiz" markdown>
**Dans la table de vérité d'une porte ET à deux entrées, combien de fois la sortie vaut-elle 1 ?**

- [x] Une seule fois :: Seulement quand A = 1 et B = 1.
- [ ] Trois fois :: Ça, c'est la porte OU. La porte ET ne donne 1 que pour A = 1 et B = 1.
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

**Le renard** : des boutons qui décident, c'est bien. Mais je n'ai pas envie d'appuyer moi-même un milliard de fois par seconde dans la Pico. Il faut que l'électricité appuie toute seule !
</div>

[Suite : 7.2 · Des portes en transistors →](portes-transistors.md){ .md-button .md-button--primary }

</div>

</div>
