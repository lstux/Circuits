# 3.2 · Chaque LED a son seuil

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 9 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** découvrir que chaque couleur de LED a besoin d'une
« poussée » minimale pour s'allumer : sa **tension de seuil**.

<div class="parcours" data-fiche="3.2" data-module="3" markdown>

<div class="etape" data-titre="Le mystère de la LED verte" markdown>

<div class="bulle renard" markdown>
![Le renard perplexe](../assets/mascottes/renard-perplexe.webp)

**Le renard** : dans ma veilleuse du module 2, la LED verte s'allumait plus tard que la rouge. Elle était fatiguée ?
</div>

<div class="bulle hase" markdown>
![La hase tient une LED](../assets/mascottes/hase-led.webp)

**La hase** : j'ai une idée pour le vérifier : on essaie chaque couleur avec une seule pile AA, puis avec deux.
</div>

<div class="quiz hypothese" markdown>
**Avec une seule pile AA (1,5 V), quelles LED vont s'allumer ?**

- [ ] Toutes :: On teste !
- [ ] Seulement certaines couleurs :: On teste !
- [ ] Aucune :: On teste !
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Des LED de plusieurs couleurs : rouge, jaune, verte, bleue, blanche
    - [ ] Une résistance de 150 Ω et une de 220 Ω
    - [ ] Une pile AA, un boîtier de 2 piles AA (3 V) et la pile plate 4,5 V
    - [ ] La plaque d'essai, des fils et le multimètre

!!! danger "Sécurité"
    - La résistance reste **toujours** en série avec la LED.
    - Avec la pile plate 4,5 V, on utilise la résistance de **220 Ω** (avec 150 Ω, une
      LED rouge recevrait un peu trop de courant).

</div>

<div class="etape" data-titre="L'expérience des piles" markdown>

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

</div>

<div class="etape" data-titre="À toi de trouver le seuil" data-defi="seuil-bleue-juste" markdown>

<div class="defi" markdown>
**Défi** : trouve la **plus petite pile** qui allume la LED **bleue**.
</div>

<div class="sim" data-sim="seuil"></div>

<div class="reaction" data-quand="seuil-eteinte" markdown>

<div class="bulle renard" markdown>
![Le renard embêté](../assets/mascottes/renard-oups.webp)

**Le renard** : éteinte ! La pile ne pousse pas assez fort pour cette couleur. Ce n'est pas la LED qui est fatiguée, c'est la pile qui est trop faible pour elle.
</div>

</div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase ravi](../assets/mascottes/hase-eureka.webp)

**La hase** : avec 2 piles AA, la bleue s'allume tout juste. Chaque couleur a sa **tension de seuil** : 1,8 V pour la rouge, presque 3 V pour la bleue !
</div>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : voilà le mystère de ma veilleuse : la verte avait besoin de plus de poussée que la rouge.
</div>

</div>

</div>

<div class="etape" data-titre="Mesurer le seuil" markdown>

**Mesurer le seuil** (avec un adulte)

6. Monte la LED rouge avec la résistance de **220 Ω** sur la pile plate 4,5 V. Elle
   brille.
7. Multimètre en **V⎓**. Pose la pointe rouge sur la patte longue de la LED, la noire
   sur la patte courte. Note la tension.
8. Recommence avec chaque couleur.

</div>

<div class="etape" data-titre="La tension de seuil" data-niveau="2" markdown>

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

</div>

<div class="etape" data-titre="La couleur et l'énergie" data-niveau="3" markdown>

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

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Une LED bleue a un seuil de 3 V. S'allume-t-elle avec deux piles AA usées (2,6 V) ?**

- [ ] Oui :: 2,6 V est sous le seuil de 3 V : la pile ne pousse pas assez fort.
- [x] Non :: 2,6 V est sous le seuil : elle reste éteinte.
</div>

<div class="quiz" markdown>
**Une Raspberry Pi Pico sort 3,3 V. Quelles LED peut-elle allumer confortablement ?**

- [x] Les rouges, oranges et jaunes :: Leur seuil est autour de 2 V : il reste de la marge. Les bleues et blanches s'allument, mais avec très peu de marge.
- [ ] Seulement les bleues :: C'est l'inverse : les bleues ont le seuil le plus haut, presque 3 V.
- [ ] Aucune :: 3,3 V suffit largement pour une LED rouge (seuil 1,8 V).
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

**La hase** : chaque LED a son seuil… Alors la bonne résistance n'est pas la même pour toutes ! Il doit y avoir une recette pour la calculer.
</div>

[Suite : 3.3 · Calculer la résistance d'une LED →](calcul-resistance.md){ .md-button .md-button--primary }

</div>

</div>
