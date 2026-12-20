"""Hook MkDocs : écrit assets/parcours.json, la carte du parcours pour la page d'accueil.

La page d'accueil (assets/js/accueil.js) a besoin de savoir quels modules
existent, quelles fiches ils contiennent et où elles sont, pour afficher la
progression gardée dans le navigateur et le bouton « Reprendre ».

Tout est lu dans le site lui-même, rien à tenir à jour à la main :
  - les modules et l'ordre des fiches viennent de la navigation (nav: de mkdocs.yml),
    sections dont le titre commence par « Module N · » ;
  - l'identifiant d'une fiche vient de son bloc <div class="parcours" data-fiche="1.2">;
  - le badge, son image et la liste des fiches qui comptent viennent du bloc
    <div class="progression-module" ...> de la page d'accueil du module.

Déclaré dans mkdocs.yml (hooks:), AVANT pwa.py pour que le fichier soit dans le
cache hors ligne.
"""

from __future__ import annotations

import json
import logging
import re
from pathlib import Path

from mkdocs.structure.nav import Section
from mkdocs.structure.pages import Page

log = logging.getLogger("mkdocs.hooks.parcours")

RE_MODULE = re.compile(r"^Module\s+(\d+)\s*·\s*(.+)$")
RE_FICHE = re.compile(r'<div class="parcours"[^>]*\bdata-fiche="([^"]+)"')
RE_PM = re.compile(r'<div class="progression-module"([^>]*)>')
RE_ATTR = re.compile(r'data-([a-z]+)="([^"]*)"')

_parcours: dict = {"modules": []}


def _lire(page: Page) -> str:
    try:
        return Path(page.file.abs_src_path).read_text(encoding="utf-8")
    except (OSError, TypeError):
        return ""


def _titre(page: Page) -> str:
    """« 1.1 · Allumer une ampoule » dans la nav → « Allumer une ampoule »."""
    t = page.title or ""
    return t.split("·", 1)[1].strip() if "·" in t else t


def on_nav(nav, config, files):
    modules = []
    for item in nav.items:
        if not isinstance(item, Section):
            continue
        m = RE_MODULE.match(item.title or "")
        if not m:
            continue
        module = {"n": int(m.group(1)), "titre": m.group(2).strip(), "url": "", "fiches": []}
        compte: list[str] = []
        for enfant in item.children:
            if not isinstance(enfant, Page):
                continue
            texte = _lire(enfant)
            if enfant.file.src_uri.endswith("index.md"):
                module["url"] = enfant.url
                pm = RE_PM.search(texte)
                if pm:
                    attrs = dict(RE_ATTR.findall(pm.group(1)))
                    compte = attrs.get("fiches", "").split()
                    module["badge"] = re.sub(r"^Badge\s*«\s*|\s*»$", "", attrs.get("badge", ""))
                    image = attrs.get("image", "")
                    module["image"] = re.sub(r"^(\.\./)+", "", image)
                continue
            f = RE_FICHE.search(texte)
            if not f:
                continue
            fiche = {"id": f.group(1), "titre": _titre(enfant), "url": enfant.url}
            if f.group(1).endswith(".bilan"):
                fiche["bilan"] = True
            module["fiches"].append(fiche)
        if compte:
            ids = {f["id"] for f in module["fiches"]}
            manquantes = [c for c in compte if c not in ids]
            if manquantes:
                log.warning("Module %s : fiches %s annoncées mais introuvables", module["n"], manquantes)
        modules.append(module)
    _parcours["modules"] = modules
    return nav


def on_post_build(config, **kwargs) -> None:
    cible = Path(config["site_dir"]) / "assets" / "parcours.json"
    cible.parent.mkdir(parents=True, exist_ok=True)
    cible.write_text(json.dumps(_parcours, ensure_ascii=False, indent=1), encoding="utf-8")
    n = sum(len(m["fiches"]) for m in _parcours["modules"])
    log.info("parcours.json : %d modules, %d fiches", len(_parcours["modules"]), n)
