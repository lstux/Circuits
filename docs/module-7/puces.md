# 7.3 · Les portes en puce

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyen
</div>

**Dans cette fiche, tu vas** brancher ta première **puce** (un circuit intégré, ou
« CI ») : une 74HC08, qui contient quatre portes ET toutes faites. Et tu vas découvrir
le piège numéro un des puces logiques : l'entrée « en l'air ».

<div class="parcours" data-fiche="7.3" data-module="7" markdown>

<div class="etape" data-titre="Le mille-pattes noir" markdown>

<div class="bulle renard" markdown>
![Le renard avec sa carte](../assets/mascottes/renard-carte.webp)

**Le renard** : voilà la bête : un petit rectangle noir avec **14 pattes**, 7 de chaque côté. Il est écrit 74HC08 dessus. On dirait un mille-pattes qui fait la sieste.
{ .v-kids }

**Le renard** : voilà la bête : un rectangle noir à **14 pattes**, 7 de chaque côté, marqué 74HC08. On dirait un mille-pattes en grève. La hase dit que ça s'appelle un boîtier DIP. Je préfère mille-pattes.
{ .v-friends }
</div>

<div class="bulle hase" markdown>
![La hase avec la loupe](../assets/mascottes/hase-loupe.webp)

**La hase** : il y a une petite **encoche** en demi-lune à un bout, et un petit rond à côté d'une patte. C'est le repère : la patte à côté du rond, c'est la **patte 1**. Ensuite, on compte en tournant, comme les aiguilles d'une montre à l'envers.
</div>

<div class="quiz hypothese" markdown>
**Dans une puce de quatre portes ET, il y a 4 × 3 = 12 pattes pour les portes. À quoi servent les deux autres ?**

- [ ] À rien, c'est pour faire joli :: On regarde ça !
- [ ] À alimenter la puce, avec le + et le − :: On regarde ça !
- [ ] À la tenir sur la plaque :: On regarde ça !
</div>

</div>

<div class="etape" data-titre="Le plan des pattes" markdown>

Puce vue **de dessus**, encoche à gauche :

```text
        14  13  12  11  10   9   8
       ┌─┴───┴───┴───┴───┴───┴───┴─┐
       │                           │
       ◖  74HC08 : 4 portes ET     │
       │ ●                         │
       └─┬───┬───┬───┬───┬───┬───┬─┘
         1   2   3   4   5   6   7
```

| Patte | Rôle | Patte | Rôle |
|:-:|---|:-:|---|
| 1, 2 | entrées A et B de la porte 1 | 14 | **+** de l'alimentation (Vcc) |
| 3 | sortie de la porte 1 | 13, 12 | entrées de la porte 4 |
| 4, 5 | entrées de la porte 2 | 11 | sortie de la porte 4 |
| 6 | sortie de la porte 2 | 10, 9 | entrées de la porte 3 |
| 7 | **−** de l'alimentation (GND) | 8 | sortie de la porte 3 |

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : les deux pattes en plus, c'est l'**alimentation** : 14 au +, 7 au −. Sans elle, les transistors à l'intérieur n'ont aucune énergie pour travailler. Le plan est le même pour la 74HC32 (OU) et la 74HC00 (NON-ET). La 74HC04 (NON), elle, a six portes à une seule entrée.
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Une puce **74HC08**
    - [ ] Deux **boutons-poussoirs**
    - [ ] Deux résistances de **10 kΩ** (marron, noir, orange)
    - [ ] Une LED rouge et une résistance de **1 kΩ** (marron, noir, rouge)
    - [ ] La pile plate 4,5 V, la plaque d'essai, des fils

!!! danger "Sécurité"
    - **Pile débranchée** pendant tout le montage.
    - Vérifie **deux fois** l'alimentation avant de brancher : patte **14 au +**,
      patte **7 au −**. Inversée, la puce grillerait.
    - Jamais plus de **6 V** : pas de pile de 9 V.
    - La LED garde sa résistance de **1 kΩ** : une sortie de puce ne fournit que
      quelques milliampères, comme une broche de Pico.

</div>

<div class="etape" data-titre="On monte la puce" markdown>

1. Plante la puce **à cheval sur la rainure** du milieu de la plaque d'essai,
   encoche à gauche : une rangée de pattes de chaque côté. Appuie doucement, sans
   tordre les pattes.
2. Relie la patte **14** à la ligne **+** de la plaque, la patte **7** à la ligne
   **−**.
3. Pour l'entrée A (patte 1) : une résistance de **10 kΩ** de la patte 1 vers le
   **−**, et un bouton de la patte 1 vers le **+**. Fais pareil pour l'entrée B
   (patte 2).
4. Sortie (patte 3) → résistance de 1 kΩ → patte longue de la LED. Patte courte au
   **−**.
5. Branche la pile. **Observe** : la LED ne s'allume que si tu appuies sur les deux
   boutons.

??? tip "Et les autres portes de la puce ?"
    Les entrées des portes 2, 3 et 4 (pattes 4, 5, 9, 10, 12, 13) ne servent pas.
    Les plus soigneux les relient toutes au **−** : on verra juste après pourquoi
    une entrée ne doit jamais rester libre.

</div>

<div class="etape" data-titre="Une porte ET en puce" data-defi="puce-et-1" markdown>

<div class="defi" markdown>
**Défi** : avec la 74HC08 alimentée, relie les deux entrées pour allumer la LED.
</div>

<div class="sim" data-sim="puce" data-puce="74HC08"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : les deux entrées au +, et la LED s'allume. Une porte ET dans une puce plus petite qu'un ongle ! Et il y en a trois autres en réserve.
</div>

</div>

</div>

<div class="etape" data-titre="L'entrée fantôme" data-defi="puce-air" markdown>

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : mais au fait, pourquoi les résistances de 10 kΩ vers le − ? Quand on n'appuie pas, l'entrée n'est reliée à rien, donc ça fait 0, non ? J'enlève une résistance pour voir.
</div>

<div class="defi" markdown>
**Défi** : dans le simulateur, laisse une entrée **en l'air**, et observe.
</div>

<div class="sim" data-sim="puce" data-puce="74HC08"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard oups](../assets/mascottes/renard-oups.webp)

**Le renard** : la LED clignote toute seule, n'importe comment ! Et en vrai, quand j'approche la main de la plaque, elle change d'avis. J'ai fabriqué une LED hantée !
{ .v-kids }

**Le renard** : la LED clignote n'importe comment. Et quand j'approche la main, elle change d'avis. J'ai fabriqué une LED hantée. La hase : « Oui, c'est absurde. Mais maintenant, qu'est-ce qu'on fait ? » On remet la résistance, évidemment.
{ .v-friends }
</div>

<div class="bulle hase" markdown>
![La hase eurêka](../assets/mascottes/hase-eureka.webp)

**La hase** : une entrée de puce CMOS ne consomme presque aucun courant. Laissée libre, elle capte les moindres parasites, comme une antenne : elle lit 0, puis 1, puis 0… La résistance de 10 kΩ la **tire** vers le − quand on n'appuie pas. On l'appelle une résistance de **tirage** (en anglais, *pull-down*).
</div>

</div>

</div>

<div class="etape" data-titre="L'inverseur en puce" data-defi="puce-non" markdown>

<div class="bulle hase" markdown>
![La hase avec son matériel](../assets/mascottes/hase-materiel.webp)

**La hase** : la 74HC04 contient six portes NON. Même alimentation (14 et 7), mais chaque porte n'a qu'une entrée : patte 1 en entrée, patte 2 en sortie.
</div>

<div class="defi" markdown>
**Défi** : choisis la 74HC04 et allume la LED. Attention, c'est une porte NON !
</div>

<div class="sim" data-sim="puce" data-puce="74HC04"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard eurêka](../assets/mascottes/renard-eureka.webp)

**Le renard** : entrée au **−**, et la LED s'allume. Je commence à penser à l'envers, moi aussi !
</div>

</div>

</div>

<div class="etape" data-titre="Les quatre puces" data-niveau="2" data-defi="puce-quatre" markdown>

Les puces de la famille 74 se ressemblent toutes de l'extérieur. Seul le **numéro**
dit ce qu'il y a dedans :

| Puce | Contenu | Plan des pattes |
|---|---|---|
| **74HC00** | 4 portes NON-ET | comme la 74HC08 |
| **74HC04** | 6 portes NON | entrées 1, 3, 5, 9, 11, 13 ; sorties 2, 4, 6, 8, 10, 12 |
| **74HC08** | 4 portes ET | 1, 2 → 3 ; 4, 5 → 6 ; 9, 10 → 8 ; 12, 13 → 11 |
| **74HC32** | 4 portes OU | comme la 74HC08 |

Le plan exact de chaque puce est dans sa **fiche technique** (en anglais,
*datasheet*), un document gratuit publié par le fabricant. Cherche « 74HC08
datasheet » : la première page montre toujours le plan des pattes.

<div class="defi" markdown>
**Défi** : essaie aussi la 74HC32 et la 74HC00 dans le simulateur, avec des entrées
bien reliées.
</div>

<div class="sim" data-sim="puce" data-puce="74HC32"></div>

</div>

<div class="etape" data-titre="Niveaux, courants et découplage" data-niveau="3" markdown>

**Les seuils.** Alimentée en 4,5 V, une 74HC lit un **0** en dessous d'environ
1,35 V, et un **1** au-dessus d'environ 3,15 V (30 % et 70 % de l'alimentation).
Entre les deux, c'est la zone floue du module 6. Sa sortie, elle, donne presque
exactement 0 V ou 4,5 V tant qu'on lui demande peu de courant.

**Le courant de sortie.** Une sortie 74HC fournit environ 4 mA en restant dans les
clous (le maximum absolu est de 25 mA). Avec 1 kΩ et une LED rouge :
\(I = (4{,}5 - 1{,}8) / 1000 = 2{,}7\) mA. Parfait.

**Pourquoi une entrée en l'air est dangereuse.** Une entrée CMOS est la grille d'un
transistor MOSFET : un minuscule condensateur. Laissée libre, elle se charge au gré
des parasites et peut rester **dans la zone floue**. Les deux transistors de la porte
conduisent alors à moitié en même temps : la puce consomme beaucoup plus et chauffe
un peu. D'où la règle : **toute entrée inutilisée est reliée au + ou au −**.

**Le condensateur de découplage.** Sur les vrais circuits, chaque puce a un
condensateur de **100 nF** soudé entre ses pattes d'alimentation, tout près. Quand
des milliers de transistors basculent en même temps, ils réclament un petit coup de
courant : le condensateur le fournit tout de suite (c'est le réservoir du module 4),
et évite que la tension de toute la carte tremble.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**À quoi servent les pattes 14 et 7 d'une 74HC08 ?**

- [x] À alimenter la puce :: 14 au +, 7 au − : sans alimentation, les portes ne peuvent rien faire.
- [ ] À une cinquième porte :: Il n'y a que quatre portes ET. Les pattes 14 et 7 servent à l'alimentation : + et −.
</div>

<div class="quiz" markdown>
**Pourquoi met-on une résistance de 10 kΩ entre l'entrée et le − ?**

- [x] Pour que l'entrée lise un vrai 0 quand on n'appuie pas :: Sans elle, l'entrée serait « en l'air » et lirait n'importe quoi.
- [ ] Pour protéger la LED :: La LED a sa propre résistance de 1 kΩ. Celle de 10 kΩ tire l'entrée vers 0 quand le bouton est relâché.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : il reste une puce dans la boîte, la 74HC00. Des portes « NON-ET ». Et il paraît qu'avec elle seule, on peut tout fabriquer.
</div>

[Suite : 7.4 · La famille des portes →](famille.md){ .md-button .md-button--primary }

</div>

</div>
