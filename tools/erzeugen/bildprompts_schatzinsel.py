# Erzeugt die Bild-Prompts für „Die Schatzinsel“ aus den **Bild:**-Zeilen der Drehbücher (drehbuch-teil-1…6.md).
# Aufruf: python3 tools/erzeugen/bildprompts_schatzinsel.py > /mnt/project-files/buecher/schatzinsel/texte/bildprompts-schatzinsel.md
# Stil wie bildstil-v0.2 (kolorierter Holzstich), Zeit angepasst auf die 1750er Jahre; keine Verne-Illustratoren-Namen.
# Die Motivbeschreibung bleibt deutsch (aus dem Drehbuch), der Rahmen ist englisch. Figuren werden an Stichwörtern erkannt.
import os, re
QUELLE = ['/mnt/project-files/buecher/schatzinsel/texte/drehbuch-schatzinsel-teil-{}.md', '/mnt/project-files/buecher/schatzinsel/texte/drehbuch-teil-{}.md']
STIL = ("19th-century wood engraving illustration in the style of classic adventure-novel book illustrations, delicately hand-colored: fine black "
        "engraved linework with parallel hatching and cross-hatching remains dominant, soft transparent watercolor washes in a muted period palette "
        "(sea blues, grey-greens, ochre, faded brick red), warm aged-paper tone in the highlights, period-accurate clothing, ships and objects of the "
        "1750s. Mobile game scene: vertical portrait format 9:16, full-bleed: the illustration fills the entire frame from edge to edge, no paper margin, "
        "no vignette. One clear main subject with a strong readable silhouette, large simple shapes, little fine detail.")
STIL_REF = STIL.split(' Mobile game scene')[0] + " Character reference: a single figure, full body, standing, front view, plain light paper background, no scenery."
NEG = ("text, letters, numbers, signatures, monograms, initials in the corners, watermarks, logos, frames, borders, paper margin, white edges, "
       "vignette, oval cut-out, speech bubbles, modern objects, photorealism, 3D render, anime, cartoon style, neon or saturated colors, blood, wounds, "
       "violence, fighting, weapons in use, horror, skeletons, bones, deformed hands, extra fingers, distorted faces, cluttered composition")
# Figuren: Buchangaben + Ergänzungen (†); Begründung in REF_TEXT
FIG = {
 'jim': "Jim Hawkins, a slim boy of about 13, tousled brown hair tied back, earnest alert face, plain linen shirt, brown waistcoat, knee breeches, wool stockings, buckled shoes",
 'silver': ("Long John Silver, a very tall and strong sailor of about 50 whose left leg is missing at the hip, a wooden crutch under his left arm, a big broad face, "
            "plain and pale but clever and smiling, fair hair; clean apron over shirt and waistcoat; a green parrot often on his shoulder"),
 'livesey': "Doctor Livesey, a neat, lively gentleman of about 40 with a powdered white wig and bright black eyes, dark coat, waistcoat and tricorn hat",
 'trelawney': "Squire Trelawney, a tall broad gentleman over six feet, bold weather-reddened face, very dark eyebrows, rich brown coat with gold buttons, wig",
 'smollett': "Captain Smollett, a lean, stern sea captain of about 45 with a sharp look, plain navy-blue coat, tricorn hat",
 'bones': ("the old sea captain Billy Bones, a tall, strong, heavy, nut-brown sailor, tarry pigtail falling over a soiled blue coat, a dirty white sabre scar "
           "across one cheek, ragged scarred hands"),
 'ben': ("Ben Gunn, a sunburnt castaway with naturally pleasant features, blackened lips, startling pale blue eyes, clothes of tattered old sailcloth and sea-cloth "
         "patched together with brass buttons, bits of string and twigs, an old leather belt with a brass buckle"),
 'pew': "a hunched blind man with a green shade over his eyes and nose, a huge old tattered sea cloak with a hood, tapping with a stick",
 'hands': "Israel Hands, a grey-haired, weathered old sailor, coxswain, pale and tired, red woollen cap",
}
REF = {k: f'ref_{k}' for k in ('jim', 'silver', 'livesey', 'trelawney', 'smollett', 'bones', 'ben')}
REF_TEXT = {
 'jim': 'Buch: Junge, Sohn des Wirts; Alter, Haare, Kleidung †',
 'silver': 'Buch: linkes Bein an der Hüfte abgenommen, Krücke unter der linken Achsel, sehr groß und stark, Gesicht groß wie ein Schinken, hässlich und blass, klug und lächelnd, blonder Kopf, Papagei; Kleidung †',
 'livesey': 'Buch: sauber und munter, schneeweiß gepuderte Perücke, helle schwarze Augen; Kleidung †',
 'trelawney': 'Buch: über sechs Fuß hoch und breit, rotes kühnes Gesicht, sehr dunkle Augenbrauen; Kleidung †',
 'smollett': 'Buch: scharf aussehender, strenger Mann; Aussehen sonst †',
 'bones': 'Buch: groß, schwer, nussbraun, teeriger Zopf über fleckigem blauen Rock, schmutzig-weiße Säbelnarbe, zerschundene Hände',
 'ben': 'Buch: sonnenverbrannt, schwarze Lippen, blaue Augen, Lumpen aus Segeltuch und Matrosenröcken, Messingknöpfe, Bindfaden, Zweige, Ledergürtel mit Messingschloss',
}
# Stichwörter je Figur (deutsche Motivtexte)
ERKENNE = [('jim', r'\bJim|\bJunge'), ('silver', r'Silver|Long John|einbeinig|Krücke'), ('livesey', r'Doktor'), ('trelawney', r'Squire'),
           ('smollett', r'Kapitän'), ('bones', r'Kaptein|Seemann mit Zopf'), ('ben', r'Ben Gunn|Inselmann|zerlumpt|Lumpen aus altem Segeltuch'),
           ('pew', r'Blinder'), ('hands', r'grauhaariger, verletzter Seemann')]
# Sonderfälle: (Zusatz zur Szene, Ausschluss weg, Zusatz-Ausschluss)
SONDER = {
 's1_03b_das-schild': ('The inn sign shows only a painted ship, no lettering.', None, ''),
 's1_08b_die-insel': ('No writing at all on the map, only drawn coastlines, hills and three red crosses.', None, ''),
 's6_05_flints-wegweiser': ('The skeleton is old, overgrown with green creepers and only seen at some distance, not frightening.', 'skeletons, bones', 'gore, horror'),
 's6_07b_walross': ('The burnt-in word is only suggested by dark scorched marks, not readable.', None, ''),
 's1_02b_der-doktor': ('', None, ''),
}

# Suchbilder: alles Gesuchte muss gut sichtbar und getrennt im Bild stehen (Namen aus den Level-Daten)
import glob, json
SUCH = {}
for f in glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'buecher', 'schatzinsel', 'levels', '*.json')):
    lv = json.load(open(f, encoding='utf-8'))
    for st in lv['schritte']:
        if st['mechanik'] == 'suchbild':
            SUCH[lv['bild'].rsplit('/', 1)[1].rsplit('.', 1)[0]] = [z['name'].replace('†', '') for z in st['ziele'] + st['stoerer']]

def prompt(name, motiv, quelle):
    figuren = [k for k, rx in ERKENNE if re.search(rx, motiv)]
    if name.startswith('s1_') or name.startswith('s2_01'): figuren = [f for f in figuren if f != 'smollett']
    zusatz, weg, mehr = SONDER.get(name, ('', None, ''))
    if name in SUCH:
        zusatz += (' This is a hidden-object picture: each of the following must be clearly visible, well separated from the others and easy to point at '
                   '(named in German): ' + '; '.join(SUCH[name]) + '.')
    neg = NEG.replace(weg + ', ', '') if weg else NEG
    if mehr: neg += ', ' + mehr
    refs = [REF[f] for f in figuren if f in REF]
    teile = [STIL]
    if refs: teile.append("Use the uploaded images as references for the characters' faces and clothing.")
    if figuren: teile.append('Characters: ' + '; '.join(f'({i}) {FIG[f]}' for i, f in enumerate(figuren, 1)) + '.')
    teile.append(f'Scene (described in German): {motiv}' + (f' {zusatz}' if zusatz else ''))
    teile.append('Camera and lighting as the scene suggests; one clear main subject, the background simple. All four corners show only scenery: no initials, no signatures, no marks.')
    teile.append(f'Avoid: {neg}.')
    kopf = f"### {name}.png · Referenzbilder: {', '.join(refs) if refs else 'keine'} · {quelle}"
    return kopf + '\n```\n' + ' '.join(teile) + '\n```\n'

TEILE = ['Der alte Freibeuter', 'Der Schiffskoch', 'Mein Abenteuer an Land', 'Das Blockhaus', 'Mein Abenteuer zur See', 'Kapitän Silver']
print('# Geschichten-Spiel – Bild-Prompts Die Schatzinsel')
print('Stand: 14.12.2026 (Entwurf) · Gehört zu: bildstil-v0.2.md, drehbuch-teil-1…6.md (entwuerfe/schatzinsel/) · Quelle: Stevenson, Übers. Heinrich Conrad · erzeugt mit tools/erzeugen/bildprompts_schatzinsel.py\n')
print('## 0. Festlegungen')
print('- Stil wie bildstil-v0.2 (dezent kolorierter Holzstich), Zeit angepasst auf die 1750er Jahre; keine Verne-Künstlernamen. Randlos 9:16.')
print('- Rahmen englisch, Motiv deutsch wörtlich aus der **Bild:**-Zeile des Drehbuchs (eine Quelle für beides).')
print('- Dateinamen: `sN_MM_name` (Teil N, Level MM), Lösungsbild mit `b`; Ordner buecher/schatzinsel/bilder/.')
print('- „Ab 12“: keine Kampfszenen, kein Blut; das Gerippe (s6_05) nur von Ranken überwachsen und aus Abstand.')
print('- Alles Aussehen ohne Buchangabe ist †; siehe Referenzfiguren. Referenzbilder zuerst erzeugen.\n')
print('## 1. Referenzfiguren\n')
for k in REF:
    print(f'### {REF[k]}.png · Referenzbilder: keine · Schatzinsel')
    print(f'Motiv: {REF_TEXT[k]}')
    print('```\n' + f'{STIL_REF} {FIG[k][0].upper() + FIG[k][1:]}. Avoid: {NEG}.' + '\n```\n')
for n, titel in enumerate(TEILE, 1):
    pfad = next(p.format(n) for p in QUELLE if os.path.exists(p.format(n)))
    print(f'## Teil {n} – {titel}\n')
    for zeile in re.findall(r'\*\*Bild:\*\* (.+)', open(pfad, encoding='utf-8').read()):
        for name, motiv in re.findall(r'`(s\d_\d\db?_[a-z0-9-]+)\.png` – (.+?)(?= · Lösungsbild |$)', zeile):
            print(prompt(name, motiv.rstrip('.') + '.', f'Schatzinsel Teil {n}'))
