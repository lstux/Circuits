# 1.3 · Le multimètre

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 9 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** apprendre à te servir de l'outil préféré des
électroniciens : le **multimètre**. Avec lui, on peut enfin « voir » l'électricité.

!!! materiel "Matériel"
    - [ ] 1 multimètre avec ses deux cordons (un noir, un rouge)
    - [ ] Des piles : une AA neuve, une AA usée, la pile plate 4,5 V, une pile 9 V si tu en as
    - [ ] Le circuit de la fiche 1.1
    - [ ] 1 fil à pinces crocodiles

!!! danger "Sécurité"
    - Le multimètre sert **uniquement sur nos piles**. On ne met jamais ses pointes
      dans une prise de courant.
    - Avant de toucher une pile avec les pointes, on **vérifie toujours la position
      du sélecteur**. Dans cette fiche, on utilise seulement deux positions : **V⎓**
      (tension) et **continuité** (le symbole qui ressemble à une onde sonore 🔊).
    - On ne pose jamais les deux pointes sur une pile quand le sélecteur est sur
      **A** ou **mA** (courant) : ça revient à faire un court-circuit à travers
      l'appareil.

## Je découvre

!!! decouvre "Je découvre · dès 9 ans"
    Ta pile AA est-elle encore bonne ? Le multimètre va te le dire.

**Préparer le multimètre**

1. Branche le cordon **noir** dans la prise marquée **COM**.
2. Branche le cordon **rouge** dans la prise marquée **V** (souvent « VΩmA »).
   Attention, n'utilise pas la prise **10A**.
3. Tourne le sélecteur sur **V⎓** (V avec un trait plein et des pointillés, c'est
   la tension « continue », celle des piles). S'il y a plusieurs calibres, choisis
   **20**.

**Mesurer une pile**

4. Pose la pointe **rouge** sur le **+** de la pile AA neuve, et la pointe **noire**
   sur le **−**.
5. Lis l'écran et note le nombre.
6. Recommence avec la pile usée, la pile plate et la pile 9 V.
7. **Expérience bonus** : inverse les pointes (rouge sur le −, noir sur le +).
   Qu'est-ce qui change à l'écran ?

<figure markdown>
![Le cordon noir va de la prise COM au moins de la pile. Le cordon rouge va de la prise V au plus de la pile. Le sélecteur est sur V continu 20, l'écran affiche 1.58.](../assets/img/multimetre-tension.svg){ .schema width="520" }
<figcaption>Rouge sur le +, noir sur le −, sélecteur sur V⎓.</figcaption>
</figure>

!!! tip "Pas de matériel sous la main ?"
    Entraîne-toi d'abord avec le multimètre virtuel : tu peux tout essayer, même les erreurs, sans rien abîmer.

<div class="sim" data-sim="multimetre"></div>

| Pile | Écrit sur la pile | Mesuré |
|---|---|---|
| AA neuve | 1,5 V | … |
| AA usée | 1,5 V | … |
| Pile plate | 4,5 V | … |
| Pile 9 V | 9 V | … |

**Tester un fil avec la continuité**

8. Tourne le sélecteur sur le symbole **continuité** (🔊).
9. Touche les deux pointes l'une contre l'autre : le multimètre **bipe**.
10. Pose une pointe à chaque bout d'un fil à pinces crocodiles : s'il bipe, le fil est
    bon. S'il reste muet, le fil est coupé à l'intérieur !

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
    Le multimètre, c'est **plusieurs appareils de mesure en un** (d'où son nom).
    On choisit ce qu'on veut mesurer avec le sélecteur.

- En position **V⎓**, c'est un **voltmètre** : il mesure la **tension**, la « force de
  poussée » entre ses deux pointes.
- En position **continuité**, il vérifie si le courant **peut passer** d'une pointe à
  l'autre, et il bipe si c'est le cas. C'est parfait pour trouver un fil cassé.

**Ce que disent tes mesures :**

- Une pile AA **neuve** affiche souvent un peu **plus** que 1,5 V (autour de 1,6 V).
  C'est normal : 1,5 V est une valeur « moyenne ».
- Une pile **usée** affiche **moins** (1,3 V, 1,2 V, voire moins). Elle pousse moins
  fort, et c'est pour ça que les jouets ralentissent quand les piles faiblissent.
- Quand tu inverses les pointes, un **signe moins** (−) apparaît devant le nombre. Le
  multimètre te dit : « attention, le + est de l'autre côté ». Ça ne l'abîme pas.

!!! tip "La mesure à vide"
    Une pile un peu fatiguée peut afficher une tension correcte quand elle ne fait
    rien, et s'écrouler dès qu'elle doit allumer quelque chose. Pour le voir, mesure
    la tension de la pile plate **pendant** que l'ampoule est allumée : pose les pointes
    sur les deux lamelles, sans rien débrancher. La tension baisse un peu par rapport à
    la mesure à vide.

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    Mesurer le courant, et pourquoi on branche le multimètre différemment.

**Tension : en parallèle.** Pour mesurer une tension, on pose les pointes **de part et
d'autre** de l'élément, sans rien débrancher. Le voltmètre est « à côté » du circuit,
en **parallèle**. Il est conçu pour ne laisser passer presque aucun courant.

**Courant : en série.** Pour mesurer le courant, il faut que le courant **traverse**
l'appareil. On doit donc **ouvrir** le circuit et y insérer le multimètre, comme un
compteur d'eau qu'on intercale dans le tuyau. Le multimètre est alors en **série**.
En position ampèremètre, l'appareil se comporte presque comme un simple fil : c'est
pour ça qu'il ne faut **jamais** le poser directement sur une pile dans cette position.

**Mesurer le courant de l'ampoule** (pour les plus grands, avec prudence) :

1. Circuit **débranché**. Déplace le cordon rouge dans la prise **10A** (la plus
   costaude, une ampoule consomme trop pour la prise mA de beaucoup de multimètres).
2. Sélecteur sur **10A⎓** (ou A⎓).
3. Décroche le fil qui va de la pile au **+** de la douille. Relie : pile **+** →
   pointe **rouge**, puis pointe **noire** → douille. Le multimètre fait maintenant
   partie de la boucle.
4. L'ampoule s'allume, l'écran affiche le courant : typiquement **0,2 à 0,3 A** pour
   une petite ampoule de lampe de poche.
5. **Important** : quand tu as fini, remets **tout de suite** le cordon rouge dans la
   prise **V** et le sélecteur sur **V⎓**. Oublier le cordon dans la prise A est
   l'erreur classique qui fait griller le fusible du multimètre à la mesure suivante.

Avec la tension mesurée aux bornes de l'ampoule et ce courant, tu peux calculer sa
puissance : \(P = U \times I\). Par exemple \(4{,}2\ \text{V} \times 0{,}25\ \text{A}
\approx 1\ \text{W}\).

**Les autres positions** que tu verras sur ton multimètre :

| Symbole | Mesure | Module |
|---|---|---|
| V⎓ | Tension continue (piles, USB) | 1 |
| V~ | Tension alternative (secteur : **on ne s'en sert pas**) | – |
| A⎓, mA⎓ | Courant continu | 1, 2 |
| Ω | Résistance | 2 |
| ▶\| | Test de diode | 3 |
| 🔊 | Continuité | 1 |

## Défi

1. Tu mesures ta pile et l'écran affiche **−1.48**. Que s'est-il passé ? La pile
   est-elle bonne ?
2. Pourquoi ne doit-on jamais mettre les pointes sur une pile quand le sélecteur est
   sur **A** ?
3. Ta lampe de poche ne marche plus, mais les piles affichent 1,55 V chacune. Avec la
   position continuité, comment chercherais-tu la panne ?

??? question "Réponses"
    1. Les pointes sont **inversées** (rouge sur le −). La pile est bonne : elle fait
       1,48 V, un peu fatiguée mais utilisable.
    2. En position ampèremètre, le multimètre se comporte comme un fil : ce serait un
       **court-circuit**. Le fusible de l'appareil grillerait (ou pire).
    3. On teste chaque morceau du chemin, **piles retirées** : les fils et lamelles,
       l'interrupteur (il doit biper en position « marche » et rester muet en position
       « arrêt »), et l'ampoule (une ampoule dont le filament est cassé ne bipe pas).

---

**Fiche suivante** : [1.4 · Conducteurs et isolants](conducteurs-isolants.md)
