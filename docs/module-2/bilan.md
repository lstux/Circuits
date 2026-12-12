# Bilan du module 2

<div class="duo-mascottes" markdown>
![Le renard applaudit](../assets/mascottes/renard-bravo.webp)
![La hase applaudit](../assets/mascottes/hase-bravo.webp)
</div>

Bravo ! Tu sais maintenant freiner le courant, le calculer, et protéger une LED.

## Ce qu'il faut retenir

- Une **résistance** freine le courant. Sa valeur est en **ohms** (Ω), lue grâce aux
  **anneaux de couleur**.
- La **loi d'Ohm** : \(U = R \times I\), ou \(I = U / R\). Plus de résistance, moins de
  courant.
- Une **LED** se branche **toujours avec une résistance**, patte longue vers le +.
- **En série**, les résistances s'additionnent. **En parallèle**, la résistance totale
  diminue.
- Un **potentiomètre** est une résistance réglable. Monté en **pont diviseur**, il
  produit une tension réglable.

## Le quiz

1. Que veulent dire les anneaux rouge, rouge, marron ?
2. Une pile de 9 V et une résistance de 1 kΩ : quel courant ?
3. Pourquoi ne branche-t-on jamais une LED sans résistance ?
4. Deux résistances de 470 Ω en série : combien au total ? Et en parallèle ?
5. Comment reconnaît-on la patte + d'une LED ?
6. À quoi sert le curseur d'un potentiomètre ?

??? question "Réponses"
    1. 2, 2, un zéro : **220 Ω**.
    2. \(9 / 1000 =\) **9 mA**.
    3. La LED ne freine presque pas le courant : sans résistance, il monterait à des
       centaines de mA et la LED **grillerait**.
    4. **940 Ω** en série, **235 Ω** en parallèle.
    5. C'est la patte **la plus longue** (le côté plat du bord est du côté du −).
    6. Il glisse sur la piste résistante, et permet de **régler** la résistance (ou la
       tension, en pont diviseur).

## Mini-projet : la veilleuse réglable

!!! decouvre "Le défi"
    Fabrique une petite veilleuse à deux LED dont on peut régler la lumière avec un
    seul bouton.

**Matériel** : la pile plate, un potentiomètre de 10 kΩ, deux LED (la couleur de ton
choix), deux résistances de 220 Ω, la plaque d'essai.

1. Monte le potentiomètre en variateur, comme dans la fiche 2.5 : le + de la pile sur
   une patte du bout, le curseur vers le reste du montage.
2. Depuis le curseur, fais **deux branches en parallèle** : chacune contient **une
   résistance de 220 Ω et une LED**.
3. Relie les pattes courtes des deux LED au − de la pile.
4. Tourne le bouton : les deux LED varient ensemble.
5. **Bonus** : pose un pot de yaourt retourné ou une balle de ping-pong coupée sur les
   LED pour diffuser la lumière.

??? tip "Une seule LED s'allume ?"
    Vérifie le sens de l'autre LED (patte longue côté résistance) et qu'elle a bien sa
    propre résistance. Avec deux LED de couleurs différentes, l'une peut s'allumer
    avant l'autre quand on tourne le bouton : c'est normal, elles n'ont pas la même
    tension de seuil. C'est justement le sujet du module 3 !

## Et la suite ?

Au module 3, on regarde la LED de plus près : pourquoi elle n'a qu'un sens, pourquoi
chaque couleur a sa propre tension, et comment **calculer** la bonne résistance pour
n'importe quelle LED.
