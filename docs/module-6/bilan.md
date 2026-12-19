# Bilan du module 6 · et du parcours !

<div class="duo-scene" markdown>
![Le renard et la hase se tapent dans la main](../assets/mascottes/duo-tope.webp)
</div>

**Bravo, tu as réussi !** Parti d'une pile et d'une ampoule, tu sais maintenant ce
qui se passe vraiment quand une Arduino ou une Pico fait clignoter une LED. Ce n'est
plus de la magie : c'est de l'électronique, et tu la comprends.

<div class="parcours" data-fiche="6.bilan" data-module="6" data-badge="Programmeurs de Blink" markdown>

<div class="etape" data-titre="Ce qu'on a découvert ensemble" markdown>

<div class="bulle hase" markdown>
![La hase prend des notes](../assets/mascottes/hase-carnet.webp)

**La hase** : on a fait tout le chemin, de la pile à la carte programmée. Je relis tout le parcours ?
{ .v-kids }

**La hase** : on a fait tout le chemin, de la pile à la carte programmée. Je relis tout le parcours. Renard, tu as le droit de dire « on a réussi » une fois. Une seule.
{ .v-friends }

**La hase** : on a fait tout le chemin, de la pile à la carte programmée. Je relis tout le parcours ? Les enfants ont fait le résumé, il est meilleur que le mien.
{ .v-sk-fr }
</div>

- **0** et **1**, c'est **0 V** et **5 V** (Arduino Uno) ou **3,3 V** (Pico).
- Une broche **GPIO** en sortie est un **interrupteur piloté** par le programme :
  deux transistors la relient au + (HIGH) ou au − (LOW).
- Une broche ne fournit que **quelques milliampères** : la LED a **toujours** sa
  résistance (220 Ω sur Arduino Uno R3, 330 Ω sur Pico). Pour plus de courant, un
  transistor.
- Le programme **Blink** : une broche en sortie, puis, sans fin, HIGH, attendre,
  LOW, attendre.

### Le fil rouge : Blink, module par module

Voici le circuit Blink, et ce que chaque module t'a appris à son sujet :

| Dans le circuit Blink… | …c'est ce qu'on a vu au | |
|---|---|---|
| La broche fournit une **tension** et fait **circuler un courant** dans une boucle fermée | [Module 1](../module-1/index.md) | Pile, ampoule, circuit fermé |
| La **résistance** limite le courant, calculé avec la **loi d'Ohm** | [Module 2](../module-2/index.md) | \(U = R \times I\) |
| La **LED** a un **sens** et une **tension de seuil** ; sa résistance se calcule avec \(R = (U - U_\text{LED}) / I\) | [Module 3](../module-3/index.md) | Patte longue au + |
| Le **temps** entre dans le circuit : le rythme d'un clignotant | [Module 4](../module-4/index.md) | RC, le seau qui bascule |
| Derrière la broche, des **transistors** servent d'**interrupteurs commandés** | [Module 5](../module-5/index.md) | Le multivibrateur, un Blink sans programme |
| **HIGH** et **LOW**, c'est 5 V (ou 3,3 V) et 0 V ; le programme décide quand basculer | [Module 6](index.md) | `digitalWrite`, `led.value()` |

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : six modules, des dizaines de paris, et j'en ai perdu au moins la moitié. Mais chaque pari perdu m'a appris quelque chose !
{ .v-kids }

**Le renard** : six modules, des dizaines de paris, j'en ai perdu au moins la moitié. La hase dit les trois quarts. Mais chaque pari perdu m'a appris quelque chose !
{ .v-friends }

**Le renard** : six modules, des dizaines de paris, et les enfants en ont gagné plus que moi. Mais chaque pari perdu m'a appris quelque chose !
{ .v-sk-fr }
</div>

</div>

<div class="etape" data-titre="Le quiz, première manche" markdown>

<div class="quiz" markdown>
**1. Quelle est la tension d'un 1 sur une Pico ?**

- [x] 3,3 V :: Presque la tension d'alimentation de la Pico.
- [ ] 5 V :: Ça, c'est l'Arduino Uno. La Pico, c'est 3,3 V (et 5 V l'abîmerait).
</div>

<div class="quiz" markdown>
**2. Que fait pinMode(13, OUTPUT); dans le circuit ?**

- [x] Elle transforme la broche 13 en sortie :: Ses transistors vont pouvoir la relier au + ou au −.
- [ ] Elle allume la LED :: Elle prépare seulement la broche. C'est digitalWrite qui allume.
</div>

<div class="quiz" markdown>
**3. Pourquoi faut-il une résistance avec la LED sur une broche ?**

- [x] Pour limiter le courant :: Sans elle, la LED et la broche risqueraient de griller.
- [ ] Pour que la LED brille plus fort :: Elle freine : son rôle est de protéger la LED et la broche.
</div>

</div>

<div class="etape" data-titre="Le quiz, deuxième manche" markdown>

<div class="quiz" markdown>
**4. Quelle résistance pour une LED rouge sur une Pico à 4 mA (seuil 1,8 V) ?**

- [x] 390 Ω :: (3,3 − 1,8) ÷ 0,004 = 375 Ω : on prend 390 Ω (330 Ω irait aussi, 4,5 mA).
- [ ] 820 Ω :: On a oublié la part de la LED : (3,3 − 1,8) ÷ 0,004 = 375 Ω, donc 390 Ω.
</div>

<div class="quiz" markdown>
**5. Quelle est la différence entre delay(500) et time.sleep(0.5) ?**

- [x] Aucune dans le résultat :: Les deux attendent une demi-seconde : delay compte en millisecondes, time.sleep en secondes.
- [ ] time.sleep est mille fois plus long :: 0,5 seconde = 500 millisecondes : c'est la même attente.
</div>

<div class="quiz" markdown>
**6. Quel montage du module 5 fait la même chose que Blink, sans programme ?**

- [x] Le multivibrateur :: Deux transistors et deux condensateurs : un Blink sans cerveau.
- [ ] La veilleuse :: La veilleuse s'allume avec le noir. Le clignotant sans programme, c'est le multivibrateur.
</div>

</div>

<div class="etape" data-titre="Mini-projet : le feu tricolore" markdown>

!!! decouvre "Le défi"
    Fabrique un feu tricolore : vert 4 secondes, orange 1 seconde, rouge 4 secondes,
    et on recommence.

**Matériel** : une LED verte, une jaune (pour l'orange), une rouge ; trois
résistances (220 Ω sur Arduino, 330 Ω sur Pico) ; des fils.

Chaque LED a **sa propre** résistance et **sa propre** broche. Les pattes courtes vont
toutes à GND.

=== "Arduino"

    ```cpp
    const int ROUGE = 8;
    const int ORANGE = 9;
    const int VERT = 10;

    void setup() {
      pinMode(ROUGE, OUTPUT);
      pinMode(ORANGE, OUTPUT);
      pinMode(VERT, OUTPUT);
    }

    void loop() {
      digitalWrite(VERT, HIGH);  delay(4000);  digitalWrite(VERT, LOW);
      digitalWrite(ORANGE, HIGH); delay(1000); digitalWrite(ORANGE, LOW);
      digitalWrite(ROUGE, HIGH); delay(4000);  digitalWrite(ROUGE, LOW);
    }
    ```

=== "Pico (MicroPython)"

    ```python
    from machine import Pin
    import time

    rouge = Pin(13, Pin.OUT)
    orange = Pin(14, Pin.OUT)
    vert = Pin(15, Pin.OUT)

    while True:
        vert.value(1);   time.sleep(4); vert.value(0)
        orange.value(1); time.sleep(1); orange.value(0)
        rouge.value(1);  time.sleep(4); rouge.value(0)
    ```

??? tip "Pour aller plus loin"
    - Ajoute un **bouton** pour les piétons : quand on appuie, le feu passe à l'orange
      puis au rouge. Indice : `pinMode(2, INPUT_PULLUP)` et `digitalRead(2)` sur
      Arduino, `Pin(16, Pin.IN, Pin.PULL_UP)` et `.value()` sur Pico.
    - Fais un **chenillard** avec 5 LED qui s'allument l'une après l'autre.
    - Refais le multivibrateur du module 5 en programme : deux LED en alternance.

<div class="bulle renard" markdown>
![Le renard devant l'ordinateur](../assets/mascottes/renard-ordi.webp)

**Le renard** : mon feu passe au vert, à l'orange, au rouge… et j'ai mis l'orange trop court, les voitures n'auraient pas le temps de freiner !
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : il suffit de changer un nombre dans le programme. C'est ça qui est génial : on corrige sans rien débrancher.
</div>

</div>

<div class="etape fin" data-titre="Module 6 réussi !" markdown>

<div class="badge-gagne" markdown>
![Le renard et la hase](../assets/mascottes/duo-blink.webp)
Badge « Programmeurs de Blink »
</div>

<span class="quiz-score" hidden></span>

Le parcours est terminé, mais l'aventure ne fait que commencer ! Avec ce que tu sais,
tu peux lire des capteurs (lumière, température, distance), commander des moteurs
avec un transistor, régler la luminosité d'une LED avec le PWM… Chaque nouveau projet
utilisera les mêmes briques : tension, courant, résistance, LED, condensateur,
transistor.

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : de la pile et l'ampoule jusqu'au Blink : on a tout compris, ensemble.
{ .v-kids }

**La hase** : de la pile et l'ampoule jusqu'au Blink : on a tout compris, ensemble. Même toi, renard. Je suis presque fière.
{ .v-friends }

**La hase** : de la pile et l'ampoule jusqu'au Blink : on a tout compris, ensemble. Et cette fois, je m'en souviendrai.
{ .v-sk-fr }
</div>

<div class="bulle renard" markdown>
![Le renard ravi](../assets/mascottes/renard-eureka.webp)

**Le renard** : et la règle d'or reste vraie : en vrai, on ne grille rien exprès ! Un calcul ou une simulation avant de brancher. Les catastrophes, on les laisse à l'histoire.
{ .v-kids }

**Le renard** : et la règle d'or reste vraie : en vrai, on ne grille rien exprès ! Un calcul ou une simulation avant de brancher. Les catastrophes, on les laisse à l'histoire. Et à moi.
{ .v-friends }

**Le renard** : et la règle d'or reste vraie : en vrai, on ne grille rien exprès ! Un calcul ou une simulation avant de brancher. Les catastrophes, on les laisse à l'histoire… et au tonton.
{ .v-sk-fr }
</div>

[Retour à l'accueil →](../index.md){ .md-button .md-button--primary }

</div>

</div>
