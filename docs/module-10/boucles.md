# 10.3 · Les sauts et les boucles

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyen
</div>

**Dans cette fiche, tu vas** faire tourner des programmes qui ne s'arrêtent pas : un
compteur, et… le Blink ! Puis un compte à rebours qui sait s'arrêter tout seul.

<div class="parcours" data-fiche="10.3" data-module="10" markdown>

<div class="etape" data-titre="Revenir en arrière" markdown>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : l'instruction **JMP n** (*jump*, sauter) change le compteur de programme : au lieu de passer à la case suivante, le processeur va lire la case n. Si n est plus haut dans le programme, on revient en arrière… et on recommence. C'est une **boucle**.
</div>

<div class="bulle renard" markdown>
![Le renard content](../assets/mascottes/renard-content.webp)

**Le renard** : comme le `while True:` de la Pico, ou le `loop()` de l'Arduino !
</div>

<div class="quiz hypothese" markdown>
**Le programme « Compter » est : 0 : LDI 0 ; 1 : OUT ; 2 : ADD 15 ; 3 : JMP 1 (et la case 15 contient 1). Que va montrer l'afficheur ?**

- [ ] 0, puis il s'arrête :: On regarde !
- [ ] 0, 1, 2, 3… sans fin :: On regarde !
- [ ] 1, puis il s'arrête :: On regarde !
</div>

</div>

<div class="etape" data-titre="Le compteur" data-defi="cpu-compte10" markdown>

<div class="defi" markdown>
**Défi** : choisis le programme « Compter » et laisse-le tourner jusqu'à ce que
l'afficheur montre **10**.
</div>

<div class="sim" data-sim="cpu" data-programmes="compter blink rebours"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard eurêka](../assets/mascottes/renard-eureka.webp)

**Le renard** : 0, 1, 2… 10 ! Et si je le laisse tourner, après 15, il revient à 0 : A n'a que 4 bits. Le JMP 1 le renvoie toujours à l'OUT, sans fin.
</div>

</div>

</div>

<div class="etape" data-titre="Le Blink, vu du processeur" data-defi="cpu-blink" markdown>

<div class="bulle hase" markdown>
![La hase eurêka](../assets/mascottes/hase-eureka.webp)

**La hase** : et maintenant, regarde le programme « Blink » : LDI 1, OUT, LDI 0, OUT, JMP 0. Mettre 1 sur la sortie, puis 0, puis recommencer. C'est **exactement** notre Blink du module 6 : `led.value(1)`, `led.value(0)`, `while True`.
</div>

<div class="defi" markdown>
**Défi** : lance le programme « Blink » et regarde la **LED du bit 1** clignoter.
</div>

<div class="sim" data-sim="cpu" data-programmes="blink compter rebours"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard étonné](../assets/mascottes/renard-etonne.webp)

**Le renard** : elle clignote ! Mais en vrai, à 125 millions de tops par seconde, elle clignoterait des millions de fois par seconde. On ne verrait rien. C'est pour ça qu'il y a `time.sleep(0.5)` dans le vrai Blink : pour faire **attendre** le processeur.
</div>

</div>

</div>

<div class="etape" data-titre="Le compte à rebours" data-defi="cpu-rebours" markdown>

<div class="bulle hase" markdown>
![La hase avec son carnet](../assets/mascottes/hase-carnet.webp)

**La hase** : un saut peut aussi être **conditionnel**. **JZ n** saute seulement si A vaut 0 (*jump if zero*). Sinon, le programme continue. C'est le `if` des langages de programmation : le processeur **décide**.
</div>

<div class="defi" markdown>
**Défi** : fais tourner « Compte à rebours » jusqu'à ce qu'il s'arrête.
</div>

<div class="sim" data-sim="cpu" data-programmes="rebours compter blink"></div>

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : 9, 8, 7… 1, 0, et stop ! À chaque tour, SUB 15 retire 1, et JZ regarde si on est arrivé à 0. Tant que non, JMP 1 refait un tour. Décollage !
{ .v-kids }

**Le renard** : 9, 8, 7… 0, stop. Le processeur décide tout seul quand s'arrêter. C'est plus que ce que je sais faire devant une série.
{ .v-friends }
</div>

</div>

</div>

<div class="etape" data-titre="Les décisions d'un processeur" data-niveau="2" markdown>

Tous les programmes, même les jeux vidéo les plus compliqués, sont faits de trois
choses :

- des **calculs** (ADD, SUB…) ;
- des **déplacements** de nombres entre la mémoire et les registres (LDA, STA…) ;
- des **sauts**, simples (JMP) ou **conditionnels** (JZ, JC…), pour faire des
  boucles et prendre des décisions.

En Python, `while`, `for` et `if` deviennent tous des sauts conditionnels en langage
machine. Par exemple :

```python
a = 9
while a != 0:
    print(a)
    a = a - 1
```

… c'est notre compte à rebours !

</div>

<div class="etape" data-titre="Les drapeaux" data-niveau="3" markdown>

**Les drapeaux.** Après chaque calcul, l'UAL positionne de petits bits spéciaux, les
**drapeaux** (*flags*) : **Z** (le résultat vaut zéro), **C** (il y a eu une
retenue). Les sauts conditionnels les consultent. Le Cortex-M0+ en a quatre : N
(négatif), Z, C et V (débordement signé), et des sauts comme `BEQ` (si égal), `BNE`
(si différent), `BCS`, `BMI`…

**Attendre en comptant.** Pour attendre une demi-seconde sans horloge spéciale, un
programme peut faire une **boucle d'attente** : charger un grand nombre, lui retirer
1, sauter tant qu'il n'est pas nul. À 125 MHz, il faut des dizaines de millions de
tours ! En pratique, `time.sleep()` utilise plutôt un **compteur matériel** (un
*timer*, module 9) qui compte les microsecondes pendant que le processeur se repose.

</div>

<div class="etape" data-titre="Dernière énigme" markdown>

<div class="quiz" markdown>
**Que fait l'instruction JMP 0 ?**

- [x] Elle renvoie le processeur à la case 0 :: Le compteur de programme reçoit 0 : la prochaine instruction lue sera celle de la case 0.
- [ ] Elle met A à 0 :: C'est LDI 0 qui met A à 0. JMP 0 change le compteur de programme.
</div>

<div class="quiz" markdown>
**Quelle instruction permet au processeur de prendre une décision ?**

- [x] Un saut conditionnel, comme JZ :: Il saute ou non selon le résultat du calcul précédent.
- [ ] OUT :: OUT affiche A. Pour décider, il faut un saut conditionnel : JZ saute seulement si A vaut 0.
</div>

</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown>

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

**Bravo, l'équipe !**

<div class="bulle renard" markdown>
![Le renard devant l'ordinateur](../assets/mascottes/renard-ordi.webp)

**Le renard** : j'ai fait tourner des programmes. Maintenant, je veux en **écrire** un. Sur une page blanche !
</div>

[Suite : 10.4 · Programmer en binaire →](programmer.md){ .md-button .md-button--primary }

</div>

</div>
