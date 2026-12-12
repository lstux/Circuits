# 5.1 · Le transistor, un interrupteur commandé

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** allumer une LED sans toucher à son circuit, juste en
envoyant un tout petit courant dans la **base** d'un transistor.

!!! materiel "Matériel"
    - [ ] Un transistor NPN **BC547** (voir l'ordre des pattes sur la
      [page du module](index.md))
    - [ ] Une LED rouge et une résistance de **470 Ω**
    - [ ] Une résistance de **10 kΩ** (marron, noir, orange)
    - [ ] La pile plate 4,5 V, la plaque d'essai, des fils

!!! danger "Sécurité"
    - La résistance de **10 kΩ** reste **toujours** entre le + et la base.
    - La LED garde sa résistance de 470 Ω, comme toujours.

## Je découvre

!!! decouvre "Je découvre · dès 8 ans"
    Le transistor a trois pattes. Deux d'entre elles sont sur le chemin de la LED.
    La troisième est un **bouton magique** électrique.

1. Plante le transistor sur la plaque d'essai, face plate vers toi. Pour un BC547 :
   à gauche le **collecteur**, au milieu la **base**, à droite l'**émetteur**.
2. Relie l'**émetteur** au **−** de la pile.
3. Relie le **+** de la pile à la résistance de 470 Ω, puis à la LED (patte longue
   côté résistance), puis la patte courte de la LED au **collecteur**.
4. **Observe** : la LED est éteinte. Le chemin passe par le transistor, mais il est
   fermé.
5. Plante la résistance de **10 kΩ** avec une patte sur la **base**. Avec un fil,
   touche l'autre patte de la résistance au **+** de la pile.
6. **Observe** : la LED s'allume ! Retire le fil : elle s'éteint.

<div class="sim" data-sim="transistor"></div>

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
    Le transistor est un **robinet électrique**. Le courant de la LED veut passer du
    collecteur vers l'émetteur, mais le robinet est fermé. Pour l'ouvrir, il faut
    envoyer un petit courant dans la **base**.

Imagine un gros tuyau avec un robinet, et une toute petite manette pour l'ouvrir :

- le **gros tuyau**, c'est le chemin **collecteur → émetteur**, celui de la LED ;
- la **petite manette**, c'est la **base** : un tout petit courant, qui arrive par la
  résistance de 10 kΩ, suffit à ouvrir le robinet en grand.

C'est un **interrupteur commandé** : ce n'est plus ton doigt qui l'actionne, c'est
un courant électrique. Et ce courant pourrait venir d'un autre circuit : d'une
photorésistance (fiche 5.3), d'un condensateur (fiche 5.4)… ou d'une broche
d'Arduino (module 6) !

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : mais pourquoi la résistance de 10 kΩ sur la base ? Parce que la base,
vue de l'intérieur, se comporte comme une **diode** (module 3) : sans résistance, elle
laisserait passer beaucoup trop de courant. Toujours la même leçon !
</div>

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    Ce qu'il y a dans un transistor NPN, et l'expérience du doigt.

**Deux jonctions.** Un transistor NPN est un sandwich de silicium : une couche **N**
(l'émetteur), une couche **P** très fine (la base), une couche **N** (le collecteur).
La jonction base-émetteur est une diode : il faut environ **0,6 à 0,7 V** pour qu'elle
conduise. Quand elle conduit, des électrons partent de l'émetteur ; la base est si
fine que la plupart la traversent sans s'y arrêter et sont aspirés par le
collecteur. Résultat : un petit courant de base \(I_B\) déclenche un courant de
collecteur \(I_C\) des centaines de fois plus grand.

**Le symbole.** Sur un schéma, le NPN est un trait (la base) d'où partent deux traits
obliques : le collecteur en haut, l'émetteur en bas avec une **flèche qui sort** du
transistor. La flèche montre le sens du courant, de la base vers l'émetteur.

**L'expérience du doigt.** Remplace la résistance de 10 kΩ par… ton doigt : pince la
patte de la base entre deux doigts de la main gauche, et touche le + de la pile avec
la main droite. La résistance de ta peau (quelques centaines de kΩ à quelques MΩ)
laisse passer quelques microampères : la LED peut s'allumer faiblement, surtout les
doigts un peu humides. Avec 4,5 V, c'est sans aucun danger, tu ne sens rien.
Pour une LED bien brillante, on met deux transistors en cascade : c'est le
**montage Darlington**, et ses gains se multiplient.

## Défi

1. Comment s'appellent les trois pattes d'un transistor NPN ?
2. Par quelles pattes passe le courant de la LED ?
3. Pourquoi dit-on que le transistor est un « interrupteur commandé » ?

??? question "Réponses"
    1. **Base**, **collecteur**, **émetteur**.
    2. Par le **collecteur** et l'**émetteur**.
    3. Parce qu'il ouvre ou ferme le chemin de la LED, mais c'est un **courant
       électrique** (dans la base) qui le commande, pas un doigt.

---

**Fiche suivante** : [5.2 · Un petit courant en commande un gros](gain.md)
