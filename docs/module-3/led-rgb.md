# 3.5 · La LED RGB

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** découvrir une LED qui sait faire **toutes les couleurs**, en
mélangeant du rouge, du vert et du bleu.

<div class="parcours" data-fiche="3.5" data-module="3" markdown>

<div class="etape" data-titre="Une LED à quatre pattes" markdown>

<div class="bulle hase" markdown>
![La hase tient une LED](../assets/mascottes/hase-led.webp)

**La hase** : regarde, une LED avec **quatre** pattes ! Elle s'appelle RGB : Red, Green, Blue. Rouge, vert, bleu.
</div>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : trois couleurs dans une seule LED ! Si on allume les trois en même temps, ça va faire du marron, comme quand je mélange toute ma peinture.
</div>

<div class="quiz hypothese" markdown>
**Rouge + vert + bleu allumés ensemble, ça donne…**

- [ ] Du marron :: C'est le pari du renard, comme avec la peinture. On teste !
- [ ] Du noir :: On teste !
- [ ] Du blanc :: Audacieux ! On teste.
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Une LED RGB à **cathode commune** (4 pattes)
    - [ ] 3 résistances de 220 Ω
    - [ ] La pile plate 4,5 V, la plaque d'essai et des fils

!!! danger "Sécurité"
    - Chaque couleur a **sa propre** résistance de 220 Ω. Ne relie jamais une patte de
      couleur directement au + sans sa résistance.
    - La LED RGB peut être très lumineuse : ne la regarde pas de près, droit dans les
      yeux.

</div>

<div class="etape" data-titre="On branche les trois couleurs" markdown>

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

</div>

<div class="etape" data-titre="À toi de mélanger" data-defi="rgb-blanc" markdown>

<div class="defi" markdown>
**Défi** : obtiens du **jaune**, puis du **blanc**.
</div>

<div class="sim" data-sim="rgb"></div>

<div class="reaction" data-quand="rgb-jaune" markdown>

<div class="bulle renard" markdown>
![Le renard étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : rouge + vert = jaune ?! Avec la peinture, ça fait du marron tout moche.
</div>

</div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase ravi](../assets/mascottes/hase-eureka.webp)

**La hase** : les trois ensemble donnent du **blanc** ! La lumière ne se mélange pas comme la peinture.
</div>

<div class="bulle renard" markdown>
![Le renard embêté](../assets/mascottes/renard-oups.webp)

**Le renard** : perdu pour le marron. Mais j'ai appris un truc : l'écran de la tablette est plein de minuscules LED rouges, vertes et bleues !
</div>

</div>

</div>

<div class="etape" data-titre="Mélanger la lumière" data-niveau="2" markdown>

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

</div>

<div class="etape" data-titre="Anode commune et PWM" data-niveau="3" markdown>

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

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Quelles couleurs faut-il allumer pour obtenir du jaune ?**

- [x] Rouge + vert :: En lumière, rouge + vert donne du jaune.
- [ ] Rouge + bleu :: Rouge + bleu donne du magenta (rose violacé).
- [ ] Vert + bleu :: Vert + bleu donne du cyan (bleu clair).
</div>

<div class="quiz" markdown>
**Combien de couleurs peut-on faire avec une LED RGB et trois interrupteurs (sans compter « éteint ») ?**

- [ ] 3 :: On peut aussi allumer deux ou trois couleurs à la fois.
- [x] 7 :: Rouge, vert, bleu, jaune, magenta, cyan et blanc.
- [ ] 8 :: Presque : 8 combinaisons, mais l'une d'elles est « tout éteint ».
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle hase" markdown>
![La hase content](../assets/mascottes/hase-content.webp)

**La hase** : le module 3 est presque fini ! Il reste le bilan, avec un testeur de piles à fabriquer. Et un badge !
</div>

[Suite : Bilan du module 3 →](bilan.md){ .md-button .md-button--primary }

</div>

</div>
