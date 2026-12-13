# 11.3 · Le Blink en langage machine

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans
:material-clock-outline: **Durée** : 45 min
:material-signal-cellular-2: **Difficulté** : moyen
</div>

**Dans cette fiche, tu vas** faire tourner le Blink dans le processeur de la Pico,
instruction par instruction, puis à sa vraie vitesse.

<div class="parcours" data-fiche="11.3" data-module="11" markdown>

<div class="etape" data-titre="De Python aux instructions" markdown>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : le processeur ne comprend pas le Python. Il ne connaît que ses instructions, des nombres, comme Renard-1. MicroPython est un **programme** (lui-même en langage machine) qui lit ton Python ligne par ligne et fait, pour chacune, des centaines d'instructions.
</div>

<div class="bulle renard" markdown>
![Le renard eurêka](../assets/mascottes/renard-eureka.webp)

**Le renard** : alors écrivons le Blink **directement** en instructions du Cortex-M0+ ! Comme pour Renard-1, mais avec ses instructions à lui.
</div>

Voici ce programme, en assembleur. Chaque ligne est une instruction de 16 bits :

| Instruction | Ce qu'elle fait |
|---|---|
| `ldr r0, =0xd0000000` | r0 ← l'adresse du bloc SIO |
| `movs r1, #1` puis `lsls r1, r1, #25` | r1 ← un 1 décalé de 25 crans : le bit 25 |
| `str r1, [r0, #0x24]` | écrire r1 dans GPIO_OE_SET : GP25 devient une sortie |
| `boucle: str r1, [r0, #0x1c]` | écrire r1 dans GPIO_OUT_XOR : la LED change d'état |
| `ldr r2, =N` | r2 ← N, le nombre de tours d'attente |
| `attente: subs r2, r2, #1` | r2 ← r2 − 1 |
| `bne attente` | si r2 n'est pas nul, retourner à `attente` |
| `b boucle` | retourner à `boucle`, sans fin |

<div class="quiz hypothese" markdown>
**À ton avis, à quoi sert la boucle `attente` ?**

- [ ] À compter les clignotements :: On va voir !
- [ ] À laisser passer du temps entre deux changements de la LED :: On va voir !
- [ ] À rien, on pourrait l'enlever :: On va voir !
</div>

</div>

<div class="etape" data-titre="Préparer la broche" data-defi="asm-sortie" markdown>

<div class="defi" markdown>
**Défi** : avance avec « Instruction suivante » jusqu'à ce que **GP25 devienne une
sortie**. Regarde les registres r0 et r1 se remplir.
</div>

<div class="sim" data-sim="pico-asm"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase avec son carnet](../assets/mascottes/hase-carnet.webp)

**La hase** : quatre instructions pour préparer la broche. Le `str` range r1 à l'adresse r0 + `0x24` : c'est GPIO_OE_SET. Comme le bouton GPIO_OE de la fiche précédente, mais fait par le processeur.
</div>

</div>

</div>

<div class="etape" data-titre="La LED s'allume" data-defi="asm-led" markdown>

<div class="defi" markdown>
**Défi** : continue jusqu'à ce que la **LED s'allume**.
</div>

<div class="sim" data-sim="pico-asm"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : allumée ! Le `str` dans GPIO_OUT_XOR a inversé le bit 25 : il valait 0, il vaut 1.
</div>

</div>

</div>

<div class="etape" data-titre="Un tour complet" data-defi="asm-tour" markdown>

<div class="defi" markdown>
**Défi** : avec N = 3, avance jusqu'à ce que la LED **s'éteigne** à nouveau. Suis bien
r2 qui descend : 3, 2, 1, 0.
</div>

<div class="sim" data-sim="pico-asm"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase eurêka](../assets/mascottes/hase-eureka.webp)

**La hase** : `subs` retire 1 à r2, et `bne` saute en arrière tant que r2 n'est pas nul. Quand r2 arrive à 0, on sort de l'attente, et `b boucle` repart au `str` qui inverse la LED. C'est le compte à rebours de Renard-1 (fiche 10.3) !
</div>

</div>

</div>

<div class="etape" data-titre="À la vraie vitesse" data-defi="asm-flou" markdown>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : 3 tours, c'est trop court. Je prends N = 1 000 : mille tours d'attente, ça doit faire une éternité. Et je clique sur « Lancer » !
</div>

<div class="defi" markdown>
**Défi** : choisis N = 1 000 et clique sur « Lancer ».
</div>

<div class="sim" data-sim="pico-asm"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : elle ne clignote pas, elle est… **pâle** ? Mille tours, c'est 3 005 tops d'horloge : 24 microsecondes. La LED change d'état 40 000 fois par seconde. Mes yeux ne suivent pas, ils voient une LED à moitié allumée !
{ .v-kids }

**Le renard** : elle est pâle. Mille tours d'attente, 24 microsecondes. Mon « éternité » a duré moins qu'un battement d'aile de moustique. Il faudrait des millions de tours.
{ .v-friends }
</div>

</div>

</div>

<div class="etape" data-titre="Une demi-seconde" data-defi="asm-demi" markdown>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : calculons. Un tour d'attente, c'est un `subs` (1 top) et un `bne` (2 tops) : 3 tops. Pour une demi-seconde, il faut 125 000 000 ÷ 2 = 62 500 000 tops, donc environ 62 500 000 ÷ 3 ≈ **20 millions** de tours.
</div>

<div class="defi" markdown>
**Défi** : choisis N = 20 000 000, clique sur « Lancer », et regarde la LED changer
d'état au moins deux fois.
</div>

<div class="sim" data-sim="pico-asm"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard avec son chrono](../assets/mascottes/renard-chrono.webp)

**Le renard** : toutes les 0,48 seconde, presque pile ! Le processeur fait 20 millions de tours pour rien, juste pour attendre. C'est ça, `time.sleep(0.5)` !
</div>

<div class="bulle hase" markdown>
![La hase avec son carnet](../assets/mascottes/hase-carnet.webp)

**La hase** : presque. Le vrai `time.sleep` regarde plutôt le **timer** (fiche 11.1), un compteur qui avance chaque microseconde. Pendant ce temps, le processeur peut se reposer. Mais l'idée est la même.
</div>

</div>

</div>

<div class="etape" data-titre="Renard-1 et le Cortex-M0+, côte à côte" data-niveau="2" markdown>

| Blink de Renard-1 (module 10) | Blink du Cortex-M0+ | En Python |
|---|---|---|
| (rien à préparer) | `ldr`, `movs`, `lsls`, `str` dans GPIO_OE_SET | `led = Pin(25, Pin.OUT)` |
| `LDI 1` puis `OUT` | `str` dans GPIO_OUT_XOR | `led.toggle()` |
| (pas d'attente : il est déjà très lent) | `ldr r2, =N`, `subs`, `bne` | `time.sleep(0.5)` |
| `JMP 0` | `b boucle` | `while True:` |

**Pour de vrai : Python est-il rapide ?** Avec le montage de GP15, tape ce programme
dans Thonny et lance-le :

```python
from machine import Pin
import time

led = Pin(15, Pin.OUT)
debut = time.ticks_us()
for i in range(10000):
    led.toggle()
print(time.ticks_diff(time.ticks_us(), debut), "microsecondes")
```

Il affiche le temps qu'il a fallu pour changer 10 000 fois la LED. Divise par
10 000 : quelques microsecondes par changement. Notre programme en langage machine,
sans attente, le ferait en quelques tops d'horloge, soit moins d'un dixième de
microseconde : Python est **des dizaines de fois plus lent**. Mais il est bien plus
facile à écrire !

</div>

<div class="etape" data-titre="Des instructions de 16 bits" data-niveau="3" markdown>

**L'encodage.** Chaque instruction du Cortex-M0+ (le jeu d'instructions *Thumb*) tient
sur 16 bits, parfois 32. Par exemple, `movs r1, #1` s'écrit `0010 0001 0000 0001`
(`0x2101`) : `00100` = « mettre un nombre dans un registre », `001` = r1,
`00000001` = 1. Comme chez Renard-1 : un code, puis l'argument.

**Les tops de chaque instruction.** `movs`, `subs` : 1 top. `ldr`, `str` : 2 tops (il
faut aller chercher en mémoire). Un saut pris (`b`, ou `bne` quand il saute) : 2 tops,
car le processeur doit vider les instructions qu'il avait déjà commencé à chercher
(son *pipeline* à 2 étages).

**Le détail caché.** Notre programme suppose que la broche GP25 est déjà reliée au
bloc SIO (fonction 5, fiche 11.2) et que son « pad » est activé. Dans un vrai
programme en C, c'est la fonction `gpio_init(25)` du SDK de la Pico qui s'en charge.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Avec N = 1 000, pourquoi la LED a-t-elle l'air pâle au lieu de clignoter ?**

- [x] Elle change d'état des dizaines de milliers de fois par seconde :: Trop vite pour nos yeux, qui voient une moyenne : à moitié allumée.
- [ ] Elle reçoit moins de courant :: Le courant est le même quand elle est allumée. Mais elle s'allume et s'éteint si vite que nos yeux voient une moyenne.
</div>

<div class="quiz" markdown>
**Quelle instruction fait recommencer le Blink sans fin ?**

- [x] b boucle :: Un saut au début de la boucle : c'est le JMP 0 de Renard-1, ou le while True de Python.
- [ ] subs r2, r2, #1 :: subs retire 1 à r2, pour l'attente. C'est b boucle qui fait recommencer, comme JMP 0.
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

**Le renard** : on a suivi le Blink jusque dans le processeur. Mais le processeur, lui, il est fait de quoi, tout au fond ?
</div>

[Suite : 11.4 · Du Blink au transistor →](zoom.md){ .md-button .md-button--primary }

</div>

</div>
