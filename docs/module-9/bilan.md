# Bilan du module 9

<div class="duo-scene" markdown>
![Le renard et la hase se tapent dans la main](../assets/mascottes/duo-tope.webp)
</div>

**Bravo !** Tes circuits savent maintenant se **souvenir** et **compter le temps**.
Avec les portes du module 7, l'additionneur du module 8 et les registres de ce
module, tu as toutes les pièces d'un processeur. Il ne reste plus qu'à les assembler.

<div class="parcours" data-fiche="9.bilan" data-module="9" data-badge="Gardiens de la mémoire" markdown>

<div class="etape" data-titre="Ce qu'on a découvert ensemble" markdown>

<div class="bulle hase" markdown>
![La hase prend des notes](../assets/mascottes/hase-carnet.webp)

**La hase** : je relis mon carnet ? Cette fois, il sert vraiment de mémoire.
</div>

- Une **bascule RS** : deux portes qui se tiennent par la main. Elle garde **1 bit**,
  tant qu'elle est alimentée. S met à 1, R remet à 0, jamais les deux.
- L'**horloge** donne le rythme. Le **555** en fabrique une avec deux résistances et
  un condensateur : \(f = 1{,}44 / ((R_1 + 2R_2)\,C)\). La Pico bat à **125 MHz**.
- La **bascule D** copie son entrée D sur sa sortie Q au **front montant** de
  l'horloge, et la garde jusqu'au top suivant.
- Un **registre**, ce sont plusieurs bascules D avec la même horloge : il garde un
  nombre.
- Un **compteur** : des bascules qui divisent chacune la fréquence par 2. Il compte
  en binaire. Un bouton qui **rebondit** le fait compter de travers.
- C'est la logique **séquentielle** : la sortie dépend aussi du passé.

</div>

<div class="etape" data-titre="Le quiz, première manche" markdown>

<div class="quiz" markdown>
**1. Une bascule RS a S = 0 et R = 0. Que vaut Q ?**

- [x] Ce qu'il valait avant :: C'est l'état mémoire : la bascule garde la dernière valeur qu'on lui a donnée.
- [ ] 0 :: Pas forcément ! Avec S = 0 et R = 0, la bascule garde sa valeur : 0 ou 1, selon le passé.
</div>

<div class="quiz" markdown>
**2. Qu'est-ce qui fait ralentir l'horloge d'un 555 ?**

- [x] Un plus gros condensateur :: Il met plus de temps à se charger et à se décharger.
- [ ] Une LED plus grosse :: La LED montre seulement la sortie. Le rythme dépend de R1, R2 et C.
</div>

<div class="quiz" markdown>
**3. Que se passe-t-il quand on change D sans top d'horloge ?**

- [x] Rien, Q garde sa valeur :: La bascule D ne regarde son entrée qu'au front montant de l'horloge.
- [ ] Q change aussitôt :: Ça, ce serait un simple fil. La bascule D attend le top.
</div>

</div>

<div class="etape" data-titre="Le quiz, deuxième manche" markdown>

<div class="quiz" markdown>
**4. Un compteur 4 bits vaut 1111. Que vaut-il au top suivant ?**

- [x] 0000 :: 16 ne tient pas sur 4 bits : il fait le tour et repart de 0.
- [ ] 10000 :: Il faudrait un cinquième bit. Avec 4 bits, il repart à 0000.
</div>

<div class="quiz" markdown>
**5. Pourquoi la RAM de la Pico se vide-t-elle quand on la débranche ?**

- [x] Elle est faite de bascules, qui ont besoin de courant :: Sans alimentation, les portes ne peuvent plus se maintenir l'une l'autre.
- [ ] Parce que le programme l'efface :: C'est physique : une bascule sans courant ne garde rien. Le programme est rangé dans la mémoire flash.
</div>

<div class="quiz" markdown>
**6. Combien de bits garde un registre de 8 bascules D ?**

- [x] 8, soit un octet :: Une bascule, un bit : 8 bascules gardent un nombre de 0 à 255.
- [ ] 16 :: Chaque bascule garde un seul bit (Q̄ n'est que l'inverse de Q) : 8 bits.
</div>

</div>

<div class="etape" data-titre="Mini-projet : le compteur de 0 à 9" data-defi="cpt-decimal" markdown>

!!! decouvre "Le défi"
    Réunis tout ce que tu as fait : l'horloge (555), le compteur (74HC393), le
    décodeur (74HC4511) et l'afficheur du module 8. Et fais revenir le compteur à 0
    après 9, avec une seule porte ET !

<div class="defi" markdown>
**Défi** : dans le simulateur, active « revenir à 0 après 9 » et regarde le compteur
passer de 9 à 0.
</div>

<div class="sim" data-sim="compteur" data-afficheur="oui"></div>

**En vrai.** Garde l'horloge et le compteur de la fiche 9.4, et le décodeur et
l'afficheur de la fiche 8.4 :

1. Retire les fils des entrées A, B, C, D de la 74HC4511, et relie-les aux sorties
   du compteur : Q0 (patte 3) → A (patte 7), Q1 (patte 4) → B (patte 1), Q2
   (patte 5) → C (patte 2), Q3 (patte 6) → D (patte 6).
2. Branche la pile : l'afficheur compte 0, 1, 2… 9, puis s'éteint de 10 à 15, puis
   recommence.
3. Pour revenir à 0 après 9 : 10, c'est **1010**, le seul nombre de 0 à 10 où le bit
   de 2 **et** le bit de 8 valent 1. Plante une **74HC08** (14 au +, 7 au −), relie
   Q1 (patte 4 de la 74HC393) et Q3 (patte 6) aux entrées 1 et 2 de la 74HC08, et sa
   sortie (patte 3) à la remise à zéro du compteur (patte 2), **à la place** du fil
   qui allait au −.
4. Rebranche la pile : 0, 1, 2… 9, 0, 1… Un vrai compteur décimal !

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : 7, 8, 9, 0 ! Dès que le compteur arrive à 10, la porte ET le remet à zéro, si vite qu'on ne voit jamais le 10. Une seule porte, et mon compteur sait compter comme moi.
{ .v-kids }

**Le renard** : 7, 8, 9, 0. Le 10 dure quelques nanosecondes, personne ne le voit. Une seule porte ET, et mon compteur compte en décimal. La hase a dit « pas mal ». Je l'ai noté dans mon carnet, c'est rare.
{ .v-friends }
</div>

</div>

??? tip "Pour aller plus loin"
    - Ajoute un **bouton de remise à zéro** : il faut une porte OU entre la porte ET
      et la patte 2 (bouton avec sa résistance de tirage de 10 kΩ).
    - Fais un **dé électronique** : un compteur qui revient à 0 après 5, avec une
      horloge rapide, et un bouton qui arrête l'horloge (relie-le à la patte 4 du
      555). Quand on lâche, le nombre affiché est le hasard !
    - Utilise le **deuxième compteur** de la 74HC393 pour les dizaines : sa patte
      d'horloge (13) reçoit la sortie Q3 du premier.

</div>

<div class="etape fin" data-titre="Module 9 réussi !" markdown>

<div class="badge-gagne" markdown>
![Le renard et la hase](../assets/mascottes/duo-atelier.webp)
Badge « Gardiens de la mémoire »
</div>

<span class="quiz-score" hidden></span>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : des portes qui décident, un additionneur qui calcule, des registres qui se souviennent, une horloge qui donne le rythme. Il ne manque plus qu'un **chef** qui dise, à chaque top, quoi faire. Un programme !
</div>

<div class="bulle renard" markdown>
![Le renard ravi](../assets/mascottes/renard-eureka.webp)

**Le renard** : on construit un **processeur** ? Le nôtre ? Je veux qu'il s'appelle Renard-1.
{ .v-kids }

**Le renard** : on construit un **processeur** ? Je propose de l'appeler Renard-1. La hase propose « le processeur qui parle trop ». On votera.
{ .v-friends }
</div>

[Retour au parcours →](../plan.md){ .md-button .md-button--primary }

</div>

</div>
