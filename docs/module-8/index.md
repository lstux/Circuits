# Module 8 · La logique combinatoire

Au module 7, les portes ont appris à **décider**. Maintenant, on va leur apprendre à
**compter**. On découvre d'abord comment écrire n'importe quel nombre avec seulement des
0 et des 1, le **binaire**. Puis on assemble quelques portes pour fabriquer un
**additionneur**, le cœur de toutes les calculatrices. On finit en affichant le
résultat sur un **afficheur 7 segments**, comme sur un réveil.

On parle de logique **combinatoire** : la sortie dépend seulement des entrées du
moment, sans aucune mémoire. La mémoire, ce sera pour le module 9.

<div class="bulle renard" markdown>
![Le renard avec ses doigts](../assets/mascottes/renard-doigts.webp)

**Le renard** : compter, je sais faire : j'ai dix doigts ! Enfin, huit, plus deux qui ont un peu fondu dans le bac à sable. Mais ils comptent quand même.
{ .v-kids }

**Le renard** : compter, je sais faire : j'ai dix doigts. La hase dit qu'une puce n'en a que deux, 0 et 1. Pauvre puce. Ça doit être long d'arriver à cent.
{ .v-friends }
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : avec seulement deux doigts, une puce compte plus vite que nous. Tu vas voir : même avec une seule main, on peut aller jusqu'à 31.
</div>

<div class="progression-module" data-module="8" data-fiches="8.1 8.2 8.3 8.4 8.bilan" data-badge="Badge « Calculateurs en herbe »" data-image="../assets/mascottes/duo-atelier.webp"></div>

!!! abstract "À la fin de ce module, tu sauras…"
    - écrire et lire un nombre en **binaire**, et dire jusqu'où on compte avec 4 ou
      8 bits ;
    - additionner deux bits avec un **demi-additionneur** (un OU exclusif et un ET) ;
    - enchaîner des **additionneurs complets** pour additionner des nombres de 4 bits,
      avec la **retenue** qui passe d'une colonne à l'autre ;
    - commander un **afficheur 7 segments** avec un **décodeur**.

## Les fiches du module

| Fiche | Ce qu'on fait | Durée |
|---|---|---|
| [8.1 · Compter en binaire](binaire.md) | Des lampes qui valent 1, 2, 4, 8… | 30 min |
| [8.2 · Le demi-additionneur](demi-additionneur.md) | 1 + 1 = 10, avec deux portes | 35 min |
| [8.3 · L'additionneur 4 bits](additionneur.md) | La retenue passe de colonne en colonne | 45 min |
| [8.4 · L'afficheur 7 segments](sept-segments.md) | Le décodeur qui dessine les chiffres | 40 min |
| [Bilan](bilan.md) | Quiz et mini-projet : la calculatrice faite main | 45 min |

## Le matériel du module

!!! materiel "À préparer"
    - [ ] Les puces du module 7 (**74HC08**), plus une **74HC86** (4 OU exclusifs)
    - [ ] Une **74HC283** (additionneur 4 bits, 16 pattes)
    - [ ] Une **74HC4511** (décodeur pour afficheur 7 segments, 16 pattes)
    - [ ] Un **afficheur 7 segments à cathode commune** (par exemple 5161AS)
    - [ ] Des LED rouges et jaunes
    - [ ] Des résistances de **1 kΩ** (×10) et de **10 kΩ** (×2)
    - [ ] Deux **boutons-poussoirs**
    - [ ] La pile plate 4,5 V, une grande plaque d'essai, beaucoup de fils

!!! danger "Les règles du module"
    - Toujours les mêmes : pile de **4,5 V** (jamais de 9 V), alimentation de chaque
      puce vérifiée **deux fois** avant de brancher la pile.
    - Sur les puces à **16 pattes**, le + est sur la patte **16** et le − sur la
      patte **8**. Ce n'est plus 14 et 7 !
    - Chaque LED, et chaque segment de l'afficheur, a **sa** résistance de 1 kΩ.
    - Aucune entrée en l'air : chaque entrée va au +, au − ou à une résistance de
      tirage.
