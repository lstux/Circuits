---
hide:
  - navigation
  - toc
---

# Le bac à sable :material-shovel:

Ici, pas de fiche ni de consigne : **tu inventes tes propres circuits**. Pose une
pile, des fils, une résistance, une LED, un condensateur… règle leurs valeurs, puis
appuie sur **▶ Lancer** pour voir le courant circuler. Les petites billes jaunes,
c'est le courant : plus elles vont vite, plus il est fort.

<div class="bulle renard" markdown>
![Le renard avec sa plaque d'essai](assets/mascottes/renard-plaque.webp)

**Le renard** : dans les vraies expériences, on ne grille jamais rien exprès. Mais
ici, c'est un simulateur… alors on a le droit d'essayer ! Si un composant reçoit
trop de courant, il fume, et la hase ou moi on t'explique pourquoi. Ensuite, un
coup de tournevis 🔧 et c'est réparé.
</div>

<div class="bac-a-sable"></div>

??? info "Mode d'emploi"
    - **Poser un composant** : choisis-le dans la boîte à outils, puis touche la
      grille. Tu peux aussi faire glisser ton doigt pour choisir sa direction et sa
      longueur.
    - **Tracer un fil** : outil *Fil*, puis fais glisser d'un point à un autre, ou
      touche les points l'un après l'autre. Touche deux fois le même point pour
      arrêter.
    - **Relier** : deux composants sont reliés quand leurs bouts sont sur le
      **même point** de la grille. Un bout tout seul est entouré de **rouge** : il
      n'est branché à rien.
    - **Régler, tourner, supprimer** : outil *Choisir*, puis touche le composant.
      Ses réglages et ses mesures (tension, courant, puissance) s'affichent sous le
      plan de travail. À la souris, il suffit de passer dessus pour lire les mesures.
    - **Déplacer** : fais glisser un composant. Les ronds aux bouts du composant
      choisi servent à déplacer un seul bout.
    - **Se promener** : fais glisser le fond (ou deux doigts sur un téléphone), et
      zoome avec les boutons **+** et **−**, ou en pinçant.
    - **Interrupteur et bouton poussoir** : touche-les dans le montage, même quand la
      simulation tourne.
    - **Partager** : le bouton 🔗 copie un lien qui ouvre ton montage tel quel. Ton
      dernier montage est aussi gardé sur cet appareil.

??? question "Des idées d'expériences"
    - Charge l'exemple **Une LED et sa résistance**, puis change la résistance :
      100 Ω, 1 kΩ, 10 kΩ. Que devient la LED ? Et le courant ?
    - Que se passe-t-il si tu **retournes** la LED ?
    - Mets **deux ampoules en série**, puis **en parallèle** : laquelle brille le
      plus ? Ajoute un ampèremètre pour comprendre.
    - Avec **Le condensateur se remplit**, compte combien de temps il faut pour
      arriver aux deux tiers de la pile. Puis double la résistance.
    - Le défi du renard : allumer une LED bleue avec des piles de 1,5 V. Combien
      en faut-il, au minimum ?
    - Et bien sûr… essaie de griller une LED, une résistance et une ampoule. Pour la
      science !

<div class="bulle hase" markdown>
![La hase et sa loupe](assets/mascottes/hase-loupe.webp)

**La hase** : ce simulateur calcule vraiment le circuit, comme ceux des ingénieurs.
Il est quand même un peu plus simple que la réalité : une vraie pile s'use, une
vraie LED ne grille pas toujours au même courant… Si tu fais l'expérience pour de
vrai, fais-la avec les fiches, et sans rien griller !
</div>

??? loin "Pour aller plus loin : comment ça marche ?"
    Le simulateur fait une **analyse nodale**. Chaque point de la grille où se
    rejoignent des composants est un **nœud**. Pour chaque nœud, il écrit que tout
    le courant qui arrive en ressort (loi des nœuds de Kirchhoff), et il résout
    toutes ces équations ensemble, plusieurs dizaines de fois par seconde.

    - Une résistance obéit à la loi d'Ohm : $I = U / R$.
    - Une pile est une tension parfaite avec une petite résistance interne, c'est
      pour ça qu'un court-circuit ne donne pas un courant infini.
    - Une LED suit une loi **exponentielle** : en dessous de son seuil, presque rien
      ne passe ; au-dessus, le courant monte très vite. Le simulateur la résout par
      la méthode de Newton.
    - Un condensateur est calculé **pas à pas dans le temps** : à chaque instant,
      $I = C \times \dfrac{\Delta U}{\Delta t}$.
