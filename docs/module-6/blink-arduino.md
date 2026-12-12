# 6.4 · Blink sur Arduino

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 45 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** faire clignoter une LED avec une Arduino, et relier
**chaque ligne du programme** à ce qui se passe dans le circuit.

<div class="parcours" data-fiche="6.4" data-module="6" markdown>

<div class="etape" data-titre="Le premier programme" markdown>

<div class="bulle renard" markdown>
![Le renard devant l'ordinateur](../assets/mascottes/renard-ordi.webp)

**Le renard** : ça y est, on écrit notre premier programme ! Faire clignoter une LED : c'est le « bonjour » de tous les électroniciens du monde.
</div>

<div class="bulle hase" markdown>
![La hase prend des notes](../assets/mascottes/hase-carnet.webp)

**La hase** : un programme, c'est une liste d'ordres que la carte suit dans l'ordre, très vite. Je me demande combien de lignes il faut.
</div>

<div class="quiz hypothese" markdown>
**Combien de lignes faut-il pour faire clignoter une LED ?**

- [ ] Une seule :: On regarde !
- [ ] Une petite dizaine :: On regarde !
- [ ] Des centaines :: On regarde !
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Une **Arduino Uno** (ou compatible) et son câble USB
    - [ ] Un ordinateur avec **Arduino IDE** (gratuit, sur arduino.cc)
    - [ ] Une LED rouge, une résistance de **220 Ω** (470 Ω pour une Uno R4)
    - [ ] La plaque d'essai et deux fils mâle-mâle

!!! danger "Sécurité"
    - On câble **carte débranchée**, on vérifie, puis on branche l'USB.
    - La LED a sa résistance : 220 Ω, c'est environ 14 mA, sous les 20 mA conseillés.

</div>

<div class="etape" data-titre="Le circuit et le programme" markdown>

**Le circuit** (carte débranchée)

1. Un fil de la broche **13** de l'Arduino vers une ligne de la plaque d'essai.
2. La résistance de **220 Ω** de cette ligne vers une autre.
3. La **LED** : patte longue du côté de la résistance, patte courte sur une autre
   ligne.
4. Un fil de la patte courte vers une broche **GND** de l'Arduino.

**Le programme**

5. Branche l'Arduino en USB et ouvre Arduino IDE. Choisis la carte (**Arduino Uno**)
   et le port dans le menu *Outils*.
6. Recopie ce programme (ou ouvre *Fichier → Exemples → 01.Basics → Blink*, qui fait
   la même chose avec la petite LED de la carte) :

    ```cpp
    void setup() {
      pinMode(13, OUTPUT);     // la broche 13 devient une sortie
    }

    void loop() {
      digitalWrite(13, HIGH);  // broche à 5 V : la LED s'allume
      delay(500);              // on attend 500 ms
      digitalWrite(13, LOW);   // broche à 0 V : la LED s'éteint
      delay(500);              // on attend encore 500 ms
    }
    ```

7. Clique sur la flèche **Téléverser** (→). Après quelques secondes… ta LED clignote !
   La petite LED « L » de la carte clignote aussi : elle est reliée à la broche 13.

</div>

<div class="etape" data-titre="À toi d'être la carte" data-defi="blink-pas-a-pas" markdown>

<div class="defi" markdown>
**Défi** : avance **ligne par ligne** avec « ⏭ Ligne suivante », jusqu'à ce que la LED s'allume.
</div>

<div class="sim" data-sim="blink" data-carte="arduino"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase ravi](../assets/mascottes/hase-eureka.webp)

**La hase** : `digitalWrite(13, HIGH)` : la broche passe à 5 V, le courant traverse la résistance et la LED. Tout ce qu'on a appris tient dans cette ligne !
</div>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : et `loop` recommence pour toujours. La carte ne se lasse jamais, elle !
</div>

</div>

</div>

<div class="etape" data-titre="Chaque ligne, un module" data-niveau="2" markdown>

Chaque ligne du programme correspond à quelque chose que tu as appris dans un
module.

| Ligne | Ce qu'elle fait | Ce qui se passe dans le circuit | Module |
|---|---|---|---|
| `void setup() { … }` | Ce qui est entre les accolades est fait **une seule fois**, au démarrage | | |
| `pinMode(13, OUTPUT);` | La broche 13 devient une **sortie** | Les deux transistors de la broche sont prêts à servir d'interrupteur | [5](../module-5/index.md), [6.2](gpio.md) |
| `void loop() { … }` | Ce qui est entre les accolades est répété **sans fin** | | |
| `digitalWrite(13, HIGH);` | La broche passe à **1** | Le transistor du haut conduit : la broche devient une **pile de 5 V**, le **circuit est fermé**, le courant traverse la **résistance** et la **LED**, dans le **sens passant** | [1](../module-1/index.md), [2](../module-2/index.md), [3](../module-3/index.md) |
| `delay(500);` | La carte **attend** 500 millisecondes | Rien ne change : la LED reste allumée | |
| `digitalWrite(13, LOW);` | La broche passe à **0** | Le transistor du bas conduit : la broche est à 0 V, plus de tension aux bornes de la LED, elle s'éteint | [1](../module-1/index.md), [6.1](niveaux-logiques.md) |
| `delay(500);` | On attend encore 500 ms | La LED reste éteinte, puis `loop` recommence | |

Le résultat : une seconde par clignotement, exactement comme le multivibrateur du
module 5. Mais pour changer le rythme, plus besoin de changer de condensateur : on
change **un nombre** dans le programme.

<div class="bulle renard" markdown>
![Le renard tape sur son ordinateur](../assets/mascottes/renard-ordi.webp)

**Le renard** : essaie `delay(100)` à la place de `delay(500)`, puis `delay(2000)`.
Et pour un clignotement de phare, essaie 100 ms allumée et 900 ms éteinte. À toi de
jouer !
</div>

</div>

<div class="etape" data-titre="Compiler, téléverser, millis()" data-niveau="3" markdown>

**Sous le capot.** `digitalWrite(13, HIGH)` finit par écrire un **1** dans un bit
d'un registre de la puce ATmega328P : le bit 5 du registre `PORTB` (la broche 13 de
l'Arduino est la broche PB5 de la puce). Ce bit commande directement les transistors
de sortie. On peut d'ailleurs l'écrire soi-même : `PORTB |= (1 << 5);`. C'est bien
plus rapide, mais bien moins lisible, et ça ne marche que sur cette puce.

**La fréquence.** Avec 500 + 500 ms, la période est d'une seconde : 1 Hz. La puce,
elle, exécute 16 millions d'instructions par seconde (16 MHz). Pendant `delay(500)`,
elle compte simplement les tics de son horloge… et ne fait rien d'autre.

**Clignoter sans bloquer.** Pour faire autre chose pendant l'attente (lire un bouton,
par exemple), on remplace `delay` par une comparaison avec l'horloge `millis()` :

```cpp
const int LED = 13;
unsigned long dernier = 0;
bool allumee = false;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  if (millis() - dernier >= 500) {   // 500 ms se sont écoulées ?
    dernier = millis();
    allumee = !allumee;              // on inverse l'état
    digitalWrite(LED, allumee ? HIGH : LOW);
  }
  // ici, on peut faire autre chose sans attendre
}
```

C'est l'exemple *02.Digital → BlinkWithoutDelay* d'Arduino IDE.

**Et le courant de la LED ?** Vérifie-le au multimètre : mets-le sur **200 mA**,
intercale-le entre la patte courte de la LED et GND (programme avec `delay(5000)`
pour avoir le temps de lire). Tu dois trouver environ 13 à 14 mA.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Comment faire clignoter la LED deux fois plus vite ?**

- [x] delay(250) aux deux endroits :: Deux fois moins d'attente, deux fois plus vite.
- [ ] delay(1000) aux deux endroits :: C'est l'inverse : la LED clignoterait deux fois plus lentement.
</div>

<div class="quiz" markdown>
**Tu branches la LED sur la broche 8. Que changes-tu ?**

- [x] Je remplace 13 par 8 partout :: Encore mieux : `const int LED = 8;` en haut, et `LED` partout. Un seul nombre à changer.
- [ ] Rien, la carte trouve toute seule :: La carte fait exactement ce qu'on lui dit : il faut remplacer 13 par 8.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle hase" markdown>
![La hase prépare le matériel](../assets/mascottes/hase-materiel.webp)

**La hase** : la même chose avec la Pico, en Python ? Il paraît que ça ressemble presque à de l'anglais.
</div>

[Suite : 6.5 · Blink sur Raspberry Pi Pico →](blink-pico.md){ .md-button .md-button--primary }

</div>

</div>
