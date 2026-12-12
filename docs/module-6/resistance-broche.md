# 6.3 · Pourquoi la résistance reste indispensable

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans, avec un adulte
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** calculer la résistance d'une LED sur une broche, et
découvrir qu'une broche ne peut donner **qu'un tout petit courant**.

!!! materiel "Matériel"
    - [ ] Papier, crayon, et le simulateur
    - [ ] Des résistances de **220 Ω** et **330 Ω**, des LED rouge, jaune et verte

!!! danger "Sécurité"
    - On ne branche **jamais** une LED sur une broche sans résistance, même « pour
      voir ». Le simulateur, lui, te montre ce qui se passerait.

## Je découvre

!!! decouvre "Je découvre · dès 8 ans"
    Une broche à HIGH, c'est une petite pile de 5 V (ou 3,3 V). Et qu'est-ce qu'on a
    appris au module 2 sur les LED et les piles ?

1. Rappelle-toi la fiche 2.3 : une LED branchée directement sur une pile, sans
   résistance, laisse passer **beaucoup trop** de courant.
2. Sur une broche, c'est **pareil**… et en plus, la broche elle-même ne supporte qu'un
   petit courant. Sans résistance, ce sont **la LED et la carte** qui risquent de
   griller.
3. Utilise le simulateur : choisis une carte, une LED et une résistance. Regarde la
   jauge de courant de la broche.

<div class="sim" data-sim="limite-broche"></div>

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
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

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    Le calcul complet, la limite totale, et quand il faut un transistor.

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

## Défi

1. Calcule la résistance pour une LED rouge sur une Arduino Uno R3 à 10 mA.
2. Une LED jaune sur une Pico avec 330 Ω : combien de courant ? (seuil 1,9 V)
3. Tu veux faire tourner un petit moteur de 200 mA avec une Arduino. Comment fais-tu ?

??? question "Réponses"
    1. \((5 - 1{,}8) / 0{,}01 = 320\ \Omega\) : on prend **330 Ω**.
    2. \((3{,}3 - 1{,}9) / 330 \approx 4{,}2\) mA. Très bien pour une Pico.
    3. Avec un **transistor** (un 2N2222, qui supporte plus de 100 mA, contrairement au
       BC547), une résistance de base d'environ 470 Ω (9 mA demandés à la broche d'une
       Uno R3) et une **diode de roue libre** sur
       le moteur. Le moteur est alimenté par sa propre pile ou par le 5 V de la carte
       si elle le permet.

---

**Fiche suivante** : [6.4 · Blink sur Arduino](blink-arduino.md)
