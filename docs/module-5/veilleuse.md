# 5.3 · La veilleuse automatique

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** fabriquer une veilleuse qui s'allume **toute seule**
quand il fait noir, et s'éteint quand le jour revient.

!!! materiel "Matériel"
    - [ ] Un transistor NPN **BC547**
    - [ ] Une **photorésistance** (LDR)
    - [ ] Un **potentiomètre de 100 kΩ** et une résistance de **10 kΩ**
    - [ ] Une LED (blanche ou jaune, c'est plus joli pour une veilleuse) et une
      résistance de **470 Ω** (220 Ω pour une LED blanche)
    - [ ] La pile plate 4,5 V, la plaque d'essai, des fils

!!! danger "Sécurité"
    - La résistance fixe de **10 kΩ** protège la base, même si le potentiomètre est
      tourné à fond. Ne l'enlève pas.

## Je découvre

!!! decouvre "Je découvre · dès 8 ans"
    Une photorésistance est une résistance qui **change avec la lumière**. Peut-elle
    commander un transistor ?

**D'abord, on fait connaissance avec la photorésistance**

1. Mets le multimètre sur **200 kΩ** et pose les pointes sur les pattes de la
   photorésistance (elle n'a pas de sens).
2. Lis la valeur à la lumière, puis cache-la avec ta main, puis dans le noir complet
   (dans ton poing fermé). Que se passe-t-il ?

**Ensuite, la veilleuse**

3. Monte le circuit de la LED de la fiche 5.1 : + → résistance → LED → collecteur ;
   émetteur → −.
4. Relie le **+** à la résistance de **10 kΩ**, puis au **potentiomètre** (une patte
   du bout et la patte du milieu), puis à la **base** du transistor.
5. Relie la **photorésistance** entre la **base** et le **−**.
6. Cache la photorésistance avec ta main : la LED s'allume ! Découvre-la : la LED
   s'éteint.
7. Tourne le potentiomètre pour régler à partir de quelle obscurité la LED s'allume.

<div class="sim" data-sim="veilleuse"></div>

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
    La photorésistance et le potentiomètre se **partagent** la tension de la pile.
    Celui qui a la plus grande résistance garde la plus grande part.

La photorésistance a une **petite** résistance à la lumière (quelques kΩ), et une
**très grande** résistance dans le noir (jusqu'à 1 MΩ).

- **En plein jour**, la photorésistance est petite : elle « tire » la base vers le −.
  La base n'a pas ses 0,7 V, le transistor reste fermé, la LED est éteinte.
- **Dans le noir**, la photorésistance devient énorme : le courant qui arrive par le
  potentiomètre n'a plus d'autre chemin que la **base**. Le transistor s'ouvre, la
  LED s'allume.

C'est le **pont diviseur** du module 2, qui commande maintenant un transistor !

<div class="bulle renard" markdown>
![Le renard, tout content](../assets/mascottes/renard-content.webp)

**Le renard** : les lampadaires des rues font exactement ça. Regarde-les un soir : ils
ont souvent un petit capteur de lumière sur le dessus.
</div>

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    Le calcul du seuil, et comment éviter que la veilleuse clignote au crépuscule.

**Le seuil de basculement.** Notons \(R_h = 10\ \text{k}\Omega + R_\text{pot}\) la
résistance du haut et \(R_\text{LDR}\) celle du bas. Tant que le transistor ne conduit
pas, la base est à \(U_B = 4{,}5 \times R_\text{LDR} / (R_h + R_\text{LDR})\). Le
transistor commence à conduire quand \(U_B\) atteint environ 0,65 V, soit quand :

$$
R_\text{LDR} \approx R_h \times \frac{0{,}65}{4{,}5 - 0{,}65} \approx 0{,}17 \times R_h
$$

Avec le potentiomètre au minimum (\(R_h = 10\) kΩ), la LED s'allume dès que la LDR
dépasse 1,7 kΩ : au moindre nuage. Au maximum (\(R_h = 110\) kΩ), il faut 19 kΩ, soit
une vraie pénombre. Le potentiomètre règle donc la **sensibilité**.

**La zone floue.** Autour du seuil, le transistor est à moitié ouvert : la LED
s'allume progressivement, et peut même vaciller quand la lumière varie. Pour un vrai
« tout ou rien », on ajoute un deuxième transistor ou un composant à **hystérésis**
(deux seuils, comme le seau qui bascule de la fiche 4.4). C'est aussi ce que fait un
microcontrôleur quand il lit une valeur et décide « au-dessus de tant, j'allume ».

**Et le courant de base ?** Dans le noir complet, il arrive par 10 kΩ au minimum :
\(I_B \le (4{,}5 - 0{,}7) / 10\,000 = 0{,}38\) mA. Largement assez pour saturer (la LED
demande 5 mA, il en faut 0,05 mA dans la base avec \(\beta = 100\)) et sans aucun
risque pour le transistor.

## Défi

1. La photorésistance a-t-elle une plus grande résistance le jour ou la nuit ?
2. La veilleuse s'allume trop tôt, dès qu'un nuage passe. Que fais-tu ?
3. Comment inverser le montage pour que la LED s'allume quand il fait **jour** ?

??? question "Réponses"
    1. La **nuit** : dans le noir, sa résistance devient très grande.
    2. On tourne le potentiomètre pour **augmenter** la résistance du haut : il faudra
       plus d'obscurité pour allumer la LED.
    3. On **échange** la photorésistance et l'ensemble 10 kΩ + potentiomètre : la LDR
       en haut (entre le + et la base), les résistances en bas. Attention, il faut
       alors une résistance de protection en série avec la LDR, car à forte lumière
       elle descend à quelques centaines d'ohms.

---

**Fiche suivante** : [5.4 · Le multivibrateur](multivibrateur.md)
