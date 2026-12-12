# 4.1 · Le condensateur, un réservoir

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** remplir un condensateur avec une pile, puis le vider dans
une LED… sans la pile !

<div class="parcours" data-fiche="4.1" data-module="4" markdown>

<div class="etape" data-titre="Une canette à deux pattes" markdown>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : regarde ce composant : on dirait une mini canette avec deux pattes. Il y a écrit « 1000 µF » dessus. Encore une sorte de résistance ?
</div>

<div class="bulle hase" markdown>
![La hase regarde à la loupe](../assets/mascottes/hase-loupe.webp)

**La hase** : il y a une bande avec des signes − sur le côté, comme une pile. La notice dit que c'est un **condensateur**, et qu'il peut garder un peu d'électricité, comme une gourde garde de l'eau.
</div>

<div class="quiz hypothese" markdown>
**On allume une LED avec la pile et le condensateur, puis on retire la pile. La LED…**

- [ ] S'éteint d'un coup :: On teste !
- [ ] Reste allumée un moment :: On teste !
- [ ] Brille encore plus fort :: On teste !
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Un condensateur chimique de **1000 µF**, 16 V ou plus
    - [ ] Une LED rouge et une résistance de **220 Ω**
    - [ ] Une résistance de **100 Ω** (pour remplir le condensateur en douceur)
    - [ ] La pile plate 4,5 V, la plaque d'essai et des fils

!!! danger "Sécurité"
    - **Patte longue = +**, côté de la bande « − » = −. Vérifie avant de brancher la pile.
    - On remplit le condensateur **à travers la résistance de 100 Ω**, jamais avec un
      fil direct : c'est plus doux pour la pile et pour le condensateur.
    - Avec 4,5 V, l'électricité stockée est minuscule : aucun risque de décharge, on
      peut toucher les pattes.

<div class="bulle hase" markdown>
![La hase avec ses lunettes](../assets/mascottes/hase-lunettes.webp)

**La hase** : un condensateur chimique a un sens, comme une LED : patte longue au +. Branché à l'envers, il peut chauffer. On fait attention.
</div>

</div>

<div class="etape" data-titre="On remplit le réservoir" markdown>

1. Sur la plaque d'essai, monte la **LED** et sa **résistance de 220 Ω** l'une après
   l'autre (patte longue de la LED du côté de la résistance).
2. Branche le **condensateur** juste à côté, **en parallèle** : sa patte longue
   (le +) reliée au côté résistance, sa patte courte (le −) reliée à la patte courte
   de la LED.
3. Pour **remplir** le condensateur : touche quelques secondes ses deux pattes avec
   les fils de la pile, la résistance de 100 Ω sur le fil du **+**. La LED s'allume.
4. **Retire la pile.** Observe la LED : que se passe-t-il ?
5. Recommence, mais cette fois **sans** le condensateur. Quelle différence ?

</div>

<div class="etape" data-titre="À toi de jouer" data-defi="res-sous-seuil" markdown>

<div class="defi" markdown>
**Défi** : branche la pile, puis retire-la, et observe la LED **jusqu'à ce qu'elle s'éteigne**.
</div>

<div class="sim" data-sim="reservoir"></div>

<div class="reaction" data-quand="res-sans-pile" markdown>

<div class="bulle renard" markdown>
![Le renard étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : plus de pile, et la LED brille toujours ! C'est le condensateur qui rend l'électricité qu'il a gardée.
</div>

</div>

<div class="reaction" data-quand="res-sans-condo" markdown>

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : sans condensateur, elle s'éteint d'un coup. C'est donc bien lui qui faisait durer la lumière.
</div>

</div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase ravi](../assets/mascottes/hase-eureka.webp)

**La hase** : la LED s'est éteinte, mais le condensateur garde encore un peu de tension : il ne pousse plus assez fort pour passer le seuil de la LED. Le module 3 nous sert déjà !
</div>

</div>

</div>

<div class="etape" data-titre="Un réservoir d'électricité" data-niveau="2" markdown>

Le condensateur est un **réservoir** : quand on branche la pile, il se remplit
d'électricité. Quand on retire la pile, il rend ce qu'il a gardé.

- **Sans condensateur**, la LED s'éteint **d'un coup** dès qu'on enlève la pile : plus
  rien ne pousse le courant.
- **Avec le condensateur**, la LED continue de briller, puis **faiblit doucement** :
  c'est le condensateur qui se vide dans la LED, comme un château d'eau qui continue
  d'alimenter les robinets quand la pompe s'arrête.

**Comment lire un condensateur ?** Deux nombres sont écrits dessus :

| Ce qui est écrit | Ce que ça veut dire |
|---|---|
| **1000 µF** | La **capacité** : la taille du réservoir. µF se lit « microfarad ». Plus c'est grand, plus il garde d'électricité. |
| **16 V** | La **tension maximale** qu'il supporte. On reste **toujours en dessous**. |

<div class="bulle hase" markdown>
![La hase explique](../assets/mascottes/hase-console.webp)

**La hase** : un condensateur de 1000 µF est **bien plus gros** qu'un de 100 µF. On
voit la différence à l'œil nu : plus il est gros, plus le réservoir est grand, et
plus la LED reste allumée longtemps.
</div>

</div>

<div class="etape" data-titre="Le farad et ce qu'il y a dedans" data-niveau="3" markdown>

**Deux plaques et un isolant.** Un condensateur, ce sont deux surfaces conductrices
séparées par un isolant très fin (le **diélectrique**). Quand on applique une tension,
des électrons s'accumulent sur une plaque et quittent l'autre : aucun courant ne
**traverse** l'isolant, mais les charges s'entassent de part et d'autre. Dans un
condensateur chimique, les « plaques » sont deux longues bandes d'aluminium enroulées,
et l'isolant une couche d'oxyde d'aluminium épaisse de quelques millionièmes de
millimètre. C'est cette couche qui impose le sens de branchement : à l'envers, elle se
dégrade.

**La charge stockée** est proportionnelle à la tension : \(Q = C \times U\). Avec
\(C\) en farads, \(U\) en volts, \(Q\) en coulombs. Notre condensateur chargé sous
4,5 V garde \(Q = 0{,}001 \times 4{,}5 = 0{,}0045\) C. Une pile plate en contient
environ 4 000 C : un million de fois plus ! Le condensateur ne remplace pas une pile,
mais il se remplit et se vide **très vite**, ce qu'une pile ne sait pas faire.

**L'énergie stockée** vaut \(E = \tfrac{1}{2} C U^2 = 0{,}5 \times 0{,}001 \times
4{,}5^2 \approx 0{,}01\) joule : de quoi soulever une pomme d'un centimètre. C'est pour
ça qu'il n'y a aucun danger ici. (Les gros condensateurs des alimentations secteur,
eux, peuvent rester chargés et dangereux : on ne les touche **jamais**.)

**Les autres familles.** Les petits condensateurs **céramiques** (des pastilles,
souvent marquées `104` = 100 nF) n'ont pas de sens. Ils servent partout sur les cartes
électroniques, par exemple à côté de chaque puce de l'Arduino ou de la Pico, pour
lisser l'alimentation.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Que veut dire « 470 µF 25 V » écrit sur un condensateur ?**

- [x] Sa capacité est de 470 µF, et il supporte 25 V au maximum :: Les µF disent la taille du réservoir, les volts la tension à ne pas dépasser.
- [ ] Il fournit 25 V pendant 470 secondes :: Ce n'est pas une pile : 470 µF, c'est sa capacité, et 25 V la tension maximale qu'il supporte.
</div>

<div class="quiz" markdown>
**Avec 100 µF au lieu de 1000 µF, la LED reste allumée…**

- [ ] Plus longtemps :: Un réservoir plus petit se vide plus vite.
- [x] Moins longtemps :: Le réservoir est dix fois plus petit : il se vide dix fois plus vite.
</div>

<div class="quiz" markdown>
**Comment reconnaître la patte − d'un condensateur chimique ?**

- [x] C'est la courte, du côté de la bande :: La bande marquée de signes − indique la patte −, qui est aussi la plus courte.
- [ ] C'est la longue :: C'est l'inverse : la longue est le +, comme pour une LED.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle renard" markdown>
![Le renard chronomètre](../assets/mascottes/renard-chrono.webp)

**Le renard** : j'ai l'impression que la LED s'éteignait doucement, pas d'un coup. Je veux chronométrer ça !
</div>

[Suite : 4.2 · La LED qui s'éteint doucement →](charge-decharge.md){ .md-button .md-button--primary }

</div>

</div>
