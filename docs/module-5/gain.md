# 5.2 · Un petit courant en commande un gros

<div class="fiche-infos" markdown>
:material-account-child: **Âge** : dès 10 ans, avec un adulte
:material-clock-outline: **Durée** : 40 min
:material-signal-cellular-2: **Difficulté** : moyenne
</div>

**Dans cette fiche, tu vas** mesurer à quel point le transistor **amplifie** : un
courant de base minuscule commande un courant de LED cent fois plus grand.

!!! materiel "Matériel"
    - [ ] Le montage de la fiche 5.1 (BC547, LED rouge, 470 Ω)
    - [ ] Des résistances de **10 kΩ**, **100 kΩ** et **1 MΩ** pour la base
    - [ ] Le multimètre

!!! danger "Sécurité"
    - On change la résistance de **base**, mais il y en a **toujours une**.
    - Un BC547 supporte au maximum 100 mA dans le collecteur. Avec notre LED et ses
      470 Ω, on en est très loin (environ 5 mA).

## Je découvre

!!! decouvre "Je découvre · dès 8 ans"
    Moins on envoie de courant dans la base, moins le robinet s'ouvre. Mais à partir
    de quand la LED faiblit-elle ?

1. Reprends le montage de la fiche 5.1, avec la résistance de **10 kΩ** sur la base,
   reliée au +. La LED brille.
2. Remplace-la par **100 kΩ** (marron, noir, jaune). La LED brille-t-elle moins ?
3. Remplace-la par **1 MΩ** (marron, noir, vert). Et maintenant ?
4. Avec le multimètre sur **20 V**, mesure la tension aux bornes de la résistance de
   470 Ω pour chaque essai, et note-la.

<div class="sim" data-sim="gain"></div>

## Je comprends

!!! comprends "Je comprends · dès 10 ans"
    Le transistor **multiplie** le courant de base. Mais il ne peut pas donner plus
    que ce que le reste du circuit laisse passer.

- Avec **1 MΩ**, le courant de base est minuscule (environ 4 microampères). Le
  transistor le multiplie par environ 200 : moins de 1 mA dans la LED, qui brille
  faiblement. Ici, le robinet est **entrouvert**.
- Avec **100 kΩ** ou **10 kΩ**, le courant de base est bien plus fort. Le transistor
  voudrait laisser passer 8 mA, voire 80 mA… mais la résistance de 470 Ω
  de la LED limite le courant à environ 5 mA. Le robinet est **ouvert en grand** :
  on dit que le transistor est **saturé**.

C'est ce qu'on veut pour un **interrupteur** : soit fermé (pas de courant de base),
soit saturé (assez de courant de base). Jamais entre les deux.

<div class="bulle hase" markdown>
![La hase explique](../assets/mascottes/hase-console.webp)

**La hase** : retiens bien ça pour le module 6. Une broche d'Arduino ou de Pico ne
peut donner que quelques milliampères. Avec un transistor, ces quelques milliampères
peuvent commander un moteur, un ruban de LED ou un relais !
</div>

## Pour aller plus loin

!!! loin "Pour aller plus loin · ados et adultes"
    Le gain, la saturation et le calcul de la résistance de base.

**Le gain en courant** se note \(\beta\) (ou \(h_{FE}\)) : \(I_C = \beta \times I_B\)
tant que le transistor n'est pas saturé. Pour un BC547, \(\beta\) vaut entre 110 et
800 selon les exemplaires (un BC547**B** est trié entre 200 et 450). On ne compte donc
**jamais** sur une valeur précise de \(\beta\).

**Tes mesures.** Avec 1 MΩ : \(I_B = (4{,}5 - 0{,}7) / 1\,000\,000 \approx 3{,}8\ \mu\)A,
donc \(I_C \approx 200 \times 3{,}8 = 0{,}76\) mA, et tu as dû lire environ
\(470 \times 0{,}00076 \approx 0{,}36\) V sur la résistance. Avec 10 kΩ ou 100 kΩ, la
LED est limitée par sa résistance : \(I_C = (4{,}5 - 1{,}8 - 0{,}1) / 470 \approx
5{,}5\) mA, soit environ 2,6 V aux bornes de la résistance. Les 0,1 V restants, c'est
la tension \(V_{CE,\text{sat}}\) du transistor saturé.

**La méthode pour un interrupteur à transistor :**

1. Le courant de la charge : \(I_C\) (par exemple 50 mA pour quelques LED).
2. Le courant de base minimal : \(I_C / \beta_\text{min}\), avec \(\beta_\text{min}\)
   le plus petit gain de la fiche technique (100 pour être tranquille) : 0,5 mA.
3. On prend **2 à 5 fois plus**, pour être sûr de saturer : environ 1,5 mA.
4. \(R_B = (U_\text{commande} - 0{,}7) / I_B\). Sur une broche d'Arduino à 5 V :
   \((5 - 0{,}7) / 0{,}0015 \approx 2{,}9\) kΩ. On prend la valeur normalisée **en
   dessous** cette fois (plus de courant de base) : **2,2 kΩ**, soit 2 mA demandés à
   la broche. Parfait.

**Et pour un moteur ou un relais ?** Ce sont des **bobines** : quand on coupe leur
courant, elles produisent une pointe de tension qui peut détruire le transistor. On
ajoute toujours une **diode de roue libre** (une 1N4007) en parallèle sur la bobine,
anneau côté +. C'est la diode promise au module 3 !

## Défi

1. Le transistor multiplie le courant de base par 200. Avec 0,01 mA dans la base,
   combien de courant peut passer dans le collecteur ?
2. Pourquoi la LED ne brille-t-elle pas plus fort avec 10 kΩ qu'avec 100 kΩ ?
3. Que veut dire « transistor saturé » ?

??? question "Réponses"
    1. Jusqu'à \(200 \times 0{,}01 = 2\) mA.
    2. Parce que le transistor est **saturé** dans les deux cas : c'est la résistance
       de 470 Ω qui limite le courant de la LED, plus le transistor.
    3. Le transistor est ouvert **en grand**, comme un interrupteur fermé : il laisse
       passer tout ce que le reste du circuit permet.

---

**Fiche suivante** : [5.3 · La veilleuse automatique](veilleuse.md)
