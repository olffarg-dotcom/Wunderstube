# Gemeinsamer Erzeuger für Bild-Prompts ab „Sherlock Holmes“ (Muster: bildprompts_sherlock_holmes.py): liest die **Bild:**-Zeilen der
# Drehbücher /mnt/project-files/buecher/<id>/texte/drehbuch-kapitel-NN.md und schreibt je Bild einen Prompt mit Dateinamen darüber.
# Motivbeschreibung deutsch (aus dem Drehbuch), Rahmen englisch. Figuren werden an ihren Namen im Motiv erkannt; Ausnahmen in figuren.
import glob, json, os, re
APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
def stil(farben, stimmung): return (
    "Wood engraving illustration in the style of classic 19th-century novel illustrations, delicately hand-colored: fine black "
    f"engraved linework with parallel hatching and cross-hatching remains dominant, soft transparent watercolor washes in a muted palette ({farben}), "
    f"warm aged-paper tone in the highlights. {stimmung} Mobile game scene: vertical portrait format 9:16, full-bleed: the illustration fills the entire frame from "
    "edge to edge, no paper margin, no vignette. One clear main subject with a strong readable silhouette, large simple shapes, little fine detail.")
NEG = ("text, letters, numbers, signatures, monograms, initials in the corners, watermarks, logos, frames, borders, paper margin, white edges, "
       "vignette, oval cut-out, speech bubbles, modern objects, photorealism, 3D render, anime, cartoon style, neon or saturated colors, blood, wounds, "
       "corpses, skulls, smoking, nudity, kissing, exaggerated facial features, stereotypes, additional people who are not mentioned in the scene, "
       "resemblance to any film actor or film set, deformed hands, extra fingers, distorted faces, cluttered composition")

def drucken(ID, NAME, vor, kapitel, stil_text, zeit, fig, ref_text, namen, figuren, sonder, anders, festlegungen, neg_dazu='', erlaubt=(), ding=None, erwartet=None):
    """fig/ding: Kürzel → englische Beschreibung · namen: [(Kürzel, Muster im Motiv)] · figuren: {'01_02b': [Kürzel]} überschreibt die Erkennung ·
    sonder: Zusatz je Bild · anders: {'01_02': {Kürzel: Beschreibung}} · erlaubt: Bilder, in denen Schrift vorkommen darf"""
    ding = ding or {}; alle = fig | ding; ref = {k: f'ref_{vor}-{k}' for k in alle}
    neg = NEG + (', ' + neg_dazu if neg_dazu else '')
    stil_ref = stil_text.split(' Mobile game scene')[0]
    such = {}
    for f in glob.glob(os.path.join(APP, 'buecher', ID, 'levels', '*.json')):
        lv = json.load(open(f, encoding='utf-8'))
        for st in lv['schritte']:
            if st['mechanik'] == 'suchbild': such[lv['id'][2:].replace('_l', '_')] = [z['name'].replace('†', '') for z in st['ziele'] + st['stoerer']]
    def prompt(name, motiv, quelle, vorher=None):
        nr = re.match(vor + r'(\d\d_\d\db?)_', name).group(1)
        wer = figuren[nr] if nr in figuren else [k for k, m in namen if re.search(m, motiv)][:5]
        teile = [stil_text, zeit]
        if wer:
            teile.append('Use the uploaded images as references for the characters.' if not ding else 'Use the uploaded images as references for the characters and objects.')
            teile.append('Characters: ' + '; '.join(f'({i}) {anders.get(nr, {}).get(f, alle[f])}' for i, f in enumerate(wer, 1)) + '.')
        zusatz = [sonder[nr]] if nr in sonder else []
        if nr in such: zusatz.append('This is a hidden-object picture: each of the following must be clearly visible exactly once, well separated from the others, large enough to tap '
                                     'with a finger and easy to point at (named in German): ' + '; '.join(such[nr]) + '.')
        teile.append(f'Scene (described in German): {motiv}' + (' ' + ' '.join(zusatz) if zusatz else ''))
        if vorher: teile.append(f'For orientation only, the moment just before (German; keep the same place, time of day and clothing unless the scene above says otherwise, but do NOT show this moment itself): {vorher}')
        teile.append('Follow the scene exactly: a scene in a room or carriage shows that interior, a scene outdoors shows no room. Faces show the mood of the scene, no needless smiling. Each person appears only once.')
        teile.append('Camera and lighting as the scene suggests; one clear main subject, the background simple. The painted scene continues past all four edges of the picture: no brushed, faded or torn paper edge, no border line. All four corners show only scenery: no initials, no signatures, no marks.')
        n = neg.replace('text, letters, numbers, ', 'any other text, ', 1) if nr in erlaubt else neg
        teile.append(f'Avoid: {n}.')
        return f"### {name}.png · Referenzbilder: {', '.join(ref[f] for f in wer) if wer else 'keine'} · {quelle}\n```\n" + ' '.join(teile) + '\n```\n'
    print(f'# Geschichten-Spiel – Bild-Prompts {NAME}')
    print(f'Entwurf · Gehört zu: bildstil-v0.2.md, spielplan-v0.1.md, drehbuch-kapitel-01 bis -{kapitel:02d}.md · erzeugt mit tools/erzeugen/bildprompts_{ID.replace("-", "_")}.py\n')
    print('## 0. Festlegungen')
    print('- Stil wie bildstil-v0.2 (dezent kolorierter Holzstich). Keine Künstler- oder Filmnamen. Randlos 9:16.')
    print('- Rahmen englisch, Motiv deutsch wörtlich aus der **Bild:**-Zeile des Drehbuchs.')
    print(f'- Dateinamen: `{vor}NN_MM_…` (Kapitel, Level), Lösungsbild mit `b`; Ordner buecher/{ID}/bilder/.')
    print('- Kein Blut, keine Toten, kein Rauchen, keine Küsse.')
    for f in festlegungen: print('- ' + f)
    print('- Referenzbilder zuerst erzeugen.\n\n## 1. Referenzen\n')
    for k in ref:
        art = 'Character reference: full body, standing, front view, plain light paper background, no scenery.' if k in fig else 'Object reference: the whole object, clearly visible, plain light paper background, no people, no scenery.'
        print(f'### {ref[k]}.png · Referenzbilder: keine · {NAME}\nMotiv: {ref_text[k]}')
        print('```\n' + f'{stil_ref} {art} {alle[k][0].upper() + alle[k][1:]}. Avoid: {neg}.' + '\n```\n')
    anzahl, gesehen, benutzt = 0, set(), set()
    for kap in range(1, kapitel + 1):
        text = open(f'/mnt/project-files/buecher/{ID}/texte/drehbuch-kapitel-{kap:02d}.md', encoding='utf-8').read()
        print(f'## Kapitel {kap} – ' + re.search(r'Drehbuch Kapitel \d+ „(.+)“', text).group(1) + '\n')
        for zeile in re.findall(r'\*\*Bild:\*\* (.+)', text):
            vorher = None  # Lösungsbilder bekommen das Motiv des Szenenbildes zur Orientierung (gleicher Ort)
            for name, motiv in re.findall(r'`(' + vor + r'\d\d_\d\db?_[a-z0-9-]+)\.png` – (.+?)(?= · Lösungsbild |$)', zeile):
                p = prompt(name, motiv.replace('†', '').rstrip('.') + '.', f'{NAME} Kapitel {kap}', vorher); print(p); anzahl += 1
                vorher = motiv.replace('†', '').rstrip('.') + '.'
                gesehen.add('_'.join(name[2:].split('_')[:2])); benutzt |= set(re.findall(rf'ref_{vor}-[a-z-]+', p))
    for menge in (figuren, sonder, anders, such, erlaubt): assert set(menge) <= gesehen, set(menge) - gesehen
    assert benutzt == set(ref.values()), set(ref.values()) - benutzt
    assert erwartet in (None, anzahl), anzahl
    print(f'<!-- {anzahl} Szenen- und Lösungsbilder, {len(ref)} Referenzbilder -->')
