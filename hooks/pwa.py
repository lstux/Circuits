"""Hook MkDocs : écrit le service worker (sw.js) à la fin de chaque build.

sw.js reçoit la liste des fichiers du site à mettre en cache pour le mode
hors ligne, et une version calculée sur le contenu de tous ces fichiers :
à chaque changement (une fiche, une image, un script...), sw.js change, ce
qui pousse le navigateur à installer la nouvelle version et à jeter
l'ancienne. Aucune version à incrémenter à la main.

Déclaré dans mkdocs.yml (hooks:). Voir hooks/sw.template.js pour la
stratégie de cache.
"""

from __future__ import annotations

import hashlib
import json
import logging
from pathlib import Path

log = logging.getLogger("mkdocs.hooks.pwa")

GABARIT = Path(__file__).with_name("sw.template.js")

# Pas dans le cache d'installation (inutiles hors ligne, ou lourds et
# chargés seulement si besoin : ils seront mis en cache à la première
# utilisation).
EXCLUS_SUFFIXES = (".map", ".gz")
EXCLUS_FICHIERS = {"sw.js", "sitemap.xml"}
EXCLUS_DOSSIERS = ("assets/javascripts/lunr/",)


def _a_garder(rel: str) -> bool:
    return (
        rel not in EXCLUS_FICHIERS
        and not rel.endswith(EXCLUS_SUFFIXES)
        and not rel.startswith(EXCLUS_DOSSIERS)
    )


def on_post_build(config, **kwargs) -> None:
    site = Path(config["site_dir"])
    empreinte = hashlib.sha256()
    fichiers: list[str] = []
    taille = 0
    for f in sorted(p for p in site.rglob("*") if p.is_file()):
        rel = f.relative_to(site).as_posix()
        if not _a_garder(rel):
            continue
        contenu = f.read_bytes()
        empreinte.update(rel.encode() + b"\0" + contenu)
        taille += len(contenu)
        # Les pages sont servies sous ".../fiche/" : c'est cette adresse qu'on met en cache.
        if rel == "index.html":
            rel = "./"
        elif rel.endswith("/index.html"):
            rel = rel[: -len("index.html")]
        fichiers.append(rel)

    version = empreinte.hexdigest()[:16]
    texte = (
        GABARIT.read_text(encoding="utf-8")
        .replace("__VERSION__", version)
        .replace("__FICHIERS__", json.dumps(fichiers, ensure_ascii=False, indent=2))
    )
    (site / "sw.js").write_text(texte, encoding="utf-8")
    log.info("sw.js : version %s, %d fichiers (%.1f Mo) pour le hors ligne", version, len(fichiers), taille / 1e6)
