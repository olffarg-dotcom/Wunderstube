# Erzeugt die Bild-Prompts für Tom Sawyer aus den **Bild:**-Zeilen der Drehbücher (drehbuch-kapitel-01.md … -10.md).
# Aufruf: python3 tools/erzeugen/bildprompts_tomsawyer.py > /mnt/project-files/buecher/tom-sawyer/texte/bildprompts-tom-sawyer.md
# (nach tools/erzeugen/tomsawyer.py, weil die Suchbild-Gegenstände aus den Level-Dateien kommen)
# Stil wie bildstil-v0.2 (kolorierter Holzstich), Kleinstadt am Mississippi um 1840, warme Sommerfarben†. Keine Künstler- oder Filmnamen.
# Motivbeschreibung deutsch (aus dem Drehbuch), Rahmen englisch. Figuren je Bild von Hand eingetragen.
import glob, json, os, re
TEXTE = '/mnt/project-files/buecher/tom-sawyer/texte'
STIL = ("Wood engraving illustration in the style of classic adventure book illustrations, delicately hand-colored: fine black "
        "engraved linework with parallel hatching and cross-hatching remains dominant, soft transparent watercolor washes in a warm, muted summer palette "
        "(river blue-green, dusty ochre, straw yellow, leaf green, faded brick red), warm aged-paper tone in the highlights. "
        "Cheerful, adventurous mood, suitable for children. Mobile game scene: vertical portrait format 9:16, full-bleed: the illustration fills the entire frame from "
        "edge to edge, no paper margin, no vignette. One clear main subject with a strong readable silhouette, large simple shapes, little fine detail.")
STIL_REF = STIL.split(' Mobile game scene')[0] + " Character reference: full body, standing, front view, plain light paper background, no scenery."
ZEIT = 'Period: a small, poor town on the Mississippi river around 1840 (simple wooden houses, candles and tin lanterns, clothing of the 1840s).'
NEG = ("text, letters, numbers, signatures, monograms, initials in the corners, watermarks, logos, frames, borders, paper margin, white edges, "
       "vignette, oval cut-out, speech bubbles, modern objects, photorealism, 3D render, anime, cartoon style, neon or saturated colors, blood, wounds, "
       "corpses, open graves, skulls, dead animals, smoking, pipes, nudity, ethnic caricature, stereotypes, feathers or war paint, "
       "resemblance to any film actor or film set, deformed hands, extra fingers, distorted faces, cluttered composition")
# Figuren: Buchangaben + Ergänzungen (†); Begründung in REF_TEXT
FIG = {
 'tom': "Tom Sawyer, a small, slight, mischievous boy of about eleven with short curly brown hair and lively eyes, white shirt with rolled sleeves, one-strap braces, knee-length brown trousers, bare feet, a worn straw hat",
 'huck': ("Huckleberry Finn, a wiry, sunburnt, good-natured boy of about twelve with tangled reddish-blond hair, in cast-off men's clothes far too big for him: a ragged long coat, baggy trousers held by one brace, "
          "a wide, ruined, dark brown felt hat with a crescent torn out of the brim, bare feet"),
 'becky': "Becky Thatcher, a neat girl of about ten with long yellow plaits and blue eyes, white summer frock with embroidered pantalettes",
 'polly': "Aunt Polly, a kindly, lively old lady with grey hair in a bun, spectacles pushed up on her forehead, plain dark dress, white apron and shawl",
 'sid': "Sid, a tidy, sly-looking boy of about nine with smoothly combed dark-blond hair, buttoned jacket, clean collar and shoes",
 'joe-harper': "Joe Harper, a sturdy, round-faced boy of about eleven with short straight black hair and freckles, blue checked shirt, grey knee-length trousers, bare feet",
 'indianer-joe': "Joe, a tall, lean, menacing man of about forty in a long dark coat and a dark broad-brimmed hat, face mostly in shadow, no beard; plain dark shirt and trousers, unarmed (no gun, no holster, no gun belt), a sinister vagrant without any ethnic markers, not a cowboy",
 'spanier': "the disguised Joe: a tall man with long white hair, a bushy white moustache, green spectacles, a very broad-brimmed hat and a long cloak-like blanket coat",
 'potter': "Muff Potter, a scruffy, good-natured man of about fifty with a stubbly greying beard, crumpled hat, patched brown jacket",
 'witwe': "the widow Douglas, a graceful, kind woman of about forty with dark hair, elegant grey-lilac dress of the 1840s with a lace collar",
 'jones': "old Mr. Jones, a strong, broad-shouldered old man with a white beard and white hair, plain waistcoat and shirt",
}
REF = {k: f'ref_{k}' for k in FIG} | {'potter': 'ref_muff-potter', 'jones': 'ref_herr-jones', 'witwe': 'ref_witwe-douglas'}
REF_TEXT = {
 'tom': 'Buch: klein, schmächtig, Locken, Strohhut, nackte Füße. Braune Haarfarbe, Alter und Hosenträger †.',
 'huck': 'Buch: abgelegte Kleider von Erwachsenen, zerfetzter Hut mit fehlendem Stück Krempe, ein Hosenträger, barfuß. Haarfarbe und Alter †.',
 'becky': 'Buch: lange gelbe Zöpfe, blaue Augen, weißes Sommerkleid. Alter †.',
 'polly': 'Buch: alte Dame mit Brille auf der Stirn, graues Haar. Kleidung †.',
 'sid': 'Buch: Toms jüngerer Halbbruder, brav und schlau. Aussehen †.',
 'joe-harper': 'Buch: Toms Busenfreund ohne Beschreibung. Aussehen ganz †.',
 'indianer-joe': 'Aussehen ganz †: Hut, Mantel, Gesicht im Schatten. Bewusst ohne Merkmale seiner Herkunft, keine Klischees.',
 'spanier': 'Buch: weißes Haar, weißer Schnauzbart, grüne Brille, breiter Hut, Umhang.',
 'potter': 'Buch: gutmütiger Trinker, zerlumpt. Alter und Einzelheiten †.',
 'witwe': 'Buch: hübsch, um vierzig, wohlhabend, gütig. Haar und Kleid †.',
 'jones': 'Buch: alter Mann mit zwei großen Söhnen. Bart und Kleidung †.',
}
# Figuren je Bild; nicht genannt = keine Referenz
FIGUREN = {
 '01_01': ['polly', 'tom', 'sid'], '01_01b': ['tom', 'sid', 'polly'], '01_02': ['tom'], '01_03': ['tom'], '01_03b': ['tom'], '01_04b': ['tom'], '01_05': ['tom'], '01_05b': ['tom', 'becky'],
 '01_06': ['tom', 'sid'], '01_06b': ['tom'],
 '02_01': ['tom'], '02_01b': ['tom'], '02_02': ['tom'], '02_02b': ['tom'], '02_03': ['tom'], '02_03b': ['tom', 'becky'], '02_04': ['tom'],
 '03_01': ['tom', 'sid'], '03_01b': ['tom', 'polly'], '03_02': ['huck', 'tom'], '03_02b': ['tom', 'huck'], '03_03': ['tom', 'becky'], '03_03b': ['tom', 'becky'], '03_04': ['tom', 'becky'],
 '03_04b': ['becky'], '03_05': ['tom', 'joe-harper'], '03_05b': ['tom', 'joe-harper'],
 '04_01': ['tom', 'huck', 'indianer-joe', 'potter'], '04_01b': ['tom', 'huck'], '04_02': ['indianer-joe', 'potter'], '04_02b': ['potter', 'indianer-joe'], '04_03': ['tom', 'huck'],
 '04_03b': ['tom', 'huck'], '04_04': ['potter', 'tom', 'huck'], '04_04b': ['tom', 'potter'], '04_05': ['tom'], '04_05b': ['tom', 'polly'],
 '05_01': ['tom', 'joe-harper', 'huck'], '05_01b': ['tom', 'joe-harper', 'huck'], '05_02': ['tom', 'joe-harper', 'huck'], '05_02b': ['tom', 'joe-harper', 'huck'], '05_03': ['tom', 'joe-harper', 'huck'],
 '05_03b': ['tom', 'joe-harper', 'huck'], '05_04': ['tom'], '05_04b': ['tom'], '05_05': ['tom', 'joe-harper', 'huck'], '05_05b': ['tom', 'joe-harper', 'huck'],
 '06_01': ['tom', 'joe-harper', 'huck'], '06_01b': ['tom', 'joe-harper', 'huck'], '06_02b': ['tom', 'joe-harper', 'huck', 'polly'], '06_03': ['tom', 'polly', 'sid'], '06_03b': ['becky', 'tom'],
 '06_04': ['polly', 'tom'], '06_04b': ['polly'],
 '07_01': ['becky', 'tom'], '07_01b': ['tom', 'becky'], '07_03': ['tom'], '07_03b': ['tom', 'joe-harper', 'huck'], '07_04': ['tom', 'huck', 'potter'], '07_05': ['tom', 'potter', 'indianer-joe'],
 '07_05b': ['indianer-joe'],
 '08_01': ['tom', 'huck'], '08_01b': ['tom', 'huck'], '08_02': ['tom', 'huck'], '08_02b': ['spanier'], '08_03': ['spanier'], '08_03b': ['spanier'], '08_04': ['tom', 'huck'], '08_04b': ['tom', 'huck'],
 '08_05': ['huck'], '08_05b': ['huck'],
 '09_01b': ['tom', 'becky'], '09_02': ['huck'], '09_02b': ['huck'], '09_03': ['huck', 'jones'], '09_03b': ['huck', 'jones'], '09_04': ['tom', 'becky'], '09_04b': ['tom', 'becky'],
 '09_05': ['tom', 'becky'], '09_06': ['tom'], '09_06b': ['tom', 'becky'],
 '10_01': ['tom', 'becky'], '10_02': ['tom', 'huck'], '10_02b': ['tom', 'huck'], '10_03': ['tom', 'huck'], '10_03b': ['tom', 'huck'], '10_04': ['huck', 'jones', 'witwe'], '10_04b': ['tom'],
 '10_05': ['tom', 'huck'], '10_05b': ['tom', 'huck'],
}
SONNTAG = 'Tom wears a dark Sunday suit with a very large white collar, a speckled straw hat and shoes instead of his everyday clothes.'
DRINNEN = 'Everyone in the room is bareheaded.'
SONDER = {
 '01_01': DRINNEN, '01_01b': DRINNEN, '01_06': DRINNEN, '06_03': DRINNEN,
 '01_02': 'The other boy is slightly taller than Tom.', '01_02b': 'Only feet and lower legs are visible, no faces.',
 '01_04': 'The kitten is lively and unhurt; one eye is simply closed.',
 '01_05b': 'The two children do not touch; the girl stands far back at the house door.',
 '02_01b': SONNTAG, '02_02': SONNTAG, '02_02b': SONNTAG + ' No hat indoors.', '02_03': SONNTAG + ' No hat indoors.', '02_03b': SONNTAG + ' No hat indoors.', '02_04': SONNTAG + ' No hat indoors.',
 '02_01': 'Mary is a friendly girl of about sixteen with brown hair in a plain dress.',
 '03_01': 'Both boys wear long plain nightshirts.', '03_01b': 'Tom wears a long plain nightshirt, bareheaded, no hat. A thread hangs from the bedpost in the foreground, and at its end dangles one small white tooth, clearly visible.',
 '03_03': 'Tom is bareheaded, his hat hangs on the wall. The slate stands upright on the bench, turned to the viewer, and shows only a big simple crooked house drawing. The peach lies on the bench beside it, not on it. The empty high-backed cane armchair stands complete and fully visible in the middle distance on a platform between the two windows. A long thin birch rod (a thick bundle of twigs) hangs on the wall, clearly visible, apart from the chair and the hat.', '03_03b': 'Funny, not cruel. Tom is bareheaded.',
 '03_04': 'The two children sit side by side with a small gap between them and look only at the slate.',
 '04_01': 'The three men are seen from a distance. Young Doctor Robinson is a slim gentleman in a dark frock coat. Nothing else lies on the stretcher.',
 '04_02': 'Only a heated argument with gestures: nobody touches anybody, nobody holds a weapon.',
 '04_02b': 'Dark night in the old hillside graveyard with crooked wooden grave boards, dim lantern light. Only these two men are in the picture.', '04_01b': 'Dark night in the graveyard, faint moonlight. The young doctor holds nothing. The boys are hidden behind the tree trunk.', '05_01b': 'Dark starry midnight.', '05_03b': 'Place: the wooded, uninhabited island, bushes and sandy river bank, afternoon; no houses, no people besides the three boys.', '08_01b': 'The tree is dead and completely leafless, with bare branches.', '10_03b': 'Place: a small rocky cave chamber deep underground, rock walls all around, no wood beams, no barrels.', '09_01': 'The cave entrance is a tall triangular opening shaped like a capital letter A in the rock. The heavy oak door stands open beside it.', '09_02b': 'Dark night. Huck is tense and frightened, eyes wide, holding his breath, no smile; seen from the side.',
 '04_03': 'The marks on the shingle are only unreadable strokes.',
 '04_05b': 'Comical scene, the cat is the same yellow tabby, lively and unhurt.',
 '05_01': 'Only the poses are fierce, the faces are excited children.',
 '05_03': 'The three boys wear rolled-up trousers and shirts.', '05_05': 'All three boys are fully dressed, trousers rolled up.', '05_05b': 'All three boys are fully dressed, trousers rolled up.',
 '06_02': 'The people in the front pew hold handkerchiefs; no coffins.', '06_04': DRINNEN, '06_03b': 'Alfred is a neat boy of about eleven in a fine suit with hat and tie.',
 '07_01': 'The torn page shows only vague grey outlines.', '07_02': 'The blackboard is completely empty.',
 '07_05': 'Tom is bareheaded and stands upright.', '07_05b': 'View from inside the courtroom: the figure, seen from behind as a dark silhouette, leaps out through the tall window into the bright daylight; benches and startled people inside; no one is hurt.',
 '08_03b': 'Comical scene inside the ruined room of the abandoned house, he is unhurt.', '08_05b': 'The man is shown with dignity: neat plain work clothes, calm warm expression.',
 '09_03': 'Mr. Jones wears a long nightshirt. No weapons visible.', '09_06': 'Tom is bareheaded, his clothes are dusty.', '09_06b': 'Both are tired, dusty and unhurt.',
 '08_05': 'The six windows are clearly separate, one per house.',
 '10_01': 'Judge Thatcher is a tall, stately grey-haired man in a black frock coat. Tom is bareheaded.', '10_04': 'Huck wears a stiff new dark suit with a white collar and shoes, hair combed, no hat.',
 '10_04b': 'Tom wears a new dark suit, no hat.',
}
SUCH = {}
for f in glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'buecher', 'tom-sawyer', 'levels', '*.json')):
    lv = json.load(open(f, encoding='utf-8'))
    for st in lv['schritte']:
        if st['mechanik'] == 'suchbild':
            SUCH[lv['id'][2:].replace('_l', '_')] = [z['name'].replace('†', '') for z in st['ziele'] + st['stoerer']]

def prompt(name, motiv, quelle):
    nr = re.match(r'ts(\d\d_\d\db?)_', name).group(1)
    figuren = FIGUREN.get(nr, []); refs = [REF[f] for f in figuren]
    zusatz = [SONDER[nr]] if nr in SONDER else []
    if nr in SUCH: zusatz.append('This is a hidden-object picture: each of the following must be clearly visible exactly once, well separated from the others, large enough to tap '
                                 'with a finger and easy to point at (named in German): ' + '; '.join(SUCH[nr]) + '.')
    teile = [STIL, ZEIT]
    if refs: teile.append('Use the uploaded images as references for the characters.')
    if figuren: teile.append('Characters: ' + '; '.join(f'({i}) {FIG[f]}' for i, f in enumerate(figuren, 1)) + '.')
    teile.append(f'Scene (described in German): {motiv}' + (' ' + ' '.join(zusatz) if zusatz else ''))
    teile.append('Camera and lighting as the scene suggests; one clear main subject, the background simple. The painted scene continues past all four edges of the picture: no brushed, faded or torn paper edge, no border line. All four corners show only scenery: no initials, no signatures, no marks.')
    teile.append(f'Avoid: {NEG}.')
    return f"### {name}.png · Referenzbilder: {', '.join(refs) if refs else 'keine'} · {quelle}\n```\n" + ' '.join(teile) + '\n```\n'

print('# Geschichten-Spiel – Bild-Prompts Tom Sawyer')
print('Stand: 22.12.2026 · Gehört zu: bildstil-v0.2.md, spielplan-v0.1.md, drehbuch-kapitel-01 bis -10.md · erzeugt mit tools/erzeugen/bildprompts_tomsawyer.py\n')
print('## 0. Festlegungen')
print('- Stil wie bildstil-v0.2 (dezent kolorierter Holzstich), Kleinstadt am Mississippi um 1840, warme Sommerfarben†. Keine Künstler- oder Filmnamen. Randlos 9:16.')
print('- Rahmen englisch, Motiv deutsch wörtlich aus der **Bild:**-Zeile des Drehbuchs.')
print('- Dateinamen: `tsNN_MM_…` (Kapitel, Level), Lösungsbild mit `b`; Ordner buecher/tom-sawyer/bilder/.')
print('- Für Kinder: keine Toten, kein Blut, kein offenes Grab, keine Pfeifen, keine tote Katze oder Ratte. Kinder immer angezogen.')
print('- Indianer-Joe ohne Merkmale seiner Herkunft, keine Klischees; Schwarze Figuren mit Würde.')
print('- Referenzbilder zuerst erzeugen.\n')
print('## 1. Referenzen\n')
for k in REF:
    print(f'### {REF[k]}.png · Referenzbilder: keine · Tom Sawyer')
    print(f'Motiv: {REF_TEXT[k]}')
    print('```\n' + f'{STIL_REF} {FIG[k][0].upper() + FIG[k][1:]}. Avoid: {NEG}.' + '\n```\n')
anzahl = 0; gesehen = set()
for kap in range(1, 11):
    text = open(f'{TEXTE}/drehbuch-kapitel-{kap:02d}.md', encoding='utf-8').read()
    titel = re.search(r'Drehbuch Kapitel \d+ „([^“]+)“', text).group(1)
    print(f'## Kapitel {kap} – {titel}\n')
    for zeile in re.findall(r'\*\*Bild:\*\* (.+)', text):
        for name, motiv in re.findall(r'`(ts\d\d_\d\db?_[a-z0-9-]+)\.png` – (.+?)(?= · Lösungsbild |$)', zeile):
            motiv = re.sub(r'^Suchbild: ', '', motiv.replace('†', ''))
            print(prompt(name, motiv.rstrip('.') + '.', f'Tom Sawyer Kapitel {kap}')); anzahl += 1; gesehen.add(name[2:].split('_')[0] + '_' + name.split('_')[1])
fehlt = (set(FIGUREN) | set(SONDER) | set(SUCH)) - gesehen
assert not fehlt, fehlt
assert anzahl == 100, anzahl
print(f'<!-- {anzahl} Szenen- und Lösungsbilder, {len(REF)} Referenzbilder -->')
