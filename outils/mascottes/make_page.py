#!/usr/bin/env python3
"""Page « Poses des mascottes » (artifact) : prompts ChatGPT pour les nouvelles poses du renard et de la hase de Circuits.
python3 make_page.py ref-circuits.jpg duo.webp > index.html
"""
import base64, json, sys

REF = base64.b64encode(open(sys.argv[1], 'rb').read()).decode()
DUO = base64.b64encode(open(sys.argv[2], 'rb').read()).decode()

INTRO_REF = ("The attached reference sheet has two numbered parts. Part 1 is the character model sheet: it defines the exact design "
             "of the two characters. Part 2 shows the bust portraits already used on our website: copy their framing (head and chest, "
             "cut at mid-chest with a soft rounded bottom edge), their proportions, their line width and their colours exactly. "
             "Do not copy the numbers or the dark bands of the sheet.")
FOX = ("THE FOX: a 10-year-old red fox boy, bright orange fur, black ear tips, cream-white muzzle and chest, big round brown eyes, "
       "a royal-blue hoodie with white drawstrings, the yellow straps of his backpack on his shoulders.")
HARE = ("THE HARE: a 10-year-old hare girl, a real hare and not a rabbit: warm brown-grey speckled fur (more brown than grey) with small "
        "dark speckles on the cheeks and forehead, a clearly visible white blaze from the forehead to the muzzle, round hazel-brown eyes "
        "with NO eyelashes, a small pink nose, very long upright ears with dark brown tips and pink insides (BOTH ears always complete and "
        "fully visible, never cut by the edge of a cell), a mint-green T-shirt and the yellow strap of her cross-body bag across her chest.")
GRID = ("Create ONE image in landscape 3:2 format (1536x1024 pixels): a grid of 3 columns and 2 rows of equal cells, one bust portrait of "
        "{who} per cell, all six at exactly the same size and scale, the head at the same height in every cell, a clear empty margin around "
        "each bust (the ears never touch the cell edges), no cell borders or lines drawn. In every cell the character turns slightly towards "
        "the RIGHT of the image (three-quarter view) and any gesture goes towards the right, because on the website the portrait sits on the "
        "left of a speech bubble.")
BG = ("Background: fully transparent (PNG with an alpha channel). If transparency is not possible, one flat uniform pure white background, "
      "with no shadow, no floor, no gradient, no texture.")
STYLE = ("Style: exactly the style of part 2: classic 2D hand-drawn animated-film style (not 3D), clean dark-brown ink outlines, flat "
         "colours with soft cel shading, big expressive eyes, warm and friendly, for children aged 8 and up. No text, no letters, no "
         "numbers, no symbols, no speech bubbles, no logos, no watermark.")

OBJ = {
    'led': "a small red LED (a little transparent red dome with two thin metal legs, one leg longer than the other), glowing softly",
    'multi': "a simple yellow handheld digital multimeter with a blank grey screen (no digits) and a red and a black probe wire",
    'breadboard': "a small white solderless breadboard with a few coloured wires and one glowing red LED plugged in",
    'board': "a small green microcontroller circuit board with a row of gold pins along each long side, a tiny USB connector at one end and one tiny glowing LED, with no writing and no logo",
}


def sheet(who_desc, who_short, poses):
    lines = '\n'.join('%d. %s' % (i + 1, p) for i, p in enumerate(poses))
    return '\n\n'.join([INTRO_REF, who_desc, GRID.format(who=who_short),
                        'The six poses, row 1 from left to right, then row 2 from left to right:\n' + lines, BG, STYLE])


CARDS = [
    {
        'id': 'A', 'who': 'hase', 'title': 'La hase · elle apprend',
        'files': ['hase-salut', 'hase-perplexe', 'hase-oups', 'hase-surprise', 'hase-eureka', 'hase-fiere'],
        'uses': [
            ['hase-salut', "En tête de chaque module : « On y va ? »."],
            ['hase-perplexe', "Quand elle ne comprend pas encore : la question qui ouvre la partie Je comprends."],
            ['hase-oups', "Une expérience ratée (LED à l'envers, fil mal branché) et les encadrés « Ça ne marche pas ? »."],
            ['hase-surprise', "Les moments « Observe ! » de la partie Je découvre."],
            ['hase-eureka', "Quand elle comprend enfin : la phrase qui résume l'idée."],
            ['hase-fiere', "Défi réussi, badge gagné."],
        ],
        'attach': True,
        'prompt': sheet(HARE, 'THE HARE', [
            "waving hello with her right paw raised high, a big warm smile, ears up, ready for an adventure",
            "puzzled: head tilted, one eyebrow raised, one paw scratching her cheek, one ear bending a little sideways, as if thinking \"hmm, why doesn't it work?\"",
            "\"oops\": an embarrassed little grin showing her teeth, one paw on the back of her head, cheeks a little pink, a small failure that makes her laugh",
            "surprised and amazed: eyes wide open, mouth open in a round \"oh!\", both paws near her cheeks, ears straight up",
            "the eureka moment: eyes shining, a huge smile, one index finger pointing up as she just understood something, ears straight up",
            "proud of herself: chin up, eyes half closed with satisfaction, both fists on her hips (only the elbows show at the bottom), a big confident smile",
        ]),
        'check': "Les deux oreilles entières dans chaque case (c'est le défaut n° 1). Pas de cils, bande blanche bien visible, mouchetures. "
                 "T-shirt vert menthe et bretelle jaune. Même taille de tête partout. Elle apprend, elle n'enseigne pas : pas d'air de maîtresse. Pas de texte.",
    },
    {
        'id': 'B', 'who': 'hase', 'title': 'La hase · au labo',
        'files': ['hase-lunettes', 'hase-materiel', 'hase-loupe', 'hase-multimetre', 'hase-led', 'hase-carnet'],
        'uses': [
            ['hase-lunettes', "Dans l'encadré « Sécurité » de toutes les fiches (35), à la place de l'icône seule."],
            ['hase-materiel', "Dans l'encadré « Matériel » de toutes les fiches (35)."],
            ['hase-loupe', "Le code couleur des résistances, le détrompeur de la LED, tout ce qu'on regarde de près."],
            ['hase-multimetre', "La fiche du multimètre et toutes les mesures."],
            ['hase-led', "Module 3 (diodes et LED), la fiche du circuit fermé."],
            ['hase-carnet', "Les calculs de « Pour aller plus loin » (loi d'Ohm, constante RC)."],
        ],
        'attach': True,
        'prompt': 'Same conversation, same style and same layout as the previous image.\n\n' + sheet(HARE, 'THE HARE', [
            "wearing clear protective safety glasses, giving a thumbs-up with a proud smile",
            "holding against her chest a small open plastic box with compartments full of colourful electronic components (resistors with coloured stripes, LEDs, short wires), looking happy",
            "holding a big magnifying glass in front of one eye (the eye looks bigger through the lens), curious and focused",
            "holding " + OBJ['multi'] + ", one probe in each paw, looking at the screen with concentration",
            "holding up between two fingers " + OBJ['led'] + ", looking at it with delight",
            "writing in a small spiral notebook with a pencil, the tip of her tongue out in concentration",
        ]),
        'check': "Les objets tenus vraiment par les pattes (pas collés, pas flottants). LED : deux pattes, une plus longue. Multimètre : écran vide, "
                 "pas de marque. Lunettes transparentes, les yeux visibles derrière. Oreilles entières, pas de cils.",
    },
    {
        'id': 'C', 'who': 'renard', 'title': 'Le renard · il apprend',
        'files': ['renard-salut', 'renard-perplexe', 'renard-oups', 'renard-surprise', 'renard-eureka', 'renard-fier'],
        'uses': [
            ['renard-salut', "La page d'accueil et les modules, en alternance avec la hase."],
            ['renard-perplexe', "Ses questions, en alternance avec la hase."],
            ['renard-oups', "Ses ratés, en alternance avec la hase."],
            ['renard-surprise', "Les « Observe ! », en alternance."],
            ['renard-eureka', "Quand c'est lui qui comprend le premier."],
            ['renard-fier', "Défi réussi, badge gagné."],
        ],
        'attach': True,
        'prompt': 'Same conversation, same style and same layout as the previous images.\n\n' + sheet(FOX, 'THE FOX', [
            "waving hello with his right paw raised high, a big cheerful grin",
            "puzzled: head tilted, eyes looking up, one paw scratching his head between the ears, mouth twisted to one side, as if thinking \"hmm, that's weird...\"",
            "\"oops\": an embarrassed grin showing his teeth, one paw rubbing the back of his head, ears slightly down, laughing at his own mistake",
            "surprised and amazed: eyes wide open, mouth open in a round \"whoa!\", ears straight up, leaning back a little",
            "the eureka moment: eyes shining, a huge grin, one index finger pointing up as he just understood something",
            "proud of himself: chest out, chin up, a big satisfied smile, a thumbs-up with each paw",
        ]),
        'check': "Même renard que les bustes actuels : sweat bleu roi, cordons blancs, bretelles jaunes, bout des oreilles noir. "
                 "Même taille que sur les planches de la hase. Les deux séries (hase et renard) se répondent pose par pose.",
    },
    {
        'id': 'D', 'who': 'renard', 'title': 'Le renard · au labo',
        'files': ['renard-plaque', 'renard-carte', 'renard-ordi', 'renard-multimetre', 'renard-chrono', 'renard-pile'],
        'uses': [
            ['renard-plaque', "Les montages sur plaque d'essai (modules 2 à 5)."],
            ['renard-carte', "Module 6 : la carte microcontrôleur, le GPIO."],
            ['renard-ordi', "Module 6 : écrire et téléverser le Blink."],
            ['renard-multimetre', "Les mesures, en alternance avec la hase."],
            ['renard-chrono', "Module 4 : chronométrer la charge du condensateur."],
            ['renard-pile', "Module 1 : la pile, le circuit fermé."],
        ],
        'attach': True,
        'prompt': 'Same conversation, same style and same layout as the previous images.\n\n' + sheet(FOX, 'THE FOX', [
            "holding up proudly " + OBJ['breadboard'] + ", a big proud smile",
            "holding " + OBJ['board'] + " between his paws, looking at it with fascination",
            "typing on a small open laptop seen from behind the screen (we only see the back of the lid, no logo), the soft light of the screen on his face, focused and smiling",
            "holding " + OBJ['multi'] + ", one probe in each paw, frowning slightly in concentration",
            "holding a round silver stopwatch in one paw, his thumb on the button, watching it intently",
            "holding a plain cylindrical battery (no writing) in one paw and " + OBJ['led'] + " in the other, looking at them with curiosity",
        ]),
        'check': "Carte et pile sans aucune inscription. Ordinateur vu de dos, sans logo. Objets bien tenus. Même échelle que les autres planches.",
    },
    {
        'id': 'E', 'who': 'duo', 'title': 'Le duo · à l\'atelier',
        'files': ['duo-atelier'],
        'uses': [['duo-atelier', "La page d'accueil (à la place ou à côté du duo qui marche) et la page « Plan du parcours »."]],
        'attach': True,
        'prompt': '\n\n'.join([
            "Same conversation, same characters and same style as the previous images (use the attached reference sheet if needed).",
            FOX, HARE,
            "Create ONE illustration in landscape 3:2 format (1536x1024 pixels): the fox and the hare, seen from the waist up, side by side behind a light wooden workbench, building a small circuit together. On the table: " + OBJ['breadboard'] + ", a battery holder with two batteries (no writing), a few loose resistors with coloured stripes and a pair of small pliers. The hare, on the left, plugs a wire into the breadboard with great care; the fox, on the right, watches the LED with wonder. Both look happy and focused. Nothing else around them.",
            BG, STYLE]),
        'check': "Mêmes têtes que sur les bustes. Les mains ne fusionnent pas avec les fils. Aucun texte sur la pile. Fond transparent ou blanc uni.",
    },
    {
        'id': 'F', 'who': 'duo', 'title': 'Le duo · ça ne marche pas…',
        'files': ['duo-rate'],
        'uses': [['duo-rate', "Les encadrés de dépannage et les défis : ils se trompent aussi, et cherchent ensemble pourquoi."]],
        'attach': False,
        'prompt': '\n\n'.join([
            "Same conversation, same characters and same style.",
            "Create ONE illustration in landscape 3:2 format (1536x1024 pixels): the fox and the hare, seen from the waist up, side by side behind the same wooden workbench, puzzled in a funny way in front of " + OBJ['breadboard'].replace(' and one glowing red LED plugged in', ' and one red LED that stays OFF (not glowing)') + ". The hare, on the left, holds a wire in one paw and scratches her head with the other, one ear bent; the fox, on the right, leans close to the breadboard with a magnifying glass, one eyebrow raised. They are not sad: curious and determined to find the mistake together.",
            BG, STYLE]),
        'check': "La LED bien éteinte. Ils ont l'air curieux, pas tristes. Mêmes têtes que sur les bustes, oreilles entières.",
    },
    {
        'id': 'G', 'who': 'duo', 'title': 'Le duo · tope là !',
        'files': ['duo-tope'],
        'uses': [['duo-tope', "En tête des six pages « Bilan », à la place des deux bustes « bravo » côte à côte."]],
        'attach': False,
        'prompt': '\n\n'.join([
            "Same conversation, same characters and same style.",
            "Create ONE illustration in landscape 3:2 format (1536x1024 pixels): the fox and the hare, full body, jumping and giving each other a joyful high five in the middle of the image, the fox on the left and the hare on the right, both laughing, the hare's long ears flying. Same clothes as on part 1 of the reference sheet (the fox: blue hoodie, navy jeans, white sneakers, yellow backpack; the hare: mint-green T-shirt, denim shorts, red sneakers, yellow cross-body bag). A few small stars around their paws.",
            BG, STYLE]),
        'check': "Corps entiers, pieds non coupés. Les deux oreilles de la hase entières. Les vêtements de la planche 1.",
    },
    {
        'id': 'H', 'who': 'duo', 'title': 'Le duo · la LED clignote !',
        'files': ['duo-blink'],
        'uses': [['duo-blink', "La fin du parcours : fiches Blink Arduino et Blink Pico, bilan du module 6 et page d'accueil (« voilà où tu vas arriver »)."]],
        'attach': False,
        'prompt': '\n\n'.join([
            "Same conversation, same characters and same style.",
            "Create ONE illustration in landscape 3:2 format (1536x1024 pixels): the final moment of the course. The fox and the hare, seen from the waist up, lean over a table and look in amazement at " + OBJ['board'] + ", plugged into a small laptop by a USB cable; a red LED on a breadboard next to it is glowing brightly, with a few small light rays to show that it blinks. The hare, on the left, has both paws raised in joy; the fox, on the right, points at the LED with an amazed smile. The laptop is seen from behind (no logo, no screen visible).",
            BG, STYLE]),
        'check': "La LED bien visible et allumée. Pas de texte, pas de logo sur la carte ni sur l'ordinateur. Oreilles entières.",
    },
]

FIXES = [
    ["Si la hase devient une lapine", "Great, keep everything but make this change: the hare is a real hare, not a rabbit: longer upright ears with dark brown tips (both ears always complete), speckled brown-grey fur, a clearly visible white blaze from the forehead to the muzzle, NO eyelashes, a slightly longer muzzle, exactly like part 1 of the reference sheet."],
    ["Si une oreille est coupée par le bord", "Great, keep everything exactly the same, but make each bust a little smaller in its cell so that both ears are complete with a clear empty margin above them."],
    ["Si le style dérive (3D, trop réaliste)", "Keep the exact drawing style of part 2 of the reference sheet: flat 2D cel shading, clean ink outlines, no 3D rendering, no realistic fur texture."],
    ["Si le fond n'est ni transparent ni blanc", "Same image, but on a flat uniform pure white background, with no shadow, no floor and no gradient."],
]

data = {
    'claudeUrl': 'https://claude.ai/code/project/chan_01MBkC2rdPxTkXLsggrQuEq2?thread=cmsg_01MBkC2rdPxTkXLsggrQuEq2Rnv88U8rFbsgEqFxcpYCbw',
    'cards': CARDS, 'fixes': FIXES,
    'state': {'chat': '', 'done': {}, 'notes': {}, 'open': 'A'},
}

T = open(sys.argv[0].replace('make_page.py', 'template.html'), encoding='utf-8').read()
out = (T.replace('__REF__', REF).replace('__DUO__', DUO)
       .replace('__DATA__', json.dumps(data, ensure_ascii=False).replace('<', '\\u003c')))
sys.stdout.write(out)
