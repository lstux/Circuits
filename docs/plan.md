# Le parcours

Le parcours compte **deux parties**. Chaque module part d'une expérience concrète, et
chacun s'appuie sur le précédent.

- **Partie 1 · De la pile au Blink** (modules 1 à 6) : comprendre ce qui se passe quand
  une Arduino ou une Raspberry Pi Pico fait clignoter une LED.
- **Partie 2 · Du transistor au processeur** (modules 7 à 11) : comprendre comment des
  transistors deviennent des portes logiques, puis une calculatrice, une mémoire, un
  processeur… jusqu'à la puce de la Pico.

## Partie 1 · De la pile au Blink

| Module | Ce qu'on découvre | Expérience phare | État |
|---|---|---|---|
| [1 · L'électricité, c'est quoi ?](module-1/index.md) | Circuit fermé, tension, courant, multimètre | Allumer une ampoule avec une pile | ✅ Rédigé |
| [2 · La résistance et la loi d'Ohm](module-2/index.md) | Résistance, loi d'Ohm, série, parallèle, potentiomètre | Régler la luminosité d'une LED | ✅ Rédigé |
| [3 · Les diodes et les LED](module-3/index.md) | Sens passant, tension de seuil, calcul de la résistance d'une LED | Détrompeur de polarité, LED RGB | ✅ Rédigé |
| [4 · Le condensateur](module-4/index.md) | Charge, décharge, constante de temps RC | LED qui s'éteint doucement | ✅ Rédigé |
| [5 · Le transistor](module-5/index.md) | Un interrupteur commandé par un petit courant | Veilleuse automatique, clignotant à 2 transistors | ✅ Rédigé |
| [6 · Vers le microcontrôleur](module-6/index.md) | Niveaux logiques, broches GPIO, limite de courant | Blink sur Arduino et sur Pico | ✅ Rédigé |

## Partie 2 · Du transistor au processeur

| Module | Ce qu'on découvre | Expérience phare | État |
|---|---|---|---|
| [7 · Les portes logiques](module-7/index.md) | ET, OU, NON, tables de vérité, puces 74HC | Le coffre-fort à code | ✅ Rédigé |
| [8 · La logique combinatoire](module-8/index.md) | Le binaire, l'additionneur, le décodeur, l'afficheur 7 segments | La calculatrice faite main | ✅ Rédigé |
| [9 · La mémoire](module-9/index.md) | Bascules, horloge, registres, compteurs | Le compteur de 0 à 9 | ✅ Rédigé |
| [10 · Un mini processeur](module-10/index.md) | L'UAL, les registres, le programme, les sauts | Ton premier programme en langage machine | ✅ Rédigé |
| [11 · La Pico vue de l'intérieur](module-11/index.md) | Le RP2040, la mémoire, les GPIO | Le Blink, vu par le processeur | ✅ Rédigé |

## Le fil rouge

```text
 pile + ampoule ──► résistance ──► LED ──► condensateur ──► transistor ──► microcontrôleur
   (module 1)      (module 2)   (module 3)   (module 4)      (module 5)       (module 6)

 transistor ──► portes ──► additionneur ──► mémoire ──► processeur ──► la Pico
 (module 5)   (module 7)   (module 8)     (module 9)   (module 10)   (module 11)
```

Dans la partie 1, au module 6, on refait le célèbre programme *Blink* et on relie **chaque ligne de code**
à ce qu'on a appris : la broche qui passe à 3,3 V ou 5 V, c'est la pile du module 1 ;
la résistance qui protège la LED, c'est le module 2 ; la LED qui ne s'allume que dans
un sens, c'est le module 3, et ainsi de suite.

Dans la partie 2, on ouvre la puce : on assemble des transistors en portes, les portes
en circuits qui calculent et qui se souviennent, et on termine par un processeur qui
exécute un programme, pas à pas. Au module 11, on retrouve le Blink, vu cette fois de
l'intérieur de la Pico.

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
