# 7.2 · Des portes en transistors

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans, avec un adulte
:material-clock-outline: **Durée** : 45 min
:material-signal-cellular-2: **Difficulté** : moyen
</div>

**Dans cette fiche, tu vas** remplacer les doigts par des transistors : un transistor
qui **inverse** (la porte NON), puis deux transistors qui font ET et OU. Ce sont les
vraies briques des puces.

<div class="parcours" data-fiche="7.2" data-module="7" markdown>

<div class="etape" data-titre="Le transistor, un bouton électrique" markdown>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : au module 5, le transistor était un **interrupteur commandé** : un petit courant dans la base, et le chemin collecteur-émetteur se ferme. C'est exactement un bouton… qu'on appuie avec de l'électricité au lieu du doigt.
</div>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : alors on remplace les deux boutons de la fiche 7.1 par deux transistors, et c'est fini ! Mais avant, la notice parle d'une porte bizarre, la porte **NON**, avec un seul transistor. Elle fait l'inverse de ce qu'on lui dit. Comme moi le matin.
{ .v-kids }

**Le renard** : alors on remplace les deux boutons de la fiche 7.1 par deux transistors, et c'est plié. Mais d'abord, la notice parle d'une porte **NON**, qui fait l'inverse de ce qu'on lui demande. La hase dit que c'est mon portrait craché.
{ .v-friends }
</div>

<div class="quiz hypothese" markdown>
**Une porte NON reçoit un 1 sur son entrée. Que donne sa sortie ?**

- [ ] 1, comme l'entrée :: On teste !
- [ ] 0, l'inverse :: On teste !
- [ ] Rien, il faut deux entrées :: On teste !
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Deux transistors NPN **BC547**
    - [ ] Deux **boutons-poussoirs**
    - [ ] Une LED rouge et une résistance de **470 Ω**
    - [ ] Deux résistances de **10 kΩ** (marron, noir, orange)
    - [ ] La pile plate 4,5 V, la plaque d'essai, des fils

!!! danger "Sécurité"
    - Chaque base reçoit son courant **à travers une résistance de 10 kΩ**, jamais
      directement (module 5).
    - La résistance de 470 Ω reste **toujours** entre le + et le reste du montage :
      c'est elle qui limite le courant, même quand le transistor conduit.

</div>

<div class="etape" data-titre="On monte la porte NON" markdown>

1. Plante le transistor, face plate vers toi : collecteur à gauche, base au milieu,
   émetteur à droite (BC547).
2. Relie l'**émetteur** au **−** de la pile.
3. Relie le **+** de la pile à la résistance de **470 Ω**. L'autre patte de la
   résistance va au **collecteur**.
4. Branche la LED **à côté** du transistor : patte longue sur le collecteur, patte
   courte au **−**.
5. **Observe** : la LED est allumée. Le transistor est bloqué, le courant passe par la
   LED.
6. Relie le **+** au bouton A, puis le bouton A à la résistance de 10 kΩ, et la
   résistance à la **base**. Appuie sur A : la LED **s'éteint** !

</div>

<div class="etape" data-titre="La porte qui dit non" data-defi="pt-non" markdown>

<div class="defi" markdown>
**Défi** : dans le simulateur, essaie la porte NON avec A = 0 puis A = 1, et remplis
sa table.
</div>

<div class="sim" data-sim="porte-transistor" data-porte="non"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : j'appuie, la LED s'éteint. Je lâche, elle s'allume. Elle fait vraiment le contraire !
</div>

<div class="bulle hase" markdown>
![La hase eurêka](../assets/mascottes/hase-eureka.webp)

**La hase** : quand le transistor conduit, il offre au courant un **raccourci** vers le −, juste à côté de la LED. Le courant prend le chemin le plus facile, et la LED n'a plus rien. Entrée 1, sortie 0 : c'est un **inverseur**.
</div>

</div>

</div>

<div class="etape" data-titre="Deux transistors l'un sur l'autre" markdown>

<div class="bulle hase" markdown>
![La hase avec son matériel](../assets/mascottes/hase-materiel.webp)

**La hase** : pour la porte **ET**, on fait comme les boutons en série : deux transistors **l'un au-dessus de l'autre** sur le chemin de la LED. Le courant doit traverser les deux.
</div>

1. Démonte la porte NON, garde la résistance de 470 Ω et la LED.
2. **+** → 470 Ω → patte longue de la LED. Patte courte de la LED → **collecteur** du
   transistor du haut (T1).
3. **Émetteur** de T1 → **collecteur** du transistor du bas (T2). **Émetteur** de T2 →
   **−**.
4. Base de T1 : 10 kΩ, puis bouton A, puis **+**. Base de T2 : 10 kΩ, puis bouton B,
   puis **+**.

</div>

<div class="etape" data-titre="La porte ET" data-defi="pt-et" markdown>

<div class="defi" markdown>
**Défi** : passe le simulateur en « porte ET » et remplis la table.
</div>

<div class="sim" data-sim="porte-transistor" data-porte="et"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : même table que les boutons en série ! Sauf qu'ici, A et B pourraient venir d'autres circuits, plus besoin de doigts.
</div>

</div>

</div>

<div class="etape" data-titre="Et la porte OU ?" data-defi="pt-ou" markdown>

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : si ET, c'est l'un au-dessus de l'autre, alors OU, c'est… côte à côte ! Je le sens bien, celui-là.
</div>

<div class="defi" markdown>
**Défi** : choisis « porte OU » et vérifie le pari du renard.
</div>

<div class="sim" data-sim="porte-transistor" data-porte="ou"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard eurêka](../assets/mascottes/renard-eureka.webp)

**Le renard** : gagné ! Deux transistors côte à côte : il suffit que l'un des deux conduise. Mon premier pari gagné du module !
{ .v-kids }

**Le renard** : gagné ! Deux transistors côte à côte, il suffit que l'un conduise. Je note la date : premier pari gagné de la deuxième partie.
{ .v-friends }
</div>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : bien vu ! Avec NON, ET et OU, on a les trois briques de base. Et elles sont toutes faites avec le même petit transistor.
</div>

</div>

</div>

<div class="etape" data-titre="Un étage commande le suivant" data-niveau="2" markdown>

Ce qui change tout, par rapport aux boutons : la **sortie** d'une porte peut servir
d'**entrée** à une autre. La tension de sortie de la porte NON (le collecteur) peut
alimenter, à travers une résistance, la base d'un autre transistor. On peut donc
**enchaîner** les portes, des dizaines, des milliers, des milliards.

Chaque porte a aussi son **symbole**, qu'on retrouve sur tous les schémas :

- la porte **ET** a la forme d'un **D** ;
- la porte **OU** a la forme d'une **pointe de flèche** arrondie ;
- la porte **NON** est un **triangle** avec un petit **rond** à la pointe. Ce rond
  veut dire « inverser », on le reverra à la fiche 7.4.

Les simulateurs les dessinent à côté de chaque montage. Les fils à **1** sont en
**orange**, les fils à **0** en **gris**.

<div class="bulle hase" markdown>
![La hase avec la loupe](../assets/mascottes/hase-loupe.webp)

**La hase** : dans la Pico, les portes ne sont pas faites avec des BC547, mais avec des transistors des milliers de fois plus petits, qu'on ne voit qu'au microscope. L'idée est exactement la même.
</div>

</div>

<div class="etape" data-titre="De la logique à résistances au CMOS" data-niveau="3" markdown>

**Ce montage a un nom.** Des transistors commandés par des résistances, c'est la
**logique RTL** (*Resistor-Transistor Logic*), celle des premiers circuits intégrés,
au début des années 1960. L'ordinateur de guidage des missions Apollo utilisait des
puces RTL contenant chacune deux portes NON-OU à trois entrées.

**Son défaut.** Dans notre porte NON, quand le transistor conduit, un courant de
\((4{,}5 - 0{,}1) / 470 \approx 9{,}4\) mA traverse la résistance **en pure perte**,
juste pour garder la sortie à 0. Multiplié par des millions de portes, la puce
fondrait.

**La solution moderne : le CMOS.** Les puces actuelles (dont les 74HC de la fiche
suivante, et la Pico) utilisent deux sortes de transistors, des **MOSFET** de type N
et de type P, montés **par paires** : quand l'un conduit, l'autre est bloqué. La
sortie est reliée soit au +, soit au −, mais il n'y a jamais de chemin direct entre
les deux : au repos, une porte CMOS ne consomme presque rien. C'est la même idée que
la broche GPIO du module 6, avec ses deux transistors !

**Combien de transistors ?** En CMOS, une porte NON en demande 2, une NON-ET ou une
NON-OU 4, une ET ou une OU 6 (c'est une NON-ET suivie d'une NON). C'est pourquoi les
concepteurs de puces préfèrent les portes NON-ET et NON-OU.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Dans la porte NON, pourquoi la LED s'éteint-elle quand le transistor conduit ?**

- [x] Le transistor fait un raccourci à côté d'elle :: Le courant passe par le transistor, plus facile, et la LED n'en reçoit plus. La résistance de 470 Ω limite ce courant.
- [ ] Le transistor coupe la pile :: La pile reste branchée : c'est le chemin du courant qui change. Il passe par le transistor au lieu de la LED.
</div>

<div class="quiz" markdown>
**Pour une porte ET avec deux transistors, on les place…**

- [x] L'un au-dessus de l'autre, sur le même chemin :: Comme deux boutons en série : il faut que les deux conduisent.
- [ ] Côte à côte :: Côte à côte, un seul transistor qui conduit suffit : c'est une porte OU.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle renard" markdown>
![Le renard sur sa plaque d'essai](../assets/mascottes/renard-plaque.webp)

**Le renard** : ma plaque d'essai est pleine de fils pour trois pauvres portes. Pour un processeur, il me faudrait une plaque grande comme un terrain de foot !
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : ou une petite puce noire qui en contient quatre toutes faites. On en a une dans la boîte.
</div>

[Suite : 7.3 · Les portes en puce →](puces.md){ .md-button .md-button--primary }

</div>

</div>
