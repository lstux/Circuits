# 9.3 · La bascule D et le registre

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyen
</div>

**Dans cette fiche, tu vas** utiliser une bascule qui ne change qu'au **top
d'horloge**, la bascule D. Puis tu en mettras quatre côte à côte pour garder un
nombre : un **registre**.

<div class="parcours" data-fiche="9.3" data-module="9" markdown>

<div class="etape" data-titre="L'appareil photo" markdown>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : la bascule D, c'est comme un **appareil photo**. Son entrée **D** (pour *data*, la donnée) peut changer tout le temps, elle s'en moque. Mais au moment du **top d'horloge**, clic ! Elle prend une photo de D, et sa sortie **Q** montre cette photo jusqu'au top suivant.
</div>

<div class="bulle renard" markdown>
![Le renard perplexe](../assets/mascottes/renard-perplexe.webp)

**Le renard** : donc si je change D **après** la photo, Q ne bouge pas ?
</div>

<div class="quiz hypothese" markdown>
**Q vaut 1. On met D à 0, sans top d'horloge. Que devient Q ?**

- [ ] Il passe à 0 tout de suite :: On essaie !
- [ ] Il reste à 1 jusqu'au prochain top :: On essaie !
</div>

</div>

<div class="etape" data-titre="La première photo" data-defi="d-capture" markdown>

<div class="defi" markdown>
**Défi** : mets un **1** dans la bascule.
</div>

<div class="sim" data-sim="bascule-d"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard eurêka](../assets/mascottes/renard-eureka.webp)

**Le renard** : D à 1, puis top ! Q passe à 1. Sur le chronogramme, Q change pile au moment où l'horloge monte.
</div>

</div>

</div>

<div class="etape" data-titre="Elle garde" data-defi="d-garde" markdown>

<div class="defi" markdown>
**Défi** : avec Q = 1, remets D à 0 **sans** donner de top. Que fait Q ?
</div>

<div class="sim" data-sim="bascule-d"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : Q reste à 1 ! La bascule ne regarde D qu'au top. Entre deux tops, on peut préparer la donnée suivante tranquillement.
</div>

</div>

</div>

<div class="etape" data-titre="Le registre" data-defi="reg-10" markdown>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : une bascule, un bit. Pour garder un **nombre** de 4 bits, j'en mets quatre côte à côte, avec la **même** horloge !
</div>

<div class="bulle hase" markdown>
![La hase eurêka](../assets/mascottes/hase-eureka.webp)

**La hase** : c'est un **registre**. Au top, les quatre bascules prennent leur photo **en même temps**. Les processeurs en sont remplis : c'est là qu'ils gardent les nombres sur lesquels ils calculent.
</div>

<div class="defi" markdown>
**Défi** : range le nombre **10** dans le registre.
</div>

<div class="sim" data-sim="bascule-d" data-bits="4"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : 1010 = 8 + 2 = 10, rangé ! Et si je change les entrées, la mémoire garde 10 jusqu'au prochain top.
</div>

</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Une **74HC74** (2 bascules D)
    - [ ] Deux **boutons-poussoirs** et deux résistances de **10 kΩ**
    - [ ] Une LED et une résistance de **1 kΩ**
    - [ ] La pile plate 4,5 V, la plaque d'essai, des fils

!!! danger "Sécurité"
    - Pile **débranchée** pendant le montage, patte 14 au +, patte 7 au −.
    - Les pattes « mise à 1 » et « remise à 0 » de la 74HC74 sont **actives à 0** :
      reliées au **+**, elles ne font rien. Ne les laisse pas en l'air.

</div>

<div class="etape" data-titre="On monte la bascule D" markdown>

| Patte | Bascule 1 | Patte | Bascule 2 |
|:-:|---|:-:|---|
| 1 | remise à 0 (\(\overline{R}\)) : au **+** | 13 | remise à 0 : au **+** |
| 2 | entrée **D** | 12 | entrée D : au **−** |
| 3 | **horloge** | 11 | horloge : au **−** |
| 4 | mise à 1 (\(\overline{S}\)) : au **+** | 10 | mise à 1 : au **+** |
| 5 | sortie **Q** | 9 | sortie Q |
| 6 | sortie \(\overline{Q}\) | 8 | sortie \(\overline{Q}\) |
| 7 | **−** | 14 | **+** |

1. Plante la puce, patte 14 au +, patte 7 au −. Pattes 1, 4, 10, 13 au +, pattes 11
   et 12 au − (la bascule 2 ne sert pas).
2. **D** : un bouton du + vers la patte **2**, une résistance de 10 kΩ de la patte 2
   vers le −.
3. **Horloge** : un deuxième bouton du + vers la patte **3**, une résistance de
   10 kΩ de la patte 3 vers le −.
4. Patte **5** (Q) → 1 kΩ → LED → −.
5. Branche la pile. Maintiens le bouton D et appuie sur le bouton d'horloge : la LED
   s'allume. Lâche D, la LED reste allumée. Appuie sur l'horloge **sans** D : elle
   s'éteint.

</div>

<div class="etape" data-titre="Tous ensemble, au même top" data-niveau="2" markdown>

Pourquoi tant d'efforts pour ne changer **qu'au top** ? Parce que dans un circuit, les
signaux mettent un peu de temps à traverser les portes. Pendant ce temps, les sorties
d'un additionneur peuvent clignoter, passer par des valeurs fausses avant de se
stabiliser.

Avec des bascules D et une horloge, on attend que tout soit **stable**, puis on prend
la photo au top suivant. Tout le circuit avance **au pas**, comme une troupe qui
marche au son du tambour. C'est la **logique synchrone**, et c'est ainsi que
fonctionnent tous les processeurs.

</div>

<div class="etape" data-titre="Bascule maître-esclave" data-niveau="3" data-defi="reg-garde" markdown>

**Comment ne réagir qu'au front ?** Une bascule D est faite de **deux** verrous
(des bascules RS améliorées) en cascade. Quand l'horloge vaut 0, le premier (le
**maître**) suit D, le second (l'**esclave**) est figé. Quand l'horloge passe à 1,
le maître se fige et l'esclave copie ce que le maître avait. Résultat : Q ne change
qu'au **front montant**.

**Temps de préparation.** D doit être stable un peu **avant** le front (le *setup
time*, quelques nanosecondes pour une 74HC74) et un peu **après** (le *hold time*).
C'est ce qui limite la fréquence maximale d'un circuit : il faut que les calculs
aient le temps de finir entre deux tops.

<div class="defi" markdown>
**Défi** : range 10 dans le registre, puis change les entrées : la mémoire doit
garder 10.
</div>

<div class="sim" data-sim="bascule-d" data-bits="4"></div>

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Quand une bascule D copie-t-elle son entrée D sur sa sortie Q ?**

- [x] Au top d'horloge (front montant) :: Le reste du temps, Q garde sa valeur, quoi que fasse D.
- [ ] Tout le temps :: Elle ne regarde D qu'au moment où l'horloge monte. Entre deux tops, Q ne bouge pas.
</div>

<div class="quiz" markdown>
**Qu'est-ce qu'un registre de 4 bits ?**

- [x] Quatre bascules D avec la même horloge :: Elles copient un nombre de 4 bits en même temps, et le gardent.
- [ ] Un additionneur de 4 bits :: L'additionneur calcule, le registre garde. Un registre, ce sont des bascules D.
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

**Le renard** : et si je branchais Q̄ sur D ? À chaque top, la bascule copierait son propre inverse… Elle changerait à chaque top ! Ça me rappelle quelque chose.
</div>

[Suite : 9.4 · Le compteur →](compteur.md){ .md-button .md-button--primary }

</div>

</div>
