# Circuits ⚡

Un site pour apprendre l'électronique pas à pas, **de 8 ans à beaucoup plus vieux** :
de la pile et de l'ampoule jusqu'à comprendre ce qui se passe quand une Arduino ou une
Raspberry Pi Pico fait clignoter une LED. Avec le renard et la hase, et des simulateurs
interactifs pour ceux qui n'ont pas le matériel sous la main.

## Contenu

- 6 modules : électricité, résistance, diodes et LED, condensateur, transistor,
  microcontrôleur. Les six modules sont rédigés, avec 26 simulateurs.
- Chaque fiche se lit à trois niveaux : **Je découvre**, **Je comprends**,
  **Pour aller plus loin**, avec un encadré sécurité et la liste du matériel.
- Règle d'or : on ne grille jamais un composant volontairement. Ce qui serait
  destructeur est montré par le calcul ou dans un simulateur.

## Travailler sur le site

```bash
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
mkdocs serve          # aperçu sur http://127.0.0.1:8000
mkdocs build --strict # vérification avant de pousser
```

- Les pages sont dans `docs/`, en Markdown. Le gabarit d'une fiche est dans
  [`modeles/fiche.md`](modeles/fiche.md).
- Les simulateurs sont dans `docs/assets/js/simulateurs.js` (JavaScript sans
  dépendance). Dans une page : `<div class="sim" data-sim="circuit"></div>`.
- Le style (niveaux, mascottes, simulateurs) est dans `docs/assets/css/circuits.css`.
- Pour faire parler une mascotte dans une page (classe `hase` ou `renard`) :

  ```markdown
  <div class="bulle hase" markdown>
  ![La hase explique](../assets/mascottes/hase-console.webp)

  **La hase** : le texte de la bulle.
  </div>
  ```

- Le lecteur choisit son duo (kids, friends ou sk-fr, repris des cours Slovingo) à
  l'accueil ou dans `docs/reglages.md` : `docs/assets/js/duo.js` change alors les images
  et peut afficher une réplique par jeu. Les personnages n'ont pas de prénom : ce sont
  toujours « le renard » et « la hase ». Sans réplique pour le jeu choisi, c'est celle de
  kids qui s'affiche :

  ```markdown
  **Le renard** : la réplique des petits.
  { .v-kids }

  **Le renard** : la réplique des ados (un renard bavard et ironique).
  { .v-friends }

  **Le renard** : la réplique des grands (le renard, l'oncle des enfants).
  { .v-sk-fr }
  ```

### Les fiches en parcours

Une fiche peut devenir un parcours étape par étape (`docs/assets/js/parcours.js`). Le
mode d'emploi complet est en tête de ce fichier ; en résumé :

```markdown
<div class="parcours" data-fiche="1.1" data-module="1" markdown>

<div class="etape" data-titre="À toi de jouer" data-defi="circuit-ferme" markdown>
<div class="defi" markdown>
**Défi** : allume l'ampoule.
</div>

<div class="sim" data-sim="circuit"></div>

<div class="reaction" data-quand="…" markdown> (apparaît quand … se produit) </div>
<div class="reussite" markdown> (apparaît quand le défi est réussi) </div>
</div>

<div class="etape" data-niveau="2" data-titre="Pourquoi ?" markdown>
<div class="quiz" markdown>
**La question ?**

- [ ] Mauvaise réponse :: ce qu'on répond
- [x] Bonne réponse :: ce qu'on répond
</div>
</div>

<div class="etape fin" data-titre="Fiche réussie !" markdown> … </div>
</div>
```

- `data-niveau` : 1 (par défaut), 2 ou 3. Le lecteur choisit son niveau en haut de la fiche.
- Les défis (`data-defi`, `data-quand`) sont définis dans l'objet `DEFIS` de
  `parcours.js`. Les simulateurs les alimentent avec l'évènement `sim:etat`.
- `class="quiz hypothese"` : toutes les réponses sont acceptées (une prédiction).
- Sur la page du module : `<div class="progression-module" data-module="1"
  data-fiches="1.1 1.2 1.3 1.4 1.bilan" …></div>`. Le badge est gagné à la fin du bilan
  (`data-badge` sur son parcours).
- Narration : le renard et la hase apprennent **ensemble**, à égalité avec le lecteur.
  Le renard fonce et teste, la hase observe et fait des hypothèses ; chacun a raison ou
  tort à son tour.

### Les poses des mascottes

Dans `docs/assets/mascottes/`, au format WebP. Bustes : `renard-…` et `hase-…`
(content, reflechit, perplexe, etonne(e), oups, eureka, fier(e), bravo, salut, console),
poses de labo (hase : lunettes, materiel, loupe, multimetre, led, carnet ; renard :
plaque, carte, ordi, multimetre, chrono, pile) et scènes `duo-…`. Pour changer une
image, il suffit de remplacer le fichier sous le même nom.

Les duos ados et grands ont leurs images dans `mascottes/friends/` et `mascottes/sk-fr/`
(pour l'instant les quatre humeurs des cours Slovingo et le duo). Une pose qui manque
est remplacée par la plus proche du même jeu ; quand une nouvelle image arrive, on
l'ajoute à la liste `POSES` de `duo.js`. Les prompts ChatGPT de chaque jeu se génèrent
avec `outils/mascottes/make_page.py` (voir l'aide en tête du fichier).

## L'appli installable (PWA)

Le site s'installe comme une appli (Android, iPhone, ordinateur) et marche hors ligne
une fois visité en ligne, comme Slovingo :

- `docs/manifest.webmanifest` : nom, couleurs, icônes. Les icônes (le renard et la hase
  sur fond ambre) sont dans `docs/assets/icones/`, générées par
  `python3 outils/gen_icones.py` à partir des poses `*-content.webp` (à relancer si les
  mascottes changent, il faut Pillow).
- `overrides/main.html` ajoute le manifeste et enregistre le service worker sur chaque page.
- `hooks/pwa.py` écrit `site/sw.js` à la fin de chaque build, à partir de
  `hooks/sw.template.js`. Sa version est une empreinte de **tout** le site : la moindre
  modification publie un nouveau service worker, qui remet tout en cache et efface
  l'ancien. Les pages, scripts et styles sont pris sur le réseau d'abord (le cache ne sert
  que hors ligne), donc personne ne reste coincé sur une vieille version.

## Publier sur ton propre serveur

`outils/publier.py` est repris du `publish.py` de Slovingo (même `deploy.json`, mêmes
options) : il construit le site puis le copie avec rsync.

```bash
cp deploy.example.json deploy.json   # à remplir : host, user, remote_root, url_path
python3 outils/publier.py             # essai à blanc : montre ce qui serait envoyé
python3 outils/publier.py --execute   # pour de vrai (ajouter --pull, --delete au besoin)
```

La destination est `remote_root` + `url_path` (par exemple
`/var/www/monsite/htdocs` + `/circuits/`). Le site n'a que des liens relatifs : n'importe
quel chemin convient. Avec `"host": "localhost"` ou `"lan"`, le script sert le site depuis
le disque au lieu de l'envoyer (pratique pour tester sur un téléphone du même Wi-Fi). Le
mode hors ligne demande du **https** (ou `localhost`). `deploy.json` n'est pas versionné.

## Publication

Le workflow `.github/workflows/deploy.yml` construit le site à chaque PR et le publie
sur GitHub Pages à chaque push sur `main`. À faire une fois : **Settings → Pages →
Source : GitHub Actions**. GitHub Pages sur un dépôt privé demande un compte GitHub
payant ; sinon, il faut rendre le dépôt public.

## À propos des outils

Le site utilise MkDocs avec le thème Material for MkDocs, qui est en maintenance
jusqu'en mai 2027. Son successeur, [Zensical](https://zensical.org), relit le même
`mkdocs.yml` : le site se construit déjà tel quel avec `zensical build`.

## Crédits

- Mascottes : le renard et la hase, repris des dépôts Slovingo et HomePlanner.
- Contenu sous licence CC BY-SA 4.0.

## Progression et page d'accueil

- La progression (fiches commencées et réussies, badges, dernière fiche ouverte) est
  gardée dans le navigateur par `docs/assets/js/parcours.js` (clé `circuits.progression.v1`).
- La page d'accueil la lit avec `docs/assets/js/accueil.js` : bouton « Reprendre », bulle
  du duo, chiffres, carte du parcours et badges.
- La liste des modules et des fiches (`assets/parcours.json`) est écrite au build par
  `hooks/parcours.py` à partir de la navigation de `mkdocs.yml` : rien à tenir à jour.
