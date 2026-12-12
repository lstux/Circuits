# 5.3 · La veilleuse automatique

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** fabriquer une veilleuse qui s'allume **toute seule**
quand il fait noir, et s'éteint quand le jour revient.

<div class="parcours" data-fiche="5.3" data-module="5" markdown>

<div class="etape" data-titre="Une résistance qui voit la lumière" markdown>

<div class="bulle hase" markdown>
![La hase regarde à la loupe](../assets/mascottes/hase-loupe.webp)

**La hase** : voici une **photorésistance** : une résistance qui change avec la lumière. Je me demande dans quel sens.
</div>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : facile : plus il y a de lumière, plus elle résiste. La lumière, c'est de l'énergie, ça doit freiner !
</div>

<div class="quiz hypothese" markdown>
**Dans le noir, la résistance de la photorésistance…**

- [ ] Diminue :: C'est le pari du renard. On mesure !
- [ ] Augmente :: On mesure !
- [ ] Ne change pas :: On mesure !
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Un transistor NPN **BC547**
    - [ ] Une **photorésistance** (LDR)
    - [ ] Un **potentiomètre de 100 kΩ** et une résistance de **10 kΩ**
    - [ ] Une LED (blanche ou jaune, c'est plus joli pour une veilleuse) et une
      résistance de **470 Ω** (220 Ω pour une LED blanche)
    - [ ] La pile plate 4,5 V, la plaque d'essai, des fils

!!! danger "Sécurité"
    - La résistance fixe de **10 kΩ** protège la base, même si le potentiomètre est
      tourné à fond. Ne l'enlève pas.

</div>

<div class="etape" data-titre="On fait connaissance, puis on monte la veilleuse" markdown>

**D'abord, on fait connaissance avec la photorésistance**

1. Mets le multimètre sur **200 kΩ** et pose les pointes sur les pattes de la
   photorésistance (elle n'a pas de sens).
2. Lis la valeur à la lumière, puis cache-la avec ta main, puis dans le noir complet
   (dans ton poing fermé). Que se passe-t-il ?

**Ensuite, la veilleuse**

3. Monte le circuit de la LED de la fiche 5.1 : + → résistance → LED → collecteur ;
   émetteur → −.
4. Relie le **+** à la résistance de **10 kΩ**, puis au **potentiomètre** (une patte
   du bout et la patte du milieu), puis à la **base** du transistor.
5. Relie la **photorésistance** entre la **base** et le **−**.
6. Cache la photorésistance avec ta main : la LED s'allume ! Découvre-la : la LED
   s'éteint.
7. Tourne le potentiomètre pour régler à partir de quelle obscurité la LED s'allume.

<div class="bulle renard" markdown>
![Le renard embêté](../assets/mascottes/renard-oups.webp)

**Le renard** : dans le noir, elle monte à presque 1 MΩ ! C'est l'inverse de mon pari : elle résiste plus quand il fait noir.
</div>

</div>

<div class="etape" data-titre="À toi de faire tomber la nuit" data-defi="veil-nuit" markdown>

<div class="defi" markdown>
**Défi** : baisse la lumière jusqu'à ce que la veilleuse s'allume **franchement**.
</div>

<div class="sim" data-sim="veilleuse"></div>

<div class="reaction" data-quand="veil-seuil" markdown>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : au crépuscule, le transistor est à moitié ouvert : la LED s'allume à peine. Encore un peu plus sombre…
</div>

</div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase ravi](../assets/mascottes/hase-eureka.webp)

**La hase** : il fait noir, la photorésistance monte, la base reçoit du courant, et la LED s'allume toute seule !
</div>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : une vraie veilleuse automatique ! Et le potentiomètre règle à partir de quand elle s'allume.
</div>

</div>

</div>

<div class="etape" data-titre="Le partage de la tension" data-niveau="2" markdown>

La photorésistance et le potentiomètre se **partagent** la tension de la pile.
Celui qui a la plus grande résistance garde la plus grande part.

La photorésistance a une **petite** résistance à la lumière (quelques kΩ), et une
**très grande** résistance dans le noir (jusqu'à 1 MΩ).

- **En plein jour**, la photorésistance est petite : elle « tire » la base vers le −.
  La base n'a pas ses 0,7 V, le transistor reste fermé, la LED est éteinte.
- **Dans le noir**, la photorésistance devient énorme : le courant qui arrive par le
  potentiomètre n'a plus d'autre chemin que la **base**. Le transistor s'ouvre, la
  LED s'allume.

C'est le **pont diviseur** du module 2, qui commande maintenant un transistor !

<div class="bulle renard" markdown>
![Le renard, tout content](../assets/mascottes/renard-content.webp)

**Le renard** : les lampadaires des rues font exactement ça. Regarde-les un soir : ils
ont souvent un petit capteur de lumière sur le dessus.
</div>

</div>

<div class="etape" data-titre="Le pont diviseur et le seuil de 0,65 V" data-niveau="3" markdown>

**Le seuil de basculement.** Notons \(R_h = 10\ \text{k}\Omega + R_\text{pot}\) la
résistance du haut et \(R_\text{LDR}\) celle du bas. Tant que le transistor ne conduit
pas, la base est à \(U_B = 4{,}5 \times R_\text{LDR} / (R_h + R_\text{LDR})\). Le
transistor commence à conduire quand \(U_B\) atteint environ 0,65 V, soit quand :

$$
R_\text{LDR} \approx R_h \times \frac{0{,}65}{4{,}5 - 0{,}65} \approx 0{,}17 \times R_h
$$

Avec le potentiomètre au minimum (\(R_h = 10\) kΩ), la LED s'allume dès que la LDR
dépasse 1,7 kΩ : au moindre nuage. Au maximum (\(R_h = 110\) kΩ), il faut 19 kΩ, soit
une vraie pénombre. Le potentiomètre règle donc la **sensibilité**.

**La zone floue.** Autour du seuil, le transistor est à moitié ouvert : la LED
s'allume progressivement, et peut même vaciller quand la lumière varie. Pour un vrai
« tout ou rien », on ajoute un deuxième transistor ou un composant à **hystérésis**
(deux seuils, comme le seau qui bascule de la fiche 4.4). C'est aussi ce que fait un
microcontrôleur quand il lit une valeur et décide « au-dessus de tant, j'allume ».

**Et le courant de base ?** Dans le noir complet, il arrive par 10 kΩ au minimum :
\(I_B \le (4{,}5 - 0{,}7) / 10\,000 = 0{,}38\) mA. Largement assez pour saturer (la LED
demande 5 mA, il en faut 0,05 mA dans la base avec \(\beta = 100\)) et sans aucun
risque pour le transistor.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**La veilleuse s'allume trop tôt, dès qu'un nuage passe. Que fais-tu ?**

- [x] Je tourne le potentiomètre pour augmenter la résistance du haut :: Il faudra plus d'obscurité pour allumer la LED.
- [ ] Je change la LED :: La LED n'y est pour rien : c'est le réglage du seuil, avec le potentiomètre.
- [ ] J'ajoute une pile :: Ça ne règle pas le seuil : c'est le rôle du potentiomètre.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle renard" markdown>
![Le renard chronomètre](../assets/mascottes/renard-chrono.webp)

**Le renard** : et avec deux transistors qui se commandent l'un l'autre ? Je parie qu'on peut faire un clignotant !
</div>

[Suite : 5.4 · Le multivibrateur →](multivibrateur.md){ .md-button .md-button--primary }

</div>

</div>
