# Bilan du module 6 · et du parcours !

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, tu as réussi !** Parti d'une pile et d'une ampoule, tu sais maintenant ce
qui se passe vraiment quand une Arduino ou une Pico fait clignoter une LED. Ce n'est
plus de la magie : c'est de l'électronique, et tu la comprends.

## Le fil rouge : Blink, module par module

Voici le circuit Blink, et ce que chaque module t'a appris à son sujet :

| Dans le circuit Blink… | …c'est ce qu'on a vu au | |
|---|---|---|
| La broche fournit une **tension** et fait **circuler un courant** dans une boucle fermée | [Module 1](../module-1/index.md) | Pile, ampoule, circuit fermé |
| La **résistance** limite le courant, calculé avec la **loi d'Ohm** | [Module 2](../module-2/index.md) | \(U = R \times I\) |
| La **LED** a un **sens** et une **tension de seuil** ; sa résistance se calcule avec \(R = (U - U_\text{LED}) / I\) | [Module 3](../module-3/index.md) | Patte longue au + |
| Le **temps** entre dans le circuit : le rythme d'un clignotant | [Module 4](../module-4/index.md) | RC, le seau qui bascule |
| Derrière la broche, des **transistors** servent d'**interrupteurs commandés** | [Module 5](../module-5/index.md) | Le multivibrateur, un Blink sans programme |
| **HIGH** et **LOW**, c'est 5 V (ou 3,3 V) et 0 V ; le programme décide quand basculer | [Module 6](index.md) | `digitalWrite`, `led.value()` |

## Ce qu'il faut retenir du module 6

- **0** et **1**, c'est **0 V** et **5 V** (Arduino Uno) ou **3,3 V** (Pico).
- Une broche **GPIO** en sortie est un **interrupteur piloté** par le programme :
  deux transistors la relient au + (HIGH) ou au − (LOW).
- Une broche ne fournit que **quelques milliampères** : la LED a **toujours** sa
  résistance (220 Ω sur Arduino Uno R3, 330 Ω sur Pico). Pour plus de courant, un
  transistor.
- Le programme **Blink** : une broche en sortie, puis, sans fin, HIGH, attendre,
  LOW, attendre.

## Le quiz

1. Quelle est la tension d'un 1 sur une Pico ?
2. Que fait `pinMode(13, OUTPUT);` dans le circuit ?
3. Pourquoi faut-il une résistance avec la LED sur une broche ?
4. Calcule la résistance pour une LED rouge sur une Pico à 4 mA (seuil 1,8 V).
5. Quelle est la différence entre `delay(500)` et `time.sleep(0.5)` ?
6. Quel montage du module 5 fait la même chose que Blink, sans programme ?

??? question "Réponses"
    1. **3,3 V**.
    2. Elle transforme la broche 13 en **sortie** : ses transistors vont pouvoir la
       relier au + ou au −.
    3. Pour limiter le courant : sans elle, la LED **et** la broche risqueraient de
       griller.
    4. \((3{,}3 - 1{,}8) / 0{,}004 = 375\ \Omega\) : on prend **390 Ω** (ou 330 Ω, qui
       donne 4,5 mA, encore très raisonnable).
    5. Aucune dans le résultat : les deux attendent une demi-seconde. `delay` compte
       en millisecondes (Arduino), `time.sleep` en secondes (Python).
    6. Le **multivibrateur** à deux transistors.

## Mini-projet : le feu tricolore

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

## Et maintenant ?

Le parcours est terminé, mais l'aventure ne fait que commencer ! Avec ce que tu sais,
tu peux lire des capteurs (lumière, température, distance), commander des moteurs
avec un transistor, régler la luminosité d'une LED avec le PWM… Chaque nouveau projet
utilisera les mêmes briques : tension, courant, résistance, LED, condensateur,
transistor.

<div class="bulle renard" markdown>
![Le renard, tout content](../assets/mascottes/renard-content.webp)

**Le renard** : et n'oublie pas la règle d'or : on ne grille rien exprès ! Un calcul
ou une simulation avant de brancher, et tes composants vivront longtemps.
</div>
