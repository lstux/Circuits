# 3.2 · Chaque LED a son seuil

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 9 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** découvrir que chaque couleur de LED a besoin d'une
« poussée » minimale pour s'allumer : sa **tension de seuil**.

!!! materiel "Matériel"
    - [ ] Des LED de plusieurs couleurs : rouge, jaune, verte, bleue, blanche
    - [ ] Une résistance de 150 Ω et une de 220 Ω
    - [ ] Une pile AA, un boîtier de 2 piles AA (3 V) et la pile plate 4,5 V
    - [ ] La plaque d'essai, des fils et le multimètre

!!! danger "Sécurité"
    - La résistance reste **toujours** en série avec la LED.
    - Avec la pile plate 4,5 V, on utilise la résistance de **220 Ω** (avec 150 Ω, une
      LED rouge recevrait un peu trop de courant).

## Je découvre

!!! decouvre "Je découvre · dès 9 ans"
    Toutes les LED s'allument-elles avec la même pile ?

**L'expérience des piles**

1. Monte une LED **rouge** avec la résistance de **150 Ω**, comme au module 2.
2. Branche-la sur **une seule pile AA** (1,5 V). S'allume-t-elle ?
3. Branche-la sur **2 piles AA** (3 V). Et maintenant ?
4. Recommence avec une LED **bleue** (ou blanche) : 1 pile, puis 2 piles.
5. Note tes résultats :

| LED | 1 pile (1,5 V) | 2 piles (3 V) |
|---|---|---|
| rouge | … | … |
| jaune | … | … |
| verte | … | … |
| bleue | … | … |

<div class="sim" data-sim="seuil"></div>

**Mesurer le seuil** (avec un adulte)

6. Monte la LED rouge avec la résistance de **220 Ω** sur la pile plate 4,5 V. Elle
   brille.
7. Multimètre en **V⎓**. Pose la pointe rouge sur la patte longue de la LED, la noire
   sur la patte courte. Note la tension.
8. Recommence avec chaque couleur.

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
    Une LED ne s'allume que si la pile pousse **plus fort** qu'une certaine valeur :
    c'est sa **tension de seuil**. Et chaque couleur a la sienne.

C'est un peu comme une **marche** à franchir : tant que la pile ne pousse pas assez
fort, le courant ne passe pas la marche, et la LED reste éteinte. Une fois la marche
franchie, la LED s'allume.

| Couleur | Tension de seuil (environ) |
|---|---|
| 🔴 rouge | 1,8 à 2,0 V |
| 🟠 orange, 🟡 jaune | 1,9 à 2,2 V |
| 🟢 verte | 2,0 à 3,2 V (selon le modèle) |
| 🔵 bleue | 2,8 à 3,3 V |
| ⚪ blanche | 2,8 à 3,3 V |

Une pile AA (1,5 V) ne suffit pour **aucune** LED. Deux piles (3 V) suffisent bien pour
une LED rouge, mais tout juste pour une bleue ou une blanche : elle brille à peine.

Quand la LED est allumée, la tension que tu as mesurée à ses bornes est à peu près sa
tension de seuil. **Le reste** de la tension de la pile, c'est la résistance qui le
prend.

!!! question "Et les LED blanches ?"
    Une LED blanche est souvent une LED **bleue** recouverte d'une poudre jaune
    (du phosphore) qui transforme une partie du bleu en jaune. Bleu + jaune, notre œil
    voit du blanc. C'est pour ça qu'elle a le même seuil qu'une bleue !

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    Pourquoi le bleu demande plus de tension que le rouge.

**La lumière est faite de grains d'énergie, les photons.** Dans une LED, chaque électron
qui franchit la jonction peut produire **un photon**. L'énergie du photon détermine sa
couleur : le rouge transporte peu d'énergie, le bleu beaucoup plus.

L'énergie d'un photon de longueur d'onde \(\lambda\) vaut \(E = \dfrac{h\,c}{\lambda}\).
Exprimée en électronvolts (eV), on a l'approximation pratique :

\[
E\ (\text{eV}) \approx \frac{1240}{\lambda\ (\text{nm})}
\]

| Couleur | Longueur d'onde | Énergie du photon |
|---|---|---|
| rouge | 630 nm | ≈ 2,0 eV |
| vert | 525 nm | ≈ 2,4 eV |
| bleu | 470 nm | ≈ 2,6 eV |

Pour fournir un photon de 2 eV, chaque électron doit avoir été « poussé » d'environ 2 V :
c'est l'origine de la tension de seuil. Elle est donc **liée à la couleur**. (En
pratique, les seuils sont un peu au-dessus de ces valeurs, à cause des pertes dans le
composant.)

**Les LED vertes** existent en deux technologies : les anciennes (vert-jaune pâle, autour
de 2,1 V) et les modernes, d'un vert franc, fabriquées comme les bleues (autour de 3 V).
D'où la grande plage du tableau.

**Le mode ▶| du multimètre** envoie souvent moins de 3 V : il affiche le seuil d'une LED
rouge (et la fait même luire un peu), mais peut afficher « OL » pour une LED bleue.

## Défi

1. Une LED bleue a un seuil de 3 V. S'allumera-t-elle avec deux piles AA neuves (3,2 V) ?
   Et avec deux piles usées (2,6 V) ?
2. Pourquoi la tension aux bornes de la LED ne change presque pas quand on change la
   résistance ?
3. Une Raspberry Pi Pico sort 3,3 V. Quelles couleurs de LED peut-elle allumer
   confortablement ?

??? question "Réponses"
    1. Avec 3,2 V, **à peine** (juste au-dessus du seuil). Avec 2,6 V, **non** : on est
       sous le seuil.
    2. Parce qu'une LED, comme toute diode, garde une tension presque constante une fois
       allumée. C'est le **courant** qui change, et donc la lumière.
    3. Les **rouges, oranges et jaunes**, sans problème. Les bleues, blanches et vertes
       modernes s'allument, mais avec très peu de marge : on en reparle à la fiche
       suivante.

---

**Fiche suivante** : [3.3 · Calculer la résistance d'une LED](calcul-resistance.md)
