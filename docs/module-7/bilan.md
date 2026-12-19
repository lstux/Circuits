# Bilan du module 7

<div class="duo-scene" markdown>
![Le renard et la hase se tapent dans la main](../assets/mascottes/duo-tope.webp)
</div>

**Bravo !** Tu sais maintenant comment des transistors prennent des décisions. Avec
des portes ET, OU et NON, on peut fabriquer n'importe quel circuit logique : c'est ce
qu'on va faire dans les modules suivants.

<div class="parcours" data-fiche="7.bilan" data-module="7" data-badge="Gardiens des portes" markdown>

<div class="etape" data-titre="Ce qu'on a découvert ensemble" markdown>

<div class="bulle hase" markdown>
![La hase prend des notes](../assets/mascottes/hase-carnet.webp)

**La hase** : je relis mon carnet ?
{ .v-kids }

**La hase** : je relis mon carnet. Renard, tu peux arrêter de compter tes paris gagnés, il n'y en a qu'un.
{ .v-friends }
</div>

- Une **porte logique** reçoit des 0 et des 1, et donne un 0 ou un 1 selon une règle.
- **ET** : 1 seulement si toutes les entrées valent 1 (boutons en série).
  **OU** : 1 si au moins une entrée vaut 1 (boutons en parallèle). **NON** : l'inverse.
- La **table de vérité** donne la sortie pour toutes les combinaisons : 4 lignes pour
  2 entrées, 8 pour 3.
- On fabrique les portes avec des **transistors** : la sortie d'une porte peut
  commander la suivante.
- Les puces **74HC** contiennent des portes toutes faites : patte **14 au +**, patte
  **7 au −**, et **jamais d'entrée en l'air** (une résistance de tirage de 10 kΩ).
- Le petit **rond** inverse : **NON-ET**, **NON-OU**. Le **OU exclusif** donne 1
  quand ses entrées sont différentes.

| Porte | Symbole | A=0 B=0 | A=0 B=1 | A=1 B=0 | A=1 B=1 |
|---|---|:-:|:-:|:-:|:-:|
| ET | D | 0 | 0 | 0 | 1 |
| OU | pointe arrondie | 0 | 1 | 1 | 1 |
| NON-ET | D + rond | 1 | 1 | 1 | 0 |
| NON-OU | pointe + rond | 1 | 0 | 0 | 0 |
| OU exclusif | pointe + double trait | 0 | 1 | 1 | 0 |

</div>

<div class="etape" data-titre="Le quiz, première manche" markdown>

<div class="quiz" markdown>
**1. Deux boutons branchés l'un après l'autre font une porte…**

- [x] ET :: Il faut appuyer sur les deux pour que le courant passe.
- [ ] OU :: En série, un seul bouton relâché coupe tout : il faut les deux, c'est un ET.
</div>

<div class="quiz" markdown>
**2. Une porte NON reçoit 0. Que donne-t-elle ?**

- [x] 1 :: Elle inverse toujours : 0 devient 1, 1 devient 0.
- [ ] 0 :: Une porte NON inverse : elle donne 1 quand elle reçoit 0.
</div>

<div class="quiz" markdown>
**3. Combien de lignes a la table de vérité d'une porte à trois entrées ?**

- [x] 8 :: 2 × 2 × 2 = 8 combinaisons, de 000 à 111.
- [ ] 6 :: Chaque entrée double le nombre de lignes : 2, 4, 8. Trois entrées, 8 lignes.
</div>

</div>

<div class="etape" data-titre="Le quiz, deuxième manche" markdown>

<div class="quiz" markdown>
**4. Sur une 74HC08, où branche-t-on le + de la pile ?**

- [x] Sur la patte 14 :: Et le − sur la patte 7. C'est le cas de presque toutes les puces 74 à 14 pattes.
- [ ] Sur la patte 1 :: La patte 1 est une entrée. Le + va sur la patte 14, le − sur la patte 7.
</div>

<div class="quiz" markdown>
**5. La LED d'une puce clignote au hasard quand on approche la main. Que se passe-t-il ?**

- [x] Une entrée est restée en l'air :: Elle capte les parasites. Il faut la relier au + ou au −, par exemple avec une résistance de tirage.
- [ ] La puce est grillée :: Elle va bien ! C'est une entrée en l'air qui lit n'importe quoi. Une résistance de tirage règle le problème.
</div>

<div class="quiz" markdown>
**6. Une porte donne 1 pour A=1 B=0 et pour A=0 B=1, et 0 sinon. C'est…**

- [x] Le OU exclusif :: 1 quand les entrées sont différentes : c'est l'interrupteur de l'escalier.
- [ ] La porte NON-ET :: La NON-ET donne aussi 1 pour A=0 B=0. Celle-ci, c'est le OU exclusif.
</div>

</div>

<div class="etape" data-titre="Mini-projet : le coffre-fort à code" data-defi="coffre-ouvert" markdown>

!!! decouvre "Le défi"
    Fabrique un coffre-fort à code : la LED verte ne s'allume que si on appuie sur
    **A** et **B**, mais **pas** sur **C**. C, c'est le bouton piège !

<div class="defi" markdown>
**Défi** : d'abord dans le simulateur : trouve le code qui ouvre le coffre.
</div>

<div class="sim" data-sim="coffre"></div>

**En vrai.** Matériel : une **74HC08**, une **74HC04**, trois boutons, trois
résistances de 10 kΩ, une LED verte et une résistance de 1 kΩ.

1. Plante les deux puces, encoches à gauche. Pour **chacune** : patte 14 au +,
   patte 7 au −.
2. Chaque bouton relie le + à son entrée, et chaque entrée a sa résistance de
   **10 kΩ** vers le −.
3. **A** → patte 1 de la 74HC08, **B** → patte 2. La sortie (patte 3) vaut « A ET B ».
4. **C** → patte 1 de la 74HC04. Sa sortie (patte 2) vaut « NON C ».
5. Patte 3 de la 74HC08 → patte **4** de la 74HC08 ; patte 2 de la 74HC04 → patte
   **5** de la 74HC08. La sortie de cette deuxième porte ET, c'est la patte **6**.
6. Patte 6 → résistance de 1 kΩ → patte longue de la LED verte, patte courte au −.
7. Relie au − les entrées inutilisées : pattes 9, 10, 12, 13 de la 74HC08 ;
   pattes 3, 5, 9, 11, 13 de la 74HC04.

<div class="reussite" markdown>

<div class="bulle renard" markdown>
![Le renard fier](../assets/mascottes/renard-fier.webp)

**Le renard** : A et B, sans toucher à C : le coffre s'ouvre ! Et si un voleur appuie sur tout en même temps, il reste fermé. Ha !
{ .v-kids }

**Le renard** : A et B, sans toucher à C, et le coffre s'ouvre. Le voleur qui appuie sur tout à la fois reste dehors. Je me sens l'âme d'un agent secret.
{ .v-friends }
</div>

<div class="bulle hase" markdown>
![La hase réfléchit](../assets/mascottes/hase-reflechit.webp)

**La hase** : regarde le schéma : la sortie d'une porte entre dans une autre. C'est comme ça qu'on construit des circuits de plus en plus malins.
</div>

</div>

??? tip "Pour aller plus loin"
    - Ajoute une **LED rouge** qui s'allume quand le coffre est fermé. Indice : il
      reste cinq portes NON dans la 74HC04.
    - Change le code : par exemple A et C, mais pas B. Il suffit de déplacer deux fils.
    - Fabrique l'**interrupteur d'escalier** avec deux boutons et des portes : il te
      faut un OU exclusif. Tu peux le faire avec des ET, des OU et des NON (fiche 7.4).

</div>

<div class="etape fin" data-titre="Module 7 réussi !" markdown>

<div class="badge-gagne" markdown>
![Le renard et la hase](../assets/mascottes/duo-atelier.webp)
Badge « Gardiens des portes »
</div>

<span class="quiz-score" hidden></span>

<div class="bulle hase" markdown>
![La hase fière](../assets/mascottes/hase-fiere.webp)

**La hase** : avec des portes, on sait déjà prendre des décisions. La prochaine étape : leur apprendre à **compter**.
{ .v-kids }

**La hase** : avec des portes, on sait déjà prendre des décisions. Prochaine étape : leur apprendre à **compter**. Renard, ça va t'aider pour tes paris.
{ .v-friends }
</div>

<div class="bulle renard" markdown>
![Le renard ravi](../assets/mascottes/renard-eureka.webp)

**Le renard** : compter avec des portes ? Je veux voir ça. Une calculatrice faite main !
</div>

[Retour au parcours →](../plan.md){ .md-button .md-button--primary }

</div>

</div>
