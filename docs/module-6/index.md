# Module 6 · Vers le microcontrôleur

Voici la dernière étape du parcours, celle qu'on attendait depuis le début : faire
clignoter une LED avec une **Arduino** ou une **Raspberry Pi Pico**, et comprendre
**vraiment** ce qui se passe. Tu vas voir : tu sais déjà presque tout !

<div class="duo-scene" markdown>
![Le renard et la hase devant la LED qui clignote, branchée à une carte et à un ordinateur](../assets/mascottes/duo-blink.webp)
</div>

<div class="progression-module" data-module="6" data-fiches="6.1 6.2 6.3 6.4 6.5 6.bilan" data-badge="Badge « Programmeurs de Blink »" data-image="../assets/mascottes/duo-blink.webp"></div>

!!! abstract "À la fin de ce module, tu sauras…"
    - ce que sont les **niveaux logiques** 0 et 1, en volts ;
    - pourquoi une broche **GPIO** est un **interrupteur piloté** par le programme ;
    - pourquoi la LED a **toujours** besoin de sa résistance, et quelle est la **limite
      de courant** d'une broche ;
    - lire le programme **Blink** sur Arduino et sur Pico, et relier **chaque ligne**
      à ce qui se passe dans le circuit.

## Les fiches du module

| Fiche | Ce qu'on fait | Durée |
|---|---|---|
| [6.1 · Les niveaux logiques](niveaux-logiques.md) | 0 et 1, c'est 0 V et 5 V (ou 3,3 V) | 30 min |
| [6.2 · Une broche, un interrupteur piloté](gpio.md) | Ce qu'il y a derrière une broche GPIO | 30 min |
| [6.3 · Pourquoi la résistance reste indispensable](resistance-broche.md) | La limite de courant d'une broche | 30 min |
| [6.4 · Blink sur Arduino](blink-arduino.md) | Le programme, ligne par ligne | 45 min |
| [6.5 · Blink sur Raspberry Pi Pico](blink-pico.md) | La même chose en MicroPython | 45 min |
| [Bilan](bilan.md) | Le grand récapitulatif, et un feu tricolore | 45 min |

## Le matériel du module

!!! materiel "À préparer"
    - [ ] Une **Arduino Uno** (ou compatible) avec son câble USB, **et/ou** une
      **Raspberry Pi Pico** (ou Pico W, Pico 2) avec son câble micro-USB
    - [ ] Un ordinateur avec le logiciel **Arduino IDE** (pour l'Arduino) ou
      **Thonny** (pour la Pico), gratuits
    - [ ] Des LED rouge, jaune et verte, des résistances de **220 Ω** et **330 Ω**
    - [ ] La plaque d'essai, des fils de liaison mâle-mâle, le multimètre

!!! danger "Les règles du module"
    - On branche et débranche les fils **carte débranchée de l'USB**.
    - Une LED sur une broche a **toujours** sa résistance (fiche 6.3).
    - **Jamais plus de 3,3 V** sur une broche de Pico. Ne relie jamais le 5 V
      d'une Arduino à une broche de Pico.
    - On ne relie jamais directement une broche au + ou au − : en cas d'erreur de
      programme, ce serait un court-circuit.
