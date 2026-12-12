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
