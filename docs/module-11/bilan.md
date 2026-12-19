# Bilan du module 11

<div class="duo-scene" markdown>
![Le renard et la hase devant la LED qui clignote, branchée à une carte et à un ordinateur](../assets/mascottes/duo-blink.webp)
</div>

**Bravo !** Tu as ouvert la puce de la Pico et suivi le Blink jusqu'au transistor. Le
carré noir n'a plus de secret pour toi.

<div class="parcours" data-fiche="11.bilan" data-module="11" data-badge="Explorateurs de la Pico" markdown>

<div class="etape" data-titre="Ce qu'on a découvert ensemble" markdown>

<div class="bulle hase" markdown>
![La hase prend des notes](../assets/mascottes/hase-carnet.webp)

**La hase** : dernière page de mon carnet. Je relis ?
{ .v-kids }

**La hase** : dernière page du carnet. Renard, tu as le droit de dire « je l'avais dit ». Une fois.
{ .v-friends }
</div>

- La puce **RP2040** contient **deux cœurs** Cortex-M0+ (des processeurs de 32 bits),
  264 Ko de **SRAM**, une **ROM**, des **horloges** et un **timer**, et des
  périphériques pour les broches (GPIO, PWM, ADC, UART, SPI, I2C, PIO, USB).
- Le programme et MicroPython sont rangés dans une **mémoire flash**, à côté de la puce.
- Pour le processeur, tout est une **adresse**. Les registres des broches sont à des
  adresses précises : écrire un bit dans **GPIO_OE** fait d'une broche une sortie,
  écrire dans **GPIO_OUT** la met à 3,3 V ou à 0 V.
- Le Blink en langage machine : mettre la broche en sortie, **inverser** la LED,
  **attendre** en comptant (des millions de tours), **recommencer**.
- Tout au fond, il n'y a que des **transistors** : des millions d'interrupteurs
  commandés.

</div>

<div class="etape" data-titre="Le quiz, première manche" markdown>

<div class="quiz" markdown>
**1. Que veut dire le « 2 » de RP2040 ?**

- [x] Il y a deux cœurs :: Deux processeurs Cortex-M0+ identiques.
- [ ] C'est la deuxième version :: C'est le nombre de cœurs : deux processeurs Cortex-M0+.
</div>

<div class="quiz" markdown>
**2. Où est rangé ton programme MicroPython quand la Pico est débranchée ?**

- [x] Dans la mémoire flash :: Elle garde tout sans courant. La SRAM, elle, s'efface.
- [ ] Dans la SRAM :: La SRAM s'efface quand on coupe le courant. Le programme est dans la flash.
</div>

<div class="quiz" markdown>
**3. Que fait le bloc « timer » ?**

- [x] Il compte les microsecondes :: C'est un compteur (module 9). time.sleep le regarde pour savoir quand s'arrêter d'attendre.
- [ ] Il fait les calculs :: Les calculs, c'est l'UAL des cœurs. Le timer compte les microsecondes.
</div>

</div>

<div class="etape" data-titre="Le quiz, deuxième manche" markdown>

<div class="quiz" markdown>
**4. Pour allumer la LED de GP25, quels bits faut-il mettre à 1 ?**

- [x] Le bit 25 de GPIO_OE et le bit 25 de GPIO_OUT :: Sortie, et valeur 1 : les deux sont nécessaires.
- [ ] Seulement le bit 25 de GPIO_OUT :: C'était l'erreur du renard : sans le bit de GPIO_OE, la broche reste une entrée.
</div>

<div class="quiz" markdown>
**5. À 125 MHz, une boucle d'attente de 3 tops par tour doit tourner combien de fois pour une demi-seconde ?**

- [x] Environ 20 millions de fois :: 62,5 millions de tops ÷ 3 ≈ 20 millions de tours.
- [ ] Environ 1 000 fois :: 1 000 tours, c'est 3 000 tops : 24 microsecondes. Il en faut environ 20 millions.
</div>

<div class="quiz" markdown>
**6. Qu'y a-t-il à l'étage le plus petit de la puce ?**

- [x] Des transistors :: Des millions, gravés en 40 nm.
- [ ] Des portes logiques :: Les portes sont faites de transistors : c'est l'étage du dessous.
</div>

</div>

<div class="etape" data-titre="Mini-projet : le Blink par les registres" markdown>

!!! decouvre "Le défi"
    Écris un Blink en MicroPython **sans** `led.value()` ni `led.toggle()` : seulement
    en écrivant dans le registre **GPIO_OUT_XOR**, qui inverse les bits qu'on lui
    donne.

!!! materiel "Matériel"
    - [ ] La Pico, son câble USB, Thonny
    - [ ] Le montage de la fiche [6.5](../module-6/blink-pico.md) : GP15 → 330 Ω → LED → GND

!!! danger "Sécurité"
    - Une mauvaise adresse ne grille rien, mais peut figer la Pico : débranche et
      rebranche le câble USB, tout repart.
    - Vérifie l'adresse de **ta** carte : elle n'est pas la même sur la Pico 2.

??? tip "Un coup de pouce ?"
    GPIO_OUT_XOR est à l'adresse `0xd000001c` sur la Pico et la Pico W, et
    `0xd0000028` sur la Pico 2. Pour inverser GP15, on y écrit `1 << 15`.

??? success "Une solution"
    ```python
    from machine import Pin, mem32
    import time

    led = Pin(15, Pin.OUT)          # MicroPython relie GP15 au SIO, en sortie
    GPIO_OUT_XOR = 0xd000001c       # Pico 2 : 0xd0000028

    while True:
        mem32[GPIO_OUT_XOR] = 1 << 15   # inverse le bit 15 : la LED change d'état
        time.sleep(0.5)
    ```

    Une seule écriture par tour, comme le `str r1, [r0, #0x1c]` de la fiche 11.3.

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : elle clignote ! Mon dernier Blink, écrit au niveau des registres. Au module 6, c'était de la magie. Maintenant, je sais quel bit change, à quelle adresse, et pourquoi.
</div>

??? tip "Pour aller plus loin"
    - **Le chenillard à deux LED** : ajoute une LED sur GP14 (avec sa résistance de
      330 Ω), allume-la au départ avec `Pin(14, Pin.OUT, value=1)`, puis inverse les
      deux bits à chaque tour :
      `mem32[GPIO_OUT_XOR] = (1 << 15) | (1 << 14)`. Les deux LED s'allument chacune
      à leur tour.
    - **Lire un bouton** : le registre **GPIO_IN** (`0xd0000004`, le même sur toutes
      les Pico) donne l'état de toutes les broches. Branche un bouton entre GP16 et le
      GND, prépare la broche avec `Pin(16, Pin.IN, Pin.PULL_UP)`, et lis
      `(mem32[0xd0000004] >> 16) & 1` : 1 au repos, 0 quand on appuie.
    - **Pour les passionnés** : le SDK de la Pico en C, ou l'assembleur ARM, permettent
      d'écrire le vrai programme de la fiche 11.3, instruction par instruction.

</div>

<div class="etape fin" data-titre="Module 11 réussi !" markdown>

<div class="badge-gagne" markdown>
![Le renard et la hase devant le Blink](../assets/mascottes/duo-blink.webp)
Badge « Explorateurs de la Pico »
</div>

<span class="quiz-score" hidden></span>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : du courant dans une ampoule jusqu'aux registres de la Pico. On a fait tout le chemin, ensemble. Je suis fière de nous.
{ .v-kids }

**La hase** : de l'ampoule du module 1 aux registres de la Pico. Je reconnais que tu as été… utile. Très. Ne le répète pas.
{ .v-friends }
</div>

<div class="bulle renard" markdown>
![Le renard bravo](../assets/mascottes/renard-bravo.webp)

**Le renard** : et maintenant ? On a deux cœurs, 30 broches, un ADC, des PIO… On invente quelque chose ?
</div>

[Retour au parcours →](../plan.md){ .md-button .md-button--primary }

</div>

</div>
