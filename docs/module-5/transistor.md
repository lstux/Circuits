# 5.1 · Le transistor, un interrupteur commandé

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** allumer une LED sans toucher à son circuit, juste en
envoyant un tout petit courant dans la **base** d'un transistor.

<div class="parcours" data-fiche="5.1" data-module="5" markdown>

<div class="etape" data-titre="Trois pattes et un bouton magique" markdown>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : nouveau composant : un petit demi-cylindre noir à **trois** pattes, marqué BC547. La notice dit « transistor ». Il paraît qu'il y en a des milliards dans l'Arduino !
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : si j'ai bien lu, deux pattes sont sur le chemin de la LED, comme un interrupteur. Et la troisième sert à l'ouvrir… avec de l'électricité.
</div>

<div class="quiz hypothese" markdown>
**Pour ouvrir le chemin de la LED, il faut envoyer dans la troisième patte…**

- [ ] Un gros courant, plus fort que celui de la LED :: C'est ce qu'imagine le renard. On teste !
- [ ] Un tout petit courant :: On teste !
- [ ] Rien du tout, il s'ouvre tout seul :: On teste !
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Un transistor NPN **BC547** (voir l'ordre des pattes sur la
      [page du module](index.md))
    - [ ] Une LED rouge et une résistance de **470 Ω**
    - [ ] Une résistance de **10 kΩ** (marron, noir, orange)
    - [ ] La pile plate 4,5 V, la plaque d'essai, des fils

!!! danger "Sécurité"
    - La résistance de **10 kΩ** reste **toujours** entre le + et la base.
    - La LED garde sa résistance de 470 Ω, comme toujours.

</div>

<div class="etape" data-titre="On monte le transistor" markdown>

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

</div>

<div class="etape" data-titre="À toi d'ouvrir le robinet" data-defi="tr-allume" markdown>

<div class="defi" markdown>
**Défi** : allume la LED en envoyant un courant dans la base **à travers la résistance de 10 kΩ**.
</div>

<div class="sim" data-sim="transistor"></div>

<div class="reaction" data-quand="tr-fil" markdown>
![Le renard souffle sur son transistor brûlant](../assets/mascottes/gag-transistor.webp){ .gag-image loading=lazy }


<div class="bulle renard" markdown>
![Le renard embêté](../assets/mascottes/renard-oups.webp)

**Le renard** : j'ai voulu essayer avec un fil direct… *Pschhh !* Dans l'histoire, mon transistor est devenu tout chaud et ne répond plus. Sans résistance, la base laisse passer bien trop de courant. Le simulateur a coupé ; moi, je vais chercher un autre BC547…
{ .v-kids }

**Le renard** : j'ai voulu essayer avec un fil direct… *Pschhh !* Dans l'histoire, mon transistor est tout chaud et ne répond plus. Sans résistance, la base laisse passer bien trop de courant. La hase : « Et maintenant, qu'est-ce qu'on fait ? » Moi : je vais chercher un autre BC547.
{ .v-friends }

**Le renard** : j'ai voulu essayer avec un fil direct… *Pschhh !* Dans l'histoire, mon transistor est tout chaud et ne répond plus. Sans résistance, la base laisse passer bien trop de courant. Les enfants ont noté « ne pas faire comme tonton » dans leur carnet. Je vais chercher un autre BC547…
{ .v-sk-fr }
</div>

</div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase ravi](../assets/mascottes/hase-eureka.webp)

**La hase** : un **tout petit** courant dans la base, et la LED s'allume en grand ! Le transistor est un interrupteur commandé par l'électricité.
</div>

</div>

</div>

<div class="etape" data-titre="Et avec ton doigt ?" data-defi="tr-doigt" markdown>

<div class="bulle renard" markdown>
![Le renard perplexe](../assets/mascottes/renard-perplexe.webp)

**Le renard** : la notice dit qu'on peut même ouvrir le robinet avec le doigt. Ça me paraît fou.
</div>

<div class="defi" markdown>
**Défi** : dans le simulateur, choisis « ton doigt » et touche la base.
</div>

<div class="sim" data-sim="transistor"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : la LED s'allume faiblement, juste avec mon doigt ! Ma peau laisse passer quelques microampères, et le transistor les multiplie.
</div>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : c'est un vrai amplificateur. On mesure de combien il multiplie à la fiche suivante.
</div>

</div>

</div>

<div class="etape" data-titre="Le robinet électrique" data-niveau="2" markdown>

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

</div>

<div class="etape" data-titre="NPN, jonctions et courant de base" data-niveau="3" markdown>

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

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Comment s'appellent les trois pattes d'un transistor NPN ?**

- [x] Base, collecteur, émetteur :: La base commande, le courant principal passe du collecteur à l'émetteur.
- [ ] Plus, moins, milieu :: Elles ont des noms à elles : base, collecteur, émetteur.
</div>

<div class="quiz" markdown>
**Par quelles pattes passe le courant de la LED ?**

- [x] Le collecteur et l'émetteur :: La base, elle, ne reçoit que le petit courant de commande.
- [ ] La base et l'émetteur :: Ça, c'est le chemin du petit courant de commande. Celui de la LED passe par le collecteur et l'émetteur.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : un petit courant en commande un gros… mais combien de fois plus gros ? Je veux savoir jusqu'où on peut baisser le courant de base.
</div>

[Suite : 5.2 · Un petit courant en commande un gros →](gain.md){ .md-button .md-button--primary }

</div>

</div>
