# Module 2 · La résistance et la loi d'Ohm

Au module 1, on a vu que l'électricité circule dans une boucle. Maintenant, on va
apprendre à **la freiner**. C'est le rôle de la **résistance**, le composant le plus
courant de toute l'électronique. Et c'est grâce à elle qu'on pourra allumer une LED
sans l'abîmer.

<div class="bulle renard" markdown>
![Le renard dit bonjour](../assets/mascottes/renard-salut.webp)

**Le renard** : la résistance, c'est le composant qu'on va retrouver **partout**, jusque sur l'Arduino et la Pico du module 6. Prends le temps de bien la connaître !
{ .v-kids }

**Le renard** : la résistance, on va la croiser **partout**, jusque sur l'Arduino et la Pico du module 6. La hase dit que je devrais l'écouter, la résistance. Elle dit pareil d'elle-même, d'ailleurs.
{ .v-friends }

**Le renard** : la résistance, c'est le composant qu'on va retrouver **partout**, jusque sur l'Arduino et la Pico du module 6. Les enfants en ont déjà trouvé trois dans la vieille radio de mamie. Prends le temps de bien la connaître !
{ .v-sk-fr }
</div>

<div class="progression-module" data-module="2" data-fiches="2.1 2.2 2.3 2.4 2.5 2.bilan" data-badge="Badge « Dompteurs de courant »" data-image="../assets/mascottes/renard-plaque.webp"></div>

!!! abstract "À la fin de ce module, tu sauras…"
    - lire la valeur d'une résistance grâce à ses **anneaux de couleur** ;
    - utiliser la **loi d'Ohm** \(U = R \times I\) pour prévoir un courant ;
    - expliquer **pourquoi une LED a toujours besoin d'une résistance** ;
    - brancher des résistances **en série** et **en parallèle** ;
    - régler la luminosité d'une LED avec un **potentiomètre**.

## Les fiches du module

| Fiche | Ce qu'on fait | Durée |
|---|---|---|
| [2.1 · La résistance, un frein à courant](code-couleur.md) | Lire le code couleur, mesurer à l'ohmmètre | 30 min |
| [2.2 · La loi d'Ohm](loi-ohm.md) | Mesurer le courant avec plusieurs résistances | 40 min |
| [2.3 · Pourquoi une LED a besoin d'une résistance](led-resistance.md) | Allumer une LED en toute sécurité | 40 min |
| [2.4 · Série et parallèle](serie-parallele.md) | Combiner des résistances | 30 min |
| [2.5 · Le potentiomètre](potentiometre.md) | Un variateur de lumière et un pont diviseur | 40 min |
| [Bilan](bilan.md) | Quiz et mini-projet : la veilleuse réglable | 30 min |

## Le matériel du module

!!! materiel "À préparer"
    - [ ] Une plaque d'essai (*breadboard*) et quelques fils de liaison
    - [ ] Un assortiment de résistances : au minimum 100 Ω, 220 Ω (×2), 470 Ω, 1 kΩ, 10 kΩ
    - [ ] Quelques LED rouges de 5 mm
    - [ ] Un potentiomètre de 10 kΩ
    - [ ] La pile plate 4,5 V (ou 3 piles AA dans un boîtier) et les fils à pinces
    - [ ] Le multimètre

!!! danger "La règle d'or de ce module"
    Une LED se branche **toujours avec une résistance**. Toujours. Dans ce module, on
    va comprendre pourquoi, avec des calculs et un simulateur, mais sans jamais griller
    de LED en vrai.
