# 6.5 · Blink sur Raspberry Pi Pico

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 45 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** faire clignoter une LED avec une Raspberry Pi Pico, en
**MicroPython**, et retrouver chaque idée de la fiche précédente.

<div class="parcours" data-fiche="6.5" data-module="6" markdown>

<div class="etape" data-titre="Même idée, autre langage" markdown>

<div class="bulle hase" markdown>
![La hase prépare le matériel](../assets/mascottes/hase-materiel.webp)

**La hase** : à mon tour de programmer ! Avec la Pico, on écrit en **Python**. Il paraît qu'il compte en secondes, pas en millisecondes.
</div>

<div class="bulle renard" markdown>
![Le renard perplexe](../assets/mascottes/renard-perplexe.webp)

**Le renard** : alors pour attendre une demi-seconde, j'écris `time.sleep(500)` comme avec l'Arduino ?
</div>

<div class="quiz hypothese" markdown>
**Pour attendre une demi-seconde en Python, on écrit…**

- [ ] time.sleep(500) :: C'est l'idée du renard. On regarde !
- [ ] time.sleep(0.5) :: On regarde !
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Une **Raspberry Pi Pico** (ou Pico W, Pico 2), **avec ses broches soudées**,
      et un câble micro-USB qui transporte les données (pas seulement la charge)
    - [ ] Un ordinateur avec **Thonny** (gratuit, sur thonny.org)
    - [ ] Une LED rouge, une résistance de **330 Ω**
    - [ ] La plaque d'essai et deux fils mâle-mâle

!!! danger "Sécurité"
    - On câble **carte débranchée**, on vérifie, puis on branche l'USB.
    - La Pico fonctionne en **3,3 V** : jamais de 5 V sur ses broches.
    - 330 Ω avec une LED rouge, c'est environ 4,5 mA : parfait pour une broche de Pico.

</div>

<div class="etape" data-titre="Le circuit, MicroPython et le programme" markdown>

**Le circuit** (carte débranchée)

1. Plante la Pico à cheval sur la rainure du milieu de la plaque d'essai.
2. Un fil de la broche **GP15** (broche physique n° 20, en bas à gauche, câble USB
   en haut) vers une ligne libre.
3. La résistance de **330 Ω**, puis la **LED** (patte longue côté résistance).
4. Un fil de la patte courte vers une broche **GND** (la broche n° 18, juste à côté,
   par exemple).

**MicroPython** (à faire une seule fois)

5. Ouvre Thonny. Menu *Outils → Options → Interpréteur* : choisis **MicroPython
   (Raspberry Pi Pico)**.
6. Si la Pico est neuve : maintiens son bouton **BOOTSEL** enfoncé en branchant le
   câble USB, puis clique sur **Installer ou mettre à jour MicroPython** dans la même
   fenêtre, et suis les étapes.

**Le programme**

7. Recopie ce programme dans Thonny :

    ```python
    from machine import Pin      # pour commander les broches
    import time                  # pour attendre

    led = Pin(15, Pin.OUT)       # GP15 devient une sortie

    while True:                  # répéter sans fin
        led.value(1)             # broche à 3,3 V : la LED s'allume
        time.sleep(0.5)          # on attend 0,5 s
        led.value(0)             # broche à 0 V : la LED s'éteint
        time.sleep(0.5)          # on attend encore 0,5 s
    ```

8. Clique sur le bouton vert **Exécuter** (▶). Ta LED clignote !
9. Pour que le programme démarre tout seul, même sans ordinateur : *Fichier →
   Enregistrer sous… → Raspberry Pi Pico*, et nomme-le **`main.py`**.

<div class="bulle renard" markdown>
![Le renard embêté](../assets/mascottes/renard-oups.webp)

**Le renard** : j'avais écrit `time.sleep(500)`… ma LED est restée allumée plus de huit minutes ! En Python, c'est des secondes : 0,5.
</div>

</div>

<div class="etape" data-titre="À toi de régler le rythme" data-defi="blink-250" markdown>

<div class="defi" markdown>
**Défi** : règle l'attente sur **250 ms** et lance le programme.
</div>

<div class="sim" data-sim="blink" data-carte="pico"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase ravi](../assets/mascottes/hase-eureka.webp)

**La hase** : deux fois plus vite ! Arduino ou Pico, C ou Python : c'est la même idée. Une broche qu'on bascule, et une attente.
</div>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : on a réussi le Blink sur les deux cartes. Le parcours touche à sa fin !
</div>

</div>

</div>

<div class="etape" data-titre="Les mêmes ordres, d'autres mots" data-niveau="2" markdown>

Le programme Python dit exactement la même chose que le programme Arduino, avec
d'autres mots.

| Python (Pico) | Arduino | Ce qui se passe dans le circuit |
|---|---|---|
| `led = Pin(15, Pin.OUT)` | `pinMode(13, OUTPUT);` | La broche devient une **sortie** : ses deux transistors sont prêts ([6.2](gpio.md)) |
| `while True:` | `void loop() { … }` | Les lignes **décalées** en dessous sont répétées sans fin |
| `led.value(1)` | `digitalWrite(13, HIGH);` | La broche devient une **pile de 3,3 V** : le courant traverse la résistance et la LED ([modules 1 à 3](../module-1/index.md)) |
| `time.sleep(0.5)` | `delay(500);` | On attend une demi-seconde (en **secondes** ici, en millisecondes sur Arduino) |
| `led.value(0)` | `digitalWrite(13, LOW);` | La broche passe à **0 V** : la LED s'éteint |

En Python, ce sont les **espaces au début des lignes** (l'indentation) qui disent
quelles lignes font partie de la boucle. Sur Arduino, ce sont les accolades `{ }`.

<div class="bulle hase" markdown>
![La hase applaudit](../assets/mascottes/hase-bravo.webp)

**La hase** : et la petite LED verte soudée sur la Pico ? Remplace `Pin(15, Pin.OUT)`
par `Pin("LED", Pin.OUT)` : c'est elle qui clignote, sans aucun fil ! Ça marche sur
la Pico, la Pico W et la Pico 2.
</div>

</div>

<div class="etape" data-titre="Python, la Pico et la suite" data-niveau="3" markdown>

**Compilé ou interprété ?** Sur Arduino, le programme C++ est **compilé** sur
l'ordinateur : traduit une bonne fois en instructions de la puce, puis envoyé. Sur la
Pico avec MicroPython, la puce contient un **interpréteur** qui lit le programme
Python et l'exécute au fur et à mesure. C'est plus lent (environ 100 fois), mais on
peut tester chaque ligne directement dans la console de Thonny, en bas :

```python
>>> from machine import Pin
>>> led = Pin(15, Pin.OUT)
>>> led.value(1)    # la LED s'allume tout de suite !
>>> led.value(0)
```

La Pico se programme aussi en C/C++, et même avec Arduino IDE.

**Clignoter sans bloquer**, avec un **timer** matériel qui appelle une fonction
toutes les 500 ms pendant que le programme fait autre chose :

```python
from machine import Pin, Timer

led = Pin(15, Pin.OUT)

def basculer(t):
    led.toggle()          # inverse l'état de la broche

Timer(period=500, mode=Timer.PERIODIC, callback=basculer)
```

**Le courant de la broche.** Par défaut, une broche de la puce RP2040 est réglée pour
4 mA. On peut monter jusqu'à 12 mA : `Pin(15, Pin.OUT, drive=Pin.DRIVE_3)` sur les
versions récentes de MicroPython. Mais avec la bonne résistance, on n'en a pas
besoin.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Que se passe-t-il si on oublie les espaces devant `led.value(1)` ?**

- [x] Python affiche une erreur :: Une IndentationError : il ne sait plus quelles lignes sont dans la boucle.
- [ ] Rien, les espaces ne comptent pas :: En Python, les espaces comptent : ils disent ce qui est dans la boucle.
</div>

<div class="quiz" markdown>
**Pour allumer la LED 0,1 s toutes les 2 secondes, on écrit…**

- [x] sleep(0.1) allumée, puis sleep(1.9) éteinte :: 0,1 + 1,9 = 2 secondes par tour.
- [ ] sleep(0.1) allumée, puis sleep(2) éteinte :: Presque : le tour durerait 2,1 s. Il faut 1,9 s éteinte.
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

**La hase** : il ne reste plus que le bilan final, avec un feu tricolore à fabriquer. Et le dernier badge !
</div>

[Suite : Bilan du module 6 →](bilan.md){ .md-button .md-button--primary }

</div>

</div>
