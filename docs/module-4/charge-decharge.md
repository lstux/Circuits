# 4.2 · La LED qui s'éteint doucement

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 8 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** fabriquer une veilleuse qui s'éteint toute seule,
doucement, et suivre au multimètre le condensateur qui se **charge** et se
**décharge**.

<div class="parcours" data-fiche="4.2" data-module="4" markdown>

<div class="etape" data-titre="La veilleuse qui s'endort" markdown>

<div class="bulle renard" markdown>
![Le renard chronomètre](../assets/mascottes/renard-chrono.webp)

**Le renard** : j'ai appuyé une seconde sur le bouton, et la LED s'est endormie tout doucement. Je parie que le condensateur se vide à vitesse constante, comme un sablier.
</div>

<div class="bulle hase" markdown>
![La hase perplexe](../assets/mascottes/hase-perplexe.webp)

**La hase** : moi, j'ai l'impression qu'elle baisse vite au début, puis de plus en plus lentement…
</div>

<div class="quiz hypothese" markdown>
**Le condensateur se vide…**

- [ ] À vitesse constante, comme un sablier :: C'est le pari du renard. On mesure !
- [ ] Vite au début, puis de plus en plus lentement :: C'est l'impression de la hase. On mesure !
- [ ] Lentement au début, puis d'un coup :: On mesure !
</div>

</div>

<div class="etape" data-titre="On prépare le matériel" markdown>

!!! materiel "Matériel"
    - [ ] Un condensateur chimique de **1000 µF**, 16 V ou plus
    - [ ] Un **bouton poussoir**
    - [ ] Une LED rouge, des résistances de **100 Ω**, **1 kΩ** et **10 kΩ**
    - [ ] La pile plate 4,5 V, la plaque d'essai, des fils
    - [ ] Le multimètre et un chronomètre

!!! danger "Sécurité"
    - Vérifie le sens du condensateur : **patte longue vers le +**.
    - La résistance de 100 Ω reste **toujours** entre le bouton et le condensateur.

</div>

<div class="etape" data-titre="La veilleuse et la mesure" markdown>

**Partie 1 : la veilleuse**

1. Monte le circuit de la fiche 4.1 (condensateur en parallèle avec la LED), mais
   avec une résistance de **1 kΩ** pour la LED au lieu de 220 Ω.
2. Relie le **+** de la pile au condensateur en passant par le **bouton** puis la
   résistance de **100 Ω**. Le **−** de la pile va au − du condensateur.
3. **Appuie** une seconde sur le bouton, puis lâche-le.
4. Chronomètre : combien de temps avant que la LED soit éteinte ?

**Partie 2 : on mesure la charge**

5. Enlève la LED et sa résistance. Remplace la résistance de 100 Ω par celle de
   **10 kΩ**, et remplace le bouton par un simple fil (on laisse la pile branchée).
6. Avant de brancher : vide le condensateur en touchant ses deux pattes avec un fil
   pendant quelques secondes (la tension est minuscule, aucun danger).
7. Mets le multimètre sur **20 V** continu, pointes sur les pattes du condensateur.
8. Branche la pile et lis la tension **toutes les 5 secondes**. Note-la dans un tableau.

</div>

<div class="etape" data-titre="À toi de tracer la courbe" data-defi="courbe-decharge" markdown>

<div class="defi" markdown>
**Défi** : charge le condensateur (en accéléré si tu veux), puis **décharge-le dans la LED**. Regarde la forme de la courbe.
</div>

<div class="sim" data-sim="courbe"></div>

<div class="reussite" markdown>

<div class="bulle hase" markdown>
![La hase ravi](../assets/mascottes/hase-eureka.webp)

**La hase** : la courbe plonge vite au début, puis s'aplatit. Plus le condensateur est vide, moins il pousse, et plus il se vide lentement.
</div>

<div class="bulle renard" markdown>
![Le renard embêté](../assets/mascottes/renard-oups.webp)

**Le renard** : pas un sablier, donc. Perdu ! Mais cette courbe, je la trouve belle.
</div>

</div>

</div>

<div class="etape" data-titre="Vite au début, lent à la fin" data-niveau="2" markdown>

Le condensateur se remplit **vite au début**, puis de plus en plus lentement.
Et il se vide de la même manière.

Dans la partie 2, tu as dû obtenir à peu près ceci :

| Temps | 0 s | 5 s | 10 s | 15 s | 20 s | 30 s | 50 s |
|---|---|---|---|---|---|---|---|
| Tension | 0 V | 1,8 V | 2,8 V | 3,5 V | 3,9 V | 4,3 V | 4,5 V |

Entre 0 et 5 s, la tension monte de 1,8 V. Entre 15 et 20 s, seulement de 0,4 V.
Pourquoi ? Pense à un **ballon qu'on gonfle** : au début c'est facile, l'air entre
tout seul. Plus le ballon est plein, plus il **repousse**, et moins l'air entre vite.
Le condensateur, c'est pareil : plus il est chargé, plus sa tension se rapproche de
celle de la pile, et moins il reste de « poussée » pour le remplir.

Pour la veilleuse, c'est le contraire : au début, le condensateur plein pousse fort
et la LED brille bien. En se vidant, il pousse de moins en moins, la LED faiblit…
et elle s'éteint quand la tension passe sous son **seuil** (environ 1,8 V pour une LED
rouge, souviens-toi du module 3).

<div class="bulle renard" markdown>
![Le renard réfléchit](../assets/mascottes/renard-reflechit.webp)

**Le renard** : tes chiffres ne sont pas exactement ceux du tableau ? C'est normal !
Un condensateur peut avoir 20 % de plus ou de moins que ce qui est écrit dessus.
Ce qui compte, c'est la **forme** de la courbe.
</div>

</div>

<div class="etape" data-titre="L'exponentielle" data-niveau="3" markdown>

**Le courant de charge.** À chaque instant, la résistance voit la différence entre la
pile et le condensateur : \(I = (U_\text{pile} - U_C) / R\). Plus \(U_C\) monte, plus le
courant baisse, et plus la charge ralentit. Ce « plus c'est plein, plus ça ralentit »
donne une **exponentielle** :

$$
U_C(t) = U_\text{pile} \times \left(1 - e^{-t / RC}\right)
\qquad\text{(charge)}
$$

$$
U_C(t) = U_0 \times e^{-t / RC}
\qquad\text{(décharge dans une résistance)}
$$

Avec \(R = 10\ \text{k}\Omega\) et \(C = 1000\ \mu\text{F}\), \(RC = 10\) s. Vérifie : à
\(t = 10\) s, \(4{,}5 \times (1 - e^{-1}) = 4{,}5 \times 0{,}63 \approx 2{,}8\) V. C'est
bien ce qu'on mesure.

**Le multimètre perturbe-t-il la mesure ?** Un multimètre numérique a une résistance
d'entrée d'environ 10 MΩ, mille fois plus que nos 10 kΩ : il prend un courant
négligeable. Avec 1 MΩ en charge, en revanche, il fausserait la mesure.

**La décharge dans la LED** n'est pas tout à fait une exponentielle : la LED « garde »
ses 1,8 V, donc c'est seulement la tension **au-dessus du seuil** qui décroît en
exponentielle, avec \(\tau \approx 1\ \text{k}\Omega \times 1000\ \mu\text{F} = 1\) s.
Ensuite, sous le seuil, il reste un tout petit courant qui fait luire la LED encore
quelques secondes dans le noir.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Le condensateur est chargé à moitié. Mettra-t-il autant de temps pour la deuxième moitié ?**

- [ ] Oui, autant :: Plus il est plein, plus il se remplit lentement : la deuxième moitié prend plus de temps.
- [x] Non, plus longtemps :: Plus il est plein, plus il se remplit lentement.
- [ ] Non, moins longtemps :: C'est l'inverse : la fin est la plus lente.
</div>

<div class="quiz" markdown>
**Pourquoi la LED s'éteint-elle alors que le condensateur n'est pas vide ?**

- [x] Il ne pousse plus assez pour passer le seuil de la LED :: Sous environ 1,8 V, la LED rouge ne peut plus s'allumer, même s'il reste un peu de charge.
- [ ] La LED est fatiguée :: La LED va bien : c'est la tension du condensateur qui est passée sous son seuil.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle hase" markdown>
![La hase prend des notes](../assets/mascottes/hase-carnet.webp)

**La hase** : je me demande ce qui décide de la vitesse : la taille du condensateur, la résistance, ou les deux ? On fait une course !
</div>

[Suite : 4.3 · La constante de temps RC →](constante-rc.md){ .md-button .md-button--primary }

</div>

</div>
