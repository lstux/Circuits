# 2.2 · La loi d'Ohm

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** découvrir la règle la plus célèbre de l'électronique :
la **loi d'Ohm**, qui relie la tension, le courant et la résistance.

<div class="parcours" data-fiche="2.2" data-module="2" markdown>

<div class="etape" data-titre="Qui freine le plus ?" markdown>

<div class="bulle renard" markdown>
![Le renard tient une pile](../assets/mascottes/renard-pile.webp)

**Le renard** : on a des résistances de 220 Ω, 470 Ω, 1 kΩ et 10 kΩ. Moi je dis que plus le nombre est grand, plus il passe de courant. Un grand nombre, c'est plus fort !
</div>

<div class="bulle hase" markdown>
![La hase perplexe](../assets/mascottes/hase-perplexe.webp)

**La hase** : moi j'aurais dit le contraire : une résistance, ça freine. Plus elle est grande, plus elle freine, non ?
</div>

<div class="quiz hypothese" markdown>
**Avec la plus grande résistance (10 kΩ), le courant sera…**

- [ ] Le plus grand :: C'est le pari du renard. On mesure !
- [ ] Le plus petit :: C'est le pari de la hase. On mesure !
- [ ] Pareil qu'avec les autres :: On mesure !
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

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

<div class="bulle hase" markdown>
![La hase avec le multimètre](../assets/mascottes/hase-multimetre.webp)

**La hase** : attention, aujourd'hui le multimètre mesure le **courant**. On le branche **dans** la boucle, et jamais directement sur la pile.
</div>

</div>

<div class="etape" data-titre="On mesure le courant" markdown>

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

</div>

<div class="etape" data-titre="La formule secrète" markdown>

<div class="bulle hase" markdown>
![La hase ravi](../assets/mascottes/hase-eureka.webp)

**La hase** : j'avais raison : plus la résistance est grande, plus le courant est **petit**.
</div>

<div class="bulle renard" markdown>
![Le renard embêté](../assets/mascottes/renard-oups.webp)

**Le renard** : bon, j'ai perdu mon pari. Mais j'ai remarqué autre chose : avec une pile plus forte, le courant monte. Il doit y avoir un lien entre les trois.
</div>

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

</div>

<div class="etape" data-titre="À toi de régler" data-defi="ohm-10ma" markdown>

<div class="defi" markdown>
**Défi** : règle la tension et la résistance pour obtenir un courant d'environ **10 mA** (entre 9 et 11 mA).
</div>

<div class="sim" data-sim="ohm"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : 10 mA ! Et il y a plusieurs façons d'y arriver : petite tension avec petite résistance, ou grande tension avec grande résistance.
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : c'est exactement ce que dit la formule : I = U ÷ R. Si on double U et R en même temps, I ne change pas.
</div>

</div>

</div>

<div class="etape" data-titre="Puissance et calculs de pro" data-niveau="3" markdown>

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

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Une pile de 9 V alimente une résistance de 1 kΩ. Quel est le courant ?**

- [ ] 9 A :: Il faut d'abord écrire 1 kΩ en ohms : 1 000 Ω. 9 ÷ 1 000 ne fait pas 9.
- [x] 9 mA :: I = 9 ÷ 1 000 = 0,009 A, soit 9 mA.
- [ ] 0,9 mA :: Une erreur de virgule : 9 ÷ 1 000 = 0,009 A, soit 9 mA.
</div>

<div class="quiz" markdown>
**On veut 10 mA avec une pile de 4,5 V. Quelle résistance faut-il ?**

- [x] Environ 450 Ω (on prendra 470 Ω) :: R = 4,5 ÷ 0,01 = 450 Ω. Cette valeur n'existe pas, on prend la plus proche : 470 Ω.
- [ ] 45 Ω :: Attention à l'unité : 10 mA = 0,01 A. 4,5 ÷ 0,01 = 450 Ω.
- [ ] 4,5 kΩ :: Ça ferait seulement 1 mA. R = 4,5 ÷ 0,01 = 450 Ω.
</div>

<div class="quiz" markdown>
**On remplace la pile de 4,5 V par une pile de 9 V, sans changer la résistance. Le courant…**

- [x] Double :: La tension double, donc le courant double.
- [ ] Est divisé par deux :: C'est l'inverse : plus de poussée, plus de courant.
- [ ] Ne change pas :: La résistance n'a pas changé, mais la poussée a doublé : le courant double.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle renard" markdown>
![Le renard ravi](../assets/mascottes/renard-eureka.webp)

**Le renard** : maintenant qu'on sait calculer un courant, on peut enfin allumer une LED. J'en ai une rouge toute neuve !
</div>

[Suite : 2.3 · Pourquoi une LED a besoin d'une résistance →](led-resistance.md){ .md-button .md-button--primary }

</div>

</div>
