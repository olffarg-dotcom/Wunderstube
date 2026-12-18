# Erzeugt die Bild-Prompts für „Der Schatz im Silbersee“ aus den **Bild:**-Zeilen der Drehbücher (drehbuch-silbersee-kapitel-01…16.md).
# Aufruf: python3 tools/erzeugen/bildprompts_silbersee.py > /mnt/project-files/buecher/silbersee/texte/bildprompts-silbersee.md
# Stil wie bildstil-v0.2 (kolorierter Holzstich), Zeit: amerikanischer Westen der 1870er Jahre; keine Künstler- oder Filmnamen.
# Motivbeschreibung deutsch (aus dem Drehbuch), Rahmen englisch. Figuren werden an Stichwörtern erkannt.
import os, re, glob, json
QUELLE = ['/mnt/project-files/buecher/silbersee/texte/drehbuch-silbersee-kapitel-{:02d}.md', '/mnt/project-files/buecher/silbersee/texte/drehbuch-kapitel-{:02d}.md']
STIL = ("19th-century wood engraving illustration in the style of classic adventure-novel book illustrations, delicately hand-colored: fine black "
        "engraved linework with parallel hatching and cross-hatching remains dominant, soft transparent watercolor washes in a muted period palette "
        "(prairie ochre, sage green, river blue-grey, faded brick red, warm browns), warm aged-paper tone in the highlights, period-accurate clothing, "
        "weapons, horses and objects of the American West around 1870. Native American people are shown with dignity and authenticity, never as caricature. "
        "Mobile game scene: vertical portrait format 9:16, full-bleed: the illustration fills the entire frame from edge to edge, no paper margin, "
        "no vignette. One clear main subject with a strong readable silhouette, large simple shapes, little fine detail.")
STIL_REF = STIL.split(' Mobile game scene')[0] + " Character reference: a single figure, full body, standing, front view, plain light paper background, no scenery."
NEG = ("text, letters, numbers, signatures, monograms, initials in the corners, watermarks, logos, frames, borders, paper margin, white edges, "
       "vignette, oval cut-out, speech bubbles, modern objects, photorealism, 3D render, anime, cartoon style, neon or saturated colors, blood, wounds, "
       "violence, fighting, weapons aimed at people, scalps, corpses, horror, skeletons, stereotyped or caricatured Native Americans, war-bonnet clichés, "
       "resemblance to any film actor, deformed hands, extra fingers, distorted faces, cluttered composition")
# Figuren: Buchangaben + Ergänzungen (†); Begründung in REF_TEXT
FIG = {
 'firehand': ("Old Firehand, a giant frontiersman of about 40, taller and broader than everyone, sun-browned clean-shaven face with bold handsome features "
              "and blue far-seeing eyes; hunting outfit: beaver hat with broad brim and a beaver tail hanging down the neck, vest of white-tanned deerskin, "
              "short buckskin hunting jacket, a coat of buffalo hide with grizzly claws along the seams, broad leather belt, fringed embroidered leggings "
              "to the knee, high turned-down boots, a necklace of bear teeth and a clay peace pipe on his chest"),
 'shatterhand': ("Old Shatterhand, a frontiersman not especially tall or broad but strong and enduring, sun-tanned face framed by a full dark-blond beard, "
                 "leather leggings and buckskin hunting shirt, long boots pulled up over the knee, broad-brimmed felt hat with grizzly ear tips around "
                 "the band, broad belt of braided leather straps with cartridges, a short-barrelled rifle with a ball-shaped breech"),
 'winnetou': ("Winnetou, a young Apache chief, slender, matt light-brown face with a faint bronze sheen and an almost Roman profile, slightly high "
              "cheekbones, long black hair arranged in a helmet-like topknot without any eagle feather, fringed leggings, fringed and embroidered "
              "hunting shirt, small moccasins, a triple necklace of bear claws, peace pipe and medicine bag on his chest, a double rifle whose stock "
              "is studded with many silver nails"),
 'droll': ("Aunt Droll ('Tante Droll'), a short, round frontiersman with a high voice who looks like an old woman in a dressing gown: a long coat "
           "of countless leather patches of different age, closed with straps instead of buttons, cut open at the back and tied around the legs like "
           "bloomers; sleeves sewn shut in front, the hands come out of two holes; a leather cap shaped like an upturned bowl with a peak and two ear flaps"),
 'cornel': ("the 'red Cornel' (Brinkley), a lean ruffian with fox-red hair and a red throat beard, a red fringed cloth tied round his hips holding "
            "a knife and two pistols"),
 'frank': ("Hobble-Frank, a small wiry Saxon frontiersman, a blue tailcoat with yellow buttons, a large lady's hat with an enormous feather, old "
           "shoes with Mexican spurs worn barefoot"),
 'lord': ("Lord Castlepool, an English traveller with a thin throat beard and a strange nose (left side white and hooked, right side thick and "
          "discoloured), suit of waterproof rubber cloth, cork helmet with neck cloth, Native moccasins, two enormous rubber stand-up collars, "
          "a telescope in a tin tube across his saddle"),
 'tom': "Black Tom ('der schwarze Tom'), a big, broad raftsman with a mighty black full beard, old beaver cap, high waterproof boots",
 'davy': "Long Davy, a very tall gaunt frontiersman, well over six feet, grey brimless top hat, riding a small old mule",
 'jemmy': "Fat Jemmy, a very short and very fat frontiersman, a fur coat worn completely bald with far too long sleeves, an oversized panama hat",
 'bill': "Humply-Bill, a hunchbacked frontiersman with a nose sharp as a knife",
 'uncle': "Gunstick-Uncle, a very tall, stiff frontiersman who holds himself as if he had swallowed a ramrod, a former actor",
 'baeren': ("the Tonkawa 'Big Bear' and his son 'Little Bear', in colourful Zuni blankets, cheeks painted with vermilion, long black hair down their backs"),
}
REF = {k: f'ref_{k}' for k in ('firehand', 'shatterhand', 'winnetou', 'droll', 'cornel', 'frank', 'lord')}
REF_TEXT = {
 'firehand': 'Buch K1: riesig, höher und breiter als Tom, braun gebrannt, glatt rasiert, blaue Augen, etwa 40; Jägeranzug K6 wörtlich. In K1–5 trägt er einen eleganten Reiseanzug (steht dann im Motiv).',
 'shatterhand': 'Buch K11 wörtlich (Rapphengst, dunkelblonder Vollbart, Hut mit Grizzly-Ohrenspitzen, kurzläufiges Gewehr mit kugelförmigem Schloss). Keine Ähnlichkeit mit Filmschauspielern.',
 'winnetou': 'Buch K8 wörtlich (helmartiger Schopf ohne Feder, Bärenkrallenkette, Silbernägel am Gewehr, fast römischer Schnitt). Keine Ähnlichkeit mit Filmschauspielern.',
 'droll': 'Buch K2/K3: Flickenrock wie ein Schlafrock, Ärmel zugenäht, Lederkappe mit Schirm und Ohrenklappen, hohe Stimme; rundlich (K13 „dicke Gestalt“)',
 'cornel': 'Buch K1: fuchsrotes Haar, roter Kehlbart, rotes Fransentuch mit Messer und zwei Pistolen; Gestalt †. Ab K8 Haar schwarz gefärbt (steht dann im Motiv).',
 'frank': 'Buch K11: blauer Frack mit gelben Knöpfen, großer Damenhut mit riesiger Feder, barfuß in alten Schuhen mit mexikanischen Sporen; Gestalt klein (Buch)',
 'lord': 'Buch K5 wörtlich',
}
ERKENNE = [('firehand', r'Old Firehand'), ('shatterhand', r'Old Shatterhand'), ('winnetou', r'Winnetou'), ('droll', r'Droll'),
           ('cornel', r'Cornel'), ('frank', r'Hobble|Frank\b'), ('lord', r'\bLord'), ('tom', r'\bTom\b'), ('davy', r'Davy'), ('jemmy', r'Jemmy'),
           ('bill', r'Humply|Bill\b'), ('uncle', r'Uncle'), ('baeren', r'große[rn]? Bär|kleine[rn]? Bär|Tonkawa')]
SONDER = {'ss02_07_rabennacht': 'The two faintly glowing eyes belong to the old Tonkawa man "Big Bear", lying awake wrapped in a Zuni blanket between the crates; there is no animal and no bear anywhere in the picture.'}
SUCH = {}
for f in glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'buecher', 'silbersee', 'levels', '*.json')):
    lv = json.load(open(f, encoding='utf-8'))
    for st in lv['schritte']:
        if st['mechanik'] == 'suchbild':
            SUCH[lv['bild'].rsplit('/', 1)[1].rsplit('.', 1)[0]] = [z['name'].replace('†', '') for z in st['ziele'] + st['stoerer']]

def prompt(name, motiv, quelle):
    figuren = [k for k, rx in ERKENNE if re.search(rx, motiv)]
    zusatz = SONDER.get(name, '')
    if name in SUCH:
        zusatz += (' This is a hidden-object picture: each of the following must be clearly visible, well separated from the others and easy to point at '
                   '(named in German): ' + '; '.join(SUCH[name]) + '.')
    refs = [REF[f] for f in figuren if f in REF]
    teile = [STIL]
    if refs: teile.append("Use the uploaded images as references for the characters' faces and clothing.")
    if figuren: teile.append('Characters: ' + '; '.join(f'({i}) {FIG[f]}' for i, f in enumerate(figuren, 1)) + '.')
    teile.append(f'Scene (described in German): {motiv}' + (f' {zusatz.strip()}' if zusatz else ''))
    teile.append('Camera and lighting as the scene suggests; one clear main subject, the background simple. All four corners show only scenery: no initials, no signatures, no marks.')
    teile.append(f'Avoid: {NEG}.')
    kopf = f"### {name}.png · Referenzbilder: {', '.join(refs) if refs else 'keine'} · {quelle}"
    return kopf + '\n```\n' + ' '.join(teile) + '\n```\n'

print('# Geschichten-Spiel – Bild-Prompts Der Schatz im Silbersee')
print('Stand: 14.12.2026 (Entwurf) · Gehört zu: bildstil-v0.2.md, drehbuch-silbersee-kapitel-01…16.md · Quelle: Karl May, Union 1894 · erzeugt mit tools/erzeugen/bildprompts_silbersee.py\n')
print('## 0. Festlegungen')
print('- Stil wie bildstil-v0.2 (dezent kolorierter Holzstich), Zeit: amerikanischer Westen um 1870†; keine Künstler- oder Filmnamen. Randlos 9:16.')
print('- Rahmen englisch, Motiv deutsch wörtlich aus der **Bild:**-Zeile des Drehbuchs.')
print('- Dateinamen: `ssNN_MM_name` (Kapitel NN, Level MM), Lösungsbild mit `b`; Ordner buecher/silbersee/bilder/.')
print('- „Ab 12“: keine Kampf- oder Todesszenen, kein Blut, keine Waffen auf Menschen gerichtet. Indigene Figuren würdevoll, ohne Klischees (Sprachregeln).')
print('- Winnetou und Old Shatterhand nur nach den Buchangaben, ohne Ähnlichkeit zu Filmschauspielern†.')
print('- Alles Aussehen ohne Buchangabe ist †; siehe Referenzfiguren. Referenzbilder zuerst erzeugen.\n')
print('## 1. Referenzfiguren\n')
for k in REF:
    print(f'### {REF[k]}.png · Referenzbilder: keine · Silbersee')
    print(f'Motiv: {REF_TEXT[k]}')
    print('```\n' + f'{STIL_REF} {FIG[k][0].upper() + FIG[k][1:]}. Avoid: {NEG}.' + '\n```\n')
anzahl = 0
for n in range(1, 17):
    pfad = next(p.format(n) for p in QUELLE if os.path.exists(p.format(n)))
    text = open(pfad, encoding='utf-8').read()
    titel = re.search(r'Kapitel \d+ „([^“]+)“', text).group(1)
    print(f'## Kapitel {n} – {titel}\n')
    for zeile in re.findall(r'\*\*Bild:\*\* (.+)', text):
        for name, motiv in re.findall(r'`(ss\d\d_\d\db?_[a-z0-9-]+)\.png` – (.+?)(?= · Lösungsbild |$)', zeile):
            print(prompt(name, motiv.rstrip('.') + '.', f'Silbersee Kapitel {n}')); anzahl += 1
print(f'<!-- {anzahl} Szenen- und Lösungsbilder, {len(REF)} Referenzbilder -->')
