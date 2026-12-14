---
hide:
  - navigation
  - toc
---

# Le bac à sable :material-shovel:

Ici, pas de fiche ni de consigne : **tu inventes tes propres circuits**. Pose une
pile, des fils, une résistance, une LED, un condensateur, un transistor… règle leurs
valeurs, puis appuie sur **▶ Lancer** pour voir le courant circuler. Les petites billes jaunes,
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
    - **Poser un composant** : touche **➕ Composants** (sur un téléphone) ou choisis-le
      dans la colonne de gauche, puis touche la grille : il se pose à cet endroit. Tu
      peux aussi faire glisser ton doigt pour choisir sa direction et sa longueur.
    - **Tracer un fil** : outil *Fil*, puis fais glisser d'un point à un autre, ou
      touche les points l'un après l'autre. Touche **✓ Fin du fil** (ou deux fois le
      même point) pour arrêter.
    - **Relier** : deux composants sont reliés quand leurs bouts sont sur le
      **même point** de la grille. Un bout tout seul est entouré de **rouge** : il
      n'est branché à rien.
    - **Régler, tourner, supprimer** : outil *Choisir*, puis touche le composant. Un
      bandeau en haut du plan de travail affiche ses mesures et les boutons ↻ (tourner),
      ⇄ (retourner) et 🗑 (supprimer). Ses réglages sont sous le plan de travail (ou à
      droite sur un grand écran) ; sur un téléphone, ⚙ t'y emmène.
    - **Déplacer** : fais glisser un composant. Les ronds aux bouts du composant
      choisi servent à déplacer un seul bout.
    - **Se promener** : fais glisser le fond (ou deux doigts sur un téléphone), et
      zoome avec les boutons **+** et **−**, en pinçant, ou avec Ctrl + molette.
    - **Plein écran** ⛶ : conseillé sur un téléphone, le plan de travail prend toute la
      place.
    - **Interrupteur et bouton poussoir** : touche-les dans le montage, même quand la
      simulation tourne.
    - **Plus** ⋯ (sur un téléphone) : les exemples, la vitesse du temps, le sens des
      billes, et 🔗 *Partager*, qui copie un lien vers ton montage. Ton dernier montage
      est aussi gardé sur cet appareil.
    - **Au clavier** : Espace lance ou met en pause, R tourne, Suppr supprime, Ctrl+Z
      annule, Échap lâche le composant.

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
    - Charge **Le transistor interrupteur** : appuie sur le bouton, la LED s'allume.
      Pourtant, le bouton ne laisse passer que 0,8 mA ! Qui fournit le reste ?
    - Avec **Le transistor amplifie**, compare les deux ampèremètres en bougeant le
      potentiomètre : combien de fois plus de courant dans le collecteur que dans la
      base ? Change ensuite le modèle du transistor.
    - Et bien sûr… essaie de griller une LED, une résistance, une ampoule et un
      transistor. Pour la science !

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
    - Un transistor, c'est deux jonctions comme celles des diodes (base-émetteur et
      base-collecteur), reliées par le **modèle d'Ebers-Moll** : le courant de
      collecteur vaut à peu près $\beta$ fois celui de la base, tant que le reste du
      circuit le permet. Quand il ne le permet plus, le transistor est **saturé**.
