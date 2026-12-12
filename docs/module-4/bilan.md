# Bilan du module 4

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

Bravo ! Grâce au condensateur, le **temps** est entré dans tes circuits : une LED qui
s'éteint doucement, une charge qu'on peut chronométrer, et le principe de tous les
clignotants.

## Ce qu'il faut retenir

- Un **condensateur** est un réservoir d'électricité. Sa **capacité** se mesure en
  farads, en pratique en **microfarads** (µF).
- Un condensateur **chimique** a un sens : **patte longue = +**. On respecte aussi
  sa **tension maximale**.
- Il se **charge vite au début**, puis de plus en plus lentement. Il se décharge de
  la même façon.
- La **constante de temps** \(\tau = R \times C\) (en secondes) règle la vitesse :
  63 % de la charge après 1 τ, presque tout après 5 τ.
- Un **clignotant** : un condensateur qui se remplit (RC), et un interrupteur
  automatique qui le vide quand il est plein.

## Le quiz

1. Que veut dire « 1000 µF 16 V » ?
2. On peut brancher un condensateur chimique dans n'importe quel sens : vrai ou faux ?
3. Pourquoi la LED de la veilleuse faiblit-elle au lieu de s'éteindre d'un coup ?
4. Calcule τ pour 10 kΩ et 100 µF.
5. Combien de τ faut-il pour qu'un condensateur soit presque plein ?
6. Quel composant manque pour fabriquer un clignotant soi-même ?

??? question "Réponses"
    1. Une capacité de 1000 microfarads, et une tension maximale de 16 V.
    2. **Faux** : patte longue au +, sinon il peut chauffer et se détériorer.
    3. Parce que le condensateur se vide progressivement : il pousse de moins en moins
       fort, donc le courant dans la LED baisse peu à peu.
    4. \(10\,000 \times 0{,}0001 = 1\) seconde.
    5. Environ **5 τ**.
    6. Un **interrupteur commandé par l'électricité** : le transistor (module 5).

## Mini-projet : la veilleuse à minuterie

!!! decouvre "Le défi"
    Fabrique une veilleuse qui reste allumée **au moins 10 secondes** après un appui
    sur le bouton.

**Matériel** : le montage de la fiche 4.2, deux condensateurs de 1000 µF, des
résistances de 1 kΩ et 2,2 kΩ.

1. Pars de la veilleuse de la fiche 4.2 (1000 µF, LED + 1 kΩ). Chronomètre.
2. Ajoute le deuxième condensateur de 1000 µF **en parallèle** du premier (patte
   longue avec patte longue). Les capacités s'additionnent : 2000 µF. Chronomètre.
3. Essaie la résistance de 2,2 kΩ pour la LED. Elle brille moins fort, mais combien
   de temps dure-t-elle ?
4. Trouve le meilleur compromis entre lumière et durée.

??? tip "Pour aller plus loin"
    La veilleuse « pure RC » a un défaut : la LED faiblit tout le temps. Une vraie
    minuterie garde la LED **bien allumée**, puis l'éteint d'un coup. Pour ça, il faut
    qu'un petit courant (celui du condensateur) commande un plus gros courant (celui
    de la LED)… avec un transistor. Rendez-vous au module 5 !

## Et la suite ?

Au [module 5](../module-5/index.md), on découvre le **transistor**, un interrupteur
commandé par l'électricité. Avec lui, on fabriquera une veilleuse qui s'allume toute
seule quand il fait noir, et un vrai clignotant à deux LED.
