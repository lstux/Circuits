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

### Les fiches en parcours (module 1 pour l'instant)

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

Dans `docs/assets/mascottes/`. Les poses `*-etonne(e)`, `*-oups` et `*-eureka` sont
pour l'instant des copies des poses existantes : il suffit de remplacer le fichier
(même nom, WebP) pour que la nouvelle image apparaisse partout.

| Fichier | Pose | Copie provisoire de |
|---|---|---|
| `renard-etonne.webp`, `hase-etonnee.webp` | étonné·e | `*-reflechit` |
| `renard-oups.webp`, `hase-oups.webp` | raté, embêté·e | `*-console` |
| `renard-eureka.webp`, `hase-eureka.webp` | eurêka | `*-bravo` |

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
