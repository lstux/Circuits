# 3.1 · La diode, un sens unique

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** découvrir la **diode**, un composant qui laisse passer le
courant dans un sens… et le bloque dans l'autre.

!!! materiel "Matériel"
    - [ ] Une diode 1N4007
    - [ ] La pile plate 4,5 V, l'ampoule et sa douille
    - [ ] 3 fils à pinces crocodiles
    - [ ] Le multimètre (pour le bonus)

!!! danger "Sécurité"
    - On utilise l'**ampoule** du module 1 (elle se protège toute seule) : pas besoin
      de résistance dans cette fiche.
    - La 1N4007 supporte 1 A, bien plus que les 0,3 A de l'ampoule : elle ne chauffe pas.

## Je découvre

!!! decouvre "Je découvre · dès 8 ans"
    La diode est un petit cylindre noir avec un anneau gris à un bout. Est-ce que ça
    change quelque chose de la brancher dans un sens ou dans l'autre ?

1. Refais le circuit de la fiche 1.1 : pile, ampoule, deux fils. L'ampoule s'allume.
2. Décroche le fil qui part du **+** de la pile. Accroche à la place la diode : le bout
   **sans anneau** côté **+** de la pile, le bout **avec l'anneau** vers l'ampoule
   (avec un fil de plus).
3. **Observe** : l'ampoule s'allume-t-elle ?
4. Retourne la diode : l'anneau côté pile.
5. **Observe** : et maintenant ?

<div class="sim" data-sim="diode"></div>

**Bonus avec le multimètre**

6. Mets le sélecteur sur le symbole **▶|** (test de diode).
7. Pointe rouge sur le bout sans anneau, pointe noire sur l'anneau : l'écran affiche
   un nombre autour de **0,6** ou **0,7**.
8. Inverse les pointes : l'écran affiche **1** ou **OL**. Le courant ne passe pas.

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
    Une diode est un **sens unique** pour le courant, comme une porte qui ne s'ouvre que
    dans un sens, ou un clapet anti-retour dans un tuyau d'eau.

- Dans le **sens passant**, le courant entre par le côté sans anneau (l'**anode**) et
  sort par l'anneau (la **cathode**) : la porte s'ouvre, l'ampoule brille.
- Dans le **sens bloquant**, la porte reste fermée. Le circuit a beau être
  « fermé » (la boucle est complète), aucun courant ne passe.

Sur un schéma, la diode est dessinée comme une **flèche qui bute sur une barre** : la
flèche montre le sens du courant, la barre correspond à l'anneau.

Tu as peut-être remarqué que l'ampoule brille **un tout petit peu moins** avec la diode.
C'est parce que la diode garde pour elle environ **0,7 V** pour s'ouvrir. C'est le
nombre que le multimètre affichait en mode ▶|.

!!! question "Et la LED, alors ?"
    Une LED, c'est une **diode qui fait de la lumière** (LED veut dire *Light Emitting
    Diode*, diode électroluminescente en français). C'est pour ça qu'elle ne s'allumait
    pas à l'envers au module 2 : elle était en sens bloquant !

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    Ce qui se passe dans le silicium, et à quoi servent les diodes.

**Une jonction PN.** Une diode est faite de deux morceaux de silicium « dopés »
différemment : un côté **N** avec des électrons en trop, un côté **P** avec des
électrons en moins (des « trous »). À la frontière, une zone vide de porteurs forme une
barrière. Dans le sens passant, une tension d'environ **0,6 à 0,7 V** suffit à la
franchir : le courant passe. Dans le sens bloquant, la barrière s'élargit : rien ne
passe (jusqu'à une tension inverse maximale, **1 000 V** pour une 1N4007).

**La caractéristique courant-tension** n'est pas une droite comme pour une résistance.
Sous 0,6 V, presque rien ne passe. Au-dessus, le courant monte très vite, presque à la
verticale. C'est pour ça qu'une diode « garde » une tension à peu près constante à ses
bornes, quel que soit le courant.

**À quoi ça sert ?**

- **Protéger** contre les inversions de pile : une diode en série, et un montage
  branché à l'envers ne risque rien.
- **Redresser** le courant alternatif en courant continu, dans les chargeurs.
- **Protéger** les transistors des moteurs et relais (la « diode de roue libre »), on
  la retrouvera au module 5.

## Défi

1. Dans quel sens faut-il brancher la diode pour que l'ampoule s'allume ?
2. Tu inverses la pile au lieu d'inverser la diode. Que se passe-t-il ?
3. Pourquoi la diode est-elle une bonne protection pour un jouet à piles ?

??? question "Réponses"
    1. Le côté **sans anneau** (anode) vers le **+**, l'anneau (cathode) vers le −.
    2. C'est pareil : la diode est en sens bloquant, l'ampoule reste éteinte. Ce qui
       compte, c'est le sens de la diode **par rapport** à la pile.
    3. Si quelqu'un met les piles à l'envers, la diode bloque le courant, et le jouet
       ne risque rien. Il ne marche pas, mais il n'est pas abîmé.

---

**Fiche suivante** : [3.2 · Chaque LED a son seuil](tension-seuil.md)
