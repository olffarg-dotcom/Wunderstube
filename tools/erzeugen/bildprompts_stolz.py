# Erzeugt die Bild-Prompts für „Stolz und Vorurteil“ aus den **Bild:**-Zeilen der Drehbücher (drehbuch-kapitel-01.md … -12.md).
# Aufruf: python3 tools/erzeugen/bildprompts_stolz.py > /mnt/project-files/buecher/stolz-und-vorurteil/texte/bildprompts-stolz-und-vorurteil.md
# (nach tools/erzeugen/stolz.py, weil die Suchbild-Gegenstände aus den Level-Dateien kommen)
# Stil wie bildstil-v0.2 (kolorierter Holzstich), England um 1811, Garten- und Stofffarben†. Keine Künstler- oder Filmnamen.
# Motiv deutsch (aus dem Drehbuch), Rahmen englisch. Figuren werden an ihren Namen im Motiv erkannt; Ausnahmen stehen in FIGUREN.
import glob, json, os, re
TEXTE = '/mnt/project-files/buecher/stolz-und-vorurteil/texte'
STIL = ("Wood engraving illustration in the style of classic 19th century novel illustrations, delicately hand-colored: fine black "
        "engraved linework with parallel hatching and cross-hatching remains dominant, soft transparent watercolor washes in a warm, muted palette "
        "(sage green, cream, dusty rose, slate blue, honey brown, candlelight gold), warm aged-paper tone in the highlights. "
        "Witty, warm-hearted mood, suitable for children. Mobile game scene: vertical portrait format 9:16, full-bleed: the illustration fills the entire frame from "
        "edge to edge, no paper margin, no vignette. One clear main subject with a strong readable silhouette, large simple shapes, little fine detail.")
STIL_REF = STIL.split(' Mobile game scene')[0] + " Character reference: full body, standing, front view, plain light paper background, no scenery."
ZEIT = ('Period: rural England around 1811, Regency era (high-waisted long dresses, bonnets, tailcoats, breeches and boots, cravats, candlelight, horse-drawn carriages). '
        'Letters, books and signs show only unreadable squiggles.')
NEG = ("text, letters, numbers, signatures, monograms, initials in the corners, watermarks, logos, frames, borders, paper margin, white edges, "
       "vignette, oval cut-out, speech bubbles, modern objects, photorealism, 3D render, anime, cartoon style, neon or saturated colors, kissing, embracing couples, low necklines, "
       "crinolines, powdered wigs, smoking, pipes, additional main characters who are not described, the same person appearing twice, resemblance to any film actor or film set, "
       "deformed hands, extra fingers, distorted faces, cluttered composition")
# Figuren: Buchangaben + Ergänzungen (†); Begründung in REF_TEXT
FIG = {
 'elizabeth': "Elizabeth Bennet, a slender, lively young woman of twenty with dark brown hair pinned up with a few loose curls, strikingly lively dark eyes and an amused, intelligent smile, simple cream-white high-waisted dress with a moss-green sash",
 'jane': "Jane Bennet, a beautiful, gentle young woman of twenty-two with honey-blonde pinned-up hair, soft blue eyes and a calm, kind smile, pale blue high-waisted dress",
 'mary': "Mary Bennet, a plain, serious girl of about eighteen with smoothly parted mid-brown hair and small round spectacles, high-necked grey-brown dress",
 'kitty': "Kitty Bennet, a thin, delicate girl of about seventeen with light brown curls and a slightly plaintive face, pale yellow high-waisted dress",
 'lydia': "Lydia Bennet, a tall, sturdy, cheerful girl of fifteen with a fresh complexion, thick chestnut curls and a cheeky grin, dusty-rose high-waisted dress with many ribbons",
 'mrs-bennet': "Mrs. Bennet, a plump, still pretty woman of about forty-five with greying blonde curls under a frilly lace cap, excited face and restless hands, plum-coloured dress with a lace shawl",
 'mr-bennet': "Mr. Bennet, a lean gentleman of about fifty-five with short grey hair, twinkling ironic eyes and small reading glasses, old-fashioned dark green coat, waistcoat, breeches and stockings",
 'bingley': "Mr. Bingley, a friendly, good-looking gentleman of twenty-two with tousled reddish-blond hair and a sunny open smile, light blue tailcoat, white cravat, buff breeches, boots",
 'caroline': "Caroline Bingley, a tall, elegant, haughty young lady of about twenty-four with sleek dark blonde hair piled high and a pointed smile, fashionable burnt-orange silk dress with fine jewellery",
 'darcy': "Mr. Darcy, a tall, handsome gentleman of twenty-eight with short wavy dark hair, noble serious face and dark eyes, black tailcoat, white cravat, dark grey waistcoat, light breeches, black boots",
 'charlotte': "Charlotte Lucas, a sensible, plain-looking woman of twenty-seven with ash-brown hair in a simple bun and a clever calm face, plain slate-blue dress with a white collar",
 'collins': "Mr. Collins, a tall, heavy-looking young clergyman of twenty-five with flat brown hair and a solemn, self-important expression, black clerical coat and breeches, white neck bands",
 'wickham': "Mr. Wickham, a very handsome, charming officer of about twenty-eight with dark blond hair, side-whiskers and an engaging smile, red militia uniform coat with plain facings, white breeches, black boots",
 'lady-catherine': "Lady Catherine de Bourgh, a tall, large, imperious lady of about fifty-five with strongly marked features and piled grey hair with a dark feather, magnificent dark violet silk gown, ebony walking stick",
 'georgiana': "Georgiana Darcy, a tall, shy girl of sixteen with dark hair, gentle face and lowered eyes, simple white muslin dress with a pale lilac ribbon",
 'fitzwilliam': "Colonel Fitzwilliam, a cheerful man of about thirty, not handsome but very likeable, with short sandy hair, dark blue civilian tailcoat, white cravat, riding boots",
 'tante': "Mrs. Gardiner, an elegant, warm-hearted woman in her mid-thirties with brown hair under a neat bonnet, forest-green travelling dress",
 'onkel': "Mr. Gardiner, a sensible, good-humoured London merchant of about forty with short brown hair and a round friendly face, brown coat, cream waistcoat, plain dark hat",
}
REF = {k: f'ref_sv-{k}' for k in FIG}  # „sv-“, weil auch Jane Eyre eine ref_jane hat
REF_TEXT = {
 'elizabeth': 'Buch: zwanzig, schöne dunkle Augen, lebhaft, leichte Figur. Haarfarbe und Kleid †.',
 'jane': 'Buch: Anfang zwanzig, die Schönste, sanft. Haarfarbe und Kleid †.',
 'mary': 'Buch: die Unscheinbarste, liest viel. Brille und Kleid †.',
 'kitty': 'Buch: zart, hustet. Aussehen sonst †.',
 'lydia': 'Buch: fünfzehn, groß, kräftig, frische Farben, fröhlich. Haar und Kleid †.',
 'mrs-bennet': 'Buch: war einmal schön, aufgeregt. Aussehen sonst †.',
 'mr-bennet': 'Buch: spöttisch, liest gern. Aussehen †.',
 'bingley': 'Buch: gut aussehend, freundliches Gesicht, trägt einmal einen blauen Rock. Haarfarbe †.',
 'caroline': 'Buch: elegant, vornehm, hochmütig. Aussehen sonst †.',
 'darcy': 'Buch: groß, schöne Züge, vornehme Haltung, achtundzwanzig. Haarfarbe und Kleidung †.',
 'charlotte': 'Buch: siebenundzwanzig, vernünftig, nie hübsch gewesen. Aussehen sonst †.',
 'collins': 'Buch: fünfundzwanzig, groß, schwerfällig, feierlich. Kleidung †.',
 'wickham': 'Buch: sehr gut aussehend, angenehmes Benehmen, Offizier. Haarfarbe †.',
 'lady-catherine': 'Buch: groß, stattlich, stark ausgeprägte Züge. Kleidung und Stock †.',
 'georgiana': 'Buch: sechzehn, groß, sanft, schüchtern. Haarfarbe und Kleid †.',
 'fitzwilliam': 'Buch: um die dreißig, nicht schön, aber ein Gentleman. Kleidung †.',
 'tante': 'Buch: einige Jahre jünger als Mrs. Bennet, klug, elegant. Aussehen sonst †.',
 'onkel': 'Buch: vernünftig, Gentleman, Kaufmann. Aussehen †.',
}
NAMEN = [('mr-bennet', r'Mr\. Bennet|der Vater'), ('mrs-bennet', r'Mrs\. Bennet'), ('elizabeth', 'Elizabeth'), ('darcy', r'Mr\. Darcy'), ('jane', 'Jane'), ('bingley', r'Mr\. Bingley'),
         ('collins', r'Mr\. Collins'), ('wickham', 'Wickham'), ('lady-catherine', 'Lady Catherine'), ('caroline', 'Caroline|Bingley-Schwestern'), ('charlotte', 'Charlotte'), ('lydia', 'Lydia'),
         ('kitty', 'Kitty'), ('mary', 'Mary'), ('georgiana', 'Georgiana'), ('fitzwilliam', 'Fitzwilliam'), ('tante', 'Tante|Gardiners'), ('onkel', 'Onkel|Gardiners')]
# Ausnahmen: Name fällt, ohne dass die Figur im Bild ist, oder die Figur ist ohne Namen im Bild. Die ersten fünf bekommen ein Referenzbild.
FIGUREN = {
 '01_01b': ['bingley'], '01_03b': ['mrs-bennet', 'mr-bennet', 'lydia', 'kitty'], '01_05b': ['elizabeth', 'charlotte', 'jane'], '02_02b': ['elizabeth', 'bingley', 'darcy', 'caroline'],
 '02_03b': ['darcy', 'caroline'], '02_04': ['mrs-bennet', 'elizabeth', 'kitty', 'caroline', 'darcy', 'lydia', 'bingley'], '03_01': ['mr-bennet', 'elizabeth', 'lydia', 'kitty', 'jane', 'mary', 'mrs-bennet'],
 '03_01b': ['collins', 'mr-bennet', 'elizabeth', 'jane', 'lydia', 'kitty', 'mary'], '03_03': ['wickham', 'darcy', 'collins', 'elizabeth', 'lydia', 'kitty', 'bingley', 'jane'],
 '04_01': ['bingley', 'collins', 'lydia', 'darcy', 'elizabeth'], '04_02b': ['elizabeth', 'darcy'], '05_04': ['jane'], '06_05': ['elizabeth', 'fitzwilliam'], '06_05b': ['elizabeth'],
 '07_01': ['darcy', 'elizabeth'], '09_04': ['georgiana', 'elizabeth', 'darcy', 'bingley'], '11_03': ['bingley', 'darcy', 'mrs-bennet', 'kitty', 'elizabeth', 'jane'],
 '12_03b': ['elizabeth', 'darcy'], '12_05': ['elizabeth', 'darcy', 'georgiana', 'jane', 'bingley', 'kitty', 'mr-bennet', 'tante', 'onkel'],
}
ZIVIL = 'Mr. Wickham is not a soldier yet: he wears a dark blue civilian coat instead of the red uniform.'
GEMALT = 'The two men are only soft, pale thought images above her, not real persons in the park.'
SONDER = {
 '10_01b': 'A simple timbered inn room, the door leads to an inn corridor. Elizabeth is pale and desperate, close to tears, no smile.',
 '08_01b': 'Inside a plain horse-drawn coach with two facing benches, no luggage nets, no hanging straps. Exactly five young women of about sixteen to twenty-two squeezed together, all adults or teenagers, no children: Elizabeth, Lydia, Jane in pale blue, Kitty in pale yellow and Maria in grey.',
 '07_03b': 'She looks shaken and serious, wide eyes, no smile.',
 '07_02b': 'Night, oil lamp. She is crying, tears on her cheeks, handkerchief close to her face, no smile.',
 '05_02': 'Elizabeth looks shocked and appalled, mouth slightly open, no smile.',
 '04_04b': 'Indoors: a hallway inside the house, she presses her ear against a closed inner room door.',
 '02_03b': 'Exactly two persons in the picture, nobody else, no figure in the background.',
 '01_03b': 'Only the two youngest daughters are hugged.', '01_04': 'The second Bingley sister resembles Caroline but wears a dark red dress.', '02_01': 'Jane wears a hooded travelling cloak.',
 '02_04': 'Seven persons in total.', '02_05': 'Mr. Hurst is a stout sleeping gentleman of about thirty-five.', '03_03': ZIVIL + ' Only Mr. Denny wears a red uniform coat.', '03_03b': ZIVIL,
 '04_01': 'Mr. Denny wears a red uniform coat and has dark hair. Elizabeth is seen from behind.', '05_01b': 'No person recognisable.', '05_05b': 'The young lady with the muff is freckled with red hair.',
 '06_01': 'The two ladies in the carriage are small.', '06_02': 'Sir William is a stout, beaming gentleman of about fifty-five; Maria is a frightened girl of about sixteen.',
 '07_01b': 'They keep a clear distance and do not touch. Indoors: the small parsonage sitting room at night, oil lamp, dark window. Not outdoors. Serious, tense mood, no smile.', '07_02': 'They keep a clear distance. Evening, oil lamp, dark window. Elizabeth is clearly angry, eyebrows drawn together, flushed cheeks.', '07_04': GEMALT, '07_04b': GEMALT, '08_05b': 'The chambermaid is a friendly girl with a white cap.',
 '09_01': 'An invented country house, not a real building. The travellers are small and seen from behind. The house is large, wide and symmetrical, honey-coloured stone, three storeys, flat roof with balustrade, clearly the biggest building in the picture.', '09_01b': 'Mrs. Reynolds is a dignified woman of about sixty with white hair, a white cap and a black dress. No other person.',
 '09_02': 'Mrs. Reynolds is a dignified woman of about sixty with white hair, a white cap and a black dress.', '09_02b': 'Mr. Darcy appears only as a painted life-size portrait on the wall. Elizabeth is the only real person.',
 '10_03': 'Colonel Forster is an officer of about forty in a red uniform coat.', '11_02b': 'Mrs. Younge is a suspicious-looking woman of about forty in a worn dark dress.',
 '11_03': 'The two riders are clearly visible outside through the large window. Kitty is a young woman of seventeen, as tall as her mother, no child.', '12_03': 'No embrace.', '12_03b': 'Seen from behind, not touching.', '12_05b': 'No person in the picture.',
}
SUCH = {}
for f in glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'buecher', 'stolz-und-vorurteil', 'levels', '*.json')):
    lv = json.load(open(f, encoding='utf-8'))
    for st in lv['schritte']:
        if st['mechanik'] == 'suchbild':
            SUCH[lv['id'][2:].replace('_l', '_')] = [z['name'].replace('†', '') for z in st['ziele'] + st['stoerer']]

def prompt(name, motiv, quelle):
    nr = re.match(r'sv(\d\d_\d\db?)_', name).group(1)
    figuren = FIGUREN.get(nr) or [f for f, muster in NAMEN if re.search(muster, motiv)]
    refs = [REF[f] for f in figuren[:5]]
    zusatz = [SONDER[nr]] if nr in SONDER else []
    if nr in SUCH: zusatz.append('This is a hidden-object picture: each of the following must be clearly visible exactly once, well separated from the others, large enough to tap '
                                 'with a finger and easy to point at (named in German): ' + '; '.join(SUCH[nr]) + '.')
    teile = [STIL, ZEIT]
    if refs: teile.append('Use the uploaded images as references for the characters, in this order.' if len(figuren) <= 5 else 'Use the uploaded images as references for characters 1 to 5, in this order; the others are only described.')
    if figuren: teile.append('Characters: ' + '; '.join(f'({i}) {FIG[f]}' for i, f in enumerate(figuren, 1)) + '.')
    teile.append(f'Scene (described in German): {motiv}' + (' ' + ' '.join(zusatz) if zusatz else ''))
    teile.append('Clothing follows the scene (coats and bonnets outdoors, ball gowns at balls) but keeps each person\'s colours. Camera and lighting as the scene suggests; one clear main subject, the background simple. '
                 'The painted scene continues past all four edges of the picture: no brushed, faded or torn paper edge, no border line. All four corners show only scenery: no initials, no signatures, no marks.')
    teile.append(f'Avoid: {NEG}.')
    return f"### {name}.png · Referenzbilder: {', '.join(refs) if refs else 'keine'} · {quelle}\n```\n" + ' '.join(teile) + '\n```\n'

print('# Geschichten-Spiel – Bild-Prompts Stolz und Vorurteil')
print('Stand: 22.12.2026 · Bilder freigegeben 22.12. (mit Spiel-Hörbuch bis 9 $) · Gehört zu: bildstil-v0.2.md, spielplan-v0.1.md, drehbuch-kapitel-01 bis -12.md · erzeugt mit tools/erzeugen/bildprompts_stolz.py\n')
print('## 0. Festlegungen')
print('- Stil wie bildstil-v0.2 (dezent kolorierter Holzstich), England um 1811, gedämpfte Garten- und Stofffarben†. Keine Künstler- oder Filmnamen. Randlos 9:16.')
print('- Rahmen englisch, Motiv deutsch wörtlich aus der **Bild:**-Zeile des Drehbuchs.')
print('- Dateinamen: `svNN_MM_…` (Kapitel, Level), Lösungsbild mit `b`; Ordner buecher/stolz-und-vorurteil/bilder/.')
print('- Jede Hauptfigur hat ihre eigene Kleiderfarbe†, damit man sie auf dem Handy wiedererkennt.')
print('- Kein Kuss und keine Umarmung des Paares, so steht es auch nicht im Buch. Briefe ohne lesbare Schrift.')
print('- Referenzbilder zuerst erzeugen; höchstens fünf je Bild.\n')
print('## 1. Referenzen\n')
for k in REF:
    print(f'### {REF[k]}.png · Referenzbilder: keine · Stolz und Vorurteil')
    print(f'Motiv: {REF_TEXT[k]}')
    print('```\n' + f'{STIL_REF} {ZEIT} {FIG[k][0].upper() + FIG[k][1:]}. Avoid: {NEG}.' + '\n```\n')
anzahl = 0; gesehen = set()
for kap in range(1, 13):
    text = open(f'{TEXTE}/drehbuch-kapitel-{kap:02d}.md', encoding='utf-8').read()
    titel = re.search(r'Drehbuch Kapitel \d+ „([^“]+)“', text).group(1)
    print(f'## Kapitel {kap} – {titel}\n')
    for zeile in re.findall(r'\*\*Bild:\*\* (.+)', text):
        for name, motiv in re.findall(r'`(sv\d\d_\d\db?_[a-z0-9-]+)\.png` – (.+?)(?= · Lösungsbild |$)', zeile):
            print(prompt(name, motiv.replace('†', '').rstrip('.') + '.', f'Stolz und Vorurteil Kapitel {kap}')); anzahl += 1; gesehen.add(name[2:].split('_')[0] + '_' + name.split('_')[1])
fehlt = (set(FIGUREN) | set(SONDER) | set(SUCH)) - gesehen
assert not fehlt, fehlt
assert anzahl == 120, anzahl
print(f'<!-- {anzahl} Szenen- und Lösungsbilder, {len(REF)} Referenzbilder -->')
