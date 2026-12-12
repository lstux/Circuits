# 2.4 · Série et parallèle

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 9 ans
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** découvrir les deux façons de brancher plusieurs
composants ensemble : **en série** (l'un après l'autre) et **en parallèle** (côte à côte).

!!! materiel "Matériel"
    - [ ] 2 résistances de 220 Ω, et une de 1 kΩ
    - [ ] La plaque d'essai
    - [ ] Le multimètre
    - [ ] Pour le bonus : 2 LED rouges, 2 résistances de 220 Ω, la pile plate

!!! danger "Sécurité"
    - Pour mesurer une résistance avec l'ohmmètre, la pile doit être **débranchée** :
      l'ohmmètre envoie lui-même un petit courant.
    - Dans le bonus, chaque LED a **sa propre** résistance.

## Je découvre

!!! decouvre "Je découvre · dès 9 ans"
    Que se passe-t-il quand on met deux freins à la suite ? Et côte à côte ?

**En série**

1. Plante les deux résistances de 220 Ω **à la suite** dans la plaque d'essai : la
   deuxième patte de la première dans la même rangée que la première patte de la
   seconde.
2. Multimètre en position **Ω**, calibre 2k. Mesure aux deux bouts de la chaîne.
3. Note la valeur. C'est plus ou moins que 220 Ω ?

**En parallèle**

4. Plante maintenant les deux résistances **côte à côte** : leurs premières pattes
   dans une même rangée, leurs deuxièmes pattes dans une autre même rangée.
5. Mesure entre les deux rangées.
6. Note la valeur. Surprise ?

<div class="sim" data-sim="serie-parallele"></div>

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
    **En série**, le courant traverse les deux résistances l'une après l'autre : les
    freins s'**additionnent**. **En parallèle**, le courant a deux chemins : c'est
    **plus facile** de passer.

Imagine une sortie d'école :

- **En série**, c'est comme deux portes l'une derrière l'autre dans un couloir : il
  faut passer la première, puis la seconde. On sort plus lentement.
- **En parallèle**, c'est comme deux portes côte à côte : les élèves se répartissent,
  et la cour se vide deux fois plus vite.

Tes mesures le montrent : deux 220 Ω **en série** donnent **440 Ω**. Deux 220 Ω **en
parallèle** donnent **110 Ω**, la moitié !

!!! question "Et dans la maison ?"
    Toutes les lampes et prises d'une maison sont branchées **en parallèle**. C'est
    pour ça qu'on peut éteindre une lampe sans éteindre toutes les autres. Les
    vieilles guirlandes de Noël, elles, étaient en **série** : une ampoule grillée, et
    toute la guirlande s'éteignait !

**Bonus avec des LED** : branche deux LED, chacune avec sa résistance de 220 Ω, en
parallèle sur la pile. Les deux brillent normalement. Si tu en débranches une, l'autre
continue de briller : chaque branche est indépendante.

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    Les formules, et ce qui se partage : la tension ou le courant ?

**En série**, les résistances s'additionnent :

\[
R_\text{totale} = R_1 + R_2 + R_3 + \dots
\]

Le **courant est le même** partout dans la boucle, et la tension de la pile **se
partage** entre les résistances (proportionnellement à leur valeur).

**En parallèle**, ce sont les inverses qui s'additionnent :

\[
\frac{1}{R_\text{totale}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots
\qquad\text{soit, pour deux résistances :}\qquad
R_\text{totale} = \frac{R_1 \times R_2}{R_1 + R_2}
\]

La **tension est la même** aux bornes de chaque branche, et le courant **se partage**
entre les branches. La résistance totale est toujours **plus petite que la plus petite**
des résistances.

**Exemple** : 220 Ω en parallèle avec 1 kΩ donne
\(\dfrac{220 \times 1000}{1220} \approx 180\ \Omega\).

!!! warning "Une seule résistance pour deux LED ?"
    On voit parfois deux LED en parallèle derrière **une seule** résistance. C'est une
    mauvaise idée : deux LED n'ont jamais exactement la même tension de seuil, et
    celle qui a le seuil le plus bas prend presque tout le courant. Une résistance par
    LED, toujours.

## Défi

1. Trois résistances de 1 kΩ en série : combien au total ?
2. Deux résistances de 1 kΩ en parallèle : combien ?
3. Tu n'as que des résistances de 220 Ω et tu as besoin de 660 Ω. Comment faire ?

??? question "Réponses"
    1. **3 kΩ** (1 + 1 + 1).
    2. **500 Ω** (deux résistances égales en parallèle, c'est la moitié).
    3. Trois résistances de 220 Ω **en série** : 220 × 3 = 660 Ω.

---

**Fiche suivante** : [2.5 · Le potentiomètre](potentiometre.md)
