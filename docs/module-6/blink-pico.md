# 6.5 · Blink sur Raspberry Pi Pico

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 45 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** faire clignoter une LED avec une Raspberry Pi Pico, en
**MicroPython**, et retrouver chaque idée de la fiche précédente.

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

## Je découvre

!!! decouvre "Je découvre · dès 8 ans"
    Même idée qu'avec l'Arduino, autre carte, autre langage. Le langage s'appelle
    **Python** : il ressemble presque à de l'anglais.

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

<div class="sim" data-sim="blink" data-carte="pico"></div>

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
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

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    Interprété ou compilé, et un clignotement qui ne bloque pas.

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

## Défi

1. Comment faire clignoter la LED deux fois plus vite ?
2. Que se passe-t-il si on oublie les espaces devant `led.value(1)` ?
3. Écris un programme qui allume la LED 0,1 s toutes les 2 secondes.

??? question "Réponses"
    1. `time.sleep(0.25)` aux deux endroits.
    2. Python affiche une **erreur** (`IndentationError`) : il ne sait plus quelles
       lignes sont dans la boucle.
    3. Dans la boucle : `led.value(1)`, `time.sleep(0.1)`, `led.value(0)`,
       `time.sleep(1.9)`.

---

**Fiche suivante** : [Bilan du module 6](bilan.md)
