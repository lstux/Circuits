# 6.1 · Les niveaux logiques

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** découvrir comment un ordinateur parle avec des volts :
**0** et **1**, c'est juste « pas de tension » et « de la tension ».

<div class="parcours" data-fiche="6.1" data-module="6" markdown>

<div class="etape" data-titre="Des 0 et des 1 dans les fils ?" markdown>

<div class="bulle renard" markdown>
![Le renard tient la carte](../assets/mascottes/renard-carte.webp)

**Le renard** : enfin, l'Arduino et la Pico ! Il paraît qu'elles ne comprennent que des 0 et des 1. Mais dans un fil, il n'y a pas de chiffres, juste de l'électricité…
</div>

<div class="bulle hase" markdown>
![La hase avec le multimètre](../assets/mascottes/hase-multimetre.webp)

**La hase** : alors un 1, c'est peut-être une tension ? Il suffit de mesurer les broches de la carte pour voir.
</div>

<div class="quiz hypothese" markdown>
**Pour une carte, un « 1 », c'est…**

- [ ] Exactement 1 volt :: C'est l'idée du renard. On mesure !
- [ ] Une tension proche de l'alimentation de la carte :: On mesure !
- [ ] Un courant de 1 mA :: On mesure !
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Une Arduino Uno et/ou une Raspberry Pi Pico, avec son câble USB
    - [ ] Le multimètre
    - [ ] Un ordinateur ou un chargeur USB pour alimenter la carte

!!! danger "Sécurité"
    - On mesure seulement, sans rien brancher sur les broches.
    - Attention à ne pas toucher deux broches voisines en même temps avec une pointe
      du multimètre.

</div>

<div class="etape" data-titre="On mesure les broches" markdown>

1. Branche la carte en USB. Une petite LED s'allume dessus : elle est alimentée.
2. Mets le multimètre sur **20 V** continu.
3. **Arduino** : pointe noire sur une broche **GND**, pointe rouge sur la broche
   **5V**. Puis sur la broche **3.3V**. Note les valeurs.
4. **Pico** : pointe noire sur une broche **GND** (il y en a plusieurs), pointe rouge
   sur la broche **3V3(OUT)** (broche 36). Note la valeur.

</div>

<div class="etape" data-titre="À toi de parler en 0 et en 1" data-defi="niv-pico-1" markdown>

<div class="defi" markdown>
**Défi** : choisis la **Pico** et règle la tension pour qu'elle lise un **1**.
</div>

<div class="sim" data-sim="niveaux"></div>

<div class="reaction" data-quand="niv-floue" markdown>

<div class="bulle hase" markdown>
![La hase perplexe](../assets/mascottes/hase-perplexe.webp)

**La hase** : zone floue : la carte peut lire 0 ou 1, on ne sait pas. Un ordinateur qui hésite, ça ne va pas !
</div>

</div>

<div class="reaction" data-quand="niv-stop" markdown>
![La Pico du renard fume, la hase est catastrophée](../assets/mascottes/gag-pico.webp){ .gag-image loading=lazy }


<div class="bulle renard" markdown>
![Le renard embêté](../assets/mascottes/renard-oups.webp)

**Le renard** : *Pop !* J'ai envoyé 5 V sur ma Pico… dans l'histoire, elle a fait un petit nuage de fumée et elle ne s'allume plus. Heureusement que ce n'était pas la tienne ! Elle ne supporte que 3,3 V.
{ .v-kids }

**Le renard** : *Pop !* J'ai envoyé 5 V sur ma Pico… dans l'histoire, petit nuage de fumée, plus rien. Je veux bien attendre la fin du monde avec toi, la hase, mais pas sans ma Pico. Elle ne supporte que 3,3 V !
{ .v-friends }

**Le renard** : *Pop !* J'ai envoyé 5 V sur la Pico… dans l'histoire, petit nuage de fumée, plus rien. Heureusement, c'était la mienne et pas celle des enfants. Elle ne supporte que 3,3 V !
{ .v-sk-fr }
</div>

</div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase ravi](../assets/mascottes/hase-eureka.webp)

**La hase** : un 1, c'est « presque la tension d'alimentation » : environ 3,3 V sur la Pico, 5 V sur l'Arduino. Et un 0, c'est presque 0 V.
</div>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : donc les 0 et les 1, ce sont juste des tensions basses et hautes. Comme notre pile, branchée ou pas !
</div>

</div>

</div>

<div class="etape" data-titre="HIGH et LOW" data-niveau="2" markdown>

Pour un microcontrôleur, **0** veut dire « presque 0 V » et **1** veut dire
« presque la tension d'alimentation ».

| Carte | Le 0 (on dit « LOW ») | Le 1 (on dit « HIGH ») |
|---|---|---|
| Arduino Uno | 0 V | **5 V** |
| Raspberry Pi Pico | 0 V | **3,3 V** |

C'est comme l'interrupteur et l'ampoule du module 1 : **éteint** ou **allumé**, rien
entre les deux. Avec des milliers de ces « éteint / allumé », un ordinateur peut
écrire des nombres, des lettres, des images…

Et pour être sûr de ne pas se tromper, il y a une **marge** : une tension un peu
au-dessus de 0 V est encore lue comme un 0, une tension un peu en dessous de 5 V
(ou 3,3 V) est encore lue comme un 1. Entre les deux, il y a une **zone floue** où la
carte ne sait pas trop : on évite d'y être.

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : c'est pour ça que l'Arduino et la Pico ne sont pas toujours
compatibles ! Un 1 d'Arduino (5 V) est **trop fort** pour la Pico, qui supporte au
maximum 3,3 V sur ses broches. On ne les relie jamais directement.
</div>

</div>

<div class="etape" data-titre="Seuils, CMOS et niveaux logiques" data-niveau="3" markdown>

**Les seuils d'entrée.** Une entrée numérique lit un 0 tant que la tension reste sous
\(V_{IL}\), et un 1 dès qu'elle dépasse \(V_{IH}\) :

| Puce | Alimentation | \(V_{IL}\) max (encore un 0) | \(V_{IH}\) min (déjà un 1) |
|---|---|---|---|
| ATmega328P (Arduino Uno R3) | 5 V | 1,5 V (0,3 × 5 V) | 3 V (0,6 × 5 V) |
| RP2040 (Pico, Pico W) | 3,3 V | 0,8 V | 2 V |

Entre les deux, le résultat n'est pas garanti. Les entrées ont en plus une petite
**hystérésis** (deux seuils, comme le seau de la fiche 4.4) pour ne pas hésiter
quand la tension passe lentement d'un niveau à l'autre.

**Un 3,3 V vers une Arduino** ? 3,3 V est au-dessus des 3 V de \(V_{IH}\) : ça passe,
de justesse. **Un 5 V vers une Pico**, en revanche, dépasse sa tension maximale : il
faut un **adaptateur de niveau** (un pont diviseur, ou… un transistor !).

**Pourquoi seulement deux niveaux ?** Parce qu'il est bien plus facile de distinguer
« beaucoup » de « presque rien » que dix niveaux différents, malgré les parasites,
les fils longs et les composants imparfaits. C'est ce qui rend le **numérique**
fiable. Un chiffre 0 ou 1 s'appelle un **bit** ; huit bits font un **octet**, qui
peut représenter un nombre de 0 à 255.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Une Arduino lit 0,4 V sur une entrée. Est-ce un 0 ou un 1 ?**

- [x] Un 0 :: 0,4 V est bien en dessous du seuil (1,5 V) : c'est un 0.
- [ ] Un 1 :: 0,4 V, c'est presque 0 V : la carte lit un 0.
</div>

<div class="quiz" markdown>
**Pourquoi ne faut-il jamais envoyer le 5 V d'une Arduino sur une broche de Pico ?**

- [x] La Pico ne supporte que 3,3 V :: 5 V risquerait de l'abîmer… comme celle du renard !
- [ ] Parce que la Pico lirait un 0 :: Elle ne lirait rien du tout : 5 V risque de l'abîmer, elle ne supporte que 3,3 V.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle renard" markdown>
![Le renard tient la carte](../assets/mascottes/renard-carte.webp)

**Le renard** : si un 1, c'est une tension… alors une broche de la carte, c'est comme une petite pile qu'on allume et qu'on éteint ?
</div>

[Suite : 6.2 · Une broche, un interrupteur piloté →](gpio.md){ .md-button .md-button--primary }

</div>

</div>
