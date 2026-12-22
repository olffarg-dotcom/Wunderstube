# Erzeugt die Bild-Prompts für Jane Eyre aus den **Bild:**-Zeilen der Drehbücher (drehbuch-kapitel-01.md … -14.md).
# Aufruf: python3 tools/erzeugen/bildprompts_jane_eyre.py > /mnt/project-files/buecher/jane-eyre/texte/bildprompts-jane-eyre.md
# (nach tools/erzeugen/jane_eyre.py, weil die Suchbild-Gegenstände aus den Level-Dateien kommen)
# Stil wie bildstil-v0.2 (kolorierter Holzstich), englisches Landhaus und Moor um 1830 bis 1840, gedämpfte Farben†. Keine Künstler- oder Filmnamen.
# Motivbeschreibung deutsch (aus dem Drehbuch), Rahmen englisch. Figuren werden an ihren Namen im Motiv erkannt; Ausnahmen in FIGUREN.
import glob, json, os, re
TEXTE = '/mnt/project-files/buecher/jane-eyre/texte'
STIL = ("Wood engraving illustration in the style of classic 19th-century novel illustrations, delicately hand-colored: fine black "
        "engraved linework with parallel hatching and cross-hatching remains dominant, soft transparent watercolor washes in a warm, muted palette "
        "(slate grey-blue, moss green, deep wine red, candlelight gold, heather violet), warm aged-paper tone in the highlights. "
        "Quietly mysterious, warm-hearted mood, suitable for children. Mobile game scene: vertical portrait format 9:16, full-bleed: the illustration fills the entire frame from "
        "edge to edge, no paper margin, no vignette. One clear main subject with a strong readable silhouette, large simple shapes, little fine detail.")
STIL_REF = STIL.split(' Mobile game scene')[0] + " Character reference: full body, standing, front view, plain light paper background, no scenery."
ZEIT = 'Period: northern England, about 1825 to 1840 (clothing, furniture, coaches and lamps of that time).'
NEG = ("text, letters, numbers, signatures, monograms, initials in the corners, watermarks, logos, frames, borders, paper margin, white edges, "
       "vignette, oval cut-out, speech bubbles, modern objects, electric light, photorealism, 3D render, anime, cartoon style, neon or saturated colors, blood, wounds, "
       "corpses, skulls, smoking, pipes, nudity, low necklines, kissing, a frightening face, a monster or ghost, exaggerated facial features, stereotypes, "
       "additional people who are not mentioned in the scene, resemblance to any film actor or film set, deformed hands, extra fingers, distorted faces, cluttered composition")
# Figuren: Buchangaben + Ergänzungen (†); Begründung in REF_TEXT
FIG = {
 'jane-kind': "Jane Eyre as a child of ten, small and thin, plain serious face with large attentive grey-green eyes, straight dark brown hair parted in the middle and tied back, simple grey wool dress with a white collar, dark stockings and shoes",
 'jane': "Jane Eyre, a petite, slender young woman of eighteen, plain, clever, calm face with large grey-green eyes, dark brown hair parted in the middle and tied in a simple low bun, simple high-necked black dress with a small white collar, no jewellery",
 'rochester': "Mr. Rochester, a broad-shouldered, athletic man of medium height in his late thirties, thick black hair falling over a square forehead, heavy dark eyebrows, large dark eyes, a strong stern face that is not handsome, clean-shaven with side-whiskers, dark tailcoat, dark waistcoat, white shirt and black cravat",
 'adele': "Adele, a lively little French girl of about eight, pale small-featured face, long light-brown curls down to the waist, pale pink dress with a sash, white stockings",
 'fairfax': "Mrs. Fairfax, a neat, small, kindly elderly lady with a widow's cap over grey hair, black silk dress, snow-white apron, a bunch of keys at the waist",
 'grace': "Grace Poole, a stout, square-built woman between thirty and forty with red hair under a white cap, a hard, plain, calm face, brown dress, checked apron and white neckerchief",
 'mrs-reed': "Mrs. Reed, a sturdy, square-shouldered woman of about thirty-six with light hair pinned up under a lace cap, a stern face with a strong chin, dark silk dress",
 'bessie': "Bessie, a slim young nursemaid with black hair, dark eyes and a friendly face, blue dress, white apron and cap",
 'helen': "Helen Burns, a thin, pale girl of about fourteen with brown hair tied back, calm thoughtful grey eyes, plain brown wool school dress with a white collar and pinafore",
 'temple': "Miss Temple, a tall, slender, graceful teacher of about twenty-eight with dark curls at the temples, pale clear forehead, gentle brown eyes, purple cloth dress with black velvet trim, a gold watch on her belt",
 'brocklehurst': "Mr. Brocklehurst, a very tall, gaunt man of about fifty, stiff as a pillar, long grim face with a large nose and bushy eyebrows, all in black: tightly buttoned long coat, black gloves, black hat in hand",
 'blanche': "Blanche Ingram, a tall, proud, beautiful young lady of about twenty-five with raven-black ringlets, dark eyes and a haughty smile, elegant high-necked white evening dress with an amber-coloured scarf",
 'mason': "Mr. Mason, a tall, pale man between thirty and forty with a smooth, soft oval face, brown hair and vague brown eyes, elegant grey-brown travelling clothes",
 'st-john': "St. John Rivers, a tall, slim young clergyman of about twenty-nine with fair hair, blue eyes and a strikingly regular, statue-like face, cool serious expression, plain black coat and white neckcloth",
 'diana': "Diana Rivers, a slender, graceful young woman of about twenty-six with thick darker brown hair in waves and braids, a lively, strong-willed, kind face, plain black mourning dress",
 'mary': "Mary Rivers, a slender young woman of about twenty-four with pale brown hair parted and smooth at both sides of the face, a gentle, reserved, kind face, plain black mourning dress",
 'hannah': "Hannah, a sturdy old countrywoman of about sixty-five with a wrinkled, honest face, white cap, dark grey wool dress, large apron",
 'rosamond': "Rosamond Oliver, a very pretty, cheerful young lady of about nineteen with long chestnut-brown curls, rosy cheeks, large dark eyes and dimples, high-necked white summer dress",
}
REF = {k: f'ref_{k}' for k in FIG} | {'jane-kind': 'ref_jane-kind', 'jane': 'ref_jane-eyre', 'fairfax': 'ref_mrs-fairfax', 'grace': 'ref_grace-poole', 'temple': 'ref_miss-temple', 'mason': 'ref_mr-mason',
      'rochester': 'ref_mr-rochester', 'brocklehurst': 'ref_mr-brocklehurst'}
REF_TEXT = {
 'jane-kind': 'Buch: zehn Jahre, klein, schmal, nicht hübsch. Kleidung †.',
 'jane': 'Buch: achtzehn, klein, zierlich, schlichtes schwarzes Kleid, glatt gescheiteltes Haar, „grüne“ Augen aus Mr. Rochesters Sicht. Frisur †.',
 'rochester': 'Buch: Ende dreißig, mittelgroß, breite Brust, schwarzes Haar, starke dunkle Brauen, eckige Stirn, strenge Züge, nicht schön.',
 'adele': 'Buch: sieben oder acht, blass, kleine Züge, Lockenfülle bis zur Taille. Kleid †.',
 'fairfax': 'Buch: zierliche ältere Dame, Witwenhaube, schwarzes Seidenkleid, schneeweiße Schürze.',
 'grace': 'Buch: dreißig bis vierzig, untersetzt, rotes Haar, hartes, unschönes Gesicht, braunes Kleid, karierte Schürze.',
 'mrs-reed': 'Buch: Mitte dreißig, kräftig, breite Schultern, starkes Kinn, helles Haar.',
 'bessie': 'Buch: schlank, schwarzes Haar, dunkle Augen, gutmütig. Kleidung †.',
 'helen': 'Buch: vierzehn, dünn, blass, ruhiger Blick. Haarfarbe †, Schulkleid aus dem Buch.',
 'temple': 'Buch: groß, schlank, dunkle Locken an den Schläfen, braune Augen, violettes Kleid mit schwarzem Samt, goldene Uhr.',
 'brocklehurst': 'Buch: lang, steif, schwarz gekleidet, große Nase, buschige Brauen.',
 'blanche': 'Buch: groß, rabenschwarze Locken, stolz, weißes Kleid, bernsteinfarbene Schärpe.',
 'mason': 'Buch: groß, dreißig bis vierzig, blass, weiches ovales Gesicht, braune Augen.',
 'st-john': 'Buch: achtundzwanzig bis dreißig, groß, schlank, griechisches Profil, blaue Augen, blondes Haar.',
 'diana': 'Buch: schlank, dunklere Flechten in Wogen, willensstark; Trauerkleid.',
 'mary': 'Buch: schlank, hellbraunes gescheiteltes Haar, sanft, zurückhaltend; Trauerkleid.',
 'hannah': 'Buch: ältere, ländliche Dienerin. Aussehen †.',
 'rosamond': 'Buch: vollkommen schön, lange kastanienbraune Locken, Grübchen, weißes Kleid.',
}
# Namen im Motiv → Figur
NAMEN = [('rochester', r'Mr\. Rochester(?!s (?:Hände|Gesicht|Erzählung))'), ('adele', r'Adele'), ('fairfax', r'Mrs\. Fairfax'), ('grace', r'Grace'), ('mrs-reed', r'Mrs\. Reed|Tante'), ('bessie', r'Bessie'), ('helen', r'Helen'),
         ('temple', r'Miss Temple(?!s)'), ('brocklehurst', r'Brocklehurst'), ('blanche', r'Blanche'), ('mason', r'Mr\. Mason'), ('st-john', r'St\. John'), ('diana', r'Diana'), ('mary', r'Mary'), ('hannah', r'Hannah'), ('rosamond', r'Rosamond (?:\(|sagt|streichelt)')]
# Bilder, bei denen die Namen im Motiv nicht reichen oder täuschen
FIGUREN = {
 '01_03b': [], '01_05': ['brocklehurst', 'jane-kind', 'mrs-reed'], '03_03': ['jane-kind'], '05_02': [], '05_05': ['jane'], '06_02': ['jane'], '07_02': ['jane'], '07_02b': ['jane'], '07_03': [], '09_01b': ['rochester', 'jane'], '09_02b': ['rochester', 'jane'],
 '09_04b': ['rochester'], '12_03b': ['diana', 'mary', 'st-john', 'jane'], '14_05b': ['jane', 'rochester'], '14_02b': ['rochester'], '14_04': ['jane', 'rochester'],
}
BRAUT = 'Jane wears a simple high-necked white wedding dress and a plain white veil.'
BLIND = 'Mr. Rochester is blind now: his eyelids are lowered, a small pale healed scar on his forehead, longer unkempt black hair; his left forearm is always hidden inside his coat, only his right hand is visible.'
TRAUER = 'Bertha is an ill woman, shown with dignity and compassion, not as a monster.'
SONDER = {
 '01_01': 'The open book is very large and tilted towards the viewer in the lower half of the picture; it shows one single picture that is more than half as wide as the whole image, with the rocks, the broken boat and the moon each large and far apart. Rain outside.', '01_01b': 'Eliza is a blonde girl of about thirteen in a neat green dress, not a maid; John is a big, heavy boy of fourteen in a dark jacket; both are rich children in an elegant breakfast room. Jane peeps out from behind the red window curtain.', '01_02': 'Nobody is hurt.', '01_03': 'No ghost, no other person in the room.', '01_03b': 'Exterior view through a window pane.', '01_04': 'Mr. Lloyd is an elderly apothecary with small, clever grey eyes.',
 '02_02': 'The girls all wear the same brown wool dresses with white collars.', '02_01': 'Jane wears a dark travelling coat and a bonnet.', '02_03b': 'Jane wears a white nightgown with a shawl.', '02_05': 'Jane wears the brown wool school dress. She sits large in the foreground on the last bench and holds a slate in front of her face, only her worried eyes look over it. Mr. Brocklehurst and the three elegantly dressed, proud ladies stand at the front of the room in the background. It is a girls school: every pupil is a girl in a brown dress with long hair tied back, no boys at all.',
 '02_05b': 'Jane wears the brown wool school dress.', '02_02b': 'All girls wear brown wool school dresses.', '02_03': 'Jane wears the brown wool school dress.', '02_04': 'Both girls wear brown wool school dresses.', '02_04b': 'Both girls wear brown wool school dresses.',
 '03_01': 'Both girls wear brown wool school dresses.', '03_01b': 'Both girls wear brown wool school dresses.', '03_02': 'Jane wears the brown wool school dress.', '03_02b': 'Jane wears the brown wool school dress.', '03_03': 'Both girls wear brown wool school dresses. The other girl is a cheerful blonde of about thirteen.',
 '03_03b': 'Jane wears the brown wool school dress.', '03_04': 'Jane wears a white nightgown. Peaceful, tender mood; Helen is awake and smiles.', '03_04b': 'The gravestone is completely blank.', '03_05b': 'Bessie is now about thirty, well dressed in a plaid shawl and bonnet.',
 '04_04': 'Jane is the only person in the picture.', '04_05': 'The big dog is a long-haired black and white Newfoundland dog.', '04_05b': 'The big dog is a long-haired black and white Newfoundland dog.', '05_01': 'Pilot is a big long-haired black and white Newfoundland dog.',
 '05_02': 'First watercolour: the big black bird sits on top of the mast of a half-sunken ship and holds a wide golden bracelet in its beak. Second watercolour: the woman has one large, bright shining star in the middle of her forehead. Third watercolour: iceberg and northern lights. Only two male hands are visible at the edge, no people. Exactly three separate watercolours, each filling a third of the picture height.', '05_04': 'Pilot is a big long-haired black and white Newfoundland dog. Father-like calm conversation while walking.', '05_05': 'Nobody is hurt. Mr. Rochester is only an outline under the blanket.', '05_05b': 'Mr. Rochester wears a long dressing gown over shirt and trousers; Jane wears a dress with a shawl.',
 '06_01': 'Jane wears a black dress.', '06_03b': 'Blanche wears a violet riding habit and a small hat with a veil.', '06_04': 'Lady Ingram wears a turban of golden cloth. Jane is small and half hidden behind the red curtain at the window.', '06_04b': 'Jane wears a silver-grey silk dress.',
 '06_05': 'A tableau vivant played by guests; Blanche wears a long white robe with a crimson sash, the seated man a wide plain cloak.', '06_05b': 'It is only a theatre scene; light paper chains.',
 '07_02': 'The seated figure wears a wide red cloak and a broad black hat tied with a cloth, the face completely in shadow, no pipe.', '07_02b': 'The seated figure wears a wide red cloak and a broad black hat tied with a cloth, the face completely in shadow, no pipe.',
 '07_03': 'Exactly one person: the seated figure. The face is hidden in the shadow of the hat.', '07_03b': 'On the floor lie a wide red cloak and one broad-brimmed soft black hat, no top hat. Evening, candlelight, library with bookshelves.', '07_04': 'Jane wears a dress.', '07_05': 'Mr. Mason is pale but calm, his arm neatly bandaged in white, no blood.',
 '08_01b': 'Friendly, playful mood.', '08_03': 'Mrs. Reed is now older and ill, grey-blonde hair, in bed. The letter shows no readable writing.', '08_03b': 'Mrs. Reed is now older and ill, grey-blonde hair, in bed.', '08_04': 'Jane is a small figure on the path.',
 '09_04': 'The moon is a pale day moon.', '09_04b': 'Dreamlike, delicate. The fairy is a tiny glowing woman with simple brown hair.', '09_03': 'Jane wears a simple lilac cotton dress and bonnet.', '09_03b': 'Jane wears a simple lilac cotton dress.', '09_01b': 'Evening dusk with a deep red sunset sky and the first star, orchard garden in half-light. The large moth is clearly visible in the air between them.', '09_02': 'Respectful distance between them.',
 '10_01': 'Jane wears a dark dress and a shawl blowing in the wind. The moon is seen exactly through the gap of the split tree. Pilot is a big long-haired black and white Newfoundland dog. No rider visible yet.', '10_01b': 'Jane sits in front of him on the black horse, wrapped in his cloak.',
 '10_02': 'The tall woman is seen only from behind, long dark hair, long white gown; the mirror shows only darkness and candlelight, no face. Jane wears a white nightgown.', '10_02b': 'Jane wears a white nightgown and a shawl. The torn veil lies flat on the carpet in two halves.',
 '10_03': BRAUT, '10_03b': BRAUT + ' The two strangers at the side are seen from behind.', '10_04': BRAUT + ' Mr. Briggs is a sober, grey-haired solicitor of about fifty with spectacles.', '10_04b': BRAUT,
 '10_05': BRAUT + ' ' + TRAUER + ' She is tall, with long dark greying hair and a plain grey dress, seen from the side and turned away in the shadow at the back.', '10_05b': 'Jane wears her old black dress; the white dress lies on the bed.',
 '11_01b': 'A pale daydream picture, Jane alone.', '11_03': 'Jane wears a straw bonnet, a shawl and a grey dress and carries her shoes and a small bundle.', '11_03b': 'Jane wears a straw bonnet, a shawl and a grey dress.', '11_04': 'Jane wears a straw bonnet, a shawl and a grey dress, empty hands. The signpost arms are blank. No house anywhere.',
 '11_04b': 'Jane lies peacefully asleep in the high heather, a shawl over her. No house, no other person.', '11_05': 'Jane is a tiny figure in the foreground, wet shawl. No other person.', '11_05b': 'Seen from outside through the small window.',
 '12_01': 'Jane wears a wet grey dress and shawl.', '12_01b': 'Jane wears a wet grey dress.', '12_04': 'Exactly one teacher, Jane. The blackboard shows only one simple drawn apple instead of a letter.', '12_04b': 'Carlo is an old brown and white pointer dog.', '12_05': 'The watch lies open on the table without readable numbers.',
 '12_05b': 'He puts the pocket watch away.', '12_06': 'The sheet shows only a few blots of blue and red paint at its edge.', '12_06b': 'Jane is alone. The sheet is blank except for a few blots of paint.',
 '13_01': 'His coat is covered with snow.', '13_01b': 'The strip of paper is very small.', '13_02b': 'Exactly four equal small stacks of gold coins.', '13_03b': 'Carlo is an old brown and white pointer dog. Diana and Mary wear travelling cloaks and bonnets.', '13_05b': 'Jane is alone in the picture, wearing a dark dress and shawl.',
 '14_01': 'Jane wears a grey travelling dress and bonnet; she is the only person. No roof, no intact chimney on the ruin; one big fallen brick chimney lies in the rubble.', '14_01b': 'Jane wears a grey travelling dress and bonnet and is the only person.', '14_02': 'The innkeeper is a friendly, stout, elderly man.',
 '14_02b': 'Calm, brave rescue; nobody is hurt, nobody on the roof.', '14_03': 'Jane is a small figure in a travelling cloak and bonnet. No light in the house, nobody else.', '14_03b': BLIND, '14_04': BLIND + ' Pilot is a big long-haired black and white Newfoundland dog. Jane wears a dark travelling dress.',
 '14_04b': BLIND, '14_05': 'Jane is about twenty-nine and wears a pale blue dress with a gold watch chain. Mr. Rochester is about fifty, some grey at the temples, eyes open and seeing, happy; his left forearm hidden inside his coat. The boy is about four with black eyes and black hair. Diana and Mary wear bright summer dresses and bonnets. Adele is now about sixteen.',
 '14_05b': 'Both seen from behind. His left forearm is hidden inside his coat; Jane holds his right hand. Pilot is a big long-haired black and white Newfoundland dog.',
}
def figuren_von(nr, motiv):
    """Figuren aus den Namen im Motiv, Jane zuerst als Kind (bis Kapitel 3, Level 4), dann erwachsen."""
    if nr in FIGUREN: return FIGUREN[nr]
    liste = [k for k, muster in NAMEN if re.search(muster, motiv)]
    if re.search(r'\bJane\b', motiv): liste.insert(0, 'jane-kind' if nr < '03_04b' else 'jane')
    return liste[:5]
SUCH = {}
for f in glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'buecher', 'jane-eyre', 'levels', '*.json')):
    lv = json.load(open(f, encoding='utf-8'))
    for st in lv['schritte']:
        if st['mechanik'] == 'suchbild':
            SUCH[lv['id'][2:].replace('_l', '_')] = [z['name'].replace('†', '') for z in st['ziele'] + st['stoerer']]

# Kleidung aus der Vorlage weglassen, wenn das Bild andere Kleidung verlangt; ganze Beschreibung ersetzen, wo Jahre vergangen sind
KLEID = {'jane': ', simple high-necked black dress', 'jane-kind': ', simple grey wool dress', 'blanche': ', elegant high-necked white evening dress', 'rochester': ', dark tailcoat'}
KLEID_WORT = {'jane': 'Jane', 'jane-kind': '(?:Jane|girls)', 'blanche': 'Blanche', 'rochester': 'Mr\\. Rochester'}
ANDERS = {'14_05': {
    'jane': 'Jane Eyre, now about twenty-nine, petite, plain, clever, happy face with large grey-green eyes, dark brown hair parted in the middle and tied in a low bun',
    'rochester': 'Mr. Rochester, now about fifty, broad-shouldered, black hair with some grey at the temples, heavy dark eyebrows, dark coat',
    'adele': 'Adele, now a friendly young girl of about sixteen, long light-brown curls, light summer dress',
    'diana': 'Diana, about thirty-five, thick darker brown hair in waves, lively face', 'mary': 'Mary, about thirty-three, pale brown hair parted and smooth, gentle face'}}

def beschreibung(f, nr):
    if f in ANDERS.get(nr, {}): return ANDERS[nr][f]
    if f in KLEID and re.search(KLEID_WORT[f] + r' wears?\b|' + KLEID_WORT[f] + r' (?:also )?wear ', SONDER.get(nr, '')): return FIG[f].split(KLEID[f])[0]
    return FIG[f]

def prompt(name, motiv, quelle):
    nr = re.match(r'je(\d\d_\d\db?)_', name).group(1)
    figuren = figuren_von(nr, motiv); refs = [REF[f] for f in figuren]
    zusatz = [SONDER[nr]] if nr in SONDER else []
    if nr in SUCH: zusatz.append('This is a hidden-object picture: each of the following must be clearly visible exactly once, well separated from the others, large enough to tap '
                                 'with a finger and easy to point at (named in German): ' + '; '.join(SUCH[nr]) + '.')
    teile = [STIL, ZEIT]
    if refs: teile.append('Use the uploaded images as references for the characters.')
    if figuren: teile.append('Characters: ' + '; '.join(f'({i}) {beschreibung(f, nr)}' for i, f in enumerate(figuren, 1)) + '.')
    teile.append(f'Scene (described in German): {motiv}' + (' ' + ' '.join(zusatz) if zusatz else ''))
    teile.append('Camera and lighting as the scene suggests; one clear main subject, the background simple. The painted scene continues past all four edges of the picture: no brushed, faded or torn paper edge, no border line. All four corners show only scenery: no initials, no signatures, no marks.')
    teile.append(f'Avoid: {NEG}.')
    return f"### {name}.png · Referenzbilder: {', '.join(refs) if refs else 'keine'} · {quelle}\n```\n" + ' '.join(teile) + '\n```\n'

print('# Geschichten-Spiel – Bild-Prompts Jane Eyre')
print('Stand: 22.12.2026 · Gehört zu: bildstil-v0.2.md, spielplan-v0.1.md, drehbuch-kapitel-01 bis -14.md · erzeugt mit tools/erzeugen/bildprompts_jane_eyre.py\n')
print('## 0. Festlegungen')
print('- Stil wie bildstil-v0.2 (dezent kolorierter Holzstich), englisches Landhaus und Moor um 1830 bis 1840, gedämpfte Farben†. Keine Künstler- oder Filmnamen. Randlos 9:16.')
print('- Rahmen englisch, Motiv deutsch wörtlich aus der **Bild:**-Zeile des Drehbuchs.')
print('- Dateinamen: `jeNN_MM_…` (Kapitel, Level), Lösungsbild mit `b`; Ordner buecher/jane-eyre/bilder/.')
print('- Für Kinder: kein Blut, keine Toten, keine Pfeifen, keine Küsse. Bertha als kranker Mensch, abgewandt, kein Schreckbild.')
print('- Mr. Rochester ist ab Kapitel 14 blind, sein linker Unterarm bleibt im Rock verborgen.')
print('- Referenzbilder zuerst erzeugen.\n')
print('## 1. Referenzen\n')
for k in REF:
    print(f'### {REF[k]}.png · Referenzbilder: keine · Jane Eyre')
    print(f'Motiv: {REF_TEXT[k]}')
    print('```\n' + f'{STIL_REF} {FIG[k][0].upper() + FIG[k][1:]}. Avoid: {NEG}.' + '\n```\n')
anzahl = 0; gesehen = set()
for kap in range(1, 15):
    text = open(f'{TEXTE}/drehbuch-kapitel-{kap:02d}.md', encoding='utf-8').read()
    titel = re.search(r'Drehbuch Kapitel \d+ „([^“]+)“', text).group(1)
    print(f'## Kapitel {kap} – {titel}\n')
    for zeile in re.findall(r'\*\*Bild:\*\* (.+)', text):
        for name, motiv in re.findall(r'`(je\d\d_\d\db?_[a-z0-9-]+)\.png` – (.+?)(?= · Lösungsbild |$)', zeile):
            motiv = motiv.replace('†', '').replace(', kurze Pfeife', '').replace(' (alle Fundstücke deutlich sichtbar)', '').replace(' (alle Fundstücke deutlich)', '')
            print(prompt(name, motiv.rstrip('.') + '.', f'Jane Eyre Kapitel {kap}')); anzahl += 1; gesehen.add(name[2:].split('_')[0] + '_' + name.split('_')[1])
fehlt = (set(FIGUREN) | set(SONDER) | set(SUCH)) - gesehen
assert not fehlt, fehlt
assert anzahl == 140, anzahl
print(f'<!-- {anzahl} Szenen- und Lösungsbilder, {len(REF)} Referenzbilder -->')
