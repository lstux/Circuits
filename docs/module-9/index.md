# Module 9 · La mémoire

Notre calculatrice du module 8 a un gros défaut : elle **oublie** tout. Dès qu'on
change un fil, le résultat change. Pour faire 3 + 4 + 5, ou pour suivre un programme
ligne après ligne, il faut **se souvenir**.

Dans ce module, on découvre comment des portes logiques peuvent **garder** un 0 ou un
1 : c'est la **bascule**. On lui ajoute un chef d'orchestre, l'**horloge**, qui dit
à tout le monde quand changer. Avec des bascules et une horloge, on fabrique des
**registres** (pour garder des nombres) et des **compteurs** (pour compter le temps).
C'est la logique **séquentielle** : la sortie dépend aussi de ce qui s'est passé avant.

<div class="bulle renard" markdown>
![Le renard perplexe](../assets/mascottes/renard-perplexe.webp)

**Le renard** : une puce qui se souvient… Mais de quoi est faite une mémoire ? D'un tout petit carnet ? D'un condensateur, comme au module 4 ?
{ .v-kids }

**Le renard** : une puce qui se souvient. Moi, je ne me souviens même pas où j'ai posé mon tournevis. La hase dit qu'il est derrière mon oreille. … Ah oui.
{ .v-friends }
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : il paraît que deux portes NON-OU suffisent, si elles se **tiennent par la main**. On va essayer !
</div>

<div class="progression-module" data-module="9" data-fiches="9.1 9.2 9.3 9.4 9.bilan" data-badge="Badge « Gardiens de la mémoire »" data-image="../assets/mascottes/duo-atelier.webp"></div>

!!! abstract "À la fin de ce module, tu sauras…"
    - fabriquer une **bascule RS** avec deux portes, et expliquer pourquoi elle
      **se souvient** ;
    - faire battre une **horloge** avec un 555, et régler son rythme ;
    - utiliser une **bascule D** (74HC74), qui copie son entrée au **top d'horloge** ;
    - expliquer ce qu'est un **registre** ;
    - faire **compter** une puce (74HC393), et la remettre à zéro après 9.

## Les fiches du module

| Fiche | Ce qu'on fait | Durée |
|---|---|---|
| [9.1 · La bascule qui se souvient](bascule-rs.md) | Deux portes NON-OU qui se tiennent par la main | 40 min |
| [9.2 · L'horloge](horloge.md) | Le 555, le cœur qui bat | 40 min |
| [9.3 · La bascule D et le registre](bascule-d.md) | Copier au top d'horloge, et garder | 40 min |
| [9.4 · Le compteur](compteur.md) | Compter en binaire, tout seul | 40 min |
| [Bilan](bilan.md) | Quiz et mini-projet : le compteur de 0 à 9 | 45 min |

## Le matériel du module

!!! materiel "À préparer"
    - [ ] Une **74HC02** (4 portes NON-OU)
    - [ ] Un **555** : de préférence un **TLC555** ou **LMC555** (version CMOS, qui
      marche bien sur pile), sinon un **NE555** avec une pile neuve
    - [ ] Une **74HC74** (2 bascules D) et une **74HC393** (2 compteurs 4 bits)
    - [ ] Les puces du module 8 : **74HC08**, **74HC4511** et l'afficheur
    - [ ] Un condensateur chimique de **10 µF** et un de **22 µF**, un condensateur
      de **10 nF**
    - [ ] Des résistances : 1 kΩ (×8), 10 kΩ (×3), 47 kΩ, 100 kΩ
    - [ ] Des LED, deux **boutons-poussoirs**
    - [ ] La pile plate 4,5 V, une grande plaque d'essai, des fils

!!! danger "Les règles du module"
    - Pile de **4,5 V**, jamais de 9 V sur les puces 74HC.
    - Puces à 14 pattes : 14 au +, 7 au −. Puces à 16 pattes : 16 au +, 8 au −. Le
      555 (8 pattes) : **8 au +**, **1 au −**. Vérifie deux fois.
    - Condensateurs chimiques : la patte **−** (côté bande) va au −.
    - Aucune entrée en l'air, et une résistance de 1 kΩ pour chaque LED.
