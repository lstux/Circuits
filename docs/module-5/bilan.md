# Bilan du module 5

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

Bravo ! Tu maîtrises la brique de base de toute l'électronique moderne. Avec un
transistor, un petit courant commande un gros : c'est ce qui permet à un
microcontrôleur de piloter le monde réel.

## Ce qu'il faut retenir

- Un transistor NPN a trois pattes : **base**, **collecteur**, **émetteur**. L'ordre
  dépend du modèle !
- Un petit courant dans la **base** laisse passer un courant bien plus grand entre le
  **collecteur** et l'**émetteur** : c'est un **interrupteur commandé**.
- Le **gain** \(\beta\) (100 à 800) multiplie le courant de base, jusqu'à la
  **saturation**, où le transistor est ouvert en grand.
- La base se branche **toujours** à travers une résistance.
- Une **photorésistance** dans un pont diviseur peut commander un transistor : la
  veilleuse automatique.
- Deux transistors et deux condensateurs croisés forment un **multivibrateur** :
  un clignotant sans programme, de période \(T \approx 1{,}4\,RC\).

## Le quiz

1. Par quelle patte arrive le petit courant de commande ?
2. Pourquoi faut-il une résistance sur la base ?
3. Un transistor de gain 200 reçoit 0,05 mA dans sa base. Quel courant maximal
   peut-il laisser passer ?
4. La résistance d'une photorésistance augmente-t-elle ou diminue-t-elle dans le noir ?
5. Dans le multivibrateur, quels composants fixent le rythme ?
6. Pourquoi le multivibrateur est-il alimenté en 4,5 V et pas en 9 V ?

??? question "Réponses"
    1. La **base**.
    2. Parce que la base se comporte comme une diode : sans résistance, le courant n'y
       serait pas limité, et le transistor grillerait.
    3. \(200 \times 0{,}05 = 10\) mA.
    4. Elle **augmente** (jusqu'à 1 MΩ environ).
    5. Les **résistances de base** et les **condensateurs** : \(T \approx 1{,}4\,RC\).
    6. Pour ne pas dépasser les 6 V que supporte la base en inverse : on n'abîme rien.

## Mini-projet : la minuterie qui coupe net

!!! decouvre "Le défi"
    Au module 4, la veilleuse faiblissait doucement. Fabrique une veilleuse qui reste
    **bien allumée**, puis s'éteint **d'un coup**.

**Matériel** : un BC547, un condensateur de 1000 µF, un bouton poussoir, des
résistances de 100 Ω, 47 kΩ et 470 Ω, une LED.

1. Monte la LED et sa résistance de 470 Ω sur le collecteur du transistor (fiche 5.1).
2. Relie le **+** du condensateur à la base **à travers la résistance de 47 kΩ**. Le
   − du condensateur va au − de la pile.
3. Comme au module 4, charge le condensateur avec le bouton et la résistance de 100 Ω.
4. Appuie, lâche, chronomètre !

**Ce qui se passe** : tant que le condensateur pousse assez pour donner un petit
courant de base, le transistor reste saturé et la LED brille à fond. Quand le
condensateur descend sous environ 0,7 V + un peu, le transistor se ferme
rapidement. Le condensateur se vide 50 fois plus lentement qu'au module 4, car il ne
fournit que le petit courant de base !

??? tip "Pour aller plus loin"
    Remplace le BC547 par deux transistors en **Darlington** (l'émetteur du premier
    sur la base du second) : le gain est multiplié, le condensateur se vide encore
    plus lentement, et l'extinction est encore plus nette.

## Et la suite ?

Au [module 6](../module-6/index.md), dernière étape : l'**Arduino** et la **Raspberry
Pi Pico**. Tu vas voir que tout ce que tu as appris (tension, résistance, LED,
transistor) se retrouve dans le célèbre programme *Blink*.
