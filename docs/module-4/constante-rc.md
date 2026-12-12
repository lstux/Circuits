# 4.3 · La constante de temps RC

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** découvrir qu'on peut **régler le temps** d'un circuit
avec seulement deux composants : une résistance et un condensateur.

<div class="parcours" data-fiche="4.3" data-module="4" markdown>

<div class="etape" data-titre="La course des condensateurs" markdown>

<div class="bulle hase" markdown>
![La hase prend des notes](../assets/mascottes/hase-carnet.webp)

**La hase** : on organise une course : deux condensateurs se remplissent en même temps. Le plus rapide gagne.
</div>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : je prends le plus petit condensateur, c'est sûr qu'il gagne. La résistance, ça ne doit pas compter beaucoup.
</div>

<div class="quiz hypothese" markdown>
**Qu'est-ce qui décide de la vitesse de charge ?**

- [ ] Seulement la taille du condensateur :: C'est le pari du renard. On fait la course !
- [ ] Seulement la résistance :: On fait la course !
- [ ] Les deux :: On fait la course !
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Des condensateurs chimiques de **100 µF**, **470 µF** et **1000 µF**, 16 V ou plus
    - [ ] Des résistances de **1 kΩ**, **4,7 kΩ** et **10 kΩ**
    - [ ] La pile plate 4,5 V, la plaque d'essai, des fils
    - [ ] Le multimètre et un chronomètre

!!! danger "Sécurité"
    - Toujours le même réflexe : **patte longue du condensateur vers le +**.
    - Entre deux essais, vide le condensateur en reliant ses pattes avec un fil.

</div>

<div class="etape" data-titre="Les essais chronométrés" markdown>

On reprend le montage de mesure de la fiche 4.2 : pile, résistance, condensateur, et
le multimètre sur le condensateur. On chronomètre le temps qu'il faut pour atteindre
**2,8 V** (un peu plus de la moitié de 4,5 V).

1. Essai 1 : **10 kΩ** et **1000 µF**. Chronomètre.
2. Essai 2 : **10 kΩ** et **470 µF**. Chronomètre.
3. Essai 3 : **4,7 kΩ** et **1000 µF**. Chronomètre.
4. Essai 4 : **1 kΩ** et **100 µF**. Est-ce que tu as eu le temps de chronométrer ?

Note tes résultats. Que remarques-tu ?

</div>

<div class="etape" data-titre="À toi d'organiser la course" data-defi="rc-egalite" markdown>

<div class="defi" markdown>
**Défi** : choisis des **R et C différents** pour A et B, mais fais en sorte qu'ils **arrivent en même temps**. Puis lance la course.
</div>

<div class="sim" data-sim="constante-rc"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase ravi](../assets/mascottes/hase-eureka.webp)

**La hase** : ex aequo ! Ce qui compte, c'est **R × C**. Une grande résistance avec un petit condensateur peut aller aussi vite qu'une petite résistance avec un gros.
</div>

<div class="bulle renard" markdown>
![Le renard embêté](../assets/mascottes/renard-oups.webp)

**Le renard** : donc la résistance compte autant que le condensateur. Encore un pari perdu, mais quelle course !
</div>

</div>

</div>

<div class="etape" data-titre="R × C, la constante de temps" data-niveau="2" markdown>

Deux choses ralentissent la charge : une **résistance plus grande** (le tuyau est
plus étroit) et un **condensateur plus gros** (le réservoir est plus grand).

Reprends l'image de l'eau du module 1 : la pile est une pompe, la résistance un tuyau,
le condensateur un réservoir.

- Un **tuyau plus étroit** (plus d'ohms) : l'eau arrive moins vite, le réservoir met
  plus de temps à se remplir.
- Un **réservoir plus grand** (plus de µF) : même avec le même tuyau, il faut plus
  de temps pour le remplir.

Et le plus beau : si on **double** la résistance, le temps **double**. Si on double le
condensateur, le temps double aussi. On peut donc **choisir** le temps qu'on veut.

<div class="bulle hase" markdown>
![La hase écrit dans son carnet](../assets/mascottes/hase-carnet.webp)

**La hase** : tes essais 1 et 3 ? Avec 10 kΩ, il faut environ 10 secondes ; avec
4,7 kΩ, environ deux fois moins. L'essai 4 est cent fois plus rapide que le premier :
un dixième de seconde, impossible à chronométrer à la main !
</div>

</div>

<div class="etape" data-titre="τ et les 5 τ" data-niveau="3" markdown>

**La constante de temps** se note \(\tau\) (la lettre grecque *tau*) :

$$
\tau = R \times C
$$

Avec \(R\) en ohms et \(C\) en farads, \(\tau\) est en **secondes**. Exemple :
\(10\,000\ \Omega \times 0{,}001\ \text{F} = 10\ \text{s}\).

**Ce qu'il faut retenir sur la charge :**

| Temps | 1 τ | 2 τ | 3 τ | 5 τ |
|---|---|---|---|---|
| Charge atteinte | 63 % | 86 % | 95 % | > 99 % |

Après **5 τ**, on considère que le condensateur est plein (ou vide, pour une
décharge). Avec nos 2,8 V sur 4,5 V, soit 63 %, on chronométrait donc exactement **un
τ**.

**Tes essais en chiffres :**

| Essai | R | C | τ = R × C |
|---|---|---|---|
| 1 | 10 kΩ | 1000 µF | 10 s |
| 2 | 10 kΩ | 470 µF | 4,7 s |
| 3 | 4,7 kΩ | 1000 µF | 4,7 s |
| 4 | 1 kΩ | 100 µF | 0,1 s |

Les essais 2 et 3 donnent le même temps : seul le **produit** R × C compte.

**Où retrouve-t-on RC ?** Partout ! Pour **filtrer** un signal (un filtre passe-bas
laisse passer les variations lentes et lisse les rapides), pour **anti-rebond** d'un
bouton poussoir, pour retarder l'allumage d'un circuit… et pour fabriquer des
**clignotants**, comme on va le voir dans la fiche suivante et au module 5.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Tu veux une veilleuse qui reste allumée deux fois plus longtemps. Que changes-tu ?**

- [x] Je double le condensateur :: Deux fois plus de µF, deux fois plus de temps (on pourrait aussi doubler la résistance de la LED).
- [ ] Je prends une pile deux fois plus forte :: Ça change la lumière, mais pas la constante de temps R × C.
- [ ] Je divise la résistance par deux :: C'est l'inverse : R × C serait divisé par deux, elle durerait deux fois moins.
</div>

<div class="quiz" markdown>
**τ = R × C. Combien vaut τ pour 10 kΩ et 470 µF ?**

- [x] 4,7 secondes :: 10 000 × 0,000 47 = 4,7 s.
- [ ] 4 700 secondes :: Attention aux unités : 470 µF = 0,000 47 F. 10 000 × 0,000 47 = 4,7 s.
- [ ] 0,47 seconde :: 10 000 × 0,000 47 = 4,7 s.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle renard" markdown>
![Le renard chronomètre](../assets/mascottes/renard-chrono.webp)

**Le renard** : un réservoir qui se remplit lentement et se vide d'un coup… ça me rappelle un truc : une LED qui clignote toute seule !
</div>

[Suite : 4.4 · Un clignotant sans cerveau →](clignotant.md){ .md-button .md-button--primary }

</div>

</div>
