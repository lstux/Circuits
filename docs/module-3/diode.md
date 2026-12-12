# 3.1 · La diode, un sens unique

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** découvrir la **diode**, un composant qui laisse passer le
courant dans un sens… et le bloque dans l'autre.

<div class="parcours" data-fiche="3.1" data-module="3" markdown>

<div class="etape" data-titre="Un drôle de cylindre" markdown>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : encore un nouveau composant : un petit cylindre noir avec un anneau gris à un bout. Deux pattes, comme une résistance. Je le branche à la place d'un fil, ça devrait marcher pareil.
</div>

<div class="bulle hase" markdown>
![La hase regarde à la loupe](../assets/mascottes/hase-loupe.webp)

**La hase** : l'anneau n'est que d'un côté. Quand quelque chose n'est pas symétrique, en général, c'est que le sens compte…
</div>

<div class="quiz hypothese" markdown>
**À ton avis, est-ce que le sens de la diode change quelque chose ?**

- [ ] Non, ça marche dans les deux sens :: C'est le pari du renard. On teste !
- [ ] Oui, ça ne marche que dans un sens :: C'est l'intuition de la hase. On teste !
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Une diode 1N4007
    - [ ] La pile plate 4,5 V, l'ampoule et sa douille
    - [ ] 3 fils à pinces crocodiles
    - [ ] Le multimètre (pour le bonus)

!!! danger "Sécurité"
    - On utilise l'**ampoule** du module 1 (elle se protège toute seule) : pas besoin
      de résistance dans cette fiche.
    - La 1N4007 supporte 1 A, bien plus que les 0,3 A de l'ampoule : elle ne chauffe pas.

</div>

<div class="etape" data-titre="On branche la diode" markdown>

1. Refais le circuit de la fiche 1.1 : pile, ampoule, deux fils. L'ampoule s'allume.
2. Décroche le fil qui part du **+** de la pile. Accroche à la place la diode : le bout
   **sans anneau** côté **+** de la pile, le bout **avec l'anneau** vers l'ampoule
   (avec un fil de plus).
3. **Observe** : l'ampoule s'allume-t-elle ?
4. Retourne la diode : l'anneau côté pile.
5. **Observe** : et maintenant ?

</div>

<div class="etape" data-titre="À toi de retourner la diode" data-defi="diode-aller-retour" markdown>

<div class="defi" markdown>
**Défi** : retourne la diode pour éteindre l'ampoule, puis remets-la dans le bon sens.
</div>

<div class="sim" data-sim="diode"></div>

<div class="reaction" data-quand="diode-bloque" markdown>

<div class="bulle renard" markdown>
![Le renard étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : le circuit est fermé, tout est bien branché… et l'ampoule est éteinte ! La diode bloque le courant dans ce sens-là.
</div>

</div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase ravi](../assets/mascottes/hase-eureka.webp)

**La hase** : c'est un **sens unique** ! Dans un sens, le courant passe. Dans l'autre, la porte reste fermée.
</div>

</div>

</div>

<div class="etape" data-titre="Bonus avec le multimètre" markdown>

**Bonus avec le multimètre**

6. Mets le sélecteur sur le symbole **▶|** (test de diode).
7. Pointe rouge sur le bout sans anneau, pointe noire sur l'anneau : l'écran affiche
   un nombre autour de **0,6** ou **0,7**.
8. Inverse les pointes : l'écran affiche **1** ou **OL**. Le courant ne passe pas.

<div class="bulle renard" markdown>
![Le renard avec le multimètre](../assets/mascottes/renard-multimetre.webp)

**Le renard** : 0,6 V dans un sens, « 1 » dans l'autre. Même le multimètre est d'accord : sens unique !
</div>

</div>

<div class="etape" data-titre="Un sens unique" data-niveau="2" markdown>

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

</div>

<div class="etape" data-titre="Dans le silicium" data-niveau="3" markdown>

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

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : et si, au lieu de retourner la diode, je retourne la pile ?
</div>

<div class="quiz" markdown>
**Le renard retourne la pile au lieu de la diode. L'ampoule…**

- [ ] S'allume :: Retourner la pile, c'est comme retourner la diode : elle se retrouve en sens bloquant.
- [x] Reste éteinte :: Ce qui compte, c'est le sens de la diode par rapport à la pile. Retourner l'une ou l'autre revient au même.
</div>

<div class="quiz" markdown>
**Pourquoi une diode est-elle une bonne protection pour un jouet à piles ?**

- [x] Si on met les piles à l'envers, elle bloque le courant :: Le jouet ne marche pas, mais il n'est pas abîmé.
- [ ] Elle rend les piles plus puissantes :: Une diode n'ajoute aucune énergie : elle bloque le courant dans un sens.
- [ ] Elle fait durer les piles plus longtemps :: Ce n'est pas son rôle : elle protège contre les piles mises à l'envers.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle hase" markdown>
![La hase tient une LED](../assets/mascottes/hase-led.webp)

**La hase** : et la LED du module 2, elle aussi n'avait qu'un sens ! LED, ça veut dire diode électroluminescente. Une diode qui fait de la lumière.
</div>

[Suite : 3.2 · Chaque LED a son seuil →](tension-seuil.md){ .md-button .md-button--primary }

</div>

</div>
