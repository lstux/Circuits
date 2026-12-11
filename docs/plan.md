# Le parcours

Le parcours compte **six modules**. Chacun part d'une expérience concrète, et chacun
s'appuie sur le précédent. Le but final : comprendre ce qui se passe quand une Arduino
ou une Raspberry Pi Pico fait clignoter une LED.

| Module | Ce qu'on découvre | Expérience phare | État |
|---|---|---|---|
| [1 · L'électricité, c'est quoi ?](module-1/index.md) | Circuit fermé, tension, courant, multimètre | Allumer une ampoule avec une pile | ✅ Rédigé |
| [2 · La résistance et la loi d'Ohm](modules/module-2.md) | Résistance, loi d'Ohm, série, parallèle, potentiomètre | Régler la luminosité d'une LED | 🚧 À venir |
| [3 · Les diodes et les LED](modules/module-3.md) | Sens passant, tension de seuil, calcul de la résistance d'une LED | Détrompeur de polarité, LED RGB | 🚧 À venir |
| [4 · Le condensateur](modules/module-4.md) | Charge, décharge, constante de temps RC | LED qui s'éteint doucement | 🚧 À venir |
| [5 · Le transistor](modules/module-5.md) | Un interrupteur commandé par un petit courant | Veilleuse automatique, clignotant à 2 transistors | 🚧 À venir |
| [6 · Vers le microcontrôleur](modules/module-6.md) | Niveaux logiques, broches GPIO, limite de courant | Blink sur Arduino et sur Pico | 🚧 À venir |

## Le fil rouge

```text
 pile + ampoule ──► résistance ──► LED ──► condensateur ──► transistor ──► microcontrôleur
   (module 1)      (module 2)   (module 3)   (module 4)      (module 5)       (module 6)
```

Au module 6, on refait le célèbre programme *Blink* et on relie **chaque ligne de code**
à ce qu'on a appris : la broche qui passe à 3,3 V ou 5 V, c'est la pile du module 1 ;
la résistance qui protège la LED, c'est le module 2 ; la LED qui ne s'allume que dans
un sens, c'est le module 3, et ainsi de suite.

## Une règle d'or : on ne casse rien exprès

Sur ce site, **on ne grille jamais un composant volontairement**, même « pour voir ».
Quand il faut comprendre pourquoi un montage serait dangereux pour un composant
(par exemple une LED branchée sans résistance), on le montre **par le calcul, en
simulation ou en image**, mais jamais en vrai. C'est plus sûr, moins cher, et on apprend
tout autant.

## Comment sont organisées les fiches

Chaque module est découpé en fiches courtes (20 à 45 minutes). Toutes les fiches suivent
le même gabarit, décrit dans [Comment lire une fiche](comment-lire.md) :

- un bandeau avec l'âge conseillé, la durée et la difficulté ;
- la liste du matériel ;
- un encadré sécurité ;
- les trois niveaux : **Je découvre**, **Je comprends**, **Pour aller plus loin** ;
- un petit défi ou quiz pour vérifier qu'on a compris.
