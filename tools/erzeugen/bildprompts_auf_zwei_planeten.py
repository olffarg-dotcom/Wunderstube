# Erzeugt die Bild-Prompts für „Auf zwei Planeten“ aus den **Bild:**-Zeilen der Drehbücher (drehbuch-kapitel-01.md … -14.md).
# Aufruf: python3 tools/erzeugen/bildprompts_auf_zwei_planeten.py > /mnt/project-files/buecher/auf-zwei-planeten/texte/bildprompts-auf-zwei-planeten.md
# (nach tools/erzeugen/auf_zwei_planeten.py, weil die Suchbild-Gegenstände aus den Level-Dateien kommen)
# Stil wie bildstil-v0.2 (kolorierter Holzstich), um 1897, Eisblau am Pol, warmes Rot und Violett auf dem Mars†. Keine Künstler- oder Filmnamen.
# Motivbeschreibung deutsch (aus dem Drehbuch), Rahmen englisch. Figuren und Schiffe werden an ihren Namen im Motiv erkannt; Ausnahmen in FIGUREN.
import glob, json, os, re
TEXTE = '/mnt/project-files/buecher/auf-zwei-planeten/texte'
STIL = ("Wood engraving illustration in the style of classic 19th-century novel illustrations, delicately hand-colored: fine black "
        "engraved linework with parallel hatching and cross-hatching remains dominant, soft transparent watercolor washes in a muted palette "
        "(ice blue, sea green, warm gold; on Mars also warm red, blue-green foliage and violet), warm aged-paper tone in the highlights. "
        "Adventurous, wondrous, warm-hearted mood, suitable for children. Mobile game scene: vertical portrait format 9:16, full-bleed: the illustration fills the entire frame from "
        "edge to edge, no paper margin, no vignette. One clear main subject with a strong readable silhouette, large simple shapes, little fine detail.")
STIL_REF = STIL.split(' Mobile game scene')[0] + " Character reference: full body, standing, front view, plain light paper background, no scenery."
STIL_DING = STIL.split(' Mobile game scene')[0] + " Object reference: the whole object, clearly visible, plain light paper background, no people, no scenery."
ZEIT = ('Period: people from Earth wear clothing of about 1897. Martians look exactly like humans, tall and slender, but with strikingly large, dark, beautiful eyes; '
        'they wear softly shimmering draped garments; no antennae, no green or grey skin.')
NEG = ("text, letters, numbers, signatures, monograms, initials in the corners, watermarks, logos, frames, borders, paper margin, white edges, "
       "vignette, oval cut-out, speech bubbles, modern objects, rockets with fins, flying saucers, alien monsters, antennae, insect eyes, photorealism, 3D render, anime, cartoon style, neon or saturated colors, blood, wounds, "
       "corpses, skulls, smoking, nudity, low necklines, kissing, swastikas, national emblems, exaggerated facial features, stereotypes, ships on the horizon that are not mentioned, "
       "additional people who are not mentioned in the scene, resemblance to any film actor or film set, deformed hands, extra fingers, distorted faces, cluttered composition")
# Figuren: Buchangaben + Ergänzungen (†); Begründung in REF_TEXT
FIG = {
 'torm': "Hugo Torm, a sturdy, broad-shouldered man of about forty with a full blond beard and short blond hair, calm confident blue eyes, brown fur coat, fur cap and high boots",
 'grunthe': "Grunthe, a gaunt, stiff, serious man of about thirty-five with a thin dark moustache, short dark hair and tightly pressed straight lips, dark fur coat over a buttoned dark jacket",
 'saltner': "Saltner, a cheerful, wiry young man of about twenty-eight from Tyrol with tousled brown hair, merry brown eyes, a small brown moustache and a suntanned face, grey-green loden jacket and high felt boots",
 'la': "La, a graceful young Martian woman with very large dark eyes, shimmering reddish-blond hair, a gentle clever face, a high-necked silvery dress covered by a flowing white veil-like cloak",
 'se': "Se, a lively young Martian woman with very large eyes, light brown hair that shimmers like a soap bubble, a mischievous smile, a high-necked metallic gleaming dress covered by a rose-coloured veil-like cloak",
 'ell': "Ell, a slender man of about thirty-five with a young face but thick grey hair, very large dark eyes, clean-shaven, elegant dark suit of about 1897",
 'isma': "Isma Torm, a slender woman of about thirty with light brown hair pinned up, lively blue eyes, high-necked light blue travelling dress of about 1897",
 'ill': "Ill, an exceptionally tall, dignified elderly Martian with snow-white hair and very large dark eyes, clean-shaven, a long dark draped robe with a silver clasp",
 'hil': "Hil, an elderly friendly Martian physician with pale hair and very large eyes, slightly bent, light grey draped robe",
 'fru': "Fru, a middle-aged Martian man, an engineer with a broad masculine face, short brown beard and short brown hair, very large attentive eyes, plain dark blue draped robe with a tool belt",
 'oss': "Oss, a strong Martian man of about forty with black hair and very large piercing eyes, a proud hard face, yellow and red official robe; on Earth he always wears a wide transparent bell-shaped glass helmet carried by thin struts on his shoulders",
 'mutter': "Saltner's mother, a petite old lady of nearly seventy with white hair in a bun, a kind wrinkled face, dark Tyrolean dress with a flowered shawl and apron",
 'keswick': "Captain Keswick, a British naval officer of about fifty with a short grey beard, upright, dark blue double-breasted uniform and peaked cap",
}
DING = {
 'insel': "the Martians' island: a perfectly round, smooth artificial island of grey metal and stone in the polar sea, a dark round shaft with a railing in the exact centre, shining metal strips running outwards like the spokes of a wheel, tall slender columns all around the rim",
 'raumkugel': "the Martian spaceship: a huge perfectly smooth, transparent glass-like sphere with a slightly smaller sphere inside that holds round decks and cabins, shimmering faintly like a soap bubble",
 'luftschiff': "the Martian airship: a long, slender, spindle-shaped glassy grey hull with a gently vaulted deck, a narrow strip of windows all around, wide retractable bird-like wings on both sides and a rudder at the stern, no balloon, no propellers",
 'yacht': "La's air yacht: a small, elegant, arrow-slim airship with a gleaming golden hull, a narrow strip of windows, slender retractable wings and a rudder, no balloon, no propellers",
}
REF = {k: f'ref_zp-{k}' for k in [*FIG, *DING]}
REF_TEXT = {
 'torm': 'Buch: kräftig, Leiter der Fahrt. Bart und Haarfarbe nach Kapitel 34 (blonder Vollbart), Kleidung Pelz.',
 'grunthe': 'Buch: hager, dünner Schnurrbart, Mund als gerader Strich. Haarfarbe †.',
 'saltner': 'Buch: jung, lustige Augen, Tiroler, hohe Filzstiefel, Joppe. Haarfarbe und Bart †.',
 'la': 'Buch: sehr große Augen, weißer Schleier, silbriges Kleid. Haarfarbe laut Drehbuch.',
 'se': 'Buch: Haar schimmert in Regenbogenfarben, rosa Schleier, metallisch glänzendes Kleid.',
 'ell': 'Buch: volles graues Haar bei jungem Gesicht, mächtige dunkle Augen.',
 'isma': 'Buch: schlank, lichtbraunes Haar. Kleid †.',
 'ill': 'Buch: der größte Martier, weißes Haar. Gewand †.',
 'hil': 'Buch: Arzt der Station. Aussehen †.', 'fru': 'Buch: Ingenieur, Las Vater. Aussehen †.',
 'oss': 'Buch: Glockenhelm, stechende Augen. Aussehen sonst †.', 'mutter': 'Buch: fast siebzig, zierlich. Kleidung †.', 'keswick': 'Buch: englischer Kapitän. Aussehen †.',
 'insel': 'Buch: kreisrund, Schacht mit Geländer, Metallstreifen wie Speichen, zwölf große Säulen und viele kleine.',
 'raumkugel': 'Buch: glatte durchsichtige Kugel aus zwei Schalen.', 'luftschiff': 'Buch: länglich, gewölbtes Deck, einziehbare Flügel, Steuer. Farbe †.', 'yacht': 'Buch: Las eigene Luftyacht. Goldglanz laut Drehbuch.',
}
# Namen im Motiv → Figur oder Schiff
NAMEN = [('la', r'\bLa\b'), ('saltner', r'\bSaltner\b'), ('grunthe', r'\bGrunthe\b'), ('torm', r'\bTorm\b'), ('ell', r'\bEll\b'), ('isma', r'\bIsma\b'), ('se', r'\bSe\b'), ('ill', r'\bIll\b'),
         ('hil', r'\bHil\b'), ('fru', r'\bFru\b'), ('oss', r'\bOß\b'), ('mutter', r'Mutter|Frau Saltner'), ('keswick', r'Keswick'), ('insel', r'(?:runde[n]?|künstliche|der) (?:künstliche )?Insel|runde Polarinsel'),
         ('raumkugel', r'Raumkugel|Doppelkugeln|Raumschiff|durchsichtige Kugel|rote Kugel'), ('yacht', r'goldene Luftschiff|Yacht'), ('luftschiff', r'(?<!goldene )Luftschiff|glasiger Schiffskörper|Luftkriegsschiff')]
# Bilder, bei denen die Namen im Motiv nicht reichen oder täuschen
FIGUREN = {
 '03_02': ['la', 'saltner'], '09_01b': ['la', 'saltner'], '12_03': ['mutter', 'saltner'],
 '01_01b': ['torm', 'grunthe', 'saltner'], '01_02b': ['insel'], '01_05b': [], '03_03': ['raumkugel', 'saltner', 'grunthe', 'hil'], '03_03b': ['raumkugel'], '03_04': ['raumkugel'], '05_05b': ['saltner', 'se'], '06_03': ['grunthe', 'ell', 'luftschiff'],
 '08_01b': ['isma', 'ill', 'ell'], '09_04': ['isma', 'ell', 'torm'], '12_01b': ['isma', 'ell'], '12_04': ['saltner', 'mutter'], '13_01': ['la', 'se'], '13_02': ['la', 'se'], '13_03': ['se', 'grunthe', 'la'],
 '13_04b': ['la', 'saltner', 'mutter'], '14_02': ['luftschiff'], '14_02b': ['insel', 'luftschiff'], '10_01b': ['saltner', 'la'], '11_01': ['luftschiff'], '08_05': ['isma', 'saltner', 'la'], '10_04': ['luftschiff', 'saltner'], '07_01': [], '07_01b': [],
}
SONDER = {
 '01_01': 'Exactly three men. A classic gas balloon with a wicker basket. The polar bear is far below.', '01_01b': 'Seen from behind, no buildings, no ships.', '01_02': 'No kissing, only a cheerful toast. The calendar page is blank.', '01_02b': 'No people, no ships. The shadow of the balloon lies on the water.',
 '01_03': 'Absolutely no people. The coloured map figures are painted on the ground like a colourful simple world map without writing.', '01_05': 'Three men in the basket. No writing on the bottles.', '01_05b': 'No people visible.', '01_06': 'Exactly two men visible. Nobody is hurt.', '01_06b': 'No balloon in the air. No people visible except tiny figures in the boat.',
 '02_01': 'La is alone in the room.', '02_01b': 'The sleeping men are Saltner and Grunthe in light blankets, peaceful.', '02_02': 'Saltner wears a wide light dressing gown.', '02_02b': 'Saltner wears a wide light dressing gown.', '02_03': 'Grunthe is only a small figure at the lower edge. The seated figure in metal armour inside the painting is seen from behind.', '02_03b': 'Grunthe sits in bed in a light dressing gown.',
 '02_04': 'Saltner wears a wide light dressing gown. Comic, lively.', '02_04b': 'Both men wear wide light dressing gowns.', '02_05': 'The pages show only fine scribbles.', '03_01': 'The two Martians who are lifted are slim men.', '03_01b': 'Exactly four people: two slim Martian men in pale robes sit baffled on the floor in front, Saltner stands behind them with his hand on his mouth, La stands beside him with a raised finger. Friendly, funny.', '03_02': 'Nobody is hurt. La wears a light suit. The two helpers are Inuit men in fur parkas, shown with dignity.',
 '03_03': 'The three listeners sit in a bright elegant Martian room with golden metal bands, no wooden hut, no stone walls; the dream picture floats above them. The young Martian inside the sphere is a brave young man with very large eyes.', '03_04': 'No blood; the bears are far enough away.', '03_05': 'Tiny friendly figures inside the sphere.', '03_05b': 'Harmless joke: each woman holds one of his fingers.',
 '04_01': 'Everything floats weightlessly.', '04_03': 'The people are only small dark silhouettes at the lower edge.', '04_04': 'Shoulder to shoulder, tender and quiet, no kiss.', '04_04b': 'The crowd consists of Martians.', '05_01b': 'Ill stands in the doorway in the background.', '05_02': 'The two chairs in the foreground are clearly empty.', '05_02b': 'Nothing is visible in the air.',
 '05_05': 'Only the two heads of Grunthe and Saltner are visible in the skylight.', '05_05b': 'Interior with a large window.', '06_01': 'Ell wears a light summer suit and holds a pale felt hat. Isma wears a light summer dress and a straw hat.', '06_02': 'The two memory pictures float like smoke above the table.', '06_02b': 'Ell is a tiny figure.', '06_04b': 'The newspapers show only grey lines instead of writing.', '06_05': 'No people.',
 '07_01': 'Exactly two sailors in dark blue uniforms of about 1897. Arctic coast: grey rock, snow and ice, no red rocks, no plants. The half-built cairn is a rough conical heap of piled stones as tall as a man. The Martian air boat is a small open glassy silver-grey boat with slender mechanical bird-like wings and two tall men in light suits aboard. Nobody is hurt.', '07_01b': 'Arctic coast: grey rock, snow and ice, no red rocks, no plants, no castle. The stone tower is only a rough conical heap of piled stones as tall as a man. Lieutenant Prim is a young British officer with side-whiskers. The two Martians are tall, slender men with very large eyes in light close-fitting suits, papers in their hands, standing beside the heap of stones. The sailors run up behind them. No dead bodies.', '07_02': 'The two Martians are tall, slender men with very large dark eyes, dignified.', '07_02b': 'Seen inside the airship.', '07_03': 'No people visible. The warship is a grey steam gunboat of about 1897 without any flag.', '07_03b': 'The two Martians are tall, slender men in light suits. Arctic bay with grey rock and snow, no red rocks.', '07_04': 'Isma wears a fur coat.',
 '08_01b': 'Isma wears a travelling dress and a veil pushed back.', '08_02': 'Isma wears a shimmering Martian dress.', '08_02b': 'Isma wears a shimmering Martian dress.', '08_03': 'Isma wears a shimmering Martian dress. Exactly one large empty chair stands apart.', '08_03b': 'Isma wears a shimmering Martian dress.', '08_04': 'Isma wears a shimmering Martian dress. No Martian in sight.', '08_04b': 'Isma wears a shimmering Martian dress. Setting: the same sun-dappled clearing in the blue-green giant forest, tall trees all around, no desert.',
 '08_05': 'The dancing sailors are grotesque projections of light on the stage, not real people.', '08_05b': 'The puppets are stiff wax figures of polar explorers in furs.', '09_01': 'The little winged horse is as small as a cat, snow-white, with dragonfly wings.', '09_01b': 'The little winged horse is as small as a cat, snow-white, with dragonfly wings.', '09_04': 'The man with the cap in the big Inuit skin boat (umiak) is Torm. Isma and Ell are only dark silhouettes at the lower edge.', '09_04b': 'Isma wears a shimmering Martian dress. The luminous picture on the wall is round and shows the icy polar sea with a small boat, not a globe.',
 '10_01': 'He is alone, puzzled, without a smile. The houses are dainty Martian houses of pale glassy walls with tulip-shaped bay windows, no half-timbering, no brick, no chimneys. The sledge is a light elegant metal glide-sledge.', '10_01b': "La's face is only a faint misty shape above the horn of the apparatus.", '10_02': 'Cutaway view of one cabin. The train is a smooth silvery row of narrow glassy cabins gliding without wheels, no steam engine, no wooden wagons.', '10_03': 'Saltner wears only a white shirt, trousers and boots. The boat-shaped building is the same long glassy hull as the airship.', '10_03b': 'The miner is a strong, broad Martian man with very large eyes.', '10_04': 'Only the face of Saltner is visible behind the narrow window. Nobody is hurt.', '10_04b': 'Se is alone inside.', '10_05': 'Saltner is dusty, one sleeve torn, but not hurt. Both are deeply sad, nobody smiles.',
 '11_01': 'Dignified gentlemen in black frock coats; papers without readable writing.', '11_01b': 'The crowd wears clothing of about 1898.', '11_02': 'Six small winged glassy air boats in a row, no larger airships. Nobody visible. The most important thing: a high foaming wall of white water runs straight across the whole harbour exit from shore to shore, and the ships lie still in front of it.', '11_02b': 'People of the Earth in clothing of about 1898; no one in Greek or draped robes. English coast with green meadows, no red earth. Calm, no wrecks.', '11_03': 'Torm wears worn-out travelling clothes and hides alone.', '11_03b': 'Torm is thinner now, his hair and beard are greying, wet coat.', '11_04': 'Torm is thinner now, hair and beard greying, plain brown coat. The innkeeper is friendly and stout.', '11_04b': 'Nobody is hurt; comical astonishment.',
 '12_01': 'Hil sits bent in the armchair under a wide transparent bell-shaped helmet and looks ill.', '12_01b': 'The portrait on the wall shows Torm with a blond beard.', '12_02': 'The companion on the tricycle is a giant Martian man, also with a glass bell helmet. No real violence.', '12_03b': 'The maid Kathrin is an elderly countrywoman.', '12_04': 'Palaoro is a sturdy young mountain guide with a feather on his hat; the maid Kathrin is an elderly countrywoman.', '12_04b': 'No other people.',
 '13_01': 'La and Se wear elegant earthly dresses of about 1900 and huge hats with veils, their eyes hidden behind the veils. The policeman wears a spiked helmet. No readable signs.', '13_01b': 'La and Se wear elegant earthly dresses of about 1900 and huge hats with veils.', '13_02': 'The man in the weather coat hides his face. Ignore the dresses in the reference images, use only the faces and hair: La and Se wear dark travelling costumes of about 1900 with high collars and huge broad-brimmed hats.', '13_02b': 'Ignore the dresses in the reference images, use only the faces and hair: La and Se wear elegant travelling costumes of about 1900 with high collars; La has taken off her hat. Setting: a small open pavilion of rough spruce logs in the mountains, no stone, no glass window.',
 '13_03': 'The assistant at the telescope is a man with greying hair and a short dark-dyed beard, turned away. Ignore the dresses in the reference images, use only the faces and hair: La and Se wear elegant travelling costumes of about 1900 with high collars.', '13_04': 'No people visible. The pursuing ship is much bigger and grey.', '13_04b': 'Tender joy, no kiss.', '14_01': 'Torm is thinner now, his hair greying, clean-shaven except for a short beard. A warm embrace, no kiss.', '14_01b': 'Ell is alone.', '14_02': 'Engineers of many nations in working clothes. The sign on the hull is a simple orange circle.', '14_02b': 'Nobody is hurt, no weapons pointed at anyone.',
 '14_03': 'Men and women of different nations, all shown with dignity.', '14_03b': 'No people. The Earth below shows the south pole: one single round white ice continent surrounded by dark blue ocean, no other land.', '14_04': 'Heroic, not cruel. The American captain is a man of about forty-five in a plain dark uniform.', '14_04b': 'No kiss. Flags without emblems.',
 '09_02': 'Both men look angry and serious, nobody smiles.',
 '09_03b': 'The cheering scholars are all Martians in softly draped garments, no hats, no suits. The stone tower in the luminous round picture is a rough half-finished conical heap of stones on grey rock with snow.',
 '10_02b': 'Setting: a narrow smooth silvery Martian sleeping cabin with a folding bed and a wide window; no wood, no log cabin, no lantern.',
 '10_05b': 'The house is a dainty Martian house of pale glassy walls with a round-arched door, no half-timbering, no cottage.',
}
# Zimmer der Martier auf der Polarinsel: ohne diesen Satz malt die KI Holzhütten oder Marsstädte vor dem Fenster
INNEN = 'Setting: a bright, elegant, smooth room of the Martians inside their polar island: pale walls, blue ceiling with golden metal bands, built-in furniture; no wooden beams, no stone vaults, no lanterns, no city and no landscape outside; a window, if any, shows only the green sea.'
INNENRAUM = {'02_01b', '02_02b', '02_03b', '02_04', '02_04b', '02_05', '02_05b', '03_01', '03_01b', '03_05b', '05_01', '05_01b', '05_02', '05_02b', '05_03', '05_03b', '05_04', '05_04b', '05_05b'}
ORTE = {
 'Setting: inside the ring station high above the Earth: smooth curved metal and glass walls, only black starry space outside the windows; no terrace, no garden, no city.': {'04_01b', '07_04b'},
 'Setting: a bright, elegant, softly rounded Martian house or hall with slender glassy pillars, pale walls and golden metal bands; blue-green giant trees outside the windows; no Moorish or medieval architecture, no wooden beams.': {'08_03', '08_03b', '08_05b', '09_01', '09_01b', '09_02', '09_02b', '09_03', '10_01b', '10_05'},
 'Setting: the smooth bright cabin of the slender Martian airship with a long narrow strip of windows; no wooden beams.': {'06_03b', '07_02b', '10_04b', '13_04b'},
}
# Kleidung aus der Vorlage weglassen, wenn das Bild andere Kleidung verlangt; ganze Beschreibung ersetzen, wo Zeit vergangen ist
KLEID = {'saltner': ', grey-green loden jacket', 'grunthe': ', dark fur coat', 'isma': ', high-necked light blue', 'la': ', a high-necked silvery', 'se': ', a high-necked metallic', 'ell': ', elegant dark suit'}
OHNE = {'02_02': ['saltner'], '02_02b': ['saltner'], '02_03b': ['grunthe'], '02_04': ['saltner'], '02_04b': ['saltner', 'grunthe'], '02_01b': ['saltner', 'grunthe'], '02_03': ['grunthe'], '06_01': ['ell', 'isma'], '10_03': ['saltner'],
        **{n: ['isma'] for n in ('08_02', '08_02b', '08_03', '08_03b', '08_04', '08_04b', '09_04b')}, **{n: ['la', 'se'] for n in ('13_01', '13_01b', '13_02', '13_02b', '13_03')}}
ALT = "Hugo Torm, a thin, tired, sturdy man of about forty-two with greying hair and a greying short beard, calm blue eyes"
ANDERS = {'11_03': {'torm': "Hugo Torm, a sturdy man of about forty with a full blond beard"}, '11_03b': {'torm': ALT}, '11_04': {'torm': ALT}, '14_01': {'torm': ALT},
          '10_04b': {}, '09_04': {'torm': "Hugo Torm, a man with a full blond beard in a fur coat, swinging his cap"}}

def figuren_von(nr, motiv):
    if nr in FIGUREN: return FIGUREN[nr]
    return [k for k, muster in NAMEN if re.search(muster, motiv)][:5]
SUCH = {}
for f in glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'buecher', 'auf-zwei-planeten', 'levels', '*.json')):
    lv = json.load(open(f, encoding='utf-8'))
    for st in lv['schritte']:
        if st['mechanik'] == 'suchbild':
            SUCH[lv['id'][2:].replace('_l', '_')] = [z['name'].replace('†', '') for z in st['ziele'] + st['stoerer']]

def beschreibung(f, nr):
    if f in ANDERS.get(nr, {}): return ANDERS[nr][f]
    if f in OHNE.get(nr, []): return FIG[f].split(KLEID[f])[0]
    return FIG.get(f) or DING[f]

def prompt(name, motiv, quelle):
    nr = re.match(r'zp(\d\d_\d\db?)_', name).group(1)
    figuren = figuren_von(nr, motiv); refs = [REF[f] for f in figuren]
    zusatz = [SONDER[nr]] if nr in SONDER else []
    if nr in INNENRAUM: zusatz.append(INNEN)
    zusatz += [satz for satz, wo in ORTE.items() if nr in wo]
    if nr in SUCH: zusatz.append('This is a hidden-object picture: each of the following must be clearly visible exactly once, well separated from the others, large enough to tap '
                                 'with a finger and easy to point at (named in German): ' + '; '.join(SUCH[nr]) + '.')
    teile = [STIL, ZEIT]
    if refs: teile.append('Use the uploaded images as references for the characters and ships.')
    if figuren: teile.append('Characters and objects: ' + '; '.join(f'({i}) {beschreibung(f, nr)}' for i, f in enumerate(figuren, 1)) + '.')
    teile.append(f'Scene (described in German): {motiv}' + (' ' + ' '.join(zusatz) if zusatz else ''))
    teile.append('Camera and lighting as the scene suggests; one clear main subject, the background simple. The painted scene continues past all four edges of the picture: no brushed, faded or torn paper edge, no border line. All four corners show only scenery: no initials, no signatures, no marks.')
    teile.append(f'Avoid: {NEG}.')
    return f"### {name}.png · Referenzbilder: {', '.join(refs) if refs else 'keine'} · {quelle}\n```\n" + ' '.join(teile) + '\n```\n'

print('# Geschichten-Spiel – Bild-Prompts Auf zwei Planeten')
print('Stand: 22.12.2026 · Gehört zu: bildstil-v0.2.md, spielplan-v0.1.md, drehbuch-kapitel-01 bis -14.md · erzeugt mit tools/erzeugen/bildprompts_auf_zwei_planeten.py\n')
print('## 0. Festlegungen')
print('- Stil wie bildstil-v0.2 (dezent kolorierter Holzstich), um 1897, Eisblau am Pol, warmes Rot und Violett auf dem Mars†. Keine Künstler- oder Filmnamen. Randlos 9:16.')
print('- Rahmen englisch, Motiv deutsch wörtlich aus der **Bild:**-Zeile des Drehbuchs.')
print('- Dateinamen: `zpNN_MM_…` (Kapitel, Level), Lösungsbild mit `b`; Ordner buecher/auf-zwei-planeten/bilder/.')
print('- Für Kinder: kein Blut, keine Toten, keine Pfeifen, keine Küsse. Martier sehen aus wie Menschen mit großen Augen, keine Ungeheuer.')
print('- Torm trägt bis Kapitel 11 einen blonden Vollbart, danach ergrautes Haar.')
print('- Referenzbilder zuerst erzeugen.\n')
print('## 1. Referenzen\n')
for k in REF:
    print(f'### {REF[k]}.png · Referenzbilder: keine · Auf zwei Planeten')
    print(f'Motiv: {REF_TEXT[k]}')
    print('```\n' + f'{STIL_REF if k in FIG else STIL_DING} {(FIG | DING)[k][0].upper() + (FIG | DING)[k][1:]}. Avoid: {NEG}.' + '\n```\n')
anzahl = 0; gesehen = set()
for kap in range(1, 15):
    text = open(f'{TEXTE}/drehbuch-kapitel-{kap:02d}.md', encoding='utf-8').read()
    titel = re.search(r'Drehbuch Kapitel \d+ „([^“]+)“', text).group(1)
    print(f'## Kapitel {kap} – {titel}\n')
    for zeile in re.findall(r'\*\*Bild:\*\* (.+)', text):
        for name, motiv in re.findall(r'`(zp\d\d_\d\db?_[a-z0-9-]+)\.png` – (.+?)(?= · Lösungsbild |$)', zeile):
            motiv = re.sub(r' ?\(alle Fundstücke[^)]*\)', '', motiv.replace('†', ''))
            print(prompt(name, motiv.rstrip('.') + '.', f'Auf zwei Planeten Kapitel {kap}')); anzahl += 1; gesehen.add(name[2:].split('_')[0] + '_' + name.split('_')[1])
fehlt = (set(FIGUREN) | set(SONDER) | set(SUCH)) - gesehen
assert not fehlt, fehlt
assert anzahl == 128, anzahl
print(f'<!-- {anzahl} Szenen- und Lösungsbilder, {len(REF)} Referenzbilder -->')
