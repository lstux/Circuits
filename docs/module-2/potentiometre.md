# 2.5 · Le potentiomètre

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 9 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** fabriquer un **variateur de lumière** pour ta LED, puis
découvrir le **pont diviseur**, qui sert partout en électronique.

<div class="parcours" data-fiche="2.5" data-module="2" markdown>

<div class="etape" data-titre="Un bouton pour la lumière" markdown>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : j'ai trouvé un composant avec un bouton qui tourne et **trois** pattes. La notice dit « potentiomètre ». On pourrait régler la lumière de la LED avec !
</div>

<div class="bulle hase" markdown>
![La hase perplexe](../assets/mascottes/hase-perplexe.webp)

**La hase** : trois pattes pour une résistance ? Les autres n'en ont que deux. À quoi sert la troisième ?
</div>

<div class="quiz hypothese" markdown>
**À ton avis, à quoi sert la patte du milieu ?**

- [ ] Elle ne sert à rien :: On va voir !
- [ ] C'est elle qui bouge quand on tourne :: On va voir !
- [ ] C'est une deuxième entrée pour la pile :: On va voir !
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Un potentiomètre de 10 kΩ (avec un bouton ou une tige à tourner)
    - [ ] Une LED rouge et une résistance de 220 Ω
    - [ ] La pile plate 4,5 V, la plaque d'essai et des fils
    - [ ] Le multimètre

!!! danger "Sécurité"
    - La résistance de **220 Ω reste toujours** en série avec la LED. Sans elle, le
      bouton tourné à fond reviendrait à brancher la LED sans protection.

</div>

<div class="etape" data-titre="Le variateur et le pont diviseur" markdown>

**Le variateur**

1. Regarde le potentiomètre : il a **trois pattes**. Celle du milieu s'appelle le
   **curseur**.
2. Plante le potentiomètre dans la plaque d'essai (chaque patte dans une rangée).
3. Relie le **+** de la pile à une patte **du bout** du potentiomètre.
4. Relie le **curseur** (patte du milieu) à la résistance de 220 Ω.
5. Relie l'autre patte de la résistance à la patte longue de la LED, et la patte courte
   au **−** de la pile.
6. Tourne doucement le bouton d'un côté à l'autre. **Observe** la LED.

**Le pont diviseur**

7. Débranche tout. Relie maintenant les **deux pattes du bout** du potentiomètre au +
   et au − de la pile.
8. Multimètre en **V⎓**, calibre 20. Pointe noire sur le **−** de la pile, pointe rouge
   sur le **curseur**.
9. Tourne le bouton en lisant l'écran. Quelle est la plus petite valeur ? Et la plus
   grande ?

<div class="bulle hase" markdown>
![La hase ravi](../assets/mascottes/hase-eureka.webp)

**La hase** : la patte du milieu, c'est le **curseur** : il glisse sur une piste résistante quand on tourne. Plus il est loin, plus le chemin est long, plus ça freine.
</div>

</div>

<div class="etape" data-titre="À toi de régler" data-defi="pot-1v5" markdown>

<div class="defi" markdown>
**Défi** : en mode variateur, fais briller la LED **au maximum**. Puis passe en pont diviseur et règle la sortie sur **1,5 V** environ.
</div>

<div class="sim" data-sim="potentiometre"></div>

<div class="reaction" data-quand="pot-max" markdown>

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : LED à fond ! Mais attends… à fond, le potentiomètre ne freine plus rien. Heureusement que la 220 Ω est toujours là pour la protéger.
</div>

</div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : 1,5 V avec une pile de 4,5 V : le curseur au tiers de la course. Le potentiomètre découpe la tension comme un gâteau !
</div>

</div>

</div>

<div class="etape" data-titre="Dans le potentiomètre" data-niveau="2" markdown>

À l'intérieur du potentiomètre, il y a une **piste résistante** en arc de cercle, et
un **curseur** qui glisse dessus quand on tourne le bouton.

**Dans le variateur**, le courant entre par un bout de la piste et ressort par le
curseur. Selon la position du bouton, il traverse **un long morceau** de piste (gros
frein, la LED brille peu) ou **un petit morceau** (petit frein, la LED brille fort).
La résistance de 220 Ω, elle, est toujours là pour que la LED reste protégée, même
quand le potentiomètre ne freine plus du tout.

**Dans le pont diviseur**, la pile est branchée sur toute la piste. Le curseur coupe
la piste en deux morceaux, et la tension de la pile se **partage** entre eux. Le
multimètre mesure la tension d'un des deux morceaux : de 0 V (curseur tout en bas) à
4,5 V (curseur tout en haut).

!!! question "À quoi ça sert ?"
    Un pont diviseur transforme la position d'un bouton en **tension**. C'est
    exactement comme ça qu'une Arduino ou une Pico « lit » un potentiomètre : elle
    mesure la tension du curseur. On s'en servira au module 6 !

</div>

<div class="etape" data-titre="Le pont diviseur en formule" data-niveau="3" markdown>

Deux résistances \(R_1\) (en haut) et \(R_2\) (en bas) en série sur une tension \(U\).
Le courant est le même dans les deux : \(I = U / (R_1 + R_2)\). La tension aux bornes
de \(R_2\) vaut donc :

\[
U_\text{sortie} = U \times \frac{R_2}{R_1 + R_2}
\]

Avec un potentiomètre de 10 kΩ, \(R_1 + R_2 = 10\ \text{k}\Omega\) toujours, et le
curseur fait varier le partage. Bouton au milieu : \(R_1 = R_2 = 5\ \text{k}\Omega\),
donc \(U_\text{sortie} = 4{,}5 / 2 = 2{,}25\ \text{V}\).

**Un pont diviseur ne sert pas à alimenter.** Si on branche une LED (avec sa résistance)
sur la sortie du pont, elle prend du courant, qui s'ajoute dans \(R_1\) : la tension
de sortie s'effondre. Le pont diviseur sert à **produire une tension de mesure**, pas
à alimenter quelque chose qui consomme. On dit qu'il doit travailler « à vide », ou
presque.

**Le capteur de lumière, en avant-première.** Remplace \(R_2\) par une
**photorésistance** (sa résistance baisse quand il y a de la lumière), et la tension de
sortie devient un **capteur de lumière**. On s'en servira au module 5 pour la
veilleuse automatique.

**Linéaire ou logarithmique ?** Un potentiomètre marqué **B** (ou « lin ») varie
régulièrement. Un potentiomètre marqué **A** (ou « log ») varie lentement au début puis
vite, ce qui convient mieux au volume d'un son, car notre oreille fonctionne comme ça.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Pourquoi garde-t-on la résistance de 220 Ω dans le variateur ?**

- [x] Pour protéger la LED quand le bouton est à fond :: Tourné à fond, le potentiomètre ne freine plus rien : sans la 220 Ω, la LED serait sans protection.
- [ ] Pour que la LED brille plus :: Elle freine, donc elle fait plutôt briller moins. Son rôle est de protéger la LED quand le bouton est à fond.
</div>

<div class="quiz" markdown>
**Avec une pile de 9 V et le curseur au milieu, combien mesure-t-on au curseur ?**

- [ ] 9 V :: Ce serait le curseur tout au bout. Au milieu, c'est la moitié.
- [x] 4,5 V :: Le curseur au milieu partage la tension en deux : 4,5 V.
- [ ] 0 V :: Ce serait le curseur à l'autre bout. Au milieu, c'est la moitié.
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

**La hase** : le module 2 est presque fini ! Il reste le bilan, avec une veilleuse réglable à fabriquer. Et un badge !
</div>

[Suite : Bilan du module 2 →](bilan.md){ .md-button .md-button--primary }

</div>

</div>
