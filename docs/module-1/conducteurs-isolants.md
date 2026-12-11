# 1.4 · Conducteurs et isolants

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** fabriquer un **testeur** et découvrir quelles matières
laissent passer l'électricité, et lesquelles l'arrêtent.

!!! materiel "Matériel"
    - [ ] La pile plate 4,5 V, l'ampoule dans sa douille
    - [ ] 3 fils à pinces crocodiles
    - [ ] Des objets à tester : cuillère en métal, trombone, pièce de monnaie,
      papier aluminium, clé, gomme, règle en plastique, bout de bois, bouchon en liège,
      élastique, feuille de papier, verre, crayon à papier taillé des deux côtés…
    - [ ] Facultatif : le multimètre en position continuité

!!! danger "Sécurité"
    - On ne teste **que des objets**, posés sur la table. On ne met pas les pinces sur
      soi, ni sur un appareil branché, ni dans une prise.
    - Le papier aluminium peut faire court-circuit s'il touche les deux lamelles de la
      pile en même temps : on le garde loin de la pile.

## Je découvre

!!! decouvre "Je découvre · dès 8 ans"
    Ton circuit va devenir un détecteur. Si l'ampoule s'allume, l'objet laisse passer
    l'électricité !

**Fabriquer le testeur**

1. Relie la lamelle **+** de la pile à une vis de la douille avec un fil.
2. Accroche un deuxième fil sur l'autre vis de la douille. Son autre pince reste
   **libre** : c'est la **pince A**.
3. Accroche un troisième fil sur la lamelle **−** de la pile. Son autre pince reste
   libre : c'est la **pince B**.
4. Touche la pince A contre la pince B : l'ampoule s'allume. Ton testeur marche !
   Sépare-les.

**Tester les objets**

5. Pince l'objet à tester entre la pince A et la pince B (une à chaque bout de l'objet).
6. **Observe** l'ampoule, et range l'objet dans une des deux colonnes :

| L'ampoule s'allume | L'ampoule reste éteinte |
|---|---|
| … | … |
| … | … |

!!! tip "Pas de matériel sous la main ?"
    Le simulateur remplit le tableau tout seul au fur et à mesure de tes tests.

<div class="sim" data-sim="testeur"></div>

7. Regarde ta colonne de gauche. Qu'ont ces objets en commun ?

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
    Certaines matières laissent passer le courant : ce sont des **conducteurs**.
    D'autres l'arrêtent : ce sont des **isolants**.

- Les **métaux** (fer, cuivre, aluminium, acier de la cuillère et du trombone…) sont
  d'excellents **conducteurs**. Mettre un objet en métal entre les pinces, c'est comme
  remettre le morceau de fil qui manquait : le circuit se ferme.
- Le **plastique**, le **caoutchouc**, le **bois sec**, le **papier**, le **verre** et
  le **liège** sont des **isolants**. Ils laissent la boucle ouverte.

Regarde un de tes fils à pinces : à l'intérieur, il y a du **cuivre** (conducteur) pour
transporter le courant, et autour une **gaine en plastique** (isolant) pour qu'il ne
s'échappe pas et qu'on puisse le toucher. Les pinces crocodiles ont souvent un
capuchon en plastique pour la même raison.

!!! question "Et le crayon à papier ?"
    La mine n'est pas du plomb, mais du **graphite**, une forme de carbone. Le graphite
    **conduit**, mais beaucoup moins bien qu'un métal. Avec l'ampoule, il ne se passe
    souvent rien, ou presque. Avec le multimètre en position continuité, sur un bout de
    mine court, on a parfois un bip. Ce « conducteur moyen » nous mènera tout droit au
    module 2, sur la **résistance**.

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    Pourquoi les métaux conduisent, et pourquoi le corps humain est un cas à part.

**Une histoire d'électrons libres.** Dans un métal, certains électrons ne sont attachés
à aucun atome en particulier : ils forment une sorte de « mer » d'électrons qui peuvent
se déplacer librement. La moindre tension les met en mouvement. Dans un isolant, tous
les électrons sont solidement liés à leurs atomes : la tension de notre pile ne suffit
pas à les arracher.

**Le classement n'est pas tout noir ou tout blanc.** Toutes les matières conduisent plus
ou moins bien, et on mesure cela avec la **résistance** (en ohms, Ω). Un fil de cuivre a
une résistance minuscule, une mine de crayon une résistance moyenne, un morceau de
plastique une résistance gigantesque. Entre les deux, les **semi-conducteurs** comme le
silicium sont la matière première des diodes, des LED, des transistors… et des puces de
l'Arduino et de la Pico.

**Et l'eau ?** L'eau très pure conduit très mal. Mais l'eau du robinet, et plus encore
l'eau salée, contient des **ions** (des atomes chargés) qui transportent le courant.
Avec notre ampoule, ce n'est souvent pas assez pour la faire briller, mais c'est assez
pour être dangereux avec le secteur : voilà pourquoi on ne touche **jamais** un appareil
électrique avec les mains mouillées.

**Et le corps humain ?** La peau sèche a une résistance élevée. À 4,5 V, le courant qui
pourrait la traverser est si faible qu'on ne sent rien, et c'est pour ça que nos
expériences sont sans danger. À 230 V, en revanche, la tension est cinquante fois plus
forte et le courant peut devenir mortel. **La tension, c'est ce qui rend le courant
dangereux ou non.**

## Défi

1. Pourquoi les poignées des tournevis d'électricien sont-elles en plastique ?
2. On a perdu un fil à pinces. Avec quel objet de la cuisine peut-on le remplacer pour
   que l'ampoule s'allume ?
3. Une pièce de 1 centime est-elle conductrice ? Et une pièce de 2 euros ?

??? question "Réponses"
    1. Le plastique est un **isolant** : il protège la main de l'électricien.
    2. Par exemple une cuillère ou une fourchette en métal, posée pour toucher les deux
       contacts. Ou une bande de papier aluminium, en faisant attention qu'elle ne
       touche pas les deux bornes de la pile directement.
    3. Les deux sont en métal, donc conductrices. L'ampoule s'allume avec chacune.

---

**Suite** : [Bilan du module 1](bilan.md)
