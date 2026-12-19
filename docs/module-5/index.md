# Module 5 · Le transistor, un interrupteur commandé

Au module 4, il nous manquait une pièce : un **interrupteur que l'électricité peut
ouvrir et fermer toute seule**. C'est le **transistor**. Un tout petit courant le
commande, et lui laisse passer un courant bien plus grand. Il y en a des milliards
dans chaque ordinateur, chaque téléphone… et dans l'Arduino et la Pico du module 6.

<div class="bulle hase" markdown>
![La hase dit bonjour](../assets/mascottes/hase-salut.webp)

**La hase** : dans ce module, on fabrique une **veilleuse qui s'allume toute seule
quand il fait noir**, et un **clignotant à deux LED**, entièrement fait main, sans
aucun programme !
{ .v-kids }

**La hase** : dans ce module, on fabrique une **veilleuse qui s'allume toute seule quand il fait noir**, et un **clignotant à deux LED**, sans aucun programme. Et non, renard, ce n'est toujours pas de la magie.
{ .v-friends }

**La hase** : dans ce module, on fabrique une **veilleuse qui s'allume toute seule quand il fait noir**, et un **clignotant à deux LED**, sans aucun programme. J'en avais une comme ça quand j'étais petite. Enfin, je crois que c'était la même.
{ .v-sk-fr }
</div>

<div class="progression-module" data-module="5" data-fiches="5.1 5.2 5.3 5.4 5.bilan" data-badge="Badge « Chefs d'orchestre du transistor »" data-image="../assets/mascottes/duo-atelier.webp"></div>

!!! abstract "À la fin de ce module, tu sauras…"
    - reconnaître les trois pattes d'un transistor NPN : **base**, **collecteur**,
      **émetteur** ;
    - utiliser un transistor comme un **interrupteur commandé** ;
    - expliquer pourquoi un petit courant de base en commande un **gros** ;
    - calculer la **résistance de base** (on s'en servira au module 6) ;
    - monter une **veilleuse automatique** et un **multivibrateur**.

## Les fiches du module

| Fiche | Ce qu'on fait | Durée |
|---|---|---|
| [5.1 · Le transistor, un interrupteur commandé](transistor.md) | Allumer une LED en touchant la base | 30 min |
| [5.2 · Un petit courant en commande un gros](gain.md) | Le gain, la saturation, la résistance de base | 40 min |
| [5.3 · La veilleuse automatique](veilleuse.md) | Une photorésistance et un transistor | 40 min |
| [5.4 · Le multivibrateur](multivibrateur.md) | Deux transistors, deux LED qui clignotent tour à tour | 45 min |
| [Bilan](bilan.md) | Quiz et mini-projet : la minuterie qui coupe net | 30 min |

## Le matériel du module

!!! materiel "À préparer"
    - [ ] Deux transistors NPN **BC547** (ou BC548, BC549, 2N2222, 2N3904)
    - [ ] Une **photorésistance** (LDR, par exemple GL5528)
    - [ ] Un **potentiomètre** de 100 kΩ (fiche 5.3)
    - [ ] Deux condensateurs chimiques de **22 µF** (ou 47 µF), 16 V ou plus
    - [ ] Des LED rouges et vertes
    - [ ] Des résistances : 470 Ω (×2), 1 kΩ, 10 kΩ (×2), 47 kΩ (×2), 100 kΩ, 1 MΩ
    - [ ] La pile plate 4,5 V, la plaque d'essai, des fils, le multimètre

!!! danger "La règle du module"
    La base d'un transistor se branche **toujours à travers une résistance**. Sans
    elle, le courant de base n'est plus limité, et le transistor peut griller. On ne
    le fait jamais : le simulateur te montrera pourquoi.

??? info "Attention aux pattes !"
    Selon le modèle, les pattes ne sont pas dans le même ordre. Face plate vers toi,
    pattes en bas :

    | Modèle | Gauche | Milieu | Droite |
    |---|---|---|---|
    | **BC547**, BC548, BC549 | Collecteur | Base | Émetteur |
    | **2N2222** (boîtier plastique), 2N3904 | Émetteur | Base | Collecteur |

    En cas de doute, cherche « *nom du transistor* pinout » ou utilise le mode
    **hFE** de ton multimètre s'il en a un.
