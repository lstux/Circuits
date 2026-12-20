---
hide:
  - navigation
  - toc
---

<div class="circuits-hero" markdown>
<div markdown>
# Circuits ⚡

**Apprendre l'électronique pas à pas, en partant vraiment de zéro.**

Une Arduino ou une Raspberry Pi Pico qui fait clignoter une LED, ça a l'air magique.
Avec le renard et la hase, tu vas découvrir ce qui se passe vraiment dans les fils,
la résistance et la LED. Des expériences à faire de tes mains, et des simulateurs
quand tu n'as pas le matériel.
{ .v-kids }

Une Arduino ou une Raspberry Pi Pico qui fait clignoter une LED, ça a l'air magique.
Le renard est sûr que c'est de la magie, la hase est sûre que non. Pour les départager, on va
voir ce qui se passe vraiment dans les fils, la résistance et la LED. Des expériences à
faire de tes mains, et des simulateurs quand tu n'as pas le matériel.
{ .v-friends }

Une Arduino ou une Raspberry Pi Pico qui fait clignoter une LED, ça a l'air magique.
Le renard a promis à ses neveux de leur expliquer comment ça marche, et la hase prétend qu'elle
le sait déjà. On va vérifier ensemble ce qui se passe vraiment dans les fils, la
résistance et la LED. Des expériences à faire de tes mains, et des simulateurs quand tu
n'as pas le matériel.
{ .v-sk-fr }

[Commencer le module 1](module-1/index.md){ .md-button .md-button--primary .accueil-commencer }
[Voir le parcours](plan.md){ .md-button }
[Le bac à sable](bac-a-sable.md){ .md-button .accueil-bac }
</div>
![Le renard et la hase construisent un circuit ensemble](assets/mascottes/duo-atelier.webp)
</div>

<div class="accueil-tableau"></div>

## Le parcours

<div class="accueil-parcours" markdown>

<div class="grid cards" markdown>

-   :material-battery-charging-high:{ .lg } **1 · L'électricité, c'est quoi ?**

    ---

    Circuit fermé, tension, courant, multimètre. On allume une ampoule avec une pile.

    [:octicons-arrow-right-24: C'est parti](module-1/index.md)

-   :material-resistor:{ .lg } **2 · La résistance et la loi d'Ohm**

    ---

    Freiner le courant, et comprendre pourquoi une LED en a besoin.

    [:octicons-arrow-right-24: C'est parti](module-2/index.md)

-   :material-led-on:{ .lg } **3 · Les diodes et les LED**

    ---

    Un sens unique pour le courant, et la lumière des LED.

    [:octicons-arrow-right-24: C'est parti](module-3/index.md)

-   :material-battery-clock:{ .lg } **4 · Le condensateur**

    ---

    Un petit réservoir d'électricité, et un premier clignotant.

    [:octicons-arrow-right-24: C'est parti](module-4/index.md)

-   :material-electric-switch:{ .lg } **5 · Le transistor**

    ---

    Un interrupteur commandé : la brique de base des ordinateurs.

    [:octicons-arrow-right-24: C'est parti](module-5/index.md)

-   :material-chip:{ .lg } **6 · Vers le microcontrôleur**

    ---

    Blink sur Arduino et sur Pico, enfin expliqué ligne par ligne.

    [:octicons-arrow-right-24: C'est parti](module-6/index.md)

</div>

**La suite : du transistor au processeur.** Tu as fait clignoter ta LED ? Dans la
deuxième partie, on ouvre la puce pour comprendre comment elle « réfléchit » : des portes
logiques jusqu'au processeur de la Pico.

<div class="grid cards" markdown>

-   :material-gate-and:{ .lg } **7 · Les portes logiques**

    ---

    ET, OU, NON : des transistors qui prennent des décisions, puis des puces 74HC.

    [:octicons-arrow-right-24: C'est parti](module-7/index.md)

-   :material-calculator-variant:{ .lg } **8 · La logique combinatoire**

    ---

    Le binaire, l'additionneur et l'afficheur 7 segments.

    [:octicons-arrow-right-24: C'est parti](module-8/index.md)

-   :material-memory:{ .lg } **9 · La mémoire**

    ---

    Bascules, horloge, registres et compteurs.

    [:octicons-arrow-right-24: C'est parti](module-9/index.md)

-   :material-cpu-64-bit:{ .lg } **10 · Un mini processeur**

    ---

    Un processeur 4 bits qui exécute un programme sous tes yeux.

    [:octicons-arrow-right-24: C'est parti](module-10/index.md)

-   :material-raspberry-pi:{ .lg } **11 · La Pico vue de l'intérieur**

    ---

    Le RP2040, sa mémoire et ses GPIO : la boucle est bouclée.

    [:octicons-arrow-right-24: C'est parti](module-11/index.md)

</div>

</div>

## Mes badges

Un badge à gagner au bout de chaque module, en réussissant toutes ses fiches. Ta progression
reste dans ce navigateur : rien n'est envoyé nulle part.

<div class="accueil-badges"></div>

<div class="duo-scene" markdown>
![Le renard et la hase, tout étonnés devant la LED qui clignote](assets/mascottes/duo-blink.webp)
</div>

**Voilà où on arrive au module 6** : une LED qui clignote, commandée par un programme.
Et cette fois, on sait exactement ce qui se passe dans chaque fil.

## Avec qui tu apprends ?

Choisis ton duo : les dessins et le ton des bulles changent, les expériences
restent les mêmes. Tu pourras changer d'avis dans les [Réglages](reglages.md).

<div class="choix-duo"></div>

## Trois niveaux, pour tous les âges

Ce site s'adresse à tout le monde, **de 8 ans à beaucoup plus vieux**. Chaque fiche se
lit à trois niveaux, et chacun s'arrête où il veut.

!!! decouvre "Je découvre · avec le renard"
    La manipulation, guidée étape par étape. Pas de calcul, juste faire et observer.
    Les plus jeunes peuvent s'arrêter là, avec un adulte à côté.

!!! comprends "Je comprends · avec la hase"
    Ce qui s'est passé, expliqué simplement, avec des images et des comparaisons.

!!! loin "Pour aller plus loin"
    Les formules, les calculs et les petits défis, pour les ados et les adultes curieux.

## Avant de commencer

1. Lis la page [La sécurité](securite.md). C'est court, et c'est important.
2. Regarde [le matériel](materiel.md). Pour le module 1, une pile, une petite ampoule et
   quelques fils suffisent. Et sans matériel, les simulateurs sont là.
3. Lance-toi avec le [Module 1 · L'électricité, c'est quoi ?](module-1/index.md)

!!! tip "Pour les parents, animateurs et enseignants"
    Chaque fiche indique un âge conseillé, une durée et le matériel exact. Les parties
    « Je découvre » sont pensées pour être faites en duo enfant + adulte : l'enfant
    manipule, l'adulte lit les consignes et veille à la sécurité.
