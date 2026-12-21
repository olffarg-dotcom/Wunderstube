# Erzeugt die Bild-Prompts für „Die Zeitmaschine“ aus den **Bild:**-Zeilen der Drehbücher (drehbuch-zeitmaschine-kapitel-1…7.md).
# Aufruf: python3 tools/erzeugen/bildprompts_zeitmaschine.py > /mnt/project-files/buecher/zeitmaschine/texte/bildprompts-zeitmaschine.md
# Stil wie bildstil-v0.2 (kolorierter Holzstich); Zeit: London um 1895 und die ferne Zukunft. Keine Künstler- oder Filmnamen.
# Motivbeschreibung deutsch (aus dem Drehbuch), Rahmen englisch. Figuren werden an Stichwörtern erkannt.
import os, re, glob, json
QUELLE = ['/mnt/project-files/buecher/zeitmaschine/texte/drehbuch-zeitmaschine-kapitel-{}.md']
STIL = ("19th-century wood engraving illustration in the style of classic scientific-romance book illustrations, delicately hand-colored: fine black "
        "engraved linework with parallel hatching and cross-hatching remains dominant, soft transparent watercolor washes in a muted period palette "
        "(warm lamplight amber and mahogany brown for the Victorian rooms; faded marble white, verdigris green, soft violet and pale gold for the "
        "overgrown garden world of the far future; deep dull red for the dying sun), warm aged-paper tone in the highlights. "
        "Mobile game scene: vertical portrait format 9:16, full-bleed: the illustration fills the entire frame from edge to edge, no paper margin, "
        "no vignette. One clear main subject with a strong readable silhouette, large simple shapes, little fine detail.")
STIL_REF = STIL.split(' Mobile game scene')[0] + " Character reference: a single figure, full body, standing, front view, plain light paper background, no scenery."
STIL_OBJ = STIL.split(' Mobile game scene')[0] + " Object reference: the object alone, three-quarter view, plain light paper background, no people, no scenery."
NEG = ("text, letters, numbers, signatures, monograms, initials in the corners, watermarks, logos, frames, borders, paper margin, white edges, "
       "vignette, oval cut-out, speech bubbles, modern objects, photorealism, 3D render, anime, cartoon style, neon or saturated colors, blood, wounds, "
       "violence, fighting, corpses, gore, horror, skeletons of humans, detailed monsters, steampunk gadgets and goggles, rockets, spaceships, "
       "resemblance to any film actor or film set, deformed hands, extra fingers, distorted faces, cluttered composition")
# Figuren: Buchangaben (Scan 1904) + Ergänzungen (†); Begründung in REF_TEXT
FIG = {
 'zeitreisender': ("the Time Traveller, a lean Victorian gentleman scientist of about forty, usually pale face, grey eyes, thin bony hands, short dark "
                   "hair and clean-shaven face, dark frock coat, waistcoat, white shirt with a soft collar, no hat"),
 'weena': ("Weena, a slight, delicate young woman of the far future, only about four feet tall, childlike in build and manner, curly hair, "
           "remarkably small ears, a small red mouth and a pointed chin, large mild eyes, a soft white robe with a thin gold border and sandals, "
           "often with flowers"),
 'eloi': ("the little people of the year 802,701 (Eloi), slight, graceful, about four feet tall, all with the same soft faces, curly hair, small "
          "ears, small red mouths, pointed chins and large mild eyes, soft tunics in bright colours (purple, saffron, sea green) with leather belts "
          "and sandals, legs bare to the knee, flowers in their hair"),
 'morlock': ("the Morlocks, only ever shown as vague, pale, stooping little silhouettes in the dark with large reddish-grey eyes that reflect "
             "the light; never in full light, never detailed, never frightening close-ups"),
 'maschine': ("the Time Machine: a squat, delicate frame of polished brass and nickel with parts of ivory and twisted rods of rock crystal, "
              "a leather saddle in the middle, two small levers in front of the saddle, a small panel with four little round dials; it stands on two low curved brass runners; no wheels, no spoked rings, no circular hoops"),
 'sphinx': ("the White Sphinx: a colossal, weathered sphinx of white marble with large outspread bird wings, as if hovering, "
            "resting on a tall pedestal of verdigris-green bronze with deep framed panels; never an Egyptian sphinx without wings"),
 'filby': "Filby, an argumentative Victorian gentleman with red hair, in evening dress",
}
REF = {k: f'ref_{k}' for k in ('zeitreisender', 'weena', 'eloi', 'maschine')}
REF_TEXT = {
 'zeitreisender': 'Buch Kap. I: graue Augen, meist blasses Gesicht, hagerer Zeigefinger. Alter, Haar, Bartlosigkeit und Kleidung (Gehrock, Weste) †.',
 'weena': 'Buch Kap. IV–V/VIII: etwa vier Fuß groß, kindhaft, lockiges Haar, kleine Ohren, kleiner roter Mund, spitzes Kinn, große milde Augen. Weißes Gewand mit Goldrand †.',
 'eloi': 'Buch Kap. IV–V: etwa vier Fuß, purpurne Tunika mit Ledergürtel, Sandalen, Beine bis zum Knie nackt, gleiche weiche Gesichter. Weitere Farben †.',
 'maschine': 'Buch Kap. II/IV/XIV: Messing, Nickel, Elfenbein, gewundene Kristall-/Quarzstangen, Sattel, zwei kleine Hebel, Zifferblätter. Form im Einzelnen †; keine Film-Ähnlichkeit.',
}
ERKENNE = [('zeitreisender', r'\bMann\b|Mannes\b|Männerhand|Erzählenden'), ('weena', r'Mädchen'),
           ('eloi', r'kleine Leute|kleinen Leute|kindgroße|zierliche Menschen|zierlichen Menschen|kleines Wesen'),
           ('morlock', r'große[n]? Augen|glänzende Augen|leuchtende[n]? Augen|bleiche[n]? Gestalten'),
           ('maschine', r'Zeitmaschine|Maschine aus Messing|Sattel'), ('sphinx', r'Sphinx'), ('filby', r'rothaarig')]
# Ausnahmen: Figurenliste je Bild von Hand
FIGUREN = {'zm01_03_das-laboratorium': ['zeitreisender', 'maschine'], 'zm07_05_er-kehrte-nie-zurueck': [], 'zm01_02_das-modell': [], 'zm01_01b_die-wetterkurve': []}
SONDER = {
 'zm01_02_das-modell': 'The little glittering frame is a tiny model of the Time Machine (brass, ivory, crystal rods, a tiny saddle), small enough to stand on the little table.',
 'zm07_05_er-kehrte-nie-zurueck': 'The man in the doorway is the narrator, a Victorian gentleman in a grey day suit; the Time Machine is gone.',
 'zm01_03_das-laboratorium': 'The Time Traveller himself holds up the lamp.',
 'zm02_01b_wie-eine-rakete': 'The housekeeper is a middle-aged Victorian woman in a dark dress with a white apron and cap.',
}
SUCH = {}
for f in glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'buecher', 'zeitmaschine', 'levels', '*.json')):
    lv = json.load(open(f, encoding='utf-8'))
    for st in lv['schritte']:
        if st['mechanik'] == 'suchbild':
            SUCH[lv['bild'].rsplit('/', 1)[1].rsplit('.', 1)[0]] = [z['name'].replace('†', '') for z in st['ziele'] + st['stoerer']]

def prompt(name, motiv, quelle):
    figuren = FIGUREN.get(name, [k for k, rx in ERKENNE if re.search(rx, motiv)])
    zusatz = SONDER.get(name, '')
    if name in SUCH:
        zusatz += (' This is a hidden-object picture: each of the following must be clearly visible, well separated from the others and easy to point at '
                   '(named in German): ' + '; '.join(SUCH[name]) + '.')
    refs = [REF[f] for f in figuren if f in REF]
    teile = [STIL]
    if refs: teile.append("Use the uploaded images as references for the characters and the machine.")
    if figuren: teile.append('Characters and objects: ' + '; '.join(f'({i}) {FIG[f]}' for i, f in enumerate(figuren, 1)) + '.')
    teile.append(f'Scene (described in German): {motiv}' + (f' {zusatz.strip()}' if zusatz else ''))
    teile.append('Camera and lighting as the scene suggests; one clear main subject, the background simple. All four corners show only scenery: no initials, no signatures, no marks.')
    teile.append(f'Avoid: {NEG}.')
    kopf = f"### {name}.png · Referenzbilder: {', '.join(refs) if refs else 'keine'} · {quelle}"
    return kopf + '\n```\n' + ' '.join(teile) + '\n```\n'

print('# Geschichten-Spiel – Bild-Prompts Die Zeitmaschine')
print('Stand: 16.12.2026 (Entwurf) · Gehört zu: bildstil-v0.2.md, drehbuch-zeitmaschine-kapitel-1…7.md · Quelle: H. G. Wells, deutsch von F. P. Greve (Minden 1904) · erzeugt mit tools/erzeugen/bildprompts_zeitmaschine.py\n')
print('## 0. Festlegungen')
print('- Stil wie bildstil-v0.2 (dezent kolorierter Holzstich). Zeit: London um 1895† und die ferne Zukunft. Keine Künstler- oder Filmnamen. Randlos 9:16.')
print('- Rahmen englisch, Motiv deutsch wörtlich aus der **Bild:**-Zeile des Drehbuchs.')
print('- Dateinamen: `zmNN_MM_name` (Kapitel NN, Level MM), Lösungsbild mit `b`; Ordner buecher/zeitmaschine/bilder/.')
print('- „Ab 12“: keine Kampf- oder Todesszenen, kein Blut. Morlocken nur als bleiche Umrisse mit leuchtenden Augen im Dunkel†, nie im Detail, daher ohne Referenzbild.')
print('- Zeitmaschine nur nach den Buchangaben, ohne Ähnlichkeit zu Filmmodellen†.')
print('- Alles Aussehen ohne Buchangabe ist †; siehe Referenzen. Referenzbilder zuerst erzeugen.\n')
print('## 1. Referenzen\n')
for k in REF:
    print(f'### {REF[k]}.png · Referenzbilder: keine · Zeitmaschine')
    print(f'Motiv: {REF_TEXT[k]}')
    basis = STIL_OBJ if k == 'maschine' else STIL_REF
    print('```\n' + f'{basis} {FIG[k][0].upper() + FIG[k][1:]}. Avoid: {NEG}.' + '\n```\n')
anzahl = 0
for n in range(1, 8):
    pfad = next(p.format(n) for p in QUELLE if os.path.exists(p.format(n)))
    text = open(pfad, encoding='utf-8').read()
    titel = re.search(r'Kapitel \d+ „([^“]+)“', text).group(1)
    print(f'## Kapitel {n} – {titel}\n')
    for zeile in re.findall(r'\*\*Bild:\*\* (.+)', text):
        for name, motiv in re.findall(r'`(zm\d\d_\d\db?_[a-z0-9-]+)\.png` – (.+?)(?= · Lösungsbild |$)', zeile):
            print(prompt(name, motiv.rstrip('.') + '.', f'Zeitmaschine Kapitel {n}')); anzahl += 1
print(f'<!-- {anzahl} Szenen- und Lösungsbilder, {len(REF)} Referenzbilder -->')
