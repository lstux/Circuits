# 11.1 · La carte de la puce

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 9 ans
:material-clock-outline: **Durée** : 35 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** visiter la puce RP2040, le carré noir au milieu de la
Pico, et y retrouver les pièces de Renard-1.

<div class="parcours" data-fiche="11.1" data-module="11" markdown>

<div class="etape" data-titre="Le carré noir" markdown>

<div class="bulle renard" markdown>
![Le renard perplexe](../assets/mascottes/renard-perplexe.webp)

**Le renard** : le carré noir, c'est la puce **RP2040**. 7 millimètres de côté. Dedans, il y a un processeur, comme Renard-1 ?
</div>

<div class="bulle hase" markdown>
![La hase avec sa loupe](../assets/mascottes/hase-loupe.webp)

**La hase** : j'ai lu la fiche technique. Le nom lui-même est un indice : RP pour Raspberry Pi, **2** pour…
</div>

<div class="quiz hypothese" markdown>
**À ton avis, combien de processeurs y a-t-il dans la puce de la Pico ?**

- [ ] Un seul :: On va voir !
- [ ] Deux :: On va voir !
- [ ] Aucun : c'est autre chose :: On va voir !
</div>

</div>

<div class="etape" data-titre="Le cœur de la puce" data-defi="rp-coeur" markdown>

Un processeur, dans une puce, s'appelle un **cœur**. Voici le plan de la RP2040 : chaque
couleur est une famille de blocs (orange pour les cœurs, bleu pour les mémoires, violet
pour le temps, vert pour les broches).

<div class="defi" markdown>
**Défi** : trouve un **cœur** et touche-le.
</div>

<div class="sim" data-sim="rp2040"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : il y en a **deux** ! Deux cœurs, deux processeurs. Le « 2 » de RP2040, c'est ça. Renard-1 a deux grands frères.
{ .v-kids }

**Le renard** : deux cœurs. Renard-1 n'est pas tout seul, il a deux grands frères. Qui ont 32 bits. Et 16 registres. Bon, d'accord, Renard-1 est le petit dernier.
{ .v-friends }
</div>

</div>

</div>

<div class="etape" data-titre="La visite complète" data-defi="rp-tout" markdown>

<div class="bulle hase" markdown>
![La hase avec son carnet](../assets/mascottes/hase-carnet.webp)

**La hase** : autour des cœurs, il y a la mémoire, l'horloge, et plein de petits circuits qui s'occupent des broches. Je note d'où vient chaque pièce : on les connaît presque toutes.
</div>

<div class="defi" markdown>
**Défi** : visite **tous les blocs** de la puce. Lis bien chaque message !
</div>

<div class="sim" data-sim="rp2040"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase eurêka](../assets/mascottes/hase-eureka.webp)

**La hase** : les cœurs, c'est le module 10. La mémoire, des bascules (module 9). L'horloge et le timer, le module 9 aussi. Les GPIO, le module 6. Il n'y a rien de vraiment nouveau, juste **beaucoup plus**.
</div>

</div>

</div>

<div class="etape" data-titre="Pour de vrai : interroger la Pico" markdown>

!!! materiel "Matériel"
    - [ ] La Pico, son câble USB, un ordinateur avec **Thonny**

Branche la Pico, ouvre Thonny, et tape ces lignes dans la console (en bas, après
`>>>`) :

```python
>>> import machine
>>> machine.freq()
125000000
>>> import gc
>>> gc.mem_free()
```

- `machine.freq()` donne la fréquence de l'horloge des cœurs : **125 millions** de tops
  par seconde (ta Pico peut afficher un autre nombre selon sa version : la Pico 2 tourne
  à 150 millions).
- `gc.mem_free()` donne la mémoire vive encore libre, en octets : un peu moins de
  200 000. Le reste des 264 Ko est occupé par MicroPython lui-même.

<div class="bulle renard" markdown>
![Le renard avec son chrono](../assets/mascottes/renard-chrono.webp)

**Le renard** : 125 millions de tops par seconde. Renard-1, dans le simulateur, en faisait un par seconde. Il va falloir qu'il s'entraîne.
</div>

</div>

<div class="etape" data-titre="Renard-1 et le Cortex-M0+" data-niveau="2" markdown>

Les deux cœurs de la RP2040 sont des **Cortex-M0+**, un modèle dessiné par la société
ARM et utilisé dans des milliards d'objets (montres, souris, jouets, voitures…).
Comparons-les avec notre processeur du module 10 :

| | Renard-1 | Un cœur Cortex-M0+ |
|---|---|---|
| Taille des nombres | 4 bits (0 à 15) | 32 bits (0 à plus de 4 milliards) |
| Registres | 1 (A) | 16 (r0 à r15) |
| Instructions | 11 | une cinquantaine |
| Mémoire | 16 cases | des milliards d'adresses possibles |
| Horloge | 1 top par seconde | 125 millions de tops par seconde |
| Cycle | chercher, décoder, exécuter | pareil ! (en 2 étages qui se chevauchent) |

Le principe est **exactement** le même : un compteur de programme, des instructions
qui sont des nombres, une UAL, des registres et des sauts.

</div>

<div class="etape" data-titre="La carte des adresses" data-niveau="3" markdown>

Pour le processeur, tout est une **adresse** sur 32 bits, comme les cases de la
mémoire de Renard-1. Mais certaines adresses ne sont pas de la mémoire : ce sont des
**registres** qui commandent les périphériques.

| Adresse (en hexadécimal) | Ce qu'on y trouve |
|---|---|
| `0x00000000` | la ROM (le programme de démarrage) |
| `0x10000000` | la mémoire flash (ton programme, MicroPython) |
| `0x20000000` | la SRAM (les variables) |
| `0x40000000` | les périphériques (horloges, PWM, ADC, UART…) |
| `0xd0000000` | le **SIO** : les registres rapides des broches |

C'est ce qu'on appelle des **entrées-sorties en mémoire** (*memory-mapped I/O*) :
écrire un nombre à la bonne adresse, et c'est une broche qui change. On l'essaie dans
la fiche suivante !

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Combien de cœurs (processeurs) y a-t-il dans la RP2040 ?**

- [x] Deux :: Deux Cortex-M0+ identiques : le 2 de RP2040.
- [ ] Un seul :: Il y en a deux, identiques. MicroPython n'en utilise qu'un, sauf si on lui demande.
</div>

<div class="quiz" markdown>
**Où sont gardées les variables de ton programme pendant qu'il tourne ?**

- [x] Dans la SRAM :: La mémoire vive, faite de bascules : rapide, mais elle s'efface sans courant.
- [ ] Dans la ROM :: La ROM est gravée en usine et ne change jamais. Les variables sont dans la SRAM.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle renard" markdown>
![Le renard eurêka](../assets/mascottes/renard-eureka.webp)

**Le renard** : les GPIO ont des registres. Donc pour allumer la LED, il suffit d'écrire un 1 au bon endroit ? Je veux essayer !
</div>

[Suite : 11.2 · Les registres des broches →](registres.md){ .md-button .md-button--primary }

</div>

</div>
