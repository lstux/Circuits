#!/usr/bin/env python3
"""Page « Poses des mascottes » (artifact) : prompts ChatGPT pour les nouvelles poses du renard et de la hase de Circuits.
python3 make_page.py ref-circuits.jpg duo.webp > index.html                 # le duo kids (celui d'origine)
python3 make_page.py ref-friends.jpg friends-duo.webp friends > index.html  # Gab et Andrea ados (Slovingo-sk-fr-friends)
python3 make_page.py ref-sk-fr.jpg sk-fr-duo.webp sk-fr > index.html        # Gab et Andrea adultes (Slovingo-sk-fr)

Les trois jeux ont les mêmes cartes (A à S) : seuls changent la description des personnages, leur caractère
(repris des documents Concept des cours Slovingo), quelques poses et le public visé.
Les planches de référence ref-friends.jpg et ref-sk-fr.jpg sont faites par refs_jeux.py.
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

GAG = ("The tone is a gentle slapstick gag for children: a tiny comic puff of grey smoke, never fire, never flames, never sparks "
       "flying at the characters, nobody is hurt, nobody is scared. Think of a classic cartoon where the hero ends up with frizzy fur "
       "and a sheepish grin. ")
SCENE = "Create ONE illustration in landscape 3:2 format (1536x1024 pixels), the characters seen from the waist up, with nothing else around them. "


def gag(texte, seul=False):
    persos = [FOX] if seul else [FOX, HARE.replace('never cut by the edge of a cell', 'never cut by the edge of the image')]
    return '\n\n'.join(["Same characters and same style as the reference sheet (if this is a new conversation, the reference sheet is attached)."]
                         + persos + [SCENE + texte, GAG, BG, STYLE])


GAGS = [
    {
        'id': 'I', 'who': 'renard', 'title': 'Gag · l\'ampoule en 9 V',
        'section': 'Les gags du renard et de la hase',
        'sectionNote': "Dans l'histoire, le renard grille parfois quelque chose (jamais le lecteur : les simulateurs coupent toujours). "
                       "Ces scènes s'affichent dans la bulle du renard, au moment où il fait la bêtise. Même conversation que les poses, ou une nouvelle avec la référence jointe. I à N : les fiches. O à S : le bac à sable.",
        'files': ['gag-ampoule'],
        'uses': [['gag-ampoule', "Fiche 1.2 (Tension et courant) : il essaie la pile de 9 V sur l'ampoule de 3,5 V."]],
        'attach': True,
        'prompt': gag("The fox alone. He holds up a small flashlight bulb in its screw socket connected by two crocodile-clip wires to a square 9-volt battery (no writing). "
                      "The bulb is dark and blackened inside, its thin filament visibly broken, a tiny curl of grey smoke rising from it. The fox's face fur is a "
                      "little frizzy, his eyes are squeezed into a sheepish wince and he shows an embarrassed toothy grin, ears slightly down.", seul=True),
        'check': "Une petite ampoule de lampe de poche (pas une grosse ampoule de maison). Pile carrée sans inscription. Fumée minuscule, pas de feu. Il a l'air penaud, pas blessé.",
    },
    {
        'id': 'J', 'who': 'duo', 'title': 'Gag · le fusible du multimètre',
        'files': ['gag-fusible'],
        'uses': [['gag-fusible', "Fiche 1.3 (Le multimètre) : il met le sélecteur sur A avec les pointes sur la pile, le fusible grille, la hase en rachète un."]],
        'attach': False,
        'prompt': gag("The fox, on the left, holds " + OBJ['multi'].replace('blank grey screen (no digits)', 'dark blank screen') + ", with a tiny puff of grey smoke "
                      "coming out of the back of the multimeter; his ears are down and he grins with embarrassment. The hare, on the right, holds out to him a tiny "
                      "glass tube fuse between two fingers with one paw, and an open little coin purse in the other, with a fond, slightly exasperated smile, "
                      "one eyebrow raised, as if saying \"again?\"."),
        'check': "Le multimètre sans marque ni chiffres. Le petit fusible (tube de verre) visible dans la patte de la hase. Elle est amusée, pas fâchée. Oreilles de la hase entières, pas de cils.",
    },
    {
        'id': 'K', 'who': 'duo', 'title': 'Gag · la LED sans résistance',
        'files': ['gag-led'],
        'uses': [['gag-led', "Fiche 2.3 (LED et résistance) : il branche la LED sans résistance, *pop*, elle sent le caramel brûlé."]],
        'attach': False,
        'prompt': gag("The fox, on the left, holds a red LED directly against the two terminals of a flat 4.5-volt battery (no writing), with no resistor. "
                      "A small comic \"pop\" puff of grey smoke bursts from the LED, which is now dark and slightly blackened. The fox's whiskers and the fur "
                      "on top of his head stick up, his eyes are wide in surprise. The hare, on the right, pinches her nose with one paw because of the burnt "
                      "smell and holds up a resistor with coloured stripes in the other paw, as if saying \"you forgot this!\"."),
        'check': "Pas de résistance entre la LED et la pile côté renard, une résistance à rayures dans la patte de la hase. Pas de texte, pas d'onomatopée écrite.",
    },
    {
        'id': 'L', 'who': 'renard', 'title': 'Gag · le transistor brûlant',
        'files': ['gag-transistor'],
        'uses': [['gag-transistor', "Fiche 5.1 (Le transistor) : il relie la base au + avec un fil direct, le transistor devient brûlant."]],
        'attach': False,
        'prompt': gag("The fox alone. He holds a tiny black half-cylinder transistor with three thin metal legs at arm's length between two fingertips, "
                      "blowing on it with puffed cheeks because it is too hot; three little wavy heat lines and a thin wisp of steam rise from it. "
                      "His other paw shakes in the air as if he just burnt his fingertips a little. Comic expression, one eye closed.", seul=True),
        'check': "Le transistor : petit demi-cylindre noir à trois pattes, sans inscription. Lignes de chaleur discrètes, pas de feu.",
    },
    {
        'id': 'M', 'who': 'duo', 'title': 'Gag · la Pico en 5 V',
        'files': ['gag-pico'],
        'uses': [['gag-pico', "Fiche 6.1 (Les niveaux logiques) : il envoie 5 V sur une broche de Pico, petit nuage de fumée."]],
        'attach': False,
        'prompt': gag("The fox, on the left, holds " + OBJ['board'].replace('one tiny glowing LED', 'its tiny LED switched off') + ", with a small grey cloud of "
                      "smoke above it; a red wire still dangles from one of its pins. He looks at the board with a guilty, apologetic grin. The hare, on the "
                      "right, has both paws on her cheeks and her mouth open in a round \"oh no!\", both long ears straight up."),
        'check': "La carte sans inscription ni logo. Petit nuage, pas de flammes. La hase surprise, pas en colère. Oreilles entières.",
    },
    {
        'id': 'N', 'who': 'renard', 'title': 'Gag · le record de composants grillés',
        'files': ['gag-record'],
        'uses': [['gag-record', "Fiche 6.3 (La résistance reste indispensable) : la LED et la broche grillent d'un coup, « record battu »."]],
        'attach': False,
        'prompt': gag("The fox alone, his face fur frizzy and a little smudged with grey soot, a few hairs sticking up on his head. He proudly but sheepishly "
                      "holds up a small gold trophy cup in one paw (no writing) and, in the other, a blackened red LED with a tiny wisp of smoke. He grins, "
                      "showing his teeth, as if he just won the prize for the most burnt components.", seul=True),
        'check': "Coupe sans inscription. Suie légère et drôle, pas de brûlure. Le renard rit de lui-même.",
    },
]

BUSTE = ("Create ONE bust portrait in square format (1024x1024 pixels): head and chest, cut at mid-chest with a soft rounded bottom edge, "
         "exactly the framing, proportions and line width of the busts in part 2 of the reference sheet, the character turned slightly towards "
         "the RIGHT (three-quarter view), with a clear empty margin all around (ears complete). ")


def buste(qui, texte):
    perso = FOX if qui == 'renard' else HARE.replace('never cut by the edge of a cell', 'never cut by the edge of the image')
    return '\n\n'.join(["Same characters and same style as the reference sheet (if this is a new conversation, the reference sheet is attached).",
                         perso, BUSTE + texte, GAG, BG, STYLE])


BAC = "Bac à sable (le simulateur libre) : "
GAGS += [
    {'id': 'O', 'who': 'renard', 'title': 'Gag · le renard plein de suie', 'files': ['renard-suie'],
     'uses': [['renard-suie', BAC + "après une bêtise qui fait de la fumée. Servira aussi ailleurs quand il grille quelque chose."]], 'attach': False,
     'prompt': buste('renard', "THE FOX: his face and ears are covered in black soot after a small comic puff, his fur frizzy and sticking up, a little puff of "
                     "grey smoke rising from the top of his head. He blinks with a sheepish, embarrassed grin: he knows he made a mistake but finds it funny."),
     'check': "Suie comique, pas de brûlure. Sweat bleu visible. Différent du gag N : pas de coupe, juste la tête noircie."},
    {'id': 'P', 'who': 'hase', 'title': 'Gag · la hase chasse la fumée', 'files': ['hase-fumee'],
     'uses': [['hase-fumee', BAC + "quand un composant fume."]], 'attach': False,
     'prompt': buste('hase', "THE HARE: she waves one paw in front of her face to chase away a small cloud of grey smoke, coughing lightly, eyes half closed, "
                     "with an amused \"oh no, again\" expression. Her safety glasses are pushed up on her forehead, between her ears."),
     'check': "Lunettes de protection sur le front. Elle s'amuse, elle ne gronde pas. Oreilles entières, pas de cils."},
    {'id': 'Q', 'who': 'renard', 'title': 'Gag · la pile brûlante', 'files': ['renard-doigts'],
     'uses': [['renard-doigts', BAC + "le court-circuit de la pile."]], 'attach': False,
     'prompt': buste('renard', "THE FOX: he has just touched a battery that got hot: he blows on his fingertips with puffed cheeks, eyes squeezed, while his other "
                     "paw holds a cylindrical AA battery (no writing) with small comic wavy heat lines. Funny, not painful."),
     'check': "Une pile (pas un transistor : c'est la différence avec le gag L). Pile sans inscription."},
    {'id': 'R', 'who': 'hase', 'title': 'Gag · la hase répare tout', 'files': ['hase-tournevis'],
     'uses': [['hase-tournevis', BAC + "le bouton « Réparer » et le message « Tout est réparé »."]], 'attach': False,
     'prompt': buste('hase', "THE HARE: she holds a small screwdriver up proudly like a magic wand, with a confident wink and a little sparkle at its tip, "
                     "as if saying \"fixed!\"."),
     'check': "Le tournevis bien lisible. Un clin d'œil, pas de cils. Oreilles entières."},
    {'id': 'S', 'who': 'duo', 'title': 'Gag · le condensateur qui fait pop', 'files': ['duo-pop'],
     'uses': [['duo-pop', BAC + "le condensateur branché à l'envers, avec le rappel des lunettes."]], 'attach': False,
     'prompt': gag("Both characters behind a wooden workbench with a small white breadboard. A small blue electrolytic capacitor has just popped open "
                   "with a comic \"pop\" cloud and a few confetti-like bits flying. The fox, on the left, jumps back in surprise, ears straight up. "
                   "The hare, on the right, wears safety glasses, raises an eyebrow and points at her glasses as if saying \"that's why we wear these\"."),
     'check': "Les lunettes de la hase bien visibles. Confettis, pas d'éclats dangereux. Pas de texte."},
]

CARDS = CARDS + GAGS

FIXES = [
    ["Si la hase devient une lapine", "Great, keep everything but make this change: the hare is a real hare, not a rabbit: longer upright ears with dark brown tips (both ears always complete), speckled brown-grey fur, a clearly visible white blaze from the forehead to the muzzle, NO eyelashes, a slightly longer muzzle, exactly like part 1 of the reference sheet."],
    ["Si une oreille est coupée par le bord", "Great, keep everything exactly the same, but make each bust a little smaller in its cell so that both ears are complete with a clear empty margin above them."],
    ["Si le style dérive (3D, trop réaliste)", "Keep the exact drawing style of part 2 of the reference sheet: flat 2D cel shading, clean ink outlines, no 3D rendering, no realistic fur texture."],
    ["Si un gag fait peur (feu, flammes, étincelles)", "Same image, but make it gentler and funnier: only a tiny cartoon puff of grey smoke, no fire, no flames, no sparks, and a sheepish grin instead of fear."],
    ["Si le fond n'est ni transparent ni blanc", "Same image, but on a flat uniform pure white background, with no shadow, no floor and no gradient."],
]

# ======================= Les autres jeux de personnages =======================
JEU = sys.argv[3] if len(sys.argv) > 3 else 'kids'

JEUX = {
    'friends': {
        'fox': ("THE FOX: Gab, a 15-year-old red fox teenage boy, taller and slimmer than a child, a teenager's face with a slightly longer muzzle, "
                "bright orange fur, black ear tips, white muzzle and chest, lively brown eyes, a royal-blue hoodie with white drawstrings, the yellow "
                "straps of his backpack on his shoulders."),
        'hare': ("THE HARE: Andrea, a 16-year-old hare teenage girl, a real hare and not a rabbit: speckled grey-brown fur, a thin light blaze from the "
                 "forehead to the muzzle, a slightly angular face, a calm and slightly ironic look with half-lidded eyes, very long upright ears with "
                 "pink insides and black tips (BOTH ears always complete and fully visible, never cut by the edge of a cell), a mint-green T-shirt "
                 "and the yellow strap of her cross-body bag across her chest."),
        'perso_renard': ("HIS PERSONALITY (show it in his expressions): talkative, ironic but tender, never cynical. His humour is a raised eyebrow "
                         "and a lopsided grin; when something goes wrong, his face says \"well... of course that was going to happen\". "
                         "He keeps a lot of childlike enthusiasm."),
        'perso_hase': ("HER PERSONALITY (show it in her expressions): organised and pragmatic, with a dry, sarcastic humour and an affectionate "
                       "exasperation towards the fox, who talks too much. She rarely laughs out loud: rather a knowing smirk, one eyebrow up, "
                       "as if saying \"yes, it's absurd. So, what do we do now?\"."),
        'public': 'for teenagers aged 12 to 16',
        'poses': {
            "waving hello with her right paw raised high, a big warm smile, ears up, ready for an adventure":
                "a small casual wave of her right paw at shoulder height, a calm half-smile, one eyebrow slightly raised, ready to go",
            "proud of herself: chin up, eyes half closed with satisfaction, both fists on her hips (only the elbows show at the bottom), a big confident smile":
                "proud of herself in her own way: arms crossed, chin up, a satisfied little smirk, as if saying \"told you so\"",
            "waving hello with his right paw raised high, a big cheerful grin":
                "waving hello with his right paw raised high, a big chatty grin, mouth open as if already telling a long story",
            "proud of himself: chest out, chin up, a big satisfied smile, a thumbs-up with each paw":
                "proud of himself: a cocky lopsided grin, one eyebrow up, finger guns pointing towards the right",
        },
        'titre': 'Poses de Gab et Andrea (ados)',
        'h1': 'Nouvelles poses de Gab et Andrea, version ados',
        'intro': ("Les mêmes images que pour le duo des petits, mais avec Gab et Andrea de Slovingo friends : 15 et 16 ans, lui bavard et ironique "
                  "mais tendre, elle pragmatique et pince-sans-rire. Une seule conversation ChatGPT, dans l'ordre A → S. Coche chaque image faite : "
                  "la page s'en souvient, et je la relis pour savoir où tu en es."),
        'refdesc': "Partie 1 : la planche des héros de Slovingo friends. Partie 2 : les huit bustes de Gab et Andrea déjà dans le cours.",
    },
    'sk-fr': {
        'fox': ("THE FOX: Gab, an adult red fox man in his thirties, tall, bright orange fur, black ear tips, cream-white muzzle and chest, blue eyes, "
                "a royal-blue zip-up hoodie open over a white T-shirt, the yellow straps of his backpack on his shoulders."),
        'hare': ("THE HARE: Andrea, an adult hare woman in her thirties, a real hare and not a rabbit: speckled brown fur, a clearly visible light blaze "
                 "from the forehead to the muzzle, warm brown eyes, very long upright ears with pink insides and dark brown tips (BOTH ears always "
                 "complete and fully visible, never cut by the edge of a cell), a green T-shirt and the yellow strap of her cross-body bag across "
                 "her chest, a confident look."),
        'perso_renard': ("HIS PERSONALITY (show it in his expressions): the fun uncle who learns at the same time as his young nephews. Enthusiastic, "
                         "a bit clumsy, never embarrassed for long: he laughs at his own mistakes and tries again."),
        'perso_hase': ("HER PERSONALITY (show it in her expressions): she knows a lot and likes to look as if she knows everything, with a confident, "
                       "slightly know-it-all smile; when she has forgotten something, she pretends she hasn't. Warm and funny."),
        'public': 'for families, adults and children together',
        'poses': {
            "proud of herself: chin up, eyes half closed with satisfaction, both fists on her hips (only the elbows show at the bottom), a big confident smile":
                "proud of herself: chin up, one index finger raised like a teacher who knew it all along, a big confident smile",
            "\"oops\": an embarrassed little grin showing her teeth, one paw on the back of her head, cheeks a little pink, a small failure that makes her laugh":
                "\"oops\": she has clearly forgotten something but pretends she hasn't: a stiff innocent smile, eyes looking to the side, one paw tucking a strand of fur",
        },
        'titre': 'Poses de Gab et Andrea (grands)',
        'h1': 'Nouvelles poses de Gab et Andrea, version grands',
        'intro': ("Les mêmes images que pour le duo des petits, mais avec Gab et Andrea adultes de Slovingo sk-fr : lui, l'oncle qui découvre en même "
                  "temps que ses neveux, elle, qui croit tout savoir. Une seule conversation ChatGPT, dans l'ordre A → S. Coche chaque image faite : "
                  "la page s'en souvient, et je la relis pour savoir où tu en es."),
        'refdesc': "Partie 1 : la planche des personnages de Slovingo sk-fr (Gab et Andrea). Partie 2 : leurs huit bustes déjà dans le cours.",
    },
}

KIDS = {
    'titre': 'Circuits · poses des mascottes',
    'h1': 'Nouvelles poses du renard et de la hase',
    'intro': ("Huit images à faire avec ChatGPT, dans une seule conversation, dans l'ordre A → H : quatre planches de six bustes (deux pour la hase, "
              "deux pour le renard) et quatre scènes du duo. Le renard et la hase apprennent ensemble, comme le lecteur : ils essaient, se "
              "trompent, comprennent et réussissent. Coche chaque image faite : la page s'en souvient, et je la relis pour savoir où tu en es."),
    'refdesc': "Partie 1 : la planche des héros de Slovingo kids. Partie 2 : les huit bustes déjà sur le site.",
}


def adapter(c, j):
    """Une carte du duo kids → la même carte pour le jeu j."""
    c = dict(c)
    t = c['prompt']
    hare_img = HARE.replace('never cut by the edge of a cell', 'never cut by the edge of the image')
    t = t.replace(hare_img, j['hare'].replace('never cut by the edge of a cell', 'never cut by the edge of the image'))
    t = t.replace(HARE, j['hare']).replace(FOX, j['fox'])
    for vieux, neuf in j['poses'].items():
        t = t.replace(vieux, neuf)
    t = t.replace('for children aged 8 and up', j['public'])
    perso = {'renard': [j['perso_renard']], 'hase': [j['perso_hase']]}.get(c['who'], [j['perso_renard'], j['perso_hase']])
    t = t.replace(BG, '\n\n'.join(perso + [BG]), 1)
    c['prompt'] = t
    c['check'] = c['check'] + " Le caractère se voit sur le visage (voir le paragraphe PERSONALITY du prompt)."
    if c['id'] == 'A':
        c['sectionNote'] = c.get('sectionNote', '')
    return c


if JEU == 'kids':
    TXT = KIDS
    state = {'chat': '', 'done': {k: True for k in 'ABCDEFGH'}, 'notes': {}, 'open': 'I'}
    fil = 'cmsg_01MBkC2rdPxTkXLsggrQuEq2Rnv88U8rFbsgEqFxcpYCbw'
else:
    J = JEUX[JEU]
    TXT = J
    CARDS = [adapter(c, J) for c in CARDS]
    for c in CARDS:
        c['uses'] = [[('%s/%s' % (JEU, u[0])), u[1]] for u in c['uses']]
    state = {'chat': '', 'done': {}, 'notes': {}, 'open': 'A'}
    fil = 'cmsg_01MBkC2rdPxTkXLsggrQuEq2MzcBzPbUVALUTpaHvGh2ZH'

REF_NOM = sys.argv[1].split('/')[-1]
data = {
    'claudeUrl': 'https://claude.ai/code/project/chan_01MBkC2rdPxTkXLsggrQuEq2?thread=' + fil,
    'refName': REF_NOM,
    'refUrl': 'https://raw.githubusercontent.com/lstux/Circuits/main/outils/mascottes/' + REF_NOM,
    'refDesc': TXT['refdesc'],
    'cards': CARDS, 'fixes': FIXES,
    'state': state,
}

T = open(sys.argv[0].replace('make_page.py', 'template.html'), encoding='utf-8').read()
T = T.replace('__TITRE__', TXT['titre']).replace('__H1__', TXT['h1']).replace('__INTRO__', TXT['intro'])
out = (T.replace('__REF__', REF).replace('__DUO__', DUO)
       .replace('__DATA__', json.dumps(data, ensure_ascii=False).replace('<', '\\u003c')))
sys.stdout.write(out)
