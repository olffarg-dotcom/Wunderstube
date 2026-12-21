# Erzeugt die Bild-Prompts für den Lovecraft-Band aus den **Bild:**-Zeilen der vier Drehbücher (drehbuch-cthulhu/-farbe/-dunwich/-innsmouth.md).
# Aufruf: python3 tools/erzeugen/bildprompts_lovecraft.py > /mnt/project-files/buecher/lovecraft/texte/bildprompts-lovecraft.md
# (nach tools/erzeugen/lovecraft.py, weil die Suchbild-Gegenstände aus den Level-Dateien kommen)
# Stil wie bildstil-v0.2 (kolorierter Holzstich), Zeit um 1882 (Farbe) und 1920er Jahre, dunklere Palette†. Keine Künstler- oder Filmnamen.
# Motivbeschreibung deutsch (aus dem Drehbuch), Rahmen englisch. Figuren je Bild von Hand eingetragen.
import glob, json, os, re
TEXTE = '/mnt/project-files/buecher/lovecraft/texte'
WERKE = [('ct', 'cthulhu', 'Der Ruf des Cthulhu'), ('fa', 'farbe', 'Die Farbe aus dem All'),
         ('du', 'dunwich', 'Das Grauen von Dunwich'), ('in', 'innsmouth', 'Schatten über Innsmouth')]
STIL = ("Wood engraving illustration in the style of classic adventure book illustrations, delicately hand-colored: fine black "
        "engraved linework with parallel hatching and cross-hatching remains dominant, soft transparent watercolor washes in a dark, muted palette "
        "(deep sea green, slate blue, soot grey, sepia brown, with small areas of warm lamplight amber), warm aged-paper tone in the highlights. "
        "Quiet, eerie mood, never gory. Mobile game scene: vertical portrait format 9:16, full-bleed: the illustration fills the entire frame from "
        "edge to edge, no paper margin, no vignette. One clear main subject with a strong readable silhouette, large simple shapes, little fine detail.")
STIL_REF = STIL.split(' Mobile game scene')[0] + " Character reference: full body, standing, front view, plain light paper background, no scenery."
STIL_OBJ = STIL.split(' Mobile game scene')[0] + " Object reference: the object alone, three-quarter view, plain light paper background, no people, no scenery."
ZEIT = {'ct': 'Period: 1925 to 1926 (clothing, ships and lamps of the 1920s) unless the scene names another year.',
        'fa': 'Period: rural New England farm of 1882 to 1883 (horse carts, oil lanterns); scenes with the surveyor are set in the 1920s.',
        'du': 'Period: remote rural Massachusetts, 1913 to 1928 unless the scene names another year.',
        'in': 'Period: decayed New England seaport, July 1927 unless the scene names another year.'}
NEG = ("text, letters, numbers, signatures, monograms, initials in the corners, watermarks, logos, frames, borders, paper margin, white edges, "
       "vignette, oval cut-out, speech bubbles, modern objects, photorealism, 3D render, anime, cartoon style, neon or saturated colors, blood, wounds, "
       "violence, corpses, skeletons, gore, detailed monsters, screaming close-ups, suffering animals, nudity, ethnic caricature, "
       "resemblance to any film actor or film set, deformed hands, extra fingers, distorted faces of the heroes, cluttered composition")
# Figuren: Buchangaben + Ergänzungen (†); Begründung in REF_TEXT
FIG = {
 'thurston': "Francis Thurston, a serious Bostonian gentleman of about thirty, side-parted brown hair, clean-shaven, three-piece grey-brown tweed suit of the 1920s, dark tie",
 'wilcox': "Henry Wilcox, a thin, dark-haired young sculptor of about twenty-two with a nervous, sensitive face, loose white shirt, dark waistcoat, clay on his sleeves",
 'statuette': ("the statuette: a small squatting figure of greenish-black stone, about eight inches high, octopus-like head with a mass of feelers, scaly body, long narrow wings "
               "folded on its back, long curved claws, crouching on a rectangular block with unreadable signs"),
 'landvermesser': "the surveyor, a calm man of about thirty-five in 1920s field clothes: brown jacket, breeches, high laced boots, flat cap, a leather map case on a strap",
 'ammi': "Ammi Pierce, a sturdy, good-natured farmer of about forty with a short brown beard, worn dark coat of the 1880s, felt hat, a heavy walking stick",
 'nahum': "Nahum Gardner, a lean, kindly farmer of about fifty, weathered face, greying hair, clean-shaven, white shirt, braces and work trousers of the 1880s",
 'wilbur': ("Wilbur Whateley, a stooping giant of a young man, nearly eight feet tall, dark, with a goatish long face, thick lips, large ears and coarse black beard, "
            "shabby long coat buttoned tightly up to the chin, always fully covered"),
 'whateley': "old Whateley, a gaunt old farmer with a wild grey beard and grey eyes, patched dark coat, battered hat",
 'armitage': "Dr. Henry Armitage, a dignified, learned librarian of seventy-three with a white beard, dark three-piece suit of the 1920s, round spectacles",
 'gelehrte': "Professor Warren Rice, a stocky, iron-grey man of about fifty in a brown suit, and Dr. Francis Morgan, a lean, youngish man with dark hair in a dark grey suit",
 'reisender': "the traveller, a slim young man of about twenty-one with strikingly large, alert eyes, narrow face, short dark-blond hair, modest grey 1920s suit, soft hat",
 'zadok': "Zadok Allen, a very old, bent man with a red face, bushy white beard and watery blue eyes, in unspeakably ragged old clothes",
 'diadem': ("the diadem: a tall crown-like tiara, big enough for a human head, of bright, polished, pale whitish gold with a warm shine (not bronze, not silver, not green), high in front, with an oddly large, irregular elliptical outline, chased in high relief with waves, seaweed and "
            "small half-fish, half-frog shapes"),
}
REF = {k: f'ref_{k}' for k in FIG}
OBJEKT = {'statuette', 'diadem'}
REF_TEXT = {
 'thurston': 'Buch: Ich-Erzähler ohne Beschreibung. Aussehen ganz †.',
 'wilcox': 'Buch Kap. I: dünner, dunkler junger Mann, nervös, Bildhauer. Alter und Kleidung †.',
 'statuette': 'Buch Kap. II: sieben bis acht Zoll, grünlich schwarzer Stein, krakenartiger Kopf mit Fühlern, schuppiger Leib, lange schmale Flügel, Klauen, hockt auf einem Block mit unlesbaren Zeichen.',
 'landvermesser': 'Buch: Ich-Erzähler ohne Beschreibung, Landvermesser aus Boston. Aussehen ganz †.',
 'ammi': 'Buch: beim Erzählen ein alter Mann mit weißem Bart, die Ereignisse liegen gut vierzig Jahre zurück. Aussehen als Mann um vierzig †.',
 'nahum': 'Buch: hagerer, freundlicher Mann von etwa fünfzig Jahren. Haar und Kleidung †.',
 'wilbur': 'Buch: gebeugter, ziegenhafter Riese, dunkel, bärtig, schäbig, immer hochgeschlossen gekleidet, um acht Fuß groß. Mantel †.',
 'whateley': 'Buch: alter Mann mit grauem Bart und grauen Augen. Kleidung †.',
 'armitage': 'Buch: gelehrter Bibliothekar, 73 Jahre, weißbärtig. Anzug und Brille †.',
 'gelehrte': 'Zwei Männer nebeneinander auf einem Bild. Buch: Rice stämmig und eisengrau, Morgan hager und jünger. Kleidung †.',
 'reisender': 'Buch: Ich-Erzähler, reist zur Feier seiner Volljährigkeit; am Ende das „Innsmouth-Aussehen“ mit starren Augen. Große, wache Augen als leiser Hinweis, sonst †.',
 'zadok': 'Buch: uralt, rotes Gesicht, buschiger Bart, wässrige blaue Augen, unbeschreibliche Lumpen.',
 'diadem': 'Buch Kap. I: vorn hoch, großer unregelmäßiger, elliptischer Umfang, Gold mit hellerem Glanz, Muster aus Meeresformen, halb Fisch, halb Frosch.',
}
# Figuren je Bild (Präfix = Nummer); nicht genannt = keine Referenz
FIGUREN = {
 'ct_01': ['thurston'], 'ct_02': ['wilcox'], 'ct_02b': ['wilcox'], 'ct_03': ['thurston'], 'ct_04': ['statuette'], 'ct_06': ['statuette'], 'ct_07': ['thurston', 'wilcox'],
 'ct_08': ['thurston'], 'ct_09': ['thurston'], 'ct_09b': ['thurston'], 'ct_11b': ['thurston'],
 'fa_01': ['landvermesser'], 'fa_01b': ['landvermesser'], 'fa_02': ['nahum'], 'fa_04': ['nahum'], 'fa_06': ['nahum'], 'fa_07': ['ammi'], 'fa_07b': ['ammi'], 'fa_08': ['ammi'],
 'fa_10b': ['landvermesser'],
 'du_02b': ['whateley'], 'du_03': ['whateley'], 'du_04b': ['wilbur'], 'du_05': ['wilbur', 'armitage'], 'du_05b': ['wilbur', 'armitage'], 'du_06': ['armitage', 'gelehrte'],
 'du_09': ['armitage'], 'du_09b': ['armitage'], 'du_10': ['armitage', 'gelehrte'], 'du_10b': ['armitage', 'gelehrte'], 'du_11': ['armitage'], 'du_12': ['gelehrte'],
 'du_13': ['armitage', 'gelehrte'], 'du_13b': ['armitage', 'gelehrte'],
 'in_01': ['reisender'], 'in_01b': ['reisender'], 'in_02': ['reisender'], 'in_03': ['reisender', 'diadem'], 'in_03b': ['diadem'], 'in_04b': ['diadem'], 'in_05': ['reisender'],
 'in_06': ['reisender'], 'in_06b': ['zadok'], 'in_07': ['reisender', 'zadok'], 'in_09b': ['zadok', 'reisender'], 'in_10': ['reisender'], 'in_10b': ['reisender'],
 'in_11': ['reisender'], 'in_12': ['reisender'], 'in_12b': ['diadem'], 'in_13': ['reisender'], 'in_14': ['reisender'], 'in_15': ['reisender'], 'in_15b': ['reisender', 'diadem'],
 'in_16': ['reisender'],
}
FARBE = ("The alien colour from the meteorite does not exist on earth: show it as a pale, unearthly shimmer hovering between violet, rose and green, like oil on water. "
         "It is the only thing in the picture that glows.")
SONDER = {
 'in_13b': 'No person in the foreground.',
 'in_14': 'No suitcase, both hands free.',
 'in_13': 'No suitcase, both hands free.',
 'in_12': 'No suitcase, both hands free.',
 'in_11b': 'No people, no creatures: only the empty courtyard, roofs and hatch.',
 'in_03': 'Miss Tilton holds up a big ring with several large iron keys, clearly visible in front of her dark dress.',
 'du_03b': 'The room is completely empty: no people, no lantern.',
 'fa_07': 'He is frozen with fear, listening with wide eyes, no smile. The stairs, walls and beams all around him glow clearly in the alien colour.',
 'fa_10': 'Exactly seven men, seen from behind.',
 'fa_09': 'There are no people in the picture at all.',
 'ct_09b': 'The widow stands inside the open doorway and hands the bundle outwards to Thurston, who stands on the steps outside with his hat in his hand.',
 'ct_06b': 'The city lies completely under water: only its greenish glow and dim outlines shine up through the unbroken dark surface. No boat, no people, nothing rises above the water.',
 'ct_02b': 'The young man wears a plain long nightshirt.',
 'ct_10': 'The carved creature on the door is only a weathered stone relief.',
 'ct_11': 'The giant shape is only a hazy silhouette in spray and mist, no details.',
 'fa_01b': 'The old man is Ammi Pierce at over eighty, white beard, plain farm clothes.',
 'fa_05': 'The flowering tree on the left and the bare maple on the right are two clearly separate trees.',
 'du_02': 'The boy looks about ten years old, dark-haired, long face, no beard, coat buttoned up to the chin. Lavinia is an albino woman of about thirty-five: snow-white crinkly hair, pale but not old face, no walking stick.',
 'du_02b': 'Wilbur looks about fifteen here, dark-haired, first dark fuzz on his cheeks, coat buttoned up to the chin.',
 'du_12b': 'The outline inside the powder cloud stays vague, no face, no limbs.',
 'in_07b': 'Captain Obed Marsh is a normal human sea captain.',
 'in_08': 'The island people are shown with dignity as individuals, no caricature. Polynesian island people: bark-cloth wraps, flower garlands, bare heads and whitish-gold arm rings and necklaces; no feathers, no headbands, no face paint.',
 'in_14b': 'The figures are black silhouettes against the moonlight, only their round eyes catch the light.',
 'in_16': 'Close view from behind his shoulder, the mirror fills most of the picture. He is bareheaded, in an open white shirt, no hat, no jacket, no suitcase. The face in the mirror is still his, but clearly changed: very large, bulging, unblinking eyes, a flatter nose and deep creased folds at both sides of the neck. Astonished, not frightened, no monster.',
}
SUCH = {}
for f in glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'buecher', 'lovecraft', 'levels', '*.json')):
    lv = json.load(open(f, encoding='utf-8'))
    for st in lv['schritte']:
        if st['mechanik'] == 'suchbild':
            SUCH[lv['id'].replace('_l', '_')] = [z['name'].replace('†', '') for z in st['ziele'] + st['stoerer']]

def prompt(name, motiv, quelle):
    nr = re.match(r'[a-z]{2}_\d\db?', name).group(0); kz = nr[:2]
    figuren = FIGUREN.get(nr, []); refs = [REF[f] for f in figuren]
    zusatz = [SONDER[nr]] if nr in SONDER else []
    if re.search(r'fremd\w*[ -]?(schillernd|Farb|farbig|Schiller)|schillernde[nr]? Farb|leuchtendes Gras|leuchtenden braunen', motiv): zusatz.append(FARBE)
    if nr in SUCH: zusatz.append('This is a hidden-object picture: each of the following must be clearly visible exactly once, well separated from the others, large enough to tap '
                                 'with a finger and easy to point at (named in German): ' + '; '.join(SUCH[nr]) + '.')
    teile = [STIL, ZEIT[kz]]
    if refs: teile.append('Use the uploaded images as references for the characters and objects.')
    if figuren: teile.append('Characters and objects: ' + '; '.join(f'({i}) {FIG[f]}' for i, f in enumerate(figuren, 1)) + '.')
    teile.append(f'Scene (described in German): {motiv}' + (' ' + ' '.join(zusatz) if zusatz else ''))
    teile.append('Camera and lighting as the scene suggests; one clear main subject, the background simple. All four corners show only scenery: no initials, no signatures, no marks.')
    teile.append(f'Avoid: {NEG}.')
    return f"### {name}.png · Referenzbilder: {', '.join(refs) if refs else 'keine'} · {quelle}\n```\n" + ' '.join(teile) + '\n```\n'

print('# Geschichten-Spiel – Bild-Prompts Lovecraft-Band')
print('Stand: 21.12.2026 · Gehört zu: bildstil-v0.2.md, spielplan-v0.1.md, drehbuch-cthulhu/-farbe/-dunwich/-innsmouth.md · erzeugt mit tools/erzeugen/bildprompts_lovecraft.py\n')
print('## 0. Festlegungen')
print('- Stil wie bildstil-v0.2 (dezent kolorierter Holzstich), Kleidung und Technik der 1920er Jahre bzw. um 1882, dunklere gedämpfte Palette†. Keine Künstler- oder Filmnamen. Randlos 9:16.')
print('- Rahmen englisch, Motiv deutsch wörtlich aus der **Bild:**-Zeile des Drehbuchs.')
print('- Dateinamen: `ct_`, `fa_`, `du_`, `in_` + Levelnummer der Geschichte, Lösungsbild mit `b`; Ordner buecher/lovecraft/bilder/.')
print('- Ab 13: keine Toten, keine Wunden, keine leidenden Tiere. Die Wesen erscheinen nur als Umriss, Relief oder Schatten.')
print('- Referenzbilder zuerst erzeugen. Gegenüber dem Spielplan getauscht: statt Johansen und Lavinia (je nur in einem Bild, Johansen dort winzig) der Landvermesser und Rice/Morgan (3 und 6 Bilder). Es bleiben 13.\n')
print('## 1. Referenzen\n')
for k in REF:
    print(f'### {REF[k]}.png · Referenzbilder: keine · Lovecraft')
    print(f'Motiv: {REF_TEXT[k]}')
    print('```\n' + f'{STIL_OBJ if k in OBJEKT else STIL_REF} {FIG[k][0].upper() + FIG[k][1:]}. Avoid: {NEG}.' + '\n```\n')
anzahl = 0; gesehen = set()
for kz, datei, werk in WERKE:
    text = open(f'{TEXTE}/drehbuch-{datei}.md', encoding='utf-8').read()
    for teil in re.split(r'\n(?=# Kapitel \d+ – )', text)[1:]:
        kap, titel = re.match(r'# Kapitel (\d+) – (.+)', teil).groups()
        print(f'## Kapitel {kap} – {titel} ({werk})\n')
        for zeile in re.findall(r'\*\*Bild:\*\* (.+)', teil):
            for name, motiv in re.findall(r'`(' + kz + r'_\d\db?_[a-z0-9-]+)\.png` – (.+?)(?= · Lösungsbild |$)', zeile):
                print(prompt(name, motiv.replace('†', '').rstrip('.') + '.', f'Lovecraft Kapitel {kap}')); anzahl += 1; gesehen.add(re.match(r'[a-z]{2}_\d\db?', name).group(0))
fehlt = (set(FIGUREN) | set(SONDER) | set(SUCH)) - gesehen
assert not fehlt, fehlt
print(f'<!-- {anzahl} Szenen- und Lösungsbilder, {len(REF)} Referenzbilder -->')
