# 7.4 · La famille des portes

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 9 ans
:material-clock-outline: **Durée** : 30 min
:material-signal-cellular-1: **Difficulté** : facile
</div>

**Dans cette fiche, tu vas** rencontrer les cousines de ET et OU : **NON-ET**,
**NON-OU** et **OU exclusif**. Puis tu joueras au détective avec la **porte
mystère**. Cette fiche se fait entièrement dans les simulateurs.

<div class="parcours" data-fiche="7.4" data-module="7" markdown>

<div class="etape" data-titre="Le petit rond magique" markdown>

<div class="bulle hase" markdown>
![La hase avec la loupe](../assets/mascottes/hase-loupe.webp)

**La hase** : sur le symbole de la porte NON, il y a un petit **rond** à la pointe. Ce rond veut dire « inverser ». Et on peut le coller sur d'autres portes !
</div>

<div class="bulle renard" markdown>
![Le renard perplexe](../assets/mascottes/renard-perplexe.webp)

**Le renard** : un ET avec un rond au bout, ça fait un… NON-ET ? Donc il fait tout comme le ET, mais à l'envers ?
</div>

<div class="quiz hypothese" markdown>
**Une porte NON-ET reçoit A = 1 et B = 1. Que donne-t-elle ?**

- [ ] 1, comme une porte ET :: On vérifie !
- [ ] 0, l'inverse de ce que donnerait le ET :: On vérifie !
</div>

</div>

<div class="etape" data-titre="La porte NON-ET" data-defi="portes-nonet" markdown>

<div class="defi" markdown>
**Défi** : choisis la porte NON-ET et remplis toute sa table.
</div>

<div class="sim" data-sim="portes" data-porte="nonet"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard eurêka](../assets/mascottes/renard-eureka.webp)

**Le renard** : c'est la table du ET, avec tous les chiffres de la sortie retournés : trois 1 et un seul 0, tout en bas.
</div>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : et la NON-OU, c'est pareil : la table du OU retournée. Elle ne donne 1 que si A **et** B valent 0. Essaie-la dans le simulateur si tu veux.
</div>

</div>

</div>

<div class="etape" data-titre="L'interrupteur de l'escalier" markdown>

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : chez moi, il y a une lampe dans l'escalier avec **deux** interrupteurs, un en bas et un en haut. Je peux l'allumer d'en bas et l'éteindre d'en haut. Ou l'inverse ! Ce n'est ni un ET, ni un OU…
{ .v-kids }

**Le renard** : dans l'escalier de chez moi, il y a une lampe avec **deux** interrupteurs, un en bas, un en haut. J'allume en bas, j'éteins en haut. Ou l'inverse. Ce n'est ni un ET ni un OU. C'est de la sorcellerie lyonnaise ?
{ .v-friends }
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : ça s'appelle un **va-et-vient**. Chaque fois qu'on bascule **un** interrupteur, la lampe change d'état. La lampe est allumée quand les deux interrupteurs sont **différents**. C'est la porte **OU exclusif**.
</div>

</div>

<div class="etape" data-titre="Le OU exclusif" data-defi="portes-oux" markdown>

<div class="defi" markdown>
**Défi** : choisis le OU exclusif et remplis sa table.
</div>

<div class="sim" data-sim="portes" data-porte="oux"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : c'est comme un OU, sauf la dernière ligne : A = 1 et B = 1 donnent **0**. « L'un ou l'autre, mais pas les deux », comme « fromage ou dessert » au restaurant !
</div>

<div class="bulle hase" markdown>
![La hase avec son carnet](../assets/mascottes/hase-carnet.webp)

**La hase** : note bien cette porte dans ton carnet : au module 8, c'est elle qui fera les additions.
</div>

</div>

</div>

<div class="etape" data-titre="La porte mystère" data-defi="mystere-1" markdown>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : un jeu ! Une porte est cachée dans une boîte violette. On a le droit de changer A et B, et de regarder la sortie. Puis il faut deviner laquelle c'est. Je suis très fort aux devinettes !
{ .v-kids }

**Le renard** : un jeu ! Une porte cachée dans une boîte, on change A et B, on regarde la sortie, et on devine. Je suis très fort aux devinettes. La hase a ri. Je ne vois pas pourquoi.
{ .v-friends }
</div>

<div class="defi" markdown>
**Défi** : démasque une porte mystère. Astuce : essaie les quatre combinaisons avant de
choisir !
</div>

<div class="sim" data-sim="portes" data-mode="mystere"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase eurêka](../assets/mascottes/hase-eureka.webp)

**La hase** : une porte, c'est **entièrement** décrite par sa table de vérité. Pas besoin de l'ouvrir : il suffit de tout essayer. C'est comme ça qu'on teste les puces à l'usine.
</div>

</div>

</div>

<div class="etape" data-titre="Le détective chevronné" data-niveau="2" data-defi="mystere-3" markdown>

<div class="defi" markdown>
**Défi** : démasque **trois** portes mystère. Tu peux continuer dans le simulateur
précédent ou dans celui-ci.
</div>

<div class="sim" data-sim="portes" data-mode="mystere"></div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : parfois, deux ou trois essais suffisent. Avec A = 1 et B = 1, par exemple : si la sortie vaut 1, c'est forcément ET ou OU. Il ne reste plus qu'un essai pour les départager.
</div>

</div>

<div class="etape" data-titre="Une seule porte pour tout faire" data-niveau="3" markdown>

**La NON-ET est universelle.** Avec **uniquement** des portes NON-ET, on peut
fabriquer toutes les autres :

- **NON** : on relie les deux entrées ensemble. \(\overline{A \cdot A} = \overline{A}\).
- **ET** : une NON-ET suivie d'une NON (faite elle-même avec une NON-ET).
- **OU** : on inverse chaque entrée, puis une NON-ET. C'est la **loi de De Morgan** :
  \(\overline{\overline{A} \cdot \overline{B}} = A + B\).

La NON-OU est universelle aussi. C'est pour ça que l'ordinateur de guidage d'Apollo a
pu être construit avec **un seul modèle** de puce, contenant des portes NON-OU.

**Le OU exclusif en portes simples.** \(A \oplus B = (A \cdot \overline{B}) + (\overline{A}
\cdot B)\) : « A sans B, ou B sans A ». Avec des NON-ET, il en faut quatre, c'est un
petit casse-tête classique. Indice : la première NON-ET reçoit A et B.

**Combien de portes à deux entrées existe-t-il ?** Une table à 4 lignes, chaque
sortie vaut 0 ou 1 : \(2^4 = 16\) portes possibles. Certaines sont sans intérêt
(toujours 0, toujours 1, recopier A…). Les utiles sont celles de cette fiche.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Quelle porte donne 1 seulement quand ses deux entrées sont différentes ?**

- [x] Le OU exclusif :: « L'un ou l'autre, mais pas les deux » : c'est l'interrupteur de l'escalier.
- [ ] La porte OU :: La porte OU donne aussi 1 quand les deux entrées valent 1. Celle qui exige des entrées différentes, c'est le OU exclusif.
</div>

<div class="quiz" markdown>
**Que veut dire le petit rond au bout d'un symbole de porte ?**

- [x] La sortie est inversée :: NON-ET, c'est un ET dont on inverse la sortie.
- [ ] La porte est éteinte :: Le rond veut dire « inverser » : NON-ET est un ET suivi d'un NON.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : ET, OU, NON, NON-ET, NON-OU, OU exclusif : j'ai toute la famille. Il est temps de les faire travailler ensemble sur un vrai projet !
</div>

[Suite : le bilan du module 7 →](bilan.md){ .md-button .md-button--primary }

</div>

</div>
