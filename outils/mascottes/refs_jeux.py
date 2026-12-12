"""Compose ref-<jeu>.jpg comme ref-circuits.jpg : 1 = planche des héros, 2 = bustes actuels."""
import sys
from PIL import Image, ImageDraw, ImageFont
L = '/home/user/lstux'
JEUX = {
 'friends': (f'{L}/slovingo-sk-fr-friends/docs/illustrations/planche-heros.jpg', (0, 0, 800, 1024), f'{L}/slovingo-sk-fr-friends/img/mascots'),
 'sk-fr': (f'{L}/slovingo-sk-fr/docs/illustrations/planche-personnages.jpg', (0, 0, 885, 1024), f'{L}/slovingo-sk-fr/img/mascots'),
}
W = 1600; BAND = 60
try: font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 40)
except Exception: font = ImageFont.load_default()
for jeu, (planche, box, masc) in JEUX.items():
    p = Image.open(planche).convert('RGB').crop(box)
    if jeu == 'sk-fr':  # cacher le bout du neveu, en bas à droite
        ImageDraw.Draw(p).rectangle((825, 740, 885, 1024), fill=p.getpixel((5, 5)))
    p = p.resize((int(p.width * 880 / p.height), 880))
    bust = 400
    rows = []
    for who in ('fox', 'hare'):
        row = Image.new('RGB', (W, bust), 'white')
        for i, mood in enumerate(('content', 'comfort', 'think', 'bravo')):
            im = Image.open(f'{masc}/{who}-{mood}.png').convert('RGBA'); im.thumbnail((bust - 20, bust - 20))
            row.paste(im, (i * W // 4 + (W // 4 - im.width) // 2, (bust - im.height) // 2), im)
        rows.append(row)
    H = BAND + 880 + BAND + 2 * bust
    out = Image.new('RGB', (W, H), 'white'); d = ImageDraw.Draw(out)
    for y, n in ((0, '1'), (BAND + 880, '2')):
        d.rectangle((0, y, W, y + BAND), fill='#262832'); d.text((20, y + 8), n, fill='white', font=font)
    out.paste(p, ((W - p.width) // 2, BAND))
    out.paste(rows[0], (0, 2 * BAND + 880)); out.paste(rows[1], (0, 2 * BAND + 880 + bust))
    out.save(f'{sys.argv[1]}/ref-{jeu}.jpg', quality=85); print(jeu, out.size)
