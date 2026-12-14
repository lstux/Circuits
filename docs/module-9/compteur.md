# 9.4 · Le compteur

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyen
</div>

**Dans cette fiche, tu vas** faire compter une puce toute seule, en binaire, au
rythme de l'horloge. Et tu découvriras pourquoi un simple bouton peut faire
n'importe quoi à un compteur.

<div class="parcours" data-fiche="9.4" data-module="9" markdown>

<div class="etape" data-titre="La bascule qui change à chaque top" markdown>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : mon idée de la fin de la fiche 9.3 : Q̄ branché sur D. Q vaut 0, donc Q̄ = 1, donc au top Q passe à 1. Puis Q̄ = 0, et au top suivant Q repasse à 0… Elle change à **chaque** top !
</div>

<div class="bulle hase" markdown>
![La hase eurêka](../assets/mascottes/hase-eureka.webp)

**La hase** : donc elle fait un aller-retour tous les **deux** tops : elle bat deux fois moins vite que l'horloge. Et si on met une deuxième bascule derrière, elle battra encore deux fois moins vite… Ça me rappelle le tableau de la fiche 8.1 !
</div>

<div class="quiz hypothese" markdown>
**Quatre bascules en chaîne, chacune deux fois plus lente que la précédente. Qu'est-ce que ça fabrique ?**

- [ ] Un clignotant très lent :: On regarde !
- [ ] Un compteur en binaire :: On regarde !
- [ ] Rien d'utile :: On regarde !
</div>

</div>

<div class="etape" data-titre="Compter jusqu'à 5" data-defi="cpt-5" markdown>

<div class="defi" markdown>
**Défi** : donne des tops à la main jusqu'à ce que le compteur affiche **5**.
</div>

<div class="sim" data-sim="compteur"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard eurêka](../assets/mascottes/renard-eureka.webp)

**Le renard** : 0001, 0010, 0011, 0100, 0101 : il compte en binaire ! Sur le chronogramme, la ligne du 1 change à chaque top, celle du 2 tous les deux tops, celle du 4 tous les quatre…
</div>

</div>

</div>

<div class="etape" data-titre="Le tour du compteur" data-defi="cpt-tour" markdown>

<div class="defi" markdown>
**Défi** : lance l'horloge automatique et attends que le compteur dépasse 15.
</div>

<div class="sim" data-sim="compteur"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : après 1111 (15), il repart à 0000 : 16 ne tient pas sur 4 bits. C'est comme le compteur kilométrique d'une vieille voiture qui repasse à zéro.
</div>

</div>

</div>

<div class="etape" data-titre="Le bouton farceur" data-defi="cpt-rebond" markdown>

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : dans le simulateur, le bouton est « anti-rebond ». Pourquoi ? Un bouton, c'est un bouton. Je prends un bouton ordinaire, comme celui de ma boîte.
</div>

<div class="defi" markdown>
**Défi** : choisis « bouton ordinaire » et donne un top à la main.
</div>

<div class="sim" data-sim="compteur"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard oups](../assets/mascottes/renard-oups.webp)

**Le renard** : j'ai appuyé **une** fois et il a compté trois ! Il est cassé ?
{ .v-kids }

**Le renard** : j'ai appuyé **une** fois et il a compté trois. Bon… évidemment. Même les boutons se moquent de moi.
{ .v-friends }
</div>

<div class="bulle hase" markdown>
![La hase avec la loupe](../assets/mascottes/hase-loupe.webp)

**La hase** : rien n'est cassé. Quand le contact métallique du bouton se ferme, il **rebondit** quelques fois, comme une balle, pendant quelques millisecondes. Nos yeux ne voient rien, mais le compteur, lui, est très rapide : il compte chaque rebond. Il faut un circuit **anti-rebond** : une bascule RS, ou un condensateur avec une porte spéciale.
</div>

</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] L'horloge de la fiche 9.2 (le 555 et ses composants), avec le condensateur
      de **10 µF** et R2 = **47 kΩ**
    - [ ] Une **74HC393** (2 compteurs 4 bits)
    - [ ] Quatre LED et quatre résistances de **1 kΩ**
    - [ ] La pile plate 4,5 V, une grande plaque d'essai, des fils

!!! danger "Sécurité"
    - Pile **débranchée** pendant le montage, patte 14 au +, patte 7 au − de la
      74HC393.
    - On utilise l'horloge du 555 et **pas** un bouton : le bouton ferait des rebonds
      (sans danger, mais le compteur ferait n'importe quoi).

</div>

<div class="etape" data-titre="On monte le compteur" markdown>

| Patte | Compteur 1 | Patte | Compteur 2 |
|:-:|---|:-:|---|
| 1 | entrée d'**horloge** | 13 | horloge : au **−** |
| 2 | remise à zéro (MR) : au **−** | 12 | remise à zéro : au **+** |
| 3, 4, 5, 6 | sorties Q0 (1), Q1 (2), Q2 (4), Q3 (8) | 11, 10, 9, 8 | sorties (inutilisées) |
| 7 | **−** | 14 | **+** |

1. Garde l'horloge de la fiche 9.2 sur la plaque.
2. Plante la 74HC393 : patte 14 au +, patte 7 au −. Patte 2 au −, patte 12 au +,
   patte 13 au −.
3. Relie la **sortie du 555** (patte 3) à l'**entrée d'horloge** du compteur
   (patte 1). Tu peux garder la LED du 555 : elle montre les tops.
4. Branche une LED avec sa résistance de 1 kΩ sur chaque sortie : patte 6 (8),
   patte 5 (4), patte 4 (2), patte 3 (1), dans cet ordre de gauche à droite.
5. Branche la pile : les LED comptent en binaire, de 0000 à 1111, et recommencent.
6. Pour remettre à zéro : relie un instant la patte 2 au +, puis remets-la au −.

<div class="bulle renard" markdown>
![Le renard avec le chrono](../assets/mascottes/renard-chrono.webp)

**Le renard** : j'ai chronométré : la LED du 8 change toutes les cinq secondes environ. Normal : 8 tops à 1,5 top par seconde. Mon circuit compte le temps !
</div>

</div>

<div class="etape" data-titre="Diviser le temps" data-niveau="2" markdown>

Chaque bascule du compteur bat **deux fois moins vite** que la précédente : on dit
qu'elle **divise la fréquence par 2**. Avec 4 bascules, la dernière divise par 16.

C'est ainsi que fonctionne une montre à quartz : son quartz vibre à 32 768 Hz. Or
\(32\,768 = 2^{15}\) : une chaîne de **15 bascules** divise par 32 768, et la
dernière bat exactement **une fois par seconde**. Elle fait avancer l'aiguille des
secondes.

Dans la Pico, les compteurs sont partout : pour mesurer le temps (`time.sleep`
compte les tops de l'horloge !), pour faire clignoter, pour mesurer une durée…

</div>

<div class="etape" data-titre="Compteur asynchrone" data-niveau="3" markdown>

**Sur le front descendant.** La 74HC393 avance quand son horloge **descend** (de 1 à
0). Chaque bascule interne reçoit comme horloge la sortie de la précédente : quand
le bit de 1 passe de 1 à 0, il fait avancer le bit de 2, etc. C'est exactement
l'addition de 1 avec la retenue qui se propage (fiche 8.3).

**Asynchrone ou synchrone.** Dans la 74HC393, les bascules ne changent pas toutes
en même temps : chacune attend la précédente. Pendant quelques nanosecondes, le
compteur passe par des valeurs fausses (de 0111 à 1000, il peut afficher 0110, puis
0100, puis 0000…). C'est un compteur **asynchrone**, ou « en cascade ». Les
compteurs **synchrones** (comme la 74HC163) utilisent la même horloge pour toutes
les bascules, et de la logique pour décider lesquelles changent.

**Anti-rebond.** Un condensateur de 1 µF et une résistance de 10 kΩ lissent les
rebonds, mais la tension monte alors **lentement** et traverse la zone floue :
l'entrée risque d'osciller. On ajoute une porte à **seuil de Schmitt** (74HC14), qui
bascule nettement grâce à deux seuils différents pour monter et pour descendre.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Dans un compteur, la bascule du bit de 2 change…**

- [x] Deux fois moins souvent que celle du bit de 1 :: Chaque bascule divise la fréquence par 2.
- [ ] Deux fois plus souvent que celle du bit de 1 :: C'est l'inverse : le bit de 1 change à chaque top, celui de 2 tous les deux tops.
</div>

<div class="quiz" markdown>
**Un compteur avance de 3 quand on appuie une seule fois sur le bouton. Pourquoi ?**

- [x] Le contact du bouton a rebondi :: Il s'est fermé et rouvert plusieurs fois en quelques millisecondes, et le compteur a tout compté.
- [ ] Le compteur est grillé :: Il va très bien. C'est le bouton qui rebondit : il faut un anti-rebond.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : un compteur en binaire, c'est bien, mais je préférerais lire 0, 1, 2… 9 sur l'afficheur du module 8. Et revenir à 0 après 9, comme un vrai compteur.
</div>

[Suite : le bilan du module 9 →](bilan.md){ .md-button .md-button--primary }

</div>

</div>
