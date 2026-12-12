# 4.3 · La constante de temps RC

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** découvrir qu'on peut **régler le temps** d'un circuit
avec seulement deux composants : une résistance et un condensateur.

!!! materiel "Matériel"
    - [ ] Des condensateurs chimiques de **100 µF**, **470 µF** et **1000 µF**, 16 V ou plus
    - [ ] Des résistances de **1 kΩ**, **4,7 kΩ** et **10 kΩ**
    - [ ] La pile plate 4,5 V, la plaque d'essai, des fils
    - [ ] Le multimètre et un chronomètre

!!! danger "Sécurité"
    - Toujours le même réflexe : **patte longue du condensateur vers le +**.
    - Entre deux essais, vide le condensateur en reliant ses pattes avec un fil.

## Je découvre

!!! decouvre "Je découvre · dès 8 ans"
    Une course de condensateurs ! Lequel se remplit le plus vite ?

On reprend le montage de mesure de la fiche 4.2 : pile, résistance, condensateur, et
le multimètre sur le condensateur. On chronomètre le temps qu'il faut pour atteindre
**2,8 V** (un peu plus de la moitié de 4,5 V).

1. Essai 1 : **10 kΩ** et **1000 µF**. Chronomètre.
2. Essai 2 : **10 kΩ** et **470 µF**. Chronomètre.
3. Essai 3 : **4,7 kΩ** et **1000 µF**. Chronomètre.
4. Essai 4 : **1 kΩ** et **100 µF**. Est-ce que tu as eu le temps de chronométrer ?

Note tes résultats. Que remarques-tu ?

<div class="sim" data-sim="constante-rc"></div>

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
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

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    La constante de temps \(\tau\) et la règle des 5 \(\tau\).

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

## Défi

1. Calcule τ pour 47 kΩ et 22 µF.
2. Tu veux une veilleuse qui reste allumée deux fois plus longtemps. Que changes-tu ?
3. Au bout de combien de temps un condensateur de 470 µF chargé à travers 10 kΩ
   est-il presque plein ?

??? question "Réponses"
    1. \(47\,000 \times 0{,}000\,022 \approx 1{,}03\) s, environ **1 seconde**.
    2. On **double** le condensateur (par exemple 2 × 1000 µF en parallèle) ou la
       résistance de la LED.
    3. τ = 4,7 s, donc presque plein après 5 τ ≈ **24 secondes**.

---

**Fiche suivante** : [4.4 · Un clignotant sans cerveau](clignotant.md)
