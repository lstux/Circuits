# Bilan du module 8

<div class="duo-scene" markdown>
![Le renard et la hase se tapent dans la main](../assets/mascottes/duo-tope.webp)
</div>

**Bravo !** Avec des portes, tu sais maintenant écrire des nombres, les additionner et
les afficher. C'est exactement ce que fait une calculatrice… et le début de ce que
fait un processeur.

<div class="parcours" data-fiche="8.bilan" data-module="8" data-badge="Calculateurs en herbe" markdown>

<div class="etape" data-titre="Ce qu'on a découvert ensemble" markdown>

<div class="bulle hase" markdown>
![La hase prend des notes](../assets/mascottes/hase-carnet.webp)

**La hase** : je relis mon carnet ?
{ .v-kids }

**La hase** : je relis mon carnet. Renard, ton record de paris perdus est à jour aussi.
{ .v-friends }
</div>

- En **binaire**, chaque bit vaut le double de son voisin de droite : 1, 2, 4, 8…
  Avec \(n\) bits, on écrit les nombres de 0 à \(2^n - 1\) (0 à 15 avec 4 bits, 0 à
  255 avec un **octet**).
- Le **demi-additionneur** additionne deux bits : un **OU exclusif** pour la somme,
  un **ET** pour la retenue.
- L'**additionneur complet** additionne trois bits (A, B et la retenue qui arrive).
  Quatre en chaîne font un **additionneur 4 bits**, comme la **74HC283**.
- Quand le résultat est trop grand, l'addition **déborde** : la dernière retenue sort.
- Un **afficheur 7 segments** a sept LED, de a à g. Le **décodeur 74HC4511**
  transforme un nombre binaire de 0 à 9 en segments allumés.
- C'est de la logique **combinatoire** : la sortie ne dépend que des entrées du
  moment.

</div>

<div class="etape" data-titre="Le quiz, première manche" markdown>

<div class="quiz" markdown>
**1. Que vaut 0110 en binaire ?**

- [x] 6 :: 4 + 2 = 6.
- [ ] 110 :: Les colonnes valent 8, 4, 2, 1 : 0110, c'est 4 + 2 = 6.
</div>

<div class="quiz" markdown>
**2. Combien de nombres différents peut-on écrire avec 8 bits ?**

- [x] 256 :: 2 multiplié 8 fois par lui-même : 256 nombres, de 0 à 255.
- [ ] 16 :: Ça, c'est avec 4 bits. Chaque bit de plus double le compte : 8 bits, 256 nombres.
</div>

<div class="quiz" markdown>
**3. Dans un demi-additionneur, que donne 1 + 1 ?**

- [x] Somme 0, retenue 1 :: 1 + 1 = 10 en binaire : on pose 0, on retient 1.
- [ ] Somme 1, retenue 1 :: Ça, c'est 1 + 1 + 1 = 11, dans un additionneur complet. 1 + 1 = 10 : somme 0, retenue 1.
</div>

</div>

<div class="etape" data-titre="Le quiz, deuxième manche" markdown>

<div class="quiz" markdown>
**4. Pourquoi faut-il des additionneurs « complets » pour additionner des nombres de plusieurs bits ?**

- [x] Pour ajouter la retenue de la colonne de droite :: Dans chaque colonne sauf la première, on additionne trois bits.
- [ ] Parce qu'ils vont plus vite :: Ils servent à additionner trois bits : A, B, et la retenue qui arrive de droite.
</div>

<div class="quiz" markdown>
**5. Quels segments allume le décodeur pour afficher un 7 ?**

- [x] a, b et c :: Le haut et le côté droit.
- [ ] a, b, c et d :: Le d est en bas : avec lui, on lirait un drôle de 7. Le 7, c'est a, b et c.
</div>

<div class="quiz" markdown>
**6. Sur une puce à 16 pattes comme la 74HC283, où va le + ?**

- [x] Sur la patte 16 :: Et le − sur la patte 8. Sur les puces à 14 pattes, c'était 14 et 7.
- [ ] Sur la patte 14 :: C'était le cas des puces à 14 pattes. Sur une puce à 16 pattes, le + est sur la patte 16, le − sur la 8.
</div>

</div>

<div class="etape" data-titre="Mini-projet : la calculatrice faite main" data-defi="calc-4-5" markdown>

!!! decouvre "Le défi"
    Branche l'additionneur de la fiche 8.3 sur le décodeur de la fiche 8.4 : tu as une
    calculatrice qui affiche le résultat en chiffres !

<div class="defi" markdown>
**Défi** : dans le simulateur, calcule **4 + 5**.
</div>

<div class="sim" data-sim="calculatrice"></div>

**En vrai.** Garde les deux montages des fiches 8.3 et 8.4 sur la même plaque (ou deux
plaques reliées par leurs lignes + et −), puis :

1. Retire les fils des entrées A, B, C, D de la 74HC4511.
2. Relie S1 (patte 4 de la 74HC283) à **A** (patte 7 de la 74HC4511), S2 (patte 1) à
   **B** (patte 1), S3 (patte 13) à **C** (patte 2) et S4 (patte 10) à **D** (patte 6).
3. Tu peux garder les LED des sorties de l'additionneur : elles montrent le résultat
   en binaire, l'afficheur le montre en décimal.
4. Écris 4 et 5 sur les entrées de l'additionneur (fiche 8.3) : l'afficheur montre
   **9**.

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : 4 + 5 = 9, et c'est écrit en vrai chiffre ! J'ai fabriqué une calculatrice avec des portes. Bon, elle est grosse comme une boîte à chaussures et elle ne sait faire que des additions, mais c'est la mienne.
{ .v-kids }

**Le renard** : 4 + 5 = 9, en vrai chiffre. J'ai fabriqué une calculatrice. Elle est grosse comme une boîte à chaussures, elle ne fait que des additions, et la hase dit que son téléphone fait mieux. Son téléphone, elle ne l'a pas fabriqué.
{ .v-friends }
</div>

</div>

??? tip "Pour aller plus loin"
    - Essaie **7 + 8** : l'afficheur s'éteint, mais les LED de l'additionneur
      montrent 01111 = 15. Pourquoi ? Le décodeur ne sait afficher que de 0 à 9.
    - Ajoute deux boutons pour changer A1 et B1 (avec leurs résistances de tirage de
      10 kΩ, à la place des fils) : tu peux calculer en appuyant.
    - Fabrique une **soustraction** : inverse les entrées B avec une 74HC04, et mets
      C0 au + (fiche 8.3, niveau « Plus loin »).

</div>

<div class="etape" data-titre="Les limites de notre calculatrice" data-niveau="2" data-defi="calc-trop" markdown>

<div class="defi" markdown>
**Défi** : trouve une addition que la calculatrice ne sait pas afficher.
</div>

<div class="sim" data-sim="calculatrice"></div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : il y a autre chose qui me gêne. Dès que je change un fil, le résultat change. Notre calculatrice ne **retient** rien. Pour faire 3 + 4 + 5, il faudrait se souvenir de 7 quelque part…
</div>

</div>

<div class="etape fin" data-titre="Module 8 réussi !" markdown>

<div class="badge-gagne" markdown>
![Le renard et la hase](../assets/mascottes/duo-atelier.webp)
Badge « Calculateurs en herbe »
</div>

<span class="quiz-score" hidden></span>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : nos portes savent décider et calculer. Il leur manque une chose : la **mémoire**. Sans elle, pas de programme, pas d'ordinateur.
</div>

<div class="bulle renard" markdown>
![Le renard ravi](../assets/mascottes/renard-eureka.webp)

**Le renard** : une puce qui se souvient ? Il faudrait qu'un circuit garde un 1 même quand on lâche le bouton… Je veux voir ça !
</div>

[Retour au parcours →](../plan.md){ .md-button .md-button--primary }

</div>

</div>
