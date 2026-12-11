# 2.1 · La résistance, un frein à courant

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** découvrir les résistances, apprendre à lire leur valeur
grâce aux anneaux de couleur, et vérifier avec le multimètre.

!!! materiel "Matériel"
    - [ ] Quelques résistances de valeurs différentes (220 Ω, 1 kΩ, 10 kΩ…)
    - [ ] Le multimètre

!!! danger "Sécurité"
    - Aucun danger dans cette fiche : on ne branche aucune pile.
    - Les pattes des résistances piquent un peu, attention aux yeux quand on les plie.

## Je découvre

!!! decouvre "Je découvre · dès 8 ans"
    Une résistance ressemble à un petit bonbon avec des rayures. Ces rayures ne sont pas
    là pour faire joli : c'est un **code secret** qui donne sa valeur !

1. Prends une résistance et pose-la devant toi, l'anneau **doré** à **droite**.
2. Note la couleur des trois anneaux de gauche, dans l'ordre.
3. Avec le tableau ci-dessous, transforme chaque couleur en chiffre.
4. Écris les deux premiers chiffres côte à côte, puis ajoute autant de **zéros** que
   le chiffre du troisième anneau.

| Couleur | Chiffre | | Couleur | Chiffre |
|---|---|---|---|---|
| ⚫ noir | 0 | | 🟢 vert | 5 |
| 🟤 marron | 1 | | 🔵 bleu | 6 |
| 🔴 rouge | 2 | | 🟣 violet | 7 |
| 🟠 orange | 3 | | ⚪ gris | 8 |
| 🟡 jaune | 4 | | ⚪ blanc | 9 |

**Exemple** : rouge, rouge, marron → 2, 2, et 1 zéro → **220 Ω** (220 ohms).

!!! tip "Pour retenir l'ordre des couleurs"
    Une phrase célèbre : « **N**e **M**angez **R**ien **O**u **J**eûnez, **V**oilà
    **B**ien **V**otre **G**rande **B**êtise » : noir, marron, rouge, orange, jaune,
    vert, bleu, violet, gris, blanc.

<div class="sim" data-sim="code-couleur"></div>

**Vérifier avec le multimètre**

5. Branche les cordons comme pour mesurer une tension (noir sur COM, rouge sur V).
6. Tourne le sélecteur sur **Ω**, calibre **20k** (ou 20 kΩ).
7. Pose une pointe sur chaque patte de la résistance. Lis la valeur. Est-ce la même
   que celle que tu as décodée ?

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
    Une résistance est faite d'une matière qui conduit **mal** le courant (souvent une
    fine couche de carbone ou de métal). Le courant passe, mais il est **freiné**.

Rappelle-toi l'image de l'eau du module 1 : une résistance, c'est un **tuyau étroit**.
Plus le tuyau est étroit, moins il passe d'eau, même si la pompe pousse aussi fort.

Sa valeur se mesure en **ohms**, avec le symbole **Ω** (la lettre grecque oméga) :

- 220 Ω : un petit frein ;
- 1 kΩ = 1 000 Ω (k veut dire « kilo », mille, comme dans kilomètre) ;
- 10 kΩ = 10 000 Ω : un gros frein ;
- 1 MΩ = 1 000 000 Ω (M pour « méga », un million).

Tu te souviens de la mine de crayon, au module 1 ? Elle laissait passer un tout petit
peu de courant. C'était une résistance, sans le savoir !

!!! question "Pourquoi le multimètre n'affiche pas exactement la bonne valeur ?"
    L'anneau doré veut dire **± 5 %**. Une résistance de 220 Ω peut mesurer entre 209
    et 231 Ω : c'est normal. Et si tu tiens les deux pattes avec tes doigts, ton corps
    ajoute un autre chemin pour le courant, ce qui fausse la mesure des grandes valeurs.
    Pose la résistance sur la table !

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    Les multiplicateurs, la tolérance, les valeurs normalisées et la puissance.

**Le troisième anneau est un multiplicateur** : c'est une puissance de 10. Marron
= ×10, rouge = ×100, orange = ×1 000, jaune = ×10 000… Les anneaux **or** (×0,1) et
**argent** (×0,01) servent pour les toutes petites valeurs.

**Le quatrième anneau donne la tolérance** : or = ± 5 %, argent = ± 10 %,
marron = ± 1 %. Les résistances de précision ont **cinq anneaux** : trois chiffres,
un multiplicateur et la tolérance (souvent marron).

**Pourquoi 220 et pas 200 ?** Les résistances sont fabriquées dans des **séries
normalisées**. La plus courante, **E12**, compte douze valeurs par décade :

\[
10,\ 12,\ 15,\ 18,\ 22,\ 27,\ 33,\ 39,\ 47,\ 56,\ 68,\ 82
\]

Chaque valeur est environ 21 % plus grande que la précédente (\(\sqrt[12]{10} \approx
1{,}21\)). Avec une tolérance de 10 %, les plages se touchent : n'importe quelle
résistance fabriquée tombe forcément dans une des valeurs.

**La puissance.** Une résistance transforme l'énergie électrique en **chaleur**. Les
résistances classiques de nos montages supportent **¼ W** (0,25 W). On verra comment
le calculer à la fiche suivante.

## Défi

1. Quelle est la valeur de : marron, noir, rouge, or ?
2. Quelles sont les couleurs d'une résistance de 4,7 kΩ ?
3. Tu mesures 985 Ω sur une résistance marquée 1 kΩ ± 5 %. Est-elle bonne ?

??? question "Réponses"
    1. 1, 0, et 2 zéros : **1 000 Ω = 1 kΩ**.
    2. 4 700 Ω → 4 (jaune), 7 (violet), 2 zéros (rouge) : **jaune, violet, rouge**, or.
    3. **Oui** : 5 % de 1 000 Ω, c'est 50 Ω. Elle peut mesurer entre 950 et 1 050 Ω.

---

**Fiche suivante** : [2.2 · La loi d'Ohm](loi-ohm.md)
