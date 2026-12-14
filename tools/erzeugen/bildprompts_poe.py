# Erzeugt die Bild-Prompts für den Poe-Band (Goldkäfer gk, Entwendeter Brief br, Maelström ms).
# Aufruf: python3 tools/erzeugen/bildprompts_poe.py > ../../entwuerfe/bildprompts-poe.md
# Stil wie bildstil-v0.2 (kolorierter Holzstich), angepasst auf Poes Zeit (1840er Jahre).
STIL = ("19th-century wood engraving illustration in the style of 1840s to 1870s book illustrations, "
        "delicately hand-colored: fine black engraved linework with parallel hatching and cross-hatching remains dominant, soft transparent watercolor "
        "washes in a muted period palette (sea blues, grey-greens, ochre, faded brick red), warm aged-paper tone in the highlights, period-accurate 1840s "
        "clothing and objects. Mobile game scene: vertical portrait format 9:16, full-bleed: the illustration fills the entire frame from edge to edge, "
        "no paper margin, no vignette. One clear main subject with a strong readable silhouette, large simple shapes, little fine detail.")
STIL_REF = STIL.split(' Mobile game scene')[0] + " Character reference: a single figure, full body, standing, front view, plain light paper background, no scenery."
NEG = ("text, letters, numbers, signatures, monograms, initials in the corners, watermarks, logos, frames, borders, paper margin, white edges, "
       "vignette, oval cut-out, speech bubbles, modern objects, photorealism, 3D render, anime, cartoon style, neon or saturated colors, blood, wounds, "
       "violence, fighting, weapons in use, horror, skeletons, bones, deformed hands, extra fingers, distorted faces, cluttered composition")
WUERDE = "caricature, exaggerated or stereotyped facial features, minstrel imagery, servile posture"
# Figuren: Buchdetails + Ergänzungen (†, im Dokument benannt)
FIG = {
 'legrand': "a slim gentleman of about 30, pale face, deep-set bright eyes, dark hair, clean-shaven, faded but well-cut dark frock coat, waistcoat, white shirt with loose neckcloth",
 'freund': "his friend from the city, about 35, medium build, brown hair and short side whiskers, calm sensible face, grey-brown travelling coat over a waistcoat",
 'jupiter': ("an elderly African-American man of about 60, tall and sturdy, short grey hair, kind, attentive and dignified expression, realistic and "
             "respectful portrayal, simple clean linen shirt, dark trousers held by suspenders"),
 'hund': "a large black Newfoundland dog",
 'dupin': "a slender Parisian gentleman of about 35, dark hair, clean-shaven, thoughtful calm face, dark frock coat and waistcoat, holding a curved meerschaum pipe",
 'erzaehler_br': "his companion, about 35, fair hair, neat moustache, attentive face, dark-blue frock coat",
 'praefekt': "the Paris police prefect, about 50, stout, round clean-shaven face, bushy grey side whiskers, black official frock coat, top hat in hand",
 'minister': "an elegant French minister of about 40, refined features, dark curly hair, languid bored posture, fine dark-green frock coat",
 'fischer': ("a Norwegian fisherman who looks very old although he is not, snow-white hair, weathered face, thin and trembling but upright, "
             "dark woollen fisherman's jacket and trousers"),
 'reisender': "a young traveller of about 25, dark hair, 1840s travelling clothes with a long coat and a cap",
}
REF = {k: f'ref_{k}' for k in ('legrand', 'freund', 'jupiter', 'dupin', 'praefekt', 'minister', 'fischer')}
REF_TEXT = {  # Begründung der Referenzfigur (Buch / †)
 'legrand': 'Buch: bleich, tiefliegende leuchtende Augen, verarmter Herr; Alter, Haare, Kleidung †',
 'freund': 'Buch: Überzieher; alles andere †',
 'jupiter': 'Buch: alt, groß und stark, Hosenträger; Aussehen sonst †; würdevoll, keine Karikatur',
 'dupin': 'Buch: Meerschaumpfeife, grüne Brille (nur br_06); Aussehen †',
 'praefekt': 'Buch: Pfeife, Notizbuch; Aussehen †',
 'minister': 'Buch: Dichter und Mathematiker, gähnt, gibt sich gelangweilt; Aussehen †',
 'fischer': 'Buch: wirkt sehr alt, Haar über Nacht weiß, zittert; Kleidung †',
}

def prompt(name, figuren, szene, kamera, licht, komposition, ecken, extra_neg='', motiv='', quelle=''):
    teile = [STIL]
    refs = [REF[f] for f in figuren if f in REF]
    if refs:
        teile.append("Use the uploaded images as references for the characters' faces and clothing.")
    if figuren:
        teile.append('Characters: ' + '; '.join(f'({i}) {FIG[f]}' for i, f in enumerate(figuren, 1)) + '.')
    neg = NEG + (', ' + WUERDE if 'jupiter' in figuren else '') + (', ' + extra_neg if extra_neg else '')
    teile += [f'Scene: {szene}', f'Camera: {kamera}. Lighting: {licht}. Composition: {komposition}.',
              f'All four corners show only {ecken}: no initials, no signatures, no marks.', f'Avoid: {neg}.']
    kopf = f"### {name}.png · Referenzbilder: {', '.join(refs) if refs else 'keine'}" + (f' · {quelle}' if quelle else '')
    return kopf + '\n' + (f'Motiv: {motiv}\n' if motiv else '') + '```\n' + ' '.join(teile) + '\n```\n'

B = {'gk': [], 'br': [], 'ms': []}
def bild(name, *a, **k): B[name[:2]].append(prompt(name, *a, **k))

HUETTE = 'inside a simple wooden hut on a sandy island, rough plank walls, a stone fireplace, a small table with ink and quill, shelves with books and insect boxes, a ship\'s chest in a corner'
# ---------------- Der Goldkäfer ----------------
Q = 'Goldkäfer, Teil 1'
bild('gk_01_die-huette', ['legrand', 'freund', 'jupiter'],
 f'{HUETTE}; a bright fire burns; the pale gentleman talks with enthusiasm and gestures as if describing something small; his friend warms his hands at the fire; the elderly man prepares supper at the hearth with a pan.',
 'medium-wide shot at eye level', 'warm firelight, cold blue dusk in the small window', 'the three men around the fireplace', 'plank wall or floor', quelle=Q)
bild('gk_01b_der-goldkaefer', [],
 'close-up of a beetle lying on a piece of linen: brilliant gold-coloured, about the size of a walnut, with two small jet-black round spots near one end of its back and a single larger black spot at the other end; glossy hard wing cases like polished gold.',
 'macro close-up from above at a slight angle', 'warm candlelight, golden reflections', 'the beetle large in the centre', 'linen and dark table wood', 'people, hands', motiv='Der Goldkäfer (Auflösung L1).', quelle=Q)
bild('gk_02_die-zeichnung', ['freund', 'hund', 'legrand'],
 f'{HUETTE}; a large black Newfoundland dog has burst in and joyfully puts its front paws on the shoulders of the friend sitting by the fire, who holds a small yellowish scrap of paper in his lowered right hand near the flames; the gentleman sits at the table with quill and ink and looks on.',
 'medium shot', 'warm firelight', 'the dog and the seated friend in the centre, the scrap near the fire', 'plank wall or floor', 'visible drawing on the paper', quelle=Q)
bild('gk_02b_die-kerze', ['legrand'],
 f'{HUETTE}; the pale gentleman sits alone in the far corner of the room on a ship\'s chest, holding a burning candle and turning a small yellowed scrap of parchment, staring at it intently.',
 'medium shot', 'single candle, deep shadows', 'the face and the scrap lit by the candle', 'darkness', 'visible drawing, skull', motiv='Legrand prüft das Blatt (Auflösung L2).', quelle=Q)
bild('gk_03_jupiters-besuch', ['jupiter', 'freund'],
 'a modest room in an 1840s town house in Charleston with a window to a street; the elderly man stands with a worried, earnest face and hands a folded letter to the friend, who looks at him with concern.',
 'medium shot at eye level', 'soft daylight from the window', 'the letter passing between the two men in the centre', 'wall or floor', quelle='Goldkäfer, Teil 1')
bild('gk_03b_der-brief', [],
 'a folded handwritten letter lying open on a wooden desk beside a quill and an inkwell; the handwriting is only suggested by fine grey lines.',
 'close-up from above', 'soft daylight', 'the letter in the centre', 'desk wood', 'readable writing, people', motiv='Legrands Brief (Auflösung L3).', quelle='Goldkäfer, Teil 1')
Q = 'Goldkäfer, Teil 2'
bild('gk_04_sichel-und-spaten', ['freund', 'jupiter'],
 'a small sailing boat drawn up on a sandy beach at a narrow sound; in the boat lie a scythe and two brand-new spades; the friend points at them questioningly, the elderly man answers with an open, puzzled gesture.',
 'medium-wide shot', 'clear afternoon light', 'the tools in the boat in the foreground', 'sand, water or sky', quelle=Q)
bild('gk_04b_das-versprechen', ['legrand', 'freund'],
 f'{HUETTE}; the pale gentleman with deep-set shining eyes holds out his hand to his friend as if giving his word; on the table a glass case with a golden beetle inside.',
 'medium shot', 'afternoon light through the door', 'the hands and the glass case in the centre', 'plank wall', motiv='Das Versprechen (Auflösung L4).', quelle=Q)
bild('gk_05_der-weg', ['legrand', 'jupiter', 'freund', 'hund'],
 'evening in a wild, lonely hill country; three men and a large black dog walk in a line along a path; the elderly man carries a scythe and two spades; the friend carries two dark lanterns; the pale gentleman in front swings a small golden beetle on a string.',
 'wide shot from the side', 'low golden evening sun', 'the line of walkers against the hills', 'sky or rocks', quelle=Q)
bild('gk_05b_der-tulpenbaum', [],
 'on a rocky plateau near a mountain top, overgrown with brambles, a gigantic tulip tree stands among eight or ten smaller oaks and towers over them all, with a wide majestic crown; huge boulders lean against tree trunks, deep ravines around.',
 'wide shot from below', 'last red sunlight on the tree crown', 'the giant tree in the centre', 'sky or rocks', 'people', motiv='Der Tulpenbaum (Auflösung L5).', quelle=Q)
bild('gk_06_der-siebente-ast', ['legrand', 'freund'],
 'view from below into the enormous crown of a tulip tree; high up, far out on a thick branch, a small climbing figure is barely visible in the foliage; at the foot of the tree two men look up tensely.',
 'low-angle shot from the ground', 'last golden light in the crown, dusk below', 'the vast crown with the tiny climber high up', 'leaves or sky', 'falling, skull', quelle=Q)
bild('gk_06b_der-kaefer-am-faden', [],
 'a golden beetle hangs freely on a thin string between dark leaves and branches, glittering like a polished golden ball in the last rays of the setting sun.',
 'close-up', 'warm last sunlight against dark foliage', 'the shining beetle in the centre', 'leaves', 'people, skull', motiv='Der Käfer am Faden (Auflösung L6).', quelle=Q)
bild('gk_07_die-erste-grube', ['legrand', 'jupiter', 'freund', 'hund'],
 'night under the giant tulip tree; two lanterns on the ground light a round pit; three men dig with spades; a large black dog sits at the edge of the pit.',
 'medium-wide shot', 'warm lantern light, deep night shadows', 'the lit pit in the centre', 'darkness or roots', quelle=Q)
bild('gk_07b_links-oder-rechts', ['jupiter', 'legrand'],
 'night, lantern light under the tulip tree; the elderly man holds one hand over his right eye and looks surprised and thoughtful; the pale gentleman laughs with relief and raises his arms.',
 'medium shot', 'warm lantern light', 'the two faces in the centre', 'darkness', motiv='Links oder rechts (Auflösung L7).', quelle=Q)
Q = 'Goldkäfer, Teil 2–3'
bild('gk_08_drei-zoll-nach-westen', ['legrand', 'freund'],
 'night at the foot of the giant tree; the gentleman kneels and drives a wooden peg into the ground a short distance beside an old peg; a measuring tape runs from the trunk; the friend holds a lantern above him.',
 'medium shot, low', 'lantern light', 'the peg, the tape and the hands in the centre', 'ground or darkness', quelle=Q)
bild('gk_08b_die-kiste', [],
 'an open oblong wooden chest bound with riveted iron bands, with iron rings on its sides, sits in a pit, filled to the brim with gold coins, jewels, chains and watches that sparkle in lantern light.',
 'close-up from above at an angle', 'warm lantern light, dazzling golden reflections', 'the open chest filling the frame', 'earth', 'people, bones', motiv='Die Kiste (Auflösung L8).', quelle=Q)
Q = 'Goldkäfer, Teil 3'
bild('gk_09_zweimal-durch-die-nacht', ['jupiter', 'legrand', 'freund'],
 'night, moonlight on a forest path; three men carry a heavy iron-bound chest between them by its rings.',
 'medium-wide shot from the side', 'cold moonlight, one lantern', 'the chest and the three men in the centre', 'trees or sky', quelle=Q)
bild('gk_09b_morgenrot', [],
 'the small wooden hut in a thicket of myrtle at dawn; in front of it three full sacks and an iron-bound chest; the first red light touches the treetops.',
 'wide shot', 'first rosy dawn light', 'the hut with chest and sacks', 'sky or myrtle bushes', 'people', motiv='Das Morgenrot (Auflösung L9).', quelle=Q)
bild('gk_10_das-verzeichnis', ['legrand', 'freund', 'jupiter'],
 f'{HUETTE}; on the table sorted heaps: gold coins, sparkling gemstones, gold chains, old pocket watches, a golden punch bowl; the two gentlemen count and write a list; the elderly man looks on in wonder.',
 'medium-wide shot', 'daylight through the window', 'the treasure on the table in the centre', 'plank wall', 'readable writing', quelle=Q)
bild('gk_10b_die-edelsteine', [],
 'close-up of loose gemstones on dark cloth: clear diamonds, red rubies, green emeralds, blue sapphires and a single shimmering opal.',
 'macro close-up from above', 'soft daylight', 'the gems in the centre', 'dark cloth', 'people', motiv='Die Edelsteine (Auflösung L10).', quelle=Q)
bild('gk_11_das-pergament', ['legrand'],
 f'{HUETTE}; the gentleman holds a small yellowed piece of parchment close to the fire; on it, a faint reddish-brown outline of a skull begins to appear.',
 'medium close-up', 'warm firelight', 'the parchment and the flames in the centre', 'fireplace stone', quelle=Q)
bild('gk_11b_totenkopf-und-zicklein', [],
 'an old oblong piece of parchment: in one corner a small drawn skull, in the diagonally opposite corner a small drawn young goat (kid); between them rows of tiny red marks that only suggest symbols.',
 'flat view from above', 'warm light', 'the parchment filling the frame', 'dark table wood', 'readable letters, readable numbers, people', motiv='Totenkopf und Zicklein (Auflösung L11).', quelle=Q)
Q = 'Goldkäfer, Teil 3–4'
bild('gk_12_die-geheimschrift', ['legrand', 'freund'],
 f'{HUETTE}, at night; by candlelight the gentleman points at a parchment covered with rows of red marks; his friend leans over it puzzled; on the table sheets of paper with tally marks and a tin pan.',
 'medium shot', 'candlelight', 'the parchment and the pointing finger in the centre', 'darkness', 'readable letters, readable numbers', quelle=Q)
bild('gk_12b_der-schluessel', [],
 'a sheet of paper on a table with a neat two-column table drawn in ink, the entries only suggested by fine strokes; beside it a small tin pan and a quill.',
 'flat view from above', 'warm candlelight', 'the sheet in the centre', 'table wood', 'readable letters, readable numbers, people', motiv='Der Schlüssel (Auflösung L12). Die lesbare Tabelle legt das Spiel darüber.', quelle=Q)
Q = 'Goldkäfer, Teil 4'
bild('gk_13_des-teufels-sitz', ['legrand'],
 'the gentleman sits on a narrow ledge on the east side of a tall irregular rock, the ledge shaped like a deep armchair; he looks through a brass telescope over a wooded landscape with one giant tree in the distance.',
 'medium-wide shot from the side', 'clear daylight', 'the seated figure with telescope on the rock', 'sky', quelle=Q)
bild('gk_13b_der-weisse-fleck', [],
 'view through a telescope: a circular image framed by black, showing a round gap in the foliage of a distant giant tree, and in the middle of the gap a small indistinct white spot.',
 'telescope view', 'daylight', 'the white spot in the centre of the circle', 'black telescope frame', 'skull details, people', motiv='Der weiße Fleck (Auflösung L13).', quelle=Q)

# ---------------- Der entwendete Brief ----------------
ZIMMER = 'a small back library room on the third floor of a Paris house in the 1840s, bookshelves, two armchairs, pipe smoke'
Q = 'Der entwendete Brief'
bild('br_01_besuch-im-dunkeln', ['dupin', 'erzaehler_br', 'praefekt'],
 f'{ZIMMER}, almost dark; two men sit smoking in armchairs; in the open door stands the stout prefect, lit from the corridor.',
 'medium-wide shot', 'dim, only light from the corridor and a glowing pipe', 'the prefect in the bright door frame', 'bookshelves or darkness', quelle=Q)
bild('br_01b_zu-durchsichtig', ['praefekt', 'dupin'],
 f'{ZIMMER}, now lamp-lit; the stout prefect roars with laughter, head thrown back; the slender gentleman stays calm in his armchair and smokes his pipe.',
 'medium shot', 'warm lamplight', 'the contrast of the two faces', 'bookshelves', motiv='Zu durchsichtig (Auflösung L1).', quelle=Q)
bild('br_02_der-brief-im-boudoir', ['minister'],
 'a luxurious royal boudoir of the 1840s; on a small table lies a letter, address side up; the elegant minister casually lays a second, similar letter beside it; in the background a noble lady in a silk dress stands rigidly, her face turned away.',
 'medium shot', 'soft daylight through silk curtains', 'the two letters and the minister\'s hand', 'curtains or wall', 'crown, readable writing', quelle=Q)
bild('br_02b_zwei-briefe', [],
 'close-up of two similar folded letters lying side by side on a polished table; a man\'s hand in a dark sleeve reaches for one of them.',
 'close-up from above', 'soft daylight', 'the two letters in the centre', 'table wood', 'readable writing, faces', motiv='Zwei Briefe (Auflösung L2).', quelle=Q)
bild('br_03_die-durchsuchung', ['praefekt'],
 'night in an elegant study; police agents with candles search everything: one pierces a chair cushion with a long thin needle, one inspects a furniture joint with a magnifying glass, books are stacked; on the floor numbered squares are marked in chalk; the stout prefect directs them.',
 'wide shot from above at an angle', 'candlelight', 'the busy search in the centre', 'floor or wall', 'readable numbers', quelle=Q)
bild('br_03b_nichts-gefunden', ['praefekt'],
 'the stout prefect stands helpless in the middle of a thoroughly searched study: rugs rolled up, books stacked, drawers open.',
 'medium shot', 'grey morning light', 'the prefect alone in the centre', 'floor or wall', motiv='Nichts gefunden (Auflösung L3).', quelle=Q)
bild('br_04_fuenfzigtausend-franken', ['praefekt', 'dupin'],
 f'{ZIMMER}; the stout prefect sits at a table with open mouth and signs a cheque with a quill; the slender gentleman waits calmly, pipe in hand.',
 'medium shot', 'warm lamplight', 'the cheque and the quill in the centre', 'bookshelves', 'readable numbers, readable writing', quelle=Q)
bild('br_04b_der-brief', [],
 'a crumpled, soiled letter with a large black wax seal is handed across a table from one hand to another.',
 'close-up', 'warm lamplight', 'the letter in the centre', 'table wood', 'readable writing, faces', motiv='Der Brief (Auflösung L4).', quelle=Q)
bild('br_05_gerade-oder-ungerade', [],
 'an 1840s school yard; a boy of about eight holds out his closed fist to another boy, who looks closely into his face; a few marbles lie on the ground.',
 'medium shot at child height', 'soft daylight', 'the fist and the two faces in the centre', 'ground or wall', 'adults', quelle=Q)
bild('br_05b_die-landkarte', [],
 'an old wall map with coastlines, rivers and many tiny place names suggested by fine strokes; one very large name runs in widely spaced letters across the whole map, also only suggested by large strokes.',
 'flat view', 'even light', 'the map filling the frame', 'map paper', 'readable letters, people', motiv='Die Landkarte (Auflösung L5). Die Namen legt das Spiel darüber.', quelle=Q)
bild('br_06_der-kartenhalter', ['minister', 'dupin'],
 'an elegant study; a large writing desk with letters, papers, a few small musical instruments and books; the minister yawns in an armchair; opposite him sits a visitor wearing green spectacles; above the very low mantelpiece a tattered pasteboard card rack hangs from a dusty blue ribbon on a small brass knob, holding visiting cards and one crumpled letter.',
 'wide shot', 'daylight from tall windows', 'the two men, the card rack clearly visible but unobtrusive', 'wall or floor', 'readable writing', quelle=Q)
bild('br_06b_der-tausch', ['minister', 'dupin'],
 'the minister leans out of an open window and looks down to the street; behind him, the visitor in green spectacles quietly takes the letter out of the card rack above the fireplace.',
 'medium-wide shot', 'daylight', 'the minister at the window and the hand at the card rack', 'wall', 'guns, crowd, readable writing', motiv='Der Tausch (Auflösung L6).', quelle=Q)

# ---------------- Hinab in den Maelström ----------------
Q = 'Hinab in den Maelström'
bild('ms_01_auf-dem-helseggen', ['fischer', 'reisender'],
 'the top of a black cliff high above an ink-black sea on the Norwegian coast; the white-haired fisherman lies casually at the very edge, leaning on his elbows; the young traveller clings to the grass further back; far out, islands in white surf.',
 'wide shot from behind the two men', 'grey northern daylight, wind', 'the figures on the cliff edge, the sea below', 'sky or rock', 'falling', quelle=Q)
bild('ms_01b_die-inseln', [],
 'wide view over the sea between the coast and several dark rocky islands; the water is choppy and agitated in short slaps in all directions; far out a small brig with reefed sail plunges in the waves.',
 'high aerial view', 'grey light', 'the agitated sea and the islands', 'sky or sea', 'people', motiv='Die Inseln (Auflösung L1).', quelle=Q)
bild('ms_02_der-strudel-erwacht', [],
 'seen from high above: a gigantic circular whirlpool in a black sea, more than a mile across, rimmed by a broad belt of white foam; its inner wall is smooth, glossy and black, sloping at about 45 degrees.',
 'high aerial view', 'dramatic grey light', 'the whirlpool filling the centre', 'sea or foam', 'people, ships', quelle=Q)
bild('ms_02b_moskoestroem', ['fischer', 'reisender'],
 'the white-haired fisherman sits calmly in the shelter of a rocky ledge on the cliff top; the young traveller sits beside him; both look out at the raging water.',
 'medium shot', 'grey light', 'the two men in the centre', 'rock or sky', quelle=Q)
bild('ms_03_drei-brueder', [],
 'a small two-masted fishing smack glides over calm, smooth water between dark rocky islets; three men on board, seen from a distance.',
 'wide shot', 'clear calm light', 'the smack in the centre', 'sea or sky', quelle=Q)
bild('ms_03b_bei-den-fischplaetzen', [],
 'the small smack lies at anchor beside a rocky islet; its deck is full of shining fish; evening light.',
 'medium-wide shot', 'warm evening light', 'the smack with its catch', 'sea or rocks', 'people', motiv='Bei den Fischplätzen (Auflösung L3).', quelle=Q)
bild('ms_04_der-zehnte-juli', [],
 'a single huge copper-coloured cloud rises fast over the horizon of a dark sea; beneath it the small two-masted smack still under sail.',
 'wide shot', 'eerie copper light', 'the cloud above the tiny boat', 'sea or sky', 'people in danger', quelle=Q)
bild('ms_04b_die-uhr', [],
 'an old silver pocket watch lying on a wet palm in bright moonlight, the hands pointing at seven o\'clock.',
 'close-up', 'bright white moonlight', 'the watch face in the centre', 'dark water', 'faces, readable numbers other than a simple dial', motiv='Die Uhr (Auflösung L4).', quelle=Q)
bild('ms_05_im-schaumguertel', [],
 'a small mastless boat races, tilted, along a belt of white foam at the rim of a gigantic whirlpool; above it towers a black wall of ocean; a round patch of clear sky with a full moon overhead.',
 'wide shot', 'bright moonlight in darkness', 'the tiny boat on the foam belt', 'water or night sky', 'people in danger, drowning', quelle=Q)
bild('ms_05b_der-trichter', [],
 'view into a vast funnel of water with smooth, glossy black walls like ebony; moonlight pours down into it like a golden flood; at the bottom mist with a rainbow over it; on the sloping walls float beams, barrels, crates and timber; a tiny boat lies on its side on the wall.',
 'high wide view into the funnel', 'golden moonlight, black walls', 'the funnel with the floating objects', 'black water', 'people, drowning', motiv='Der Trichter (Auflösung L5).', quelle=Q)
bild('ms_06_zylinder-und-kugel', [],
 'moonlight on the sloping black wall of a vast whirlpool: a barrel, a mast and a ship wreck float at different heights; at the stern of a small tilted boat a Norwegian fisherman of about 40 with raven-black hair and a dark woollen jacket holds on to a small water cask and watches the floating objects closely.',
 'medium-wide shot', 'golden moonlight', 'the fisherman and the barrel in the foreground, objects behind', 'black water', 'drowning, despair', quelle=Q)
bild('ms_06b_im-morgengrauen', [],
 'a calm sea at moonset, the coast of the Lofoten islands in the background; a fishing boat approaches a single floating cask to which a white-haired man is tied, seen from a distance.',
 'wide shot', 'pale moonset light, first dawn', 'the boat and the cask in the centre', 'sea or sky', 'face close-up, drowning', motiv='Gerettet (Auflösung L6).', quelle=Q)

print('# Geschichten-Spiel – Bild-Prompts Poe-Band (Goldkäfer, Entwendeter Brief, Maelström)')
print('Stand: 14.12.2026 (Entwurf) · Gehört zu: bildstil-v0.2.md, drehbuch-goldkaefer.md, drehbuch-brief.md, drehbuch-maelstroem.md · Quelle: Poe, Übers. Gisela Etzel · erzeugt mit tools/erzeugen/bildprompts_poe.py\n')
print('## 0. Festlegungen')
print('- Stil wie bildstil-v0.2 (dezent kolorierter Holzstich), Zeit angepasst auf die 1840er Jahre; Verne-Künstlernamen entfallen. Randlos 9:16, Englisch.')
print('- Dateinamen: `gk_NN_name` (Goldkäfer), `br_NN_name` (Brief), `ms_NN_name` (Maelström); Lösungsbild mit `b`.')
print('- Jupiter würdevoll und realistisch, keine Karikatur (Ausschlüsse im Prompt). Keine Knochen, Skelette, Ertrinkenden.')
print('- Alles Aussehen ohne Buchangabe ist †; siehe Referenzfiguren.\n')
print('## 1. Referenzfiguren\n')
for k in REF:
    print(f'### {REF[k]}.png · Referenzbilder: keine')
    print(f'Motiv: {REF_TEXT[k]}')
    neg = NEG + (', ' + WUERDE if k == 'jupiter' else '')
    print('```\n' + f'{STIL_REF} {FIG[k][0].upper() + FIG[k][1:]}. Avoid: {neg}.' + '\n```\n')
for kz, titel in (('gk', 'Der Goldkäfer'), ('br', 'Der entwendete Brief'), ('ms', 'Hinab in den Maelström')):
    print(f'## {titel}\n')
    print('\n'.join(B[kz]))
