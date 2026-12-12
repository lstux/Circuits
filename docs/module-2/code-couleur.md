# 2.1 · La résistance, un frein à courant

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** découvrir les résistances, apprendre à lire leur valeur
grâce aux anneaux de couleur, et vérifier avec le multimètre.

<div class="parcours" data-fiche="2.1" data-module="2" markdown>

<div class="etape" data-titre="Des bonbons à rayures" markdown>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : j'ai trouvé un sachet de petits composants qui ressemblent à des bonbons à rayures. Il y a des rayures de toutes les couleurs. C'est juste pour faire joli ?
</div>

<div class="bulle hase" markdown>
![La hase regarde à la loupe](../assets/mascottes/hase-loupe.webp)

**La hase** : je les regarde à la loupe : il n'y a rien d'écrit dessus, aucun chiffre. Alors les couleurs servent peut-être à dire quelque chose…
</div>

<div class="quiz hypothese" markdown>
**À ton avis, à quoi servent ces rayures ?**

- [ ] À faire joli :: C'est l'hypothèse du renard. On va voir !
- [ ] C'est un code qui donne une information :: C'est l'intuition de la hase. On va voir !
- [ ] À reconnaître la marque :: Possible ! On va voir.
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Quelques résistances de valeurs différentes (220 Ω, 1 kΩ, 10 kΩ…)
    - [ ] Le multimètre

!!! danger "Sécurité"
    - Aucun danger dans cette fiche : on ne branche aucune pile.
    - Les pattes des résistances piquent un peu, attention aux yeux quand on les plie.

</div>

<div class="etape" data-titre="Le code secret des couleurs" markdown>

<div class="bulle hase" markdown>
![La hase ravi](../assets/mascottes/hase-eureka.webp)

**La hase** : j'ai trouvé une notice : ces composants s'appellent des **résistances**, et les rayures sont un **code** qui donne leur valeur ! Il suffit de transformer chaque couleur en chiffre.
</div>

1. Prends une résistance et pose-la devant toi, l'anneau **doré** à **droite**.
2. Note la couleur des trois anneaux de gauche, dans l'ordre.
3. Avec le tableau ci-dessous, transforme chaque couleur en chiffre.
4. Écris les deux premiers chiffres côte à côte, puis ajoute autant de **zéros** que
   le chiffre du troisième anneau.

| Couleur | Chiffre | | Couleur | Chiffre |
|---|---|---|---|---|
| ⚫ noir | 0 | | 🟢 vert | 5 |
| 🟤 marron | 1 | | 🔵 bleu | 6 |
| 🔴 rouge | 2 | | 🟣 violet | 7 |
| 🟠 orange | 3 | | ⚪ gris | 8 |
| 🟡 jaune | 4 | | ⚪ blanc | 9 |

**Exemple** : rouge, rouge, marron → 2, 2, et 1 zéro → **220 Ω** (220 ohms).

!!! tip "Pour retenir l'ordre des couleurs"
    Une phrase célèbre : « **N**e **M**angez **R**ien **O**u **J**eûnez, **V**oilà
    **B**ien **V**otre **G**rande **B**êtise » : noir, marron, rouge, orange, jaune,
    vert, bleu, violet, gris, blanc.

<div class="bulle renard" markdown>
![Le renard perplexe](../assets/mascottes/renard-perplexe.webp)

**Le renard** : attends, je refais l'exemple : rouge, rouge, marron… 2, 2, et un zéro. 220 ! Ah, ce n'est pas 221, le troisième anneau compte les zéros.
</div>

</div>

<div class="etape" data-titre="À toi de décoder" data-defi="cc-trouve" markdown>

<div class="defi" markdown>
**Défi** : dans le simulateur, clique sur « 🎯 Nouveau défi » et trouve les bonnes couleurs pour la valeur demandée.
</div>

<div class="sim" data-sim="code-couleur"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : trouvé ! Le code n'est pas si secret quand on a le tableau sous les yeux.
</div>

<div class="bulle hase" markdown>
![La hase avec le multimètre](../assets/mascottes/hase-multimetre.webp)

**La hase** : et pour être sûrs, on peut vérifier avec le multimètre. Il a une position pour ça.
</div>

</div>

</div>

<div class="etape" data-titre="Vérifier avec le multimètre" markdown>

**Vérifier avec le multimètre**

5. Branche les cordons comme pour mesurer une tension (noir sur COM, rouge sur V).
6. Tourne le sélecteur sur **Ω**, calibre **20k** (ou 20 kΩ).
7. Pose une pointe sur chaque patte de la résistance. Lis la valeur. Est-ce la même
   que celle que tu as décodée ?

<div class="bulle renard" markdown>
![Le renard embêté](../assets/mascottes/renard-oups.webp)

**Le renard** : j'ai mesuré 216 Ω au lieu de 220. Je me suis trompé de couleurs ?
</div>

<div class="quiz" markdown>
**Le renard a mesuré 216 Ω sur une résistance de 220 Ω. Que se passe-t-il ?**

- [ ] Il a mal lu les couleurs :: Ses couleurs étaient justes : rouge, rouge, marron, ça fait bien 220 Ω.
- [x] C'est normal, il y a une petite marge :: L'anneau doré veut dire ± 5 % : une 220 Ω peut mesurer entre 209 et 231 Ω.
- [ ] La résistance est abîmée :: Une résistance abîmée afficherait une valeur très différente, ou rien du tout.
</div>

</div>

<div class="etape" data-titre="Un frein à courant" data-niveau="2" markdown>

Une résistance est faite d'une matière qui conduit **mal** le courant (souvent une
fine couche de carbone ou de métal). Le courant passe, mais il est **freiné**.

Rappelle-toi l'image de l'eau du module 1 : une résistance, c'est un **tuyau étroit**.
Plus le tuyau est étroit, moins il passe d'eau, même si la pompe pousse aussi fort.

Sa valeur se mesure en **ohms**, avec le symbole **Ω** (la lettre grecque oméga) :

- 220 Ω : un petit frein ;
- 1 kΩ = 1 000 Ω (k veut dire « kilo », mille, comme dans kilomètre) ;
- 10 kΩ = 10 000 Ω : un gros frein ;
- 1 MΩ = 1 000 000 Ω (M pour « méga », un million).

Tu te souviens de la mine de crayon, au module 1 ? Elle laissait passer un tout petit
peu de courant. C'était une résistance, sans le savoir !

!!! question "Pourquoi le multimètre n'affiche pas exactement la bonne valeur ?"
    L'anneau doré veut dire **± 5 %**. Une résistance de 220 Ω peut mesurer entre 209
    et 231 Ω : c'est normal. Et si tu tiens les deux pattes avec tes doigts, ton corps
    ajoute un autre chemin pour le courant, ce qui fausse la mesure des grandes valeurs.
    Pose la résistance sur la table !

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : la mine de crayon du module 1, qui laissait passer un tout petit peu de courant… c'était une résistance, sans qu'on le sache !
</div>

</div>

<div class="etape" data-titre="Multiplicateurs, tolérance, séries E12" data-niveau="3" markdown>

**Le troisième anneau est un multiplicateur** : c'est une puissance de 10. Marron
= ×10, rouge = ×100, orange = ×1 000, jaune = ×10 000… Les anneaux **or** (×0,1) et
**argent** (×0,01) servent pour les toutes petites valeurs.

**Le quatrième anneau donne la tolérance** : or = ± 5 %, argent = ± 10 %,
marron = ± 1 %. Les résistances de précision ont **cinq anneaux** : trois chiffres,
un multiplicateur et la tolérance (souvent marron).

**Pourquoi 220 et pas 200 ?** Les résistances sont fabriquées dans des **séries
normalisées**. La plus courante, **E12**, compte douze valeurs par décade :

\[
10,\ 12,\ 15,\ 18,\ 22,\ 27,\ 33,\ 39,\ 47,\ 56,\ 68,\ 82
\]

Chaque valeur est environ 21 % plus grande que la précédente (\(\sqrt[12]{10} \approx
1{,}21\)). Avec une tolérance de 10 %, les plages se touchent : n'importe quelle
résistance fabriquée tombe forcément dans une des valeurs.

**La puissance.** Une résistance transforme l'énergie électrique en **chaleur**. Les
résistances classiques de nos montages supportent **¼ W** (0,25 W). On verra comment
le calculer à la fiche suivante.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : la hase m'a tendu une résistance marron, noir, rouge, or. J'hésite entre 102 Ω et 1 kΩ.
</div>

<div class="quiz" markdown>
**Quelle est la valeur de marron, noir, rouge, or ?**

- [ ] 102 Ω :: C'est le piège : le troisième anneau ne donne pas un chiffre, il donne le nombre de zéros.
- [x] 1 kΩ :: 1, 0, et 2 zéros : 1 000 Ω, soit 1 kΩ.
- [ ] 10 Ω :: Il manque les zéros : rouge, c'est 2 zéros.
</div>

<div class="quiz" markdown>
**Quelles sont les couleurs d'une résistance de 4,7 kΩ ?**

- [x] Jaune, violet, rouge :: 4 700 Ω : 4 (jaune), 7 (violet), 2 zéros (rouge).
- [ ] Jaune, violet, orange :: Orange, c'est 3 zéros : ça ferait 47 000 Ω, soit 47 kΩ.
- [ ] Jaune, violet, or :: Or, en multiplicateur, divise par 10 : ça ferait 4,7 Ω.
</div>

<div class="quiz" markdown>
**Tu mesures 985 Ω sur une résistance marquée 1 kΩ ± 5 %. Est-elle bonne ?**

- [x] Oui :: 5 % de 1 000 Ω, c'est 50 Ω : elle peut mesurer entre 950 et 1 050 Ω.
- [ ] Non :: 985 Ω est bien dans la marge de ± 5 % (entre 950 et 1 050 Ω).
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

**La hase** : on sait lire une résistance. Mais concrètement, de combien elle freine le courant ? Je parie qu'il y a une formule.
</div>

[Suite : 2.2 · La loi d'Ohm →](loi-ohm.md){ .md-button .md-button--primary }

</div>

</div>
