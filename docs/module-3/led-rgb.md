# 3.5 · La LED RGB

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** découvrir une LED qui sait faire **toutes les couleurs**, en
mélangeant du rouge, du vert et du bleu.

!!! materiel "Matériel"
    - [ ] Une LED RGB à **cathode commune** (4 pattes)
    - [ ] 3 résistances de 220 Ω
    - [ ] La pile plate 4,5 V, la plaque d'essai et des fils

!!! danger "Sécurité"
    - Chaque couleur a **sa propre** résistance de 220 Ω. Ne relie jamais une patte de
      couleur directement au + sans sa résistance.
    - La LED RGB peut être très lumineuse : ne la regarde pas de près, droit dans les
      yeux.

## Je découvre

!!! decouvre "Je découvre · dès 8 ans"
    Une LED RGB, ce sont **trois LED cachées dans une seule** : une rouge, une verte et
    une bleue. Qu'est-ce qu'on obtient en les allumant ensemble ?

1. Regarde les quatre pattes. La plus **longue** est la patte **commune** : elle va au
   **−** de la pile.
2. Les trois autres pattes sont les couleurs. Le plus souvent, dans l'ordre : **rouge**,
   (commune), **verte**, **bleue**. Vérifie avec la fiche de ta LED si tu l'as.
3. Plante la LED dans la plaque d'essai, chaque patte dans sa rangée.
4. Relie la patte commune au **−** de la pile.
5. Plante une résistance de 220 Ω devant **chaque** patte de couleur.
6. Avec un fil, relie le **+** de la pile à la résistance du **rouge**. Puis du vert. Puis
   du bleu. Note la couleur obtenue à chaque fois.
7. Avec deux ou trois fils, essaie maintenant les **mélanges** :

| Couleurs allumées | Couleur obtenue |
|---|---|
| rouge + vert | … |
| rouge + bleu | … |
| vert + bleu | … |
| rouge + vert + bleu | … |

<div class="sim" data-sim="rgb"></div>

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
    La lumière ne se mélange pas comme la peinture. En **lumière**, rouge + vert +
    bleu donne du **blanc** !

Dans la LED, les trois puces sont si proches que notre œil ne les distingue pas : il
voit le mélange. Et les mélanges de lumière donnent :

- rouge + vert = **jaune** ;
- rouge + bleu = **magenta** (un rose violet) ;
- vert + bleu = **cyan** (un bleu clair) ;
- rouge + vert + bleu = **blanc**.

Regarde l'écran de ta télé ou de ton téléphone à la loupe : il est fait de millions de
petits points rouges, verts et bleus. Exactement le même principe ! C'est d'ailleurs le
sens de **RGB** : *Red, Green, Blue* (en français, on dit parfois **RVB**).

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    Cathode ou anode commune, des seuils différents, et des millions de couleurs.

**Cathode commune ou anode commune ?** Dans une LED à **cathode commune**, les trois
cathodes (−) sont reliées : la patte commune va au −, et on alimente chaque couleur par
le +. Dans une LED à **anode commune**, c'est l'inverse : la patte commune va au +, et on
allume une couleur en reliant sa patte au − (toujours à travers une résistance). Si ta
LED ne s'allume pas, c'est peut-être une anode commune !

**Trois LED, trois seuils.** La puce rouge a un seuil d'environ 2 V, la verte et la
bleue d'environ 3 V. Avec la même résistance de 220 Ω sur 4,5 V, le rouge reçoit donc
plus de courant que les deux autres :

\[
I_\text{rouge} \approx \frac{4{,}5 - 2}{220} \approx 11\ \text{mA}
\qquad
I_\text{vert, bleu} \approx \frac{4{,}5 - 3}{220} \approx 7\ \text{mA}
\]

Pour un blanc bien équilibré, on choisit des résistances différentes (et on tient compte
de la sensibilité de l'œil, bien plus grande pour le vert).

**Des millions de couleurs.** Avec un fil, chaque couleur est soit allumée soit éteinte :
cela donne 2 × 2 × 2 = **8 combinaisons** (éteint compris). Pour avoir toutes les
nuances, il faudrait régler la luminosité de chaque couleur. Un microcontrôleur le fait
en allumant et éteignant chaque couleur des centaines de fois par seconde, plus ou moins
longtemps : c'est la **PWM**. Avec 256 niveaux par couleur, on obtient
256³ ≈ **16,7 millions** de couleurs. Rendez-vous au module 6 !

## Défi

1. Quelles couleurs faut-il allumer pour obtenir du jaune ?
2. Ta LED RGB ne s'allume pas quand la patte longue est au −. Que peux-tu essayer ?
3. Combien de couleurs différentes peut-on faire avec une LED RGB et trois interrupteurs
   (sans compter « éteint ») ?

??? question "Réponses"
    1. **Rouge + vert**.
    2. C'est peut-être une LED à **anode commune** : mets la patte longue au **+**, et
       relie les résistances des couleurs au **−**.
    3. **7** couleurs : rouge, vert, bleu, jaune, magenta, cyan et blanc.

---

**Suite** : [Bilan du module 3](bilan.md)
