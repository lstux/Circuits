# 11.2 · Les registres des broches

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans
:material-clock-outline: **Durée** : 45 min
:material-signal-cellular-2: **Difficulté** : moyen
</div>

**Dans cette fiche, tu vas** allumer la LED de la Pico sans `led.value(1)` : en écrivant
directement des bits dans les registres qui commandent les broches.

<div class="parcours" data-fiche="11.2" data-module="11" markdown>

<div class="etape" data-titre="Une broche, deux bits" markdown>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : dans le bloc SIO, il y a des registres de 32 bits : un bit par broche. Le bit n° 0 pour GP0, le bit n° 1 pour GP1… et le bit n° 25 pour GP25, la petite LED soudée sur la carte. Deux registres nous intéressent :

- **GPIO_OE** (*output enable*) : 1 = la broche est une **sortie**, 0 = c'est une entrée ;
- **GPIO_OUT** : 1 = la sortie est à **3,3 V**, 0 = à **0 V**.
</div>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : facile : je mets le bit 25 de GPIO_OUT à 1, et la LED s'allume. Pas besoin de l'autre registre.
</div>

<div class="quiz hypothese" markdown>
**Le renard met le bit 25 de GPIO_OUT à 1, sans toucher à GPIO_OE. Que va faire la LED ?**

- [ ] Elle s'allume :: On essaie !
- [ ] Elle reste éteinte :: On essaie !
- [ ] Elle clignote :: On essaie !
</div>

</div>

<div class="etape" data-titre="Le renard essaie" data-defi="gpio-oubli" markdown>

<div class="defi" markdown>
**Défi** : fais comme le renard : mets à 1 le bit 25 de **GPIO_OUT** seulement (le
bouton GPIO_OUT, ou le bit 25 de la deuxième rangée).
</div>

<div class="sim" data-sim="gpio-registres"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard oups](../assets/mascottes/renard-oups.webp)

**Le renard** : rien ! La LED boude. Le 1 est bien dans GPIO_OUT, pourtant…
{ .v-kids }

**Le renard** : rien. J'ai écrit un 1, la puce l'a rangé, et elle a décidé de ne rien en faire. C'est vexant.
{ .v-friends }
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : souviens-toi du module 6 : derrière chaque broche, il y a deux transistors. Tant que GP25 est une **entrée**, ils restent bloqués, et la valeur de GPIO_OUT ne sort pas. Il faut d'abord dire « tu es une sortie », avec GPIO_OE.
{ .v-kids }

**La hase** : module 6, les deux transistors derrière la broche. Tant qu'elle est une entrée, ils sont bloqués. Tu as préparé le courrier, mais tu n'as pas ouvert la porte.
{ .v-friends }
</div>

</div>

</div>

<div class="etape" data-titre="Allumer la LED de la carte" data-defi="gpio-led25" markdown>

<div class="defi" markdown>
**Défi** : allume la LED de la carte (GP25). Il faut **deux** bits à 1.
</div>

<div class="sim" data-sim="gpio-registres"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : elle s'allume ! Le bit 25 de GPIO_OE, puis le bit 25 de GPIO_OUT. Et regarde la valeur du registre : `0x02000000`. C'est le nombre qui a juste le bit 25 à 1.
</div>

</div>

</div>

<div class="etape" data-titre="Deux LED" data-defi="gpio-deux" markdown>

<div class="bulle hase" markdown>
![La hase avec la LED](../assets/mascottes/hase-led.webp)

**La hase** : et notre LED du module 6, sur GP15 ? Choisis la broche GP15 dans la liste, ou touche directement le bit 15 dans chaque rangée.
</div>

<div class="defi" markdown>
**Défi** : allume **en même temps** la LED de la carte (GP25) et notre LED (GP15).
</div>

<div class="sim" data-sim="gpio-registres"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase eurêka](../assets/mascottes/hase-eureka.webp)

**La hase** : GPIO_OUT vaut maintenant `0x02008000` : le bit 25 et le bit 15. Un seul nombre commande toutes les broches à la fois !
</div>

</div>

</div>

<div class="etape" data-titre="Pour de vrai : écrire dans un registre" markdown>

!!! materiel "Matériel"
    - [ ] La Pico, son câble USB, Thonny
    - [ ] Le montage de la fiche [6.5](../module-6/blink-pico.md) : GP15 → 330 Ω → LED → GND

!!! danger "Sécurité"
    - Une mauvaise adresse ne grille rien, mais elle peut **figer** la Pico. Si elle ne
      répond plus, débranche le câble USB et rebranche-le : tout repart.
    - Recopie les adresses avec soin, et vérifie le tableau de **ta** carte : elles ne
      sont pas les mêmes sur la Pico et sur la Pico 2.

`mem32[adresse]` permet de lire ou d'écrire un nombre de 32 bits à n'importe quelle
adresse. On utilise deux registres pratiques : **GPIO_OUT_SET** met à 1 les bits
qu'on lui donne (sans toucher aux autres), **GPIO_OUT_CLR** les met à 0.

| Registre | Pico, Pico W (RP2040) | Pico 2 (RP2350) |
|---|---|---|
| GPIO_OUT | `0xd0000010` | `0xd0000010` |
| GPIO_OUT_SET | `0xd0000014` | `0xd0000018` |
| GPIO_OUT_CLR | `0xd0000018` | `0xd0000020` |
| GPIO_OE | `0xd0000020` | `0xd0000030` |

Dans la console de Thonny, avec une **Pico** ou une **Pico W** :

```python
>>> from machine import Pin, mem32
>>> led = Pin(15, Pin.OUT)          # MicroPython prépare GP15 en sortie
>>> mem32[0xd0000014] = 1 << 15     # GPIO_OUT_SET : la LED s'allume !
>>> mem32[0xd0000018] = 1 << 15     # GPIO_OUT_CLR : elle s'éteint
>>> hex(mem32[0xd0000020])          # GPIO_OE : on y voit le bit 15 (0x8000)
```

Avec une **Pico 2**, remplace les adresses par celles de la dernière colonne.

`1 << 15` veut dire « un 1 décalé de 15 crans vers la gauche » : c'est le nombre qui a
seulement le bit 15 à 1 (32 768, ou `0x8000` en hexadécimal).

<div class="bulle renard" markdown>
![Le renard devant l'ordinateur](../assets/mascottes/renard-ordi.webp)

**Le renard** : je viens d'allumer une LED en écrivant un nombre à une adresse. C'est exactement ce que fait `led.value(1)`, en cachette !
</div>

</div>

<div class="etape" data-titre="Une adresse, une case" data-niveau="2" markdown>

Pour Renard-1, une adresse était un numéro de case de la mémoire, de 0 à 15. Pour le
Cortex-M0+, c'est pareil, sur 32 bits : de `0x00000000` à `0xffffffff`. Mais à
l'adresse `0xd0000010`, il n'y a pas de mémoire : il y a les bascules (module 9) du
registre GPIO_OUT, et leurs sorties sont reliées aux transistors des broches.

Écrire un nombre à cette adresse, c'est donc mettre des broches à 3,3 V ou à 0 V. Le
processeur, lui, ne voit pas la différence : il range un nombre, comme d'habitude.

L'**hexadécimal** (module 8) est très pratique ici : chaque chiffre vaut 4 bits.
`0x02008000`, c'est `0000 0010 0000 0000 1000 0000 0000 0000` : les bits 25 et 15.

</div>

<div class="etape" data-titre="SET, CLR, XOR et les fonctions des broches" data-niveau="3" markdown>

**Pourquoi SET et CLR ?** Pour allumer GP15 avec GPIO_OUT seul, il faudrait lire le
registre, mettre le bit 15 à 1, puis le réécrire : trois étapes. Si l'autre cœur
change GP25 au même moment, son travail serait effacé. Avec GPIO_OUT_SET, c'est
**une seule écriture**, qui ne touche que les bits à 1. Il existe aussi **GPIO_OUT_XOR**
(`0xd000001c` sur la Pico) : il **inverse** les bits qu'on lui donne. Parfait pour un
Blink !

**Les fonctions des broches.** Chaque broche peut être reliée à plusieurs blocs : le
SIO, mais aussi l'UART, le SPI, le PWM, les PIO… Un autre registre par broche, dans le
bloc IO_BANK0, choisit lequel (la *fonction* 5 = SIO). C'est ce que fait
`Pin(15, Pin.OUT)`, en plus de mettre le bit 15 de GPIO_OE à 1. C'est pour ça qu'on
l'a gardé dans notre expérience.

**La Pico W.** Sa LED n'est pas reliée au RP2040, mais à la puce Wi-Fi : on ne peut
pas l'allumer avec GPIO_OUT. Notre LED sur GP15, elle, marche sur toutes les Pico.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Le bit 25 de GPIO_OUT vaut 1, mais celui de GPIO_OE vaut 0. La LED de GP25 est…**

- [x] éteinte :: GP25 est une entrée : ses transistors sont bloqués, rien ne sort.
- [ ] allumée :: Il faut aussi que GP25 soit une sortie : le bit 25 de GPIO_OE doit valoir 1.
</div>

<div class="quiz" markdown>
**Quel nombre a seulement le bit 15 à 1 ?**

- [x] 1 << 15, c'est-à-dire 0x8000 :: Un 1 décalé de 15 crans : 32 768.
- [ ] 15 :: 15, c'est 1111 en binaire : les bits 0 à 3. Le bit 15 seul, c'est 1 << 15 = 0x8000.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle hase" markdown>
![La hase avec son carnet](../assets/mascottes/hase-carnet.webp)

**La hase** : on sait ce que fait `led.value(1)` dans la puce. Prochaine étape : regarder le Blink tourner dans le processeur, instruction par instruction.
</div>

[Suite : 11.3 · Le Blink en langage machine →](blink-machine.md){ .md-button .md-button--primary }

</div>

</div>
