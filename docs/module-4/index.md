# Module 4 · Le condensateur

Jusqu'ici, tout se passait **tout de suite** : on ferme le circuit, la LED s'allume ; on
l'ouvre, elle s'éteint. Dans ce module, le **temps** entre dans nos circuits grâce à un
nouveau composant : le **condensateur**, un petit réservoir d'électricité qui se
remplit et se vide.

<div class="bulle renard" markdown>
![Le renard dit bonjour](../assets/mascottes/renard-salut.webp)

**Le renard** : à la fin de ce module, on aura une LED qui s'éteint **toute seule,
doucement**, comme une veilleuse. Et on comprendra comment fabriquer un clignotant
sans aucun programme !
{ .v-kids }

**Le renard** : à la fin de ce module, on aura une LED qui s'éteint **toute seule, doucement**, comme une veilleuse. Et un clignotant sans aucun programme. Sans programme ! Avoue, la hase, que c'est un peu magique.
{ .v-friends }

**Le renard** : à la fin de ce module, on aura une LED qui s'éteint **toute seule, doucement**, comme la veilleuse des enfants. Et un clignotant sans aucun programme. J'ai déjà promis aux enfants que ça marcherait du premier coup…
{ .v-sk-fr }
</div>

<div class="progression-module" data-module="4" data-fiches="4.1 4.2 4.3 4.4 4.bilan" data-badge="Badge « Gardiens du réservoir »" data-image="../assets/mascottes/renard-chrono.webp"></div>

!!! abstract "À la fin de ce module, tu sauras…"
    - expliquer ce qu'est un **condensateur** et lire sa valeur en **microfarads** (µF) ;
    - le brancher **dans le bon sens** (les condensateurs chimiques ont un + et un −) ;
    - décrire la **charge** et la **décharge**, et pourquoi elles ralentissent à la fin ;
    - calculer la **constante de temps** \(\tau = R \times C\) ;
    - expliquer le principe d'un **clignotant** : un réservoir qui se remplit, puis se
      vide d'un coup quand il est plein.

## Les fiches du module

| Fiche | Ce qu'on fait | Durée |
|---|---|---|
| [4.1 · Le condensateur, un réservoir](condensateur.md) | Remplir un condensateur, puis le vider dans une LED | 30 min |
| [4.2 · La LED qui s'éteint doucement](charge-decharge.md) | Suivre la charge et la décharge au multimètre | 40 min |
| [4.3 · La constante de temps RC](constante-rc.md) | Plus de résistance ou plus de capacité, c'est plus lent | 40 min |
| [4.4 · Un clignotant sans cerveau](clignotant.md) | Le seau qui bascule : le principe de tous les clignotants | 30 min |
| [Bilan](bilan.md) | Quiz et mini-projet : la veilleuse à minuterie | 30 min |

## Le matériel du module

!!! materiel "À préparer"
    - [ ] Des condensateurs **chimiques** de 100 µF, 470 µF et 1000 µF, tension
      **16 V ou plus** (c'est écrit dessus)
    - [ ] Un bouton poussoir
    - [ ] Des LED rouges, des résistances de 220 Ω, 1 kΩ, 4,7 kΩ et 10 kΩ
    - [ ] Une LED **clignotante** (elle contient une petite puce, fiche 4.4)
    - [ ] La pile plate 4,5 V, la plaque d'essai, des fils, le multimètre
    - [ ] Une montre ou un téléphone avec chronomètre

!!! danger "La règle du module"
    Un condensateur chimique a un **sens**, comme une LED : sa patte **longue** est le
    **+**, et une bande avec des signes **−** est imprimée du côté de la patte courte.
    Branché à l'envers ou sur une tension trop forte, il peut chauffer, gonfler, voire
    éclater. Sur ce site, on ne le fait **jamais** : on vérifie le sens à chaque fois,
    et on reste sur des piles de 4,5 V avec des condensateurs prévus pour 16 V ou plus.
