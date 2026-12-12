# 4.4 · Un clignotant sans cerveau

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** comprendre comment un circuit peut clignoter **tout
seul**, sans programme, grâce à un réservoir qui se remplit puis bascule.

<div class="parcours" data-fiche="4.4" data-module="4" markdown>

<div class="etape" data-titre="La LED qui clignote toute seule" markdown>

<div class="bulle renard" markdown>
![Le renard étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : j'ai trouvé une LED qui clignote toute seule, sans Arduino, sans programme ! Il y a forcément un minuscule ordinateur caché dedans.
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : ou alors un truc beaucoup plus simple. Pense au seau du jardin qui se remplit sous le robinet et qui bascule quand il est plein…
</div>

<div class="quiz hypothese" markdown>
**À ton avis, qu'est-ce qui fait clignoter la LED ?**

- [ ] Un minuscule ordinateur :: C'est l'idée du renard. On enquête !
- [ ] Un réservoir qui se remplit et se vide :: C'est la piste de la hase. On enquête !
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Une **LED clignotante** rouge 5 mm (elle ressemble à une LED normale, mais
      contient une minuscule puce)
    - [ ] Une LED rouge normale, une résistance de **100 Ω**
    - [ ] Un condensateur de **470 µF**, 16 V ou plus
    - [ ] Le boîtier de **2 piles AA** (3 V), la plaque d'essai, des fils

!!! danger "Sécurité"
    - La plupart des LED clignotantes fonctionnent entre 3 et 5 V. Lis la fiche du
      vendeur, et garde la résistance de 100 Ω en série : avec 3 V, le courant reste
      bien en dessous de 20 mA.
    - Comme toutes les LED : patte longue vers le +.

</div>

<div class="etape" data-titre="On observe" markdown>

1. Branche la **LED clignotante** avec sa résistance de 100 Ω sur les 2 piles AA,
   comme une LED normale. Elle clignote !
2. Compte les clignotements pendant 10 secondes.
3. Ajoute maintenant une **LED normale** en série (l'une après l'autre) avec la LED
   clignotante. Que fait la LED normale ?
4. Bonus : place le condensateur de 470 µF **en parallèle sur la LED normale** (patte
   longue du côté du +). Les éclairs deviennent-ils plus doux ?

Puis joue avec le simulateur : c'est un **seau qui bascule** qui fait le travail.

</div>

<div class="etape" data-titre="À toi de régler le seau" data-defi="cligno-rapide" markdown>

<div class="defi" markdown>
**Défi** : règle le robinet et le seau pour que ça clignote **le plus vite possible**.
</div>

<div class="sim" data-sim="clignotant"></div>

<div class="reaction" data-quand="cligno-lent" markdown>

<div class="bulle renard" markdown>
![Le renard chronomètre](../assets/mascottes/renard-chrono.webp)

**Le renard** : gros seau, petit robinet : il faut une éternité pour qu'il bascule !
</div>

</div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase ravi](../assets/mascottes/hase-eureka.webp)

**La hase** : petite résistance et petit condensateur : le seau bascule sans arrêt. C'est encore R × C qui décide !
</div>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : pas besoin d'ordinateur, donc. Un réservoir et un basculement suffisent.
</div>

</div>

</div>

<div class="etape" data-titre="Le seau qui bascule" data-niveau="2" markdown>

Tous les clignotants « sans cerveau » fonctionnent avec la même idée : un
réservoir qui se **remplit lentement**, et qui se **vide d'un coup** quand il est
plein.

Imagine un seau posé sur un pivot, sous un robinet qui coule doucement. Le seau se
remplit… se remplit… et quand il est assez lourd, **il bascule**, se vide d'un coup,
puis se redresse. Et ça recommence, tout seul, aussi longtemps que le robinet coule.

En électronique :

- le **robinet**, c'est la pile et une résistance ;
- le **seau**, c'est un condensateur qui se charge (RC, la fiche 4.3) ;
- la **bascule**, c'est un **interrupteur automatique** qui se ferme quand le
  condensateur est assez plein, et s'ouvre quand il est vide.

Dans la LED clignotante, cet interrupteur automatique est caché dans la petite puce.
Et quand la LED clignotante coupe le courant, la LED normale branchée en série
s'éteint aussi : elle clignote au même rythme !

<div class="bulle renard" markdown>
![Le renard tient une plaque d'essai avec une LED](../assets/mascottes/renard-plaque.webp)

**Le renard** : il nous manque juste une chose pour fabriquer nous-mêmes un vrai
clignotant : un **interrupteur commandé par l'électricité**. C'est le **transistor**,
la vedette du module 5. Et à la fiche 5.4, on construira un clignotant entièrement
« fait main » !
</div>

</div>

<div class="etape" data-titre="Dans la LED clignotante" data-niveau="3" markdown>

**Deux seuils.** Le circuit du simulateur s'appelle un **oscillateur à relaxation**.
L'interrupteur automatique a deux seuils : il se ferme quand \(U_C\) atteint le seuil
**haut** (ici les 2/3 de l'alimentation) et s'ouvre quand \(U_C\) redescend au seuil
**bas** (1/3). Ce comportement à deux seuils s'appelle une **hystérésis**. Sans elle,
l'interrupteur hésiterait sans fin autour d'un seul seuil.

**La période.** Entre 1/3 et 2/3, la charge dure \(t = RC \ln 2 \approx 0{,}69\,RC\).
C'est exactement le fonctionnement du célèbre circuit intégré **NE555**, inventé en
1971, et toujours fabriqué par centaines de millions : il contient deux comparateurs
réglés à 1/3 et 2/3 de l'alimentation, et un transistor qui vide le condensateur.

**Et dans la LED clignotante ?** Sa puce contient un petit oscillateur RC intégré, un **diviseur** qui
ralentit la fréquence jusqu'à environ 1 à 3 Hz, et un transistor qui commande la LED.
C'est déjà… un tout petit microcontrôleur sans programme !

**Le condensateur du bonus** lisse les éclairs : quand la LED clignotante laisse
passer le courant, il se charge ; quand elle coupe, il se vide un peu dans la LED
normale. C'est un **filtre RC**.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**En électronique, qu'est-ce qui joue le rôle du robinet qui coule plus fort ?**

- [x] Une résistance plus petite :: Une résistance plus petite laisse passer plus de courant : le condensateur se remplit plus vite.
- [ ] Un condensateur plus gros :: Un gros condensateur, c'est un gros seau : il met plus de temps à se remplir.
</div>

<div class="quiz" markdown>
**Pourquoi la LED normale clignote-t-elle quand on la met en série avec la LED clignotante ?**

- [x] Le même courant traverse les deux LED :: Quand la puce de la LED clignotante coupe le courant, il n'y en a plus pour personne.
- [ ] Elle a appris à clignoter :: Joli ! Mais c'est le courant : en série, quand l'une coupe, l'autre n'en reçoit plus.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle hase" markdown>
![La hase content](../assets/mascottes/hase-content.webp)

**La hase** : le module 4 est presque fini ! Il reste le bilan, avec une veilleuse à minuterie. Et un badge !
</div>

[Suite : Bilan du module 4 →](bilan.md){ .md-button .md-button--primary }

</div>

</div>
