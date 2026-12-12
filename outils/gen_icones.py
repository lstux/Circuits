#!/usr/bin/env python3
"""gen_icones.py

Génère les icônes de l'appli installable (PWA) à partir des mascottes :
le renard et la hase côte à côte sur un fond ambre (la couleur du site).

    docs/assets/icones/icone-192.png         (purpose "any")
    docs/assets/icones/icone-512.png         (purpose "any")
    docs/assets/icones/icone-maskable-512.png (purpose "maskable" : marge
        plus grande, pour survivre au découpage en rond par Android)
    docs/assets/icones/apple-touch-icon.png  (180 px, iPhone et iPad)

Les PNG sont versionnés dans le dépôt : ce script ne tourne pas à chaque
build, seulement quand on veut changer les icônes (par exemple après de
nouvelles poses des mascottes). Il demande Pillow (pip install pillow).

Usage, depuis la racine du dépôt :
    python3 outils/gen_icones.py
"""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw

RACINE = Path(__file__).resolve().parent.parent
MASCOTTES = RACINE / "docs" / "assets" / "mascottes"
SORTIE = RACINE / "docs" / "assets" / "icones"

HAUT = (255, 213, 79)   # ambre clair
BAS = (255, 143, 0)     # ambre foncé


def fond(taille: int, arrondi: bool) -> Image.Image:
    """Dégradé vertical ambre ; coins arrondis pour les icônes « any »."""
    img = Image.new("RGBA", (taille, taille))
    px = img.load()
    for y in range(taille):
        t = y / (taille - 1)
        c = tuple(round(HAUT[i] + (BAS[i] - HAUT[i]) * t) for i in range(3)) + (255,)
        for x in range(taille):
            px[x, y] = c
    if arrondi:
        masque = Image.new("L", (taille, taille), 0)
        ImageDraw.Draw(masque).rounded_rectangle(
            (0, 0, taille - 1, taille - 1), radius=taille // 5, fill=255
        )
        img.putalpha(masque)
    return img


def buste(nom: str) -> Image.Image:
    """La moitié haute de la pose (tête et épaules), recadrée au contenu."""
    img = Image.open(MASCOTTES / f"{nom}.webp").convert("RGBA")
    l, h, r, b = img.getbbox()
    return img.crop((l, h, r, h + round((b - h) * 0.78)))


def icone(taille: int, zone: float, arrondi: bool = True) -> Image.Image:
    """zone : part de l'icône occupée par les mascottes (0..1)."""
    img = fond(taille, arrondi)
    renard, hase = buste("renard-content"), buste("hase-content")
    # Même hauteur pour les deux, puis on réduit pour tenir dans la largeur voulue.
    h = 1000
    renard = renard.resize((round(renard.width * h / renard.height), h), Image.LANCZOS)
    hase = hase.resize((round(hase.width * h / hase.height), h), Image.LANCZOS)
    chevauche = round(h * 0.12)
    echelle = taille * zone / (renard.width + hase.width - chevauche)
    renard = renard.resize((round(renard.width * echelle), round(h * echelle)), Image.LANCZOS)
    hase = hase.resize((round(hase.width * echelle), round(h * echelle)), Image.LANCZOS)
    chevauche = round(chevauche * echelle)
    largeur = renard.width + hase.width - chevauche
    x0 = (taille - largeur) // 2
    # Les bustes posés sur le bord bas : la coupe aux épaules ne se voit pas.
    y0 = taille - renard.height
    # Un éclair blanc au-dessus du duo : le clin d'œil électricité.
    k = y0 * 0.6 / 44               # l'éclair occupe 60 % de l'espace libre
    cx, cy = taille / 2, y0 / 2
    eclair = [(0, -22), (-11, 3), (-2, 3), (-6, 22), (11, -4), (2, -4), (7, -22)]
    ImageDraw.Draw(img).polygon(
        [(cx + x * k, cy + y * k) for x, y in eclair],
        fill=(255, 255, 255, 255), outline=(191, 54, 12, 255), width=max(2, round(taille / 120)),
    )
    calque = Image.new("RGBA", (taille, taille), (0, 0, 0, 0))
    calque.alpha_composite(hase, (x0 + renard.width - chevauche, y0))
    calque.alpha_composite(renard, (x0, y0))
    if arrondi:
        calque.putalpha(Image.composite(calque.getchannel("A"), Image.new("L", calque.size, 0), img.getchannel("A")))
    img.alpha_composite(calque)
    return img


def main() -> None:
    SORTIE.mkdir(parents=True, exist_ok=True)
    grande = icone(1024, 0.92)
    for t in (192, 512):
        grande.resize((t, t), Image.LANCZOS).save(SORTIE / f"icone-{t}.png", optimize=True)
    icone(1024, 0.74, arrondi=False).resize((512, 512), Image.LANCZOS).save(
        SORTIE / "icone-maskable-512.png", optimize=True
    )
    icone(1024, 0.92, arrondi=False).resize((180, 180), Image.LANCZOS).convert("RGB").save(
        SORTIE / "apple-touch-icon.png", optimize=True
    )
    for f in sorted(SORTIE.glob("*.png")):
        print(f"{f.relative_to(RACINE)}  {f.stat().st_size // 1024} Ko")


if __name__ == "__main__":
    main()
