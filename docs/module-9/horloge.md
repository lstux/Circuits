# 9.2 · L'horloge

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyen
</div>

**Dans cette fiche, tu vas** fabriquer le cœur qui bat dans toutes les puces :
l'**horloge**. Avec une puce célèbre, le **555**, un condensateur et deux
résistances.

<div class="parcours" data-fiche="9.2" data-module="9" markdown>

<div class="etape" data-titre="Le chef d'orchestre" markdown>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : dans un orchestre, chaque musicien joue sa partie, mais tous suivent le **même** rythme, celui du chef. Dans une puce, c'est pareil : un signal qui passe de 0 à 1, de 1 à 0, sans arrêt, donne le rythme à toutes les bascules. C'est l'**horloge**.
</div>

<div class="bulle renard" markdown>
![Le renard avec le chrono](../assets/mascottes/renard-chrono.webp)

**Le renard** : un signal qui clignote tout seul ? On en a déjà fait un : le **multivibrateur** du module 5, avec deux transistors ! Et la Pico, à quelle vitesse bat son horloge ?
</div>

<div class="quiz hypothese" markdown>
**À ton avis, combien de fois par seconde bat l'horloge de la Pico ?**

- [ ] Environ 10 fois :: On verra au simulateur !
- [ ] Environ 1 000 fois :: On verra au simulateur !
- [ ] Plus de 100 millions de fois :: On verra au simulateur !
</div>

</div>

<div class="etape" data-titre="Le 555" markdown>

Le **555** est une puce inventée en 1971, et l'une des plus vendues de l'histoire. À
l'intérieur, il y a deux comparateurs, une bascule RS (fiche 9.1 !) et un transistor.
Le principe ressemble au clignotant du module 4 :

1. le condensateur **se charge** à travers les résistances : la sortie est à **1** ;
2. quand il atteint les deux tiers de la pile, la bascule bascule : le 555 le
   **vide** par sa patte 7, la sortie passe à **0** ;
3. quand il est descendu à un tiers, la bascule rebascule : il se recharge, la
   sortie repasse à 1. Et ainsi de suite, sans fin.

</div>

<div class="etape" data-titre="Régler le rythme" data-defi="h-lent" markdown>

<div class="defi" markdown>
**Défi** : règle l'horloge pour qu'elle batte **moins d'une fois par seconde**.
</div>

<div class="sim" data-sim="horloge"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard eurêka](../assets/mascottes/renard-eureka.webp)

**Le renard** : avec un plus gros condensateur, ou une plus grosse résistance, il met plus de temps à se remplir : l'horloge ralentit. C'est le RC du module 4 !
</div>

</div>

</div>

<div class="etape" data-titre="Plus vite !" data-defi="h-rapide" markdown>

<div class="defi" markdown>
**Défi** : fais battre l'horloge **plus de 5 fois par seconde**.
</div>

<div class="sim" data-sim="horloge"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase étonnée](../assets/mascottes/hase-etonnee.webp)

**La hase** : et la Pico ? Son horloge bat **125 millions** de fois par seconde (125 MHz). Elle ne vient pas d'un 555, mais d'un petit **quartz** qui vibre, très précis, multiplié par un circuit spécial. Trop rapide pour nos yeux : c'est pour ça qu'on utilise les simulateurs au ralenti.
</div>

</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Un **555** (TLC555 ou LMC555 de préférence ; un NE555 marche avec une pile
      neuve)
    - [ ] Une résistance de **1 kΩ** (R1), une de **47 kΩ** (R2), une de **1 kΩ**
      pour la LED
    - [ ] Un condensateur chimique de **10 µF** (C) et un condensateur de **10 nF**
    - [ ] Une LED verte
    - [ ] La pile plate 4,5 V, la plaque d'essai, des fils

!!! danger "Sécurité"
    - Pile **débranchée** pendant le montage.
    - Le 555 a 8 pattes : **8 au +**, **1 au −**. Le point ou l'encoche repère la
      patte 1.
    - Le condensateur chimique a un sens : sa patte **−** (côté bande) au **−**.

</div>

<div class="etape" data-titre="On monte l'horloge" markdown>

| Patte | Rôle | Patte | Rôle |
|:-:|---|:-:|---|
| 1 | **−** (GND) | 8 | **+** (VCC) |
| 2 | déclenchement (TRIG) | 7 | décharge (DIS) |
| 3 | **sortie** | 6 | seuil (THR) |
| 4 | remise à zéro (RST) : au **+** | 5 | contrôle : 10 nF vers le − |

1. Plante le 555 à cheval sur la rainure. Patte 8 au +, patte 1 au −, patte 4 au +.
2. Relie les pattes **2 et 6** ensemble.
3. **R1** (1 kΩ) entre le **+** et la patte **7**. **R2** (47 kΩ) entre la patte
   **7** et la patte **6**.
4. Le condensateur de **10 µF** : patte + sur la patte 6 (ou 2), patte − au **−**.
5. Le condensateur de 10 nF entre la patte 5 et le −.
6. Patte **3** → 1 kΩ → LED → −.
7. Branche la pile : la LED clignote, environ **une fois et demie par seconde**.
   Essaie R2 = 100 kΩ, ou C = 22 µF : elle ralentit.

<div class="bulle renard" markdown>
![Le renard sur sa plaque d'essai](../assets/mascottes/renard-plaque.webp)

**Le renard** : mon cœur de circuit bat ! Je l'ai appelé Tic. La hase dit qu'il faudrait un Tac. Je lui ai dit que Tac, c'est quand la sortie est à 0.
{ .v-friends }

**Le renard** : mon cœur de circuit bat ! Je lui ai donné un nom : Tic-Tac.
{ .v-kids }
</div>

</div>

<div class="etape" data-titre="Fronts et fréquence" data-niveau="2" markdown>

Le nombre de tops par seconde s'appelle la **fréquence**, en **hertz** (Hz). 1 Hz,
c'est un top par seconde ; 1 MHz (mégahertz), un million.

Les bascules ne regardent pas l'horloge tout le temps : elles réagissent à un
**instant** précis, le moment où l'horloge **monte** de 0 à 1. On l'appelle le
**front montant**. Sur le chronogramme du simulateur, ce sont les petits traits
verticaux qui montent.

| Appareil | Fréquence de l'horloge |
|---|---|
| Notre 555 | 1 à 7 Hz |
| Une montre à quartz | 32 768 Hz |
| L'Arduino Uno | 16 MHz |
| La Raspberry Pi Pico | 125 MHz (la Pico 2 : 150 MHz) |
| Un ordinateur | 3 à 5 GHz (milliards de hertz) |

</div>

<div class="etape" data-titre="Les calculs du 555" data-niveau="3" markdown>

**Charge et décharge.** Le condensateur se charge à travers \(R_1 + R_2\) et se
décharge à travers \(R_2\) seul (la patte 7 court-circuite \(R_1\) vers le −). Il
oscille entre \(\tfrac{1}{3}\) et \(\tfrac{2}{3}\) de la tension de la pile, ce qui
fait \(\ln 2 \approx 0{,}693\) constante de temps à chaque fois :

\[
t_\text{haut} = 0{,}693\,(R_1 + R_2)\,C \qquad
t_\text{bas} = 0{,}693\,R_2\,C \qquad
f = \frac{1{,}44}{(R_1 + 2R_2)\,C}
\]

Avec \(R_1 = 1\) kΩ, \(R_2 = 47\) kΩ et \(C = 10\) µF : \(f = 1{,}44 / (95\,000
\times 0{,}000\,01) \approx 1{,}5\) Hz. La sortie est à 1 un peu plus de la moitié du
temps : \(t_\text{haut} / T = (R_1 + R_2) / (R_1 + 2 R_2) \approx 51\) %.

**Pourquoi un quartz ?** La fréquence d'un 555 dépend des composants, de la
température, de la pile : à quelques pour cent près. Un quartz vibre à une fréquence
fixée par sa taille, à quelques millionièmes près. La Pico a un quartz de **12 MHz** ;
un circuit appelé **PLL** multiplie cette fréquence pour obtenir les 125 MHz.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Comment ralentir l'horloge du 555 ?**

- [x] Avec un plus gros condensateur ou une plus grande résistance :: Le condensateur met plus de temps à se charger et à se décharger.
- [ ] Avec une pile plus faible :: La fréquence ne dépend presque pas de la pile : ce sont R1, R2 et C qui la fixent.
</div>

<div class="quiz" markdown>
**Que veut dire « 125 MHz » pour l'horloge de la Pico ?**

- [x] 125 millions de tops par seconde :: Méga = million. Chaque top fait avancer les bascules de la puce d'un pas.
- [ ] 125 tops par seconde :: Méga veut dire million : 125 millions de tops par seconde.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : on a une mémoire, on a une horloge. Il reste à les faire travailler ensemble : une mémoire qui n'écoute qu'au top d'horloge !
</div>

[Suite : 9.3 · La bascule D et le registre →](bascule-d.md){ .md-button .md-button--primary }

</div>

</div>
