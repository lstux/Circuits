# 6.3 · Pourquoi la résistance reste indispensable

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans, avec un adulte
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** calculer la résistance d'une LED sur une broche, et
découvrir qu'une broche ne peut donner **qu'un tout petit courant**.

<div class="parcours" data-fiche="6.3" data-module="6" markdown>

<div class="etape" data-titre="Une petite pile de 5 V" markdown>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : une broche, c'est une petite pile ! Je branche la LED directement dessus, la carte est intelligente, elle saura doser le courant.
</div>

<div class="bulle hase" markdown>
![La hase avec ses lunettes](../assets/mascottes/hase-lunettes.webp)

**La hase** : la carte est intelligente pour suivre un programme, pas pour freiner le courant. Au module 2, une LED sans résistance sur une pile…
</div>

<div class="quiz hypothese" markdown>
**Une LED branchée sans résistance sur une broche à HIGH…**

- [ ] Ça marche, la carte dose le courant :: C'est le pari du renard. On regarde dans le simulateur !
- [ ] La LED et la broche risquent de griller :: C'est la crainte de la hase. On regarde dans le simulateur !
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Papier, crayon, et le simulateur
    - [ ] Des résistances de **220 Ω** et **330 Ω**, des LED rouge, jaune et verte

!!! danger "Sécurité"
    - On ne branche **jamais** une LED sur une broche sans résistance, même « pour
      voir ». Le simulateur, lui, te montre ce qui se passerait.

</div>

<div class="etape" data-titre="Comme au module 2" data-defi="lim-pico-parfait" markdown>

1. Rappelle-toi la fiche 2.3 : une LED branchée directement sur une pile, sans
   résistance, laisse passer **beaucoup trop** de courant.
2. Sur une broche, c'est **pareil**… et en plus, la broche elle-même ne supporte qu'un
   petit courant. Sans résistance, ce sont **la LED et la carte** qui risquent de
   griller.
3. Utilise le simulateur : choisis une carte, une LED et une résistance. Regarde la
   jauge de courant de la broche.

<div class="defi" markdown>
**Défi** : sur la **Pico**, choisis une LED et trouve une résistance pour que tout soit **parfait**.
</div>

<div class="sim" data-sim="limite-broche"></div>

<div class="reaction" data-quand="lim-stop" markdown>
![Le renard, plein de suie, brandit une coupe et une LED grillée](../assets/mascottes/gag-record.webp){ .gag-image loading=lazy }


<div class="bulle renard" markdown>
![Le renard embêté](../assets/mascottes/renard-oups.webp)

**Le renard** : *Crac !* Dans l'histoire, ma broche a rendu l'âme et ma LED aussi. Deux composants grillés d'un coup, record battu ! Toi, en vrai, tu gardes toujours la résistance.
{ .v-kids }

**Le renard** : *Crac !* Dans l'histoire, ma broche a rendu l'âme et ma LED aussi. Deux d'un coup, record battu. La hase a déjà sorti son carnet pour noter le score. Toi, en vrai, tu gardes toujours la résistance.
{ .v-friends }

**Le renard** : *Crac !* Dans l'histoire, la broche a rendu l'âme et la LED aussi. Deux d'un coup ! Les enfants tiennent le compte de mes catastrophes sur le frigo. Toi, en vrai, tu gardes toujours la résistance.
{ .v-sk-fr }
</div>

</div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : avec la bonne résistance, la LED et la broche sont tranquilles. La résistance protège **les deux**.
</div>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : et on sait la calculer depuis le module 3 : tension de la broche moins le seuil, divisé par le courant voulu.
</div>

</div>

</div>

<div class="etape" data-titre="Une résistance, deux protégés" data-niveau="2" markdown>

La résistance protège **deux** composants : la LED, et la broche de la carte.

Une broche n'est pas une vraie pile : ses petits transistors (fiche 6.2) sont
minuscules, et ne supportent que quelques milliampères.

| Carte | Courant conseillé par broche | À ne jamais dépasser |
|---|---|---|
| Arduino Uno R3 (la classique) | 20 mA | 40 mA |
| Arduino Uno R4 (la récente) | 8 mA | 8 mA |
| Raspberry Pi Pico | 4 mA (réglage de départ) | 12 mA |

Avec les bonnes résistances, on reste tranquille :

- **Arduino Uno, 5 V, LED rouge, 220 Ω** : environ 14 mA. Parfait pour une Uno R3.
  (Sur une Uno R4, prends plutôt **470 Ω** : environ 7 mA.)
- **Pico, 3,3 V, LED rouge, 330 Ω** : environ 4,5 mA. Parfait.

<div class="bulle hase" markdown>
![La hase explique](../assets/mascottes/hase-console.webp)

**La hase** : c'est exactement le calcul de la fiche 3.3 ! La broche, c'est
l'alimentation : 5 V pour l'Arduino, 3,3 V pour la Pico. Rien de nouveau, tu sais
déjà le faire.
</div>

</div>

<div class="etape" data-titre="Courant maximal et transistor de puissance" data-niveau="3" markdown>

**Le calcul**, toujours le même :

$$
R = \frac{U_\text{broche} - U_\text{LED}}{I}
$$

Pour une Pico avec une LED verte (seuil environ 2,9 V) : \((3{,}3 - 2{,}9) / 0{,}004 =
100\ \Omega\). Mais attention : avec si peu de tension « en trop », la moindre
variation du seuil change beaucoup le courant. Les LED bleues, vertes et blanches
brillent souvent faiblement sur 3,3 V : préfère une LED rouge ou jaune pour la Pico.

**La broche n'est pas parfaite.** Quand elle débite du courant, sa tension baisse un
peu : son transistor du haut a une petite résistance (quelques dizaines d'ohms). Avec
4 mA, une broche de Pico donne plutôt 3,1 V que 3,3 V. Ce n'est pas grave : le courant
se limite un peu de lui-même.

**La limite totale.** En plus de la limite par broche, toute la puce a une limite :
environ **200 mA** pour l'ATmega328P de l'Uno R3, et **50 mA** pour l'ensemble des
broches d'une Pico. Dix LED à 14 mA sur une Uno, c'est 140 mA : ça passe. Dix LED à
4 mA sur une Pico, c'est 40 mA : ça passe aussi, de justesse.

**Au-delà : le transistor du module 5.** Pour un moteur, un ruban de LED, un relais ou
un buzzer gourmand, la broche ne commande plus directement la charge : elle commande
la **base** d'un transistor, qui lui laisse passer le gros courant. Exemple avec une
Pico : \(R_B = (3{,}3 - 0{,}7) / 0{,}002 = 1\,300\ \Omega\), on prend **1 kΩ**, et la
broche ne fournit que 2,6 mA, quel que soit le courant du moteur (avec sa diode de
roue libre, bien sûr !).

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Quelle résistance pour une LED rouge (1,8 V) sur une Arduino Uno R3 (5 V) à 10 mA ?**

- [x] 330 Ω :: (5 − 1,8) ÷ 0,01 = 320 Ω : on prend 330 Ω.
- [ ] 500 Ω :: On a oublié la part de la LED : (5 − 1,8) ÷ 0,01 = 320 Ω, donc 330 Ω.
- [ ] Aucune, la carte limite le courant :: C'est le pari perdu du renard ! (5 − 1,8) ÷ 0,01 = 320 Ω, donc 330 Ω.
</div>

<div class="quiz" markdown>
**Tu veux faire tourner un petit moteur de 200 mA avec une Arduino. Comment fais-tu ?**

- [x] Avec un transistor commandé par la broche :: La broche ne fournit que quelques mA : un transistor (avec sa résistance de base et une diode de roue libre) commande le moteur.
- [ ] Je branche le moteur directement sur la broche :: 200 mA, c'est bien trop pour une broche. Il faut un transistor.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle renard" markdown>
![Le renard devant l'ordinateur](../assets/mascottes/renard-ordi.webp)

**Le renard** : on a tout le circuit Blink : broche, résistance, LED. Il ne manque plus que le programme. On l'écrit ?
</div>

[Suite : 6.4 · Blink sur Arduino →](blink-arduino.md){ .md-button .md-button--primary }

</div>

</div>
