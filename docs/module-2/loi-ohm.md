# 2.2 · La loi d'Ohm

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** découvrir la règle la plus célèbre de l'électronique :
la **loi d'Ohm**, qui relie la tension, le courant et la résistance.

!!! materiel "Matériel"
    - [ ] La pile plate 4,5 V
    - [ ] Une plaque d'essai et des fils (ou des fils à pinces crocodiles)
    - [ ] Des résistances de 220 Ω, 470 Ω, 1 kΩ et 10 kΩ
    - [ ] Le multimètre

!!! danger "Sécurité"
    - Dans cette fiche, on n'utilise **pas de résistance plus petite que 100 Ω** avec la
      pile plate : en dessous, le courant serait trop fort et la résistance chaufferait.
    - Pour mesurer le courant, on suit les étapes **dans l'ordre**, et on remet le
      multimètre en mode V⎓ à la fin.

!!! info "La plaque d'essai (breadboard)"
    C'est une plaquette percée de petits trous où l'on enfonce les pattes des
    composants, sans soudure. À l'intérieur, des lamelles de métal relient les trous
    **par rangées de 5** (les colonnes numérotées). Les longues lignes sur les bords,
    marquées **+** (rouge) et **−** (bleu), servent à distribuer la pile partout.
    Deux pattes dans la même rangée de 5 sont reliées, comme si on les avait attachées
    avec un fil.

## Je découvre

!!! decouvre "Je découvre · dès 10 ans"
    On va faire passer le courant d'une pile dans différentes résistances, et le
    mesurer. Qu'est-ce qui change ?

**Préparer le multimètre en ampèremètre** (pile débranchée !)

1. Cordon noir sur **COM**, cordon rouge sur la prise **mA** (souvent la même que V,
   marquée « VΩmA »).
2. Sélecteur sur **mA⎓**, calibre **200m** (ou 200 mA).

**Le montage**

3. Branche la résistance de **1 kΩ** dans la plaque d'essai.
4. Relie le **+** de la pile à une patte de la résistance.
5. Relie l'autre patte de la résistance à la pointe **rouge** du multimètre.
6. Relie la pointe **noire** au **−** de la pile. Le multimètre fait partie de la
   boucle : il compte le courant qui passe.
7. Lis le courant en mA, et note-le dans le tableau.
8. Débranche la pile, change la résistance, rebranche, mesure. Fais-le pour chaque
   résistance.

| Résistance | Courant mesuré |
|---|---|
| 220 Ω | … mA |
| 470 Ω | … mA |
| 1 kΩ | … mA |
| 10 kΩ | … mA |

9. **Observe** : quand la résistance est plus grande, le courant est-il plus grand ou
   plus petit ?
10. Quand tu as fini : cordon rouge sur **V**, sélecteur sur **V⎓**.

<div class="sim" data-sim="ohm"></div>

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
    Plus la résistance est **grande**, plus le courant est **petit**. Et plus la tension
    est grande, plus le courant est grand. Tout ça tient dans une petite formule.

Reprends l'image de l'eau : la pile est une pompe, la résistance un tuyau étroit.

- Si la pompe pousse **deux fois plus fort** (tension double), il passe **deux fois
  plus d'eau** (courant double).
- Si le tuyau est **deux fois plus étroit** (résistance double), il passe **deux fois
  moins d'eau** (courant divisé par deux).

Le physicien allemand **Georg Ohm** a découvert cette règle en 1827. On l'écrit :

\[
I = \frac{U}{R}
\]

« Le courant, c'est la tension divisée par la résistance. » Avec des volts et des ohms,
on obtient des ampères.

**Vérifions avec tes mesures** : 4,5 V ÷ 1 000 Ω = 0,0045 A = **4,5 mA**. Ton multimètre
a dû afficher à peu près ça !

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    Les trois formes de la loi, le triangle magique, et la chaleur.

La loi d'Ohm s'écrit de trois façons, selon ce qu'on cherche :

\[
U = R \times I \qquad I = \frac{U}{R} \qquad R = \frac{U}{I}
\]

Pour s'en souvenir, on utilise le **triangle U-R-I** : U en haut, R et I en bas. On
cache avec le doigt ce qu'on cherche, et le triangle donne la formule.

```text
      /\
     /U \
    /----\
   / R  I \
  /________\
```

**Les unités qui vont ensemble** : volts, ohms, ampères. Si tu travailles en kΩ, le
courant sort en **mA** : \(4{,}5\ \text{V} \div 1\ \text{k}\Omega = 4{,}5\ \text{mA}\).
C'est très pratique.

**Pourquoi tes mesures ne tombent pas pile ?** La pile plate neuve fait plutôt
4,7 V que 4,5 V, la résistance a une tolérance de 5 %, et la pile elle-même a une
petite **résistance interne** qui fait baisser sa tension quand le courant augmente.

**La chaleur.** La puissance dissipée dans une résistance vaut :

\[
P = U \times I = R \times I^2 = \frac{U^2}{R}
\]

Avec 4,5 V sur 220 Ω : \(P = 4{,}5^2 / 220 \approx 0{,}09\ \text{W}\), bien en dessous
des 0,25 W d'une résistance classique. Avec 47 Ω, on aurait \(0{,}43\ \text{W}\) : la
résistance chaufferait au point de brûler les doigts, et finirait par griller. Voilà
pourquoi on s'arrête à 100 Ω dans cette fiche.

!!! info "Une loi pas si universelle"
    La loi d'Ohm marche très bien pour les résistances (on dit qu'elles sont
    « ohmiques »). Mais pas pour tout : le filament de l'ampoule du module 1 change de
    résistance en chauffant, et la LED, on va le voir, ne suit pas du tout cette loi.

## Défi

1. Une pile de 9 V alimente une résistance de 1 kΩ. Quel est le courant ?
2. On veut 10 mA avec une pile de 4,5 V. Quelle résistance faut-il ?
3. Si je remplace la pile de 4,5 V par une pile de 9 V, sans changer la résistance,
   que devient le courant ?

??? question "Réponses"
    1. \(I = 9 / 1000 = 0{,}009\ \text{A} =\) **9 mA**.
    2. \(R = 4{,}5 / 0{,}01 =\) **450 Ω** (en pratique, on prendra 470 Ω).
    3. La tension double, donc le courant **double**.

---

**Fiche suivante** : [2.3 · Pourquoi une LED a besoin d'une résistance](led-resistance.md)
