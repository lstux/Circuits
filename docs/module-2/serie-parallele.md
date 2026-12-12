# 2.4 · Série et parallèle

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 9 ans
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** découvrir les deux façons de brancher plusieurs
composants ensemble : **en série** (l'un après l'autre) et **en parallèle** (côte à côte).

<div class="parcours" data-fiche="2.4" data-module="2" markdown>

<div class="etape" data-titre="Deux freins valent mieux qu'un ?" markdown>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : on a deux résistances de 220 Ω. Si on les met **à la suite**, on freine deux fois plus. Logique.
</div>

<div class="bulle renard" markdown>
![Le renard perplexe](../assets/mascottes/renard-perplexe.webp)

**Le renard** : et si on les met **côte à côte** ? Deux freins, ça freine forcément plus qu'un seul, non ?
</div>

<div class="quiz hypothese" markdown>
**Deux résistances de 220 Ω côte à côte (en parallèle) : la résistance totale est…**

- [ ] Plus grande que 220 Ω :: C'est l'idée du renard. On mesure !
- [ ] Égale à 220 Ω :: On mesure !
- [ ] Plus petite que 220 Ω :: Audacieux ! On mesure.
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] 2 résistances de 220 Ω, et une de 1 kΩ
    - [ ] La plaque d'essai
    - [ ] Le multimètre
    - [ ] Pour le bonus : 2 LED rouges, 2 résistances de 220 Ω, la pile plate

!!! danger "Sécurité"
    - Pour mesurer une résistance avec l'ohmmètre, la pile doit être **débranchée** :
      l'ohmmètre envoie lui-même un petit courant.
    - Dans le bonus, chaque LED a **sa propre** résistance.

</div>

<div class="etape" data-titre="On mesure" markdown>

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

<div class="bulle renard" markdown>
![Le renard étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : 110 Ω en parallèle ! Deux freins côte à côte freinent **moins** qu'un seul. J'ai perdu mon pari.
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : c'est comme une caisse de supermarché : quand une deuxième caisse ouvre, la file avance plus vite. Deux chemins, c'est plus facile de passer.
</div>

</div>

<div class="etape" data-titre="À toi de combiner" data-defi="sp-500" markdown>

<div class="defi" markdown>
**Défi** : obtiens exactement **500 Ω** avec deux résistances.
</div>

<div class="sim" data-sim="serie-parallele"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : deux 1 kΩ en parallèle : 500 Ω. Deux résistances égales côte à côte, c'est la moitié !
</div>

</div>

</div>

<div class="etape" data-titre="Les règles du jeu" data-niveau="2" markdown>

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

</div>

<div class="etape" data-titre="Les formules et le pont diviseur" data-niveau="3" markdown>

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

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Trois résistances de 1 kΩ en série : combien au total ?**

- [x] 3 kΩ :: En série, on additionne : 1 + 1 + 1 = 3 kΩ.
- [ ] 333 Ω :: Ce serait en parallèle. En série, on additionne : 3 kΩ.
- [ ] 1 kΩ :: En série, les freins s'additionnent : 3 kΩ.
</div>

<div class="quiz" markdown>
**Tu n'as que des résistances de 220 Ω et tu as besoin de 660 Ω. Comment faire ?**

- [x] Trois en série :: 220 × 3 = 660 Ω.
- [ ] Trois en parallèle :: En parallèle, ça ferait environ 73 Ω : beaucoup moins !
- [ ] C'est impossible :: Trois 220 Ω à la suite font 660 Ω.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : et une résistance qu'on pourrait régler avec un bouton, comme le volume de la radio ? Ça existe ?
</div>

[Suite : 2.5 · Le potentiomètre →](potentiometre.md){ .md-button .md-button--primary }

</div>

</div>
