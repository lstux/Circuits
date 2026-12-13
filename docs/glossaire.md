# Glossaire

**Additionneur**
:   Circuit qui additionne des nombres binaires. Le **demi-additionneur** additionne deux bits (OU exclusif + ET), l'**additionneur complet** trois (avec la retenue).

**Adresse**
:   Le numéro d'une case de la mémoire. Pour un processeur, certaines adresses ne sont pas de la mémoire mais des registres qui commandent les broches.

**Afficheur 7 segments**
:   Sept LED allongées (a à g) disposées en 8, pour dessiner les chiffres.

**Ampère (A)**
:   L'unité du courant. 1 A = 1 000 milliampères (mA).

**Anode**
:   La patte **+** d'une diode ou d'une LED (la patte longue d'une LED neuve).

**Assembleur**
:   Façon d'écrire le langage machine avec des petits mots (LDA, ADD, JMP…) au lieu de 0 et de 1.

**Bascule**
:   Petit circuit qui garde un bit (0 ou 1). La **bascule RS** : deux portes rebouclées. La **bascule D** copie son entrée au top d'horloge.

**Base, collecteur, émetteur**
:   Les trois pattes d'un transistor. Un petit courant dans la **base** laisse passer un grand courant du **collecteur** vers l'**émetteur**.

**Binaire**
:   Façon d'écrire les nombres avec seulement 0 et 1. Chaque bit vaut le double de son voisin de droite : 1, 2, 4, 8…

**Bit**
:   Un chiffre binaire : 0 ou 1. Huit bits font un **octet**.

**Capacité**
:   La « taille du réservoir » d'un condensateur. Se mesure en farads (F), en pratique en microfarads (µF).

**Cathode**
:   La patte **−** d'une diode (du côté de l'anneau) ou d'une LED (patte courte, côté plat).

**Circuit fermé, circuit ouvert**
:   Fermé : la boucle est complète, le courant passe. Ouvert : la boucle est coupée,
    plus rien ne circule.

**Circuit intégré (CI)**
:   Une puce : un petit boîtier qui contient tout un circuit (des portes, une mémoire, un processeur…). Les 74HC du module 7 sont des circuits intégrés.

**CMOS**
:   La façon dont sont fabriquées presque toutes les puces modernes : des transistors montés par paires, l'un vers le +, l'autre vers le −. Au repos, une porte CMOS ne consomme presque rien.

**Cœur**
:   Un processeur, à l'intérieur d'une puce. La RP2040 de la Pico en a deux.

**Compteur**
:   Circuit qui ajoute 1 à chaque top d'horloge. Fait de bascules, chacune deux fois plus lente que la précédente.

**Compteur de programme (PC)**
:   Le registre qui indique au processeur la case de la mémoire où lire la prochaine instruction.

**Condensateur**
:   Composant qui stocke un peu d'électricité, comme un petit réservoir. Les condensateurs **chimiques** ont un sens (patte longue = +).

**Conducteur**
:   Matière qui laisse passer le courant (les métaux, par exemple).

**Constante de temps (τ)**
:   \(\tau = R \times C\), en secondes : le temps pour qu'un condensateur se charge à 63 %. Il est presque plein après 5 τ.

**Continuité**
:   Position du multimètre qui bipe quand le courant peut passer entre ses deux pointes.

**Courant (ou intensité)**
:   La quantité d'électricité qui circule chaque seconde. Se note I, se mesure en
    ampères.

**Court-circuit**
:   Liaison directe entre les deux bornes d'une source (pile, batterie) sans rien pour
    freiner le courant. Dangereux : ça chauffe.

**Décodeur**
:   Circuit qui transforme un code (par exemple un nombre binaire) en autre chose (par exemple les segments d'un chiffre). La 74HC4511 en est un.

**Diode**
:   Composant qui ne laisse passer le courant que dans un sens.

**Électron**
:   Minuscule particule chargée négativement. Dans les métaux, des électrons libres se
    déplacent et forment le courant.

**Farad (F)**
:   L'unité de la capacité. 1 µF (microfarad) = un millionième de farad.

**Fiche technique (datasheet)**
:   Le document publié par le fabricant d'un composant : brochage, tensions, courants maximum… Gratuit, en anglais.

**Front montant**
:   L'instant où un signal passe de 0 à 1. Les bascules D réagissent au front montant de l'horloge.

**Gain (β)**
:   Le nombre par lequel un transistor multiplie le courant de base (100 à 800 pour un BC547).

**GPIO**
:   *General Purpose Input/Output* : une broche de microcontrôleur que le programme peut commander (sortie) ou lire (entrée).

**Hertz (Hz)**
:   L'unité de fréquence : le nombre de fois par seconde. 1 MHz = un million de hertz.

**Hexadécimal**
:   Écriture des nombres en base 16 : 0 à 9 puis A à F. Un chiffre hexadécimal = 4 bits.

**HIGH, LOW**
:   Les deux niveaux logiques d'une broche : HIGH (1) = la tension d'alimentation (5 V ou 3,3 V), LOW (0) = 0 V.

**Horloge**
:   Signal qui passe sans arrêt de 0 à 1 et de 1 à 0, et donne le rythme à toutes les bascules d'un circuit.

**Instruction**
:   Un ordre pour le processeur (charger, additionner, sauter…), rangé en mémoire sous forme de nombre.

**Isolant**
:   Matière qui ne laisse pas passer le courant (plastique, bois sec, verre…).

**Langage machine**
:   Les instructions écrites en 0 et en 1 : le seul langage que le processeur comprend directement.

**LED**
:   *Light Emitting Diode*, diode électroluminescente : une diode qui émet de la lumière. Toujours avec une résistance !

**Loi d'Ohm**
:   \(U = R \times I\) : la tension aux bornes d'une résistance est égale à sa valeur multipliée par le courant qui la traverse.

**Mémoire flash**
:   Mémoire qui garde ses données sans courant, et qu'on peut réécrire. Le programme de la Pico y est rangé.

**Microcontrôleur**
:   Un petit ordinateur complet dans une seule puce, avec des broches pour commander des LED, des moteurs, lire des capteurs… L'Arduino Uno et la Raspberry Pi Pico en ont un.

**MicroPython**
:   Une version du langage Python faite pour les microcontrôleurs, comme la Raspberry Pi Pico.

**Multimètre**
:   Appareil qui mesure la tension, le courant, la résistance, la continuité…

**Multivibrateur**
:   Montage à deux transistors et deux condensateurs qui bascule sans cesse : un clignotant sans programme.

**Niveau logique**
:   Une tension qui représente un 0 ou un 1 pour un circuit numérique.

**Octet**
:   Un paquet de 8 bits : un nombre de 0 à 255.

**Ohm (Ω)**
:   L'unité de la résistance. 1 kΩ = 1 000 Ω, 1 MΩ = 1 000 000 Ω.

**Parallèle**
:   Composants branchés côte à côte, entre les deux mêmes points. Ils ont la même tension.

**Périphérique**
:   Un circuit de la puce, à côté des cœurs, qui s'occupe d'une tâche : les broches (GPIO), le PWM, l'ADC, le timer, l'USB…

**Photorésistance (LDR)**
:   Résistance qui diminue quand elle reçoit de la lumière : quelques kΩ en plein jour, jusqu'à 1 MΩ dans le noir.

**Plaque d'essai (breadboard)**
:   Plaquette percée de trous reliés par rangées, pour monter des circuits sans soudure.

**Pont diviseur**
:   Deux résistances en série qui partagent une tension en deux morceaux.

**Porte logique**
:   Un petit circuit qui reçoit des 0 et des 1 et donne un 0 ou un 1 selon une règle : **ET**, **OU**, **NON**, **NON-ET**, **NON-OU**, **OU exclusif**.

**Potentiomètre**
:   Résistance réglable avec un bouton, munie d'un curseur.

**Processeur**
:   Le circuit qui lit un programme en mémoire et l'exécute, instruction après instruction : chercher, décoder, exécuter.

**Puissance**
:   L'énergie consommée chaque seconde. Se note P, se mesure en watts (W) :
    \(P = U \times I\).

**Rebond**
:   Quand le contact d'un bouton se ferme, il rebondit quelques fois en quelques millisecondes. Un compteur peut compter chaque rebond.

**Registre**
:   Plusieurs bascules D avec la même horloge : elles gardent un nombre. Dans un microcontrôleur, certains registres commandent directement les broches.

**Résistance**
:   La difficulté qu'a le courant à traverser une matière. Se mesure en ohms (Ω).
    Voir le module 2.

**Résistance de tirage**
:   Une résistance (souvent 10 kΩ) qui relie une entrée au − (*pull-down*) ou au + (*pull-up*), pour qu'elle ne reste jamais « en l'air ».

**Retenue**
:   Ce qu'on « retient » dans une addition quand une colonne dépasse : en binaire, 1 + 1 = 10, on pose 0 et on retient 1.

**ROM**
:   *Read Only Memory* : mémoire gravée en usine, qu'on peut lire mais pas modifier.

**Saturation**
:   État d'un transistor ouvert en grand, qui se comporte comme un interrupteur fermé.

**Série**
:   Composants branchés l'un après l'autre. Ils sont traversés par le même courant.

**SRAM**
:   La mémoire vive d'une puce, faite de bascules : rapide, mais elle s'efface quand on coupe le courant.

**Table de vérité**
:   Le tableau qui donne la sortie d'un circuit logique pour toutes les combinaisons d'entrées. Avec \(n\) entrées, il a \(2^n\) lignes.

**Tension**
:   La « poussée » électrique entre deux points. Se note U, se mesure en volts.

**Tension de seuil**
:   Tension minimale pour qu'une diode ou une LED laisse passer le courant : environ 0,7 V pour une diode, 2 V pour une LED rouge, 3 V pour une bleue.

**Timer**
:   Un compteur qui avance à un rythme précis (chaque microseconde sur la Pico), pour mesurer le temps.

**Transistor**
:   Composant à trois pattes qui sert d'interrupteur commandé (ou d'amplificateur) : un petit courant en commande un gros.

**UAL**
:   Unité arithmétique et logique : la partie du processeur qui calcule (additionner, soustraire, comparer…).

**Volt (V)**
:   L'unité de la tension.

**Watt (W)**
:   L'unité de la puissance.
