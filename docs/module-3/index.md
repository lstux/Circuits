# Module 3 · Les diodes et les LED

Au module 2, on a allumé une LED et découvert qu'elle n'aimait pas être branchée à
l'envers. Dans ce module, on regarde de plus près cette famille de composants un peu
magiques : les **diodes**, qui ne laissent passer le courant que dans un sens, et les
**LED**, des diodes qui font de la lumière.

<div class="bulle hase" markdown>
![La hase, perplexe](../assets/mascottes/hase-perplexe.webp)

**La hase** : une LED ne s'allume que dans un sens… Pourquoi ? C'est le mystère de ce module. Indice : c'est une **diode** !
{ .v-kids }

**La hase** : une LED ne s'allume que dans un sens. Le renard trouve ça injuste. Moi, je voudrais surtout savoir pourquoi. Indice : c'est une **diode**.
{ .v-friends }

**La hase** : une LED ne s'allume que dans un sens… Les enfants l'ont branchée à l'envers trois fois. Je savais pourquoi, évidemment. Bon, je ne m'en souviens plus très bien. Indice : c'est une **diode** !
{ .v-sk-fr }
</div>

<div class="progression-module" data-module="3" data-fiches="3.1 3.2 3.3 3.4 3.5 3.bilan" data-badge="Badge « Maîtres de la lumière »" data-image="../assets/mascottes/hase-led.webp"></div>

!!! abstract "À la fin de ce module, tu sauras…"
    - expliquer ce qu'est le **sens passant** et le **sens bloquant** d'une diode ;
    - dire ce qu'est la **tension de seuil**, et pourquoi elle change avec la couleur ;
    - **calculer la résistance** qui convient à n'importe quelle LED ;
    - fabriquer un **détrompeur de polarité** ;
    - mélanger les couleurs avec une **LED RGB**.

## Les fiches du module

| Fiche | Ce qu'on fait | Durée |
|---|---|---|
| [3.1 · La diode, un sens unique](diode.md) | Une diode, une ampoule, et on retourne la diode | 30 min |
| [3.2 · Chaque LED a son seuil](tension-seuil.md) | Comparer des LED de couleurs différentes | 40 min |
| [3.3 · Calculer la résistance d'une LED](calcul-resistance.md) | La formule qu'on utilisera sur Arduino et Pico | 40 min |
| [3.4 · Le détrompeur de polarité](detrompeur.md) | Deux LED qui disent où est le + | 30 min |
| [3.5 · La LED RGB](led-rgb.md) | Mélanger rouge, vert et bleu | 40 min |
| [Bilan](bilan.md) | Quiz et mini-projet : le testeur de piles | 30 min |

## Le matériel du module

!!! materiel "À préparer"
    - [ ] Une diode 1N4007 (ou 1N4001 à 1N4007, c'est pareil pour nous)
    - [ ] L'ampoule et sa douille du module 1
    - [ ] Des LED de couleurs : rouge, jaune, verte, bleue, blanche si possible
    - [ ] Une LED RGB à **cathode commune** (4 pattes)
    - [ ] Des résistances : 150 Ω, 220 Ω (×3), 330 Ω, 470 Ω
    - [ ] La pile plate 4,5 V, un boîtier de 2 piles AA, la plaque d'essai et des fils
    - [ ] Le multimètre

!!! danger "Toujours la même règle"
    Chaque LED a sa résistance. Toujours. Même dans ce module où l'on joue avec les
    tensions, on ne grille rien exprès.
