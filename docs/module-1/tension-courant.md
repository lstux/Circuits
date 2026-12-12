# 1.2 · Tension et courant

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** découvrir les deux grandeurs qui décrivent l'électricité :
la **tension** (qui pousse) et le **courant** (qui circule).

!!! materiel "Matériel"
    - [ ] Le circuit de la fiche 1.1 (pile 4,5 V, ampoule, fils)
    - [ ] 1 pile AA de 1,5 V et 2 fils de plus
    - [ ] Facultatif : un boîtier pour 2 piles AA (3 V)

!!! danger "Sécurité"
    - On reste sur des piles de **4,5 V maximum** avec l'ampoule de 3,5 V ou 4,5 V.
      Ne branche pas cette ampoule sur une pile de 9 V : elle grillerait. On ne casse rien
      exprès !
    - Toujours pas de court-circuit : il y a toujours l'ampoule dans la boucle.

## Je découvre

!!! decouvre "Je découvre · dès 8 ans"
    Est-ce que toutes les piles allument l'ampoule de la même façon ?

1. Refais le circuit de la fiche 1.1 avec la **pile plate 4,5 V**. Regarde bien
   comme l'ampoule brille.
2. Débranche, et refais le même circuit avec la **pile AA de 1,5 V**. Pour l'accrocher,
   pince un fil sur le petit bouton (le **+**) et l'autre sur le fond plat (le **−**).
3. **Observe** : l'ampoule brille-t-elle autant ? Plus ? Moins ? Pas du tout ?
4. Si tu as un boîtier pour 2 piles AA (3 V), essaie aussi.
5. Lis ce qui est écrit sur chaque pile. Tu trouveras un nombre suivi de la lettre
   **V**. Note-les dans un tableau :

| Pile | Nombre écrit | L'ampoule… |
|---|---|---|
| Pile AA | … V | … |
| 2 piles AA | … V | … |
| Pile plate | … V | … |

!!! tip "Pas de matériel sous la main ?"
    Essaie toutes les piles dans le simulateur, et regarde aussi la pompe à eau à côté : on en parle juste après.

<div class="sim" data-sim="eau"></div>

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
    Le nombre écrit sur la pile, c'est sa **tension**, mesurée en **volts** (V).
    Plus la tension est grande, plus la pile **pousse fort** l'électricité dans le
    circuit.

Pour se représenter tout ça, imagine que **l'électricité est de l'eau** qui circule dans
des tuyaux fermés en boucle :

<figure markdown>
![À gauche une pompe fait tourner de l'eau dans une boucle de tuyaux et un moulin. À droite, une pile fait circuler le courant dans une boucle de fils et une ampoule.](../assets/img/analogie-eau.svg){ .schema width="600" }
<figcaption>La pile est une pompe, les fils sont des tuyaux, l'ampoule est un moulin que l'eau fait tourner.</figcaption>
</figure>

| Dans l'eau | En électricité | Unité |
|---|---|---|
| La pompe | La pile | |
| La **force** de la pompe (la pression) | La **tension** | volt (V) |
| La **quantité d'eau** qui passe chaque seconde (le débit) | Le **courant** (ou intensité) | ampère (A) |
| Le moulin qui tourne | L'ampoule qui brille | |
| Un robinet | Un interrupteur | |

Avec la pile plate de 4,5 V, la « pompe » pousse fort : beaucoup de courant passe, et
l'ampoule brille bien. Avec la pile AA de 1,5 V, la pompe pousse trois fois moins fort :
moins de courant passe, et l'ampoule brille à peine (ou pas du tout, selon l'ampoule).

!!! question "Et quand le circuit est ouvert ?"
    La pompe pousse toujours (la tension est là), mais le tuyau est coupé : **l'eau ne
    circule pas**. Une pile posée sur la table a une tension, mais aucun courant ne
    passe. C'est pour ça qu'elle ne s'use presque pas.

**Retiens bien la différence** :

- la **tension** (V), c'est la **poussée**. Elle existe même quand rien ne circule ;
- le **courant** (A), c'est **ce qui circule**. Il n'existe que si le circuit est fermé.

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    Les ordres de grandeur, et la puissance.

**Quelques tensions de la vie courante :**

| Source | Tension |
|---|---|
| Pile AA, AAA, LR6… | 1,5 V |
| Accu rechargeable NiMH AA | 1,2 V |
| Pile plate | 4,5 V |
| Port USB, Arduino Uno | 5 V |
| Raspberry Pi Pico (ses broches) | 3,3 V |
| Pile carrée | 9 V |
| Batterie de voiture | 12 V |
| Prise de courant | **230 V : danger de mort** |

Note que l'Arduino et la Pico, qu'on retrouvera au module 6, fonctionnent avec des
tensions du même ordre que nos piles.

**Les courants sont souvent petits.** L'ampère est une grosse unité pour
l'électronique. On utilise souvent le **milliampère** (mA) : 1 A = 1 000 mA. Une petite
ampoule de lampe de poche consomme quelques centaines de mA, une LED autour de 10 à
20 mA, et une broche d'Arduino ne peut pas fournir beaucoup plus de 20 mA sans souffrir
(on en reparlera au module 6).

**Tension = différence.** Une tension se mesure toujours **entre deux points** (comme
une différence de hauteur entre deux étages). Dire « la pile fait 4,5 V » signifie : il
y a 4,5 V de différence entre sa borne + et sa borne −. C'est pour ça qu'on l'appelle
aussi **différence de potentiel**, et qu'un multimètre a toujours **deux** pointes.

**La puissance.** Ce qui fait vraiment briller l'ampoule, c'est la combinaison des deux :
la poussée **et** la quantité. C'est la **puissance**, en **watts** (W) :

\[
P = U \times I
\]

où \(U\) est la tension en volts et \(I\) le courant en ampères. Une ampoule de
3,5 V qui laisse passer 0,3 A consomme \(P = 3{,}5 \times 0{,}3 \approx 1\ \text{W}\).
Si on la branche sur une pile de 1,5 V, la tension et le courant baissent tous les deux,
et la puissance s'effondre : elle ne brille presque plus.

!!! info "Pourquoi U et I ?"
    Les lettres viennent de l'histoire : **U** pour *Unterschied* (« différence » en
    allemand) et **I** pour *intensité*. En France, on écrit U pour la tension et I
    pour le courant.

## Défi

1. Une pile posée dans un tiroir a-t-elle une tension ? Fait-elle circuler un courant ?
2. Range dans l'ordre, de la plus faible à la plus forte : pile carrée, pile AA,
   port USB, pile plate.
3. Combien de milliampères font 0,02 A ?

??? question "Réponses"
    1. Elle **a une tension** (environ 1,5 V pour une AA), mais **aucun courant** ne
       circule, puisque le circuit n'est pas fermé.
    2. Pile AA (1,5 V), pile plate (4,5 V), port USB (5 V), pile carrée (9 V).
    3. 0,02 A = 20 mA. C'est justement le courant typique d'une LED !

---

**Fiche suivante** : [1.3 · Le multimètre](multimetre.md)
