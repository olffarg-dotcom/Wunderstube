#!/usr/bin/env python3
"""Original-Hörbücher für weitere Bücher (vollständiger Text wörtlich, nur Erzählerstimme), wie tools/erzeugen/original.py
für Nautilus. Bisher: Poe-Band (Etzel), Die Schatzinsel (Conrad), Der Schatz im Silbersee (Karl May, Union 1894)
und Die Zeitmaschine (Greve, Bruns/Minden 1904, eigene Abschrift des Scans).

Schreibt je Buch
  buecher/<id>/original/b1kNN.js          – je Kapitel: Titel + Teile [{id, bild, text}] (Buecher.original(...))
  buecher/<id>/original/index.json        – Kapitelliste für bundle.mjs (→ buch.original)
  tools/hoerfassung/original-texte-<id>.json – Teil-ID → Sprechtext (Vorlage für buch.py; Audio original/<teilId>.m4a)
Bilder: Die Szenen- und Lösungsbilder der Level werden der Reihe nach im zugehörigen Abschnitt (Erzählung bzw. Buchteil)
dem Absatz mit der größten Wortüberschneidung zugeordnet (aufsteigend, damit die Reihenfolge der Level erhalten bleibt).
Sprechtext: Zeilen, die fast nur aus Zeichen der Geheimschrift bestehen (Poe, Goldkäfer), werden nicht vorgelesen,
sondern durch einen Hinweis ersetzt († Ergänzung ohne Buchgrundlage, nur im Audio); der angezeigte Text bleibt wörtlich.
Aufruf: python3 tools/erzeugen/original_weitere.py [max. Zeichen je Teil, Standard 4500]"""
import glob, json, os, re, sys

APP = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
QUELLE = '/mnt/project-files/buecher'  # <buch>/quelle/<datei>
MAX = int(sys.argv[1]) if len(sys.argv) > 1 else 4500
ZAHLWORT = ['Erster', 'Zweiter', 'Dritter', 'Vierter', 'Fünfter', 'Sechster']


def absatz_ok(z):
    return z and not z.startswith(('#', '![', '---')) and z != '* * *'


def poe_lesen(pfad):
    """Kapitel = Erzählung („# Titel“); die „## … – Teil N“-Köpfe sind nur Seitenumbrüche der Vorlage."""
    kap, aus = None, []
    for z in open(pfad, encoding='utf-8').read().split('\n'):
        z = z.strip()
        if z.startswith('# ') and not z.startswith('# Edgar'):
            kap = {'nr': len(aus) + 1, 'titel': z[2:].strip(), 'kopf': z[2:].strip() + '.', 'absaetze': []}
            aus.append(kap); continue
        if kap and absatz_ok(z):
            kap['absaetze'].append(re.sub(r'\s+', ' ', z))
    return aus


def schatzinsel_lesen(pfad, teile):
    """Kapitel ab „#### Erstes Kapitel“; die Zeilen direkt darunter bis zur Leerzeile sind der Titel
    (bei Kap. 16–19 zuerst „Der Doktor setzt die Erzählung fort:“ o. ä. – das wird als erster Absatz mitgelesen)."""
    zeilen = open(pfad, encoding='utf-8').read().split('\n')
    kap, aus, i = None, [], 0
    while i < len(zeilen):
        z = zeilen[i].strip()
        if z.startswith('#### ') and 'Kapitel' in z:
            j, kopf = i + 1, []
            while j < len(zeilen) and zeilen[j].strip(): kopf.append(zeilen[j].strip()); j += 1
            nr = len(aus) + 1
            titel = kopf[-1].rstrip('.') if kopf else ''
            sprech = f'Kapitel {nr}. {titel}.'
            if nr in teile: sprech = f'{ZAHLWORT[teile[nr][0] - 1]} Teil. {teile[nr][1]}. ' + sprech
            kap = {'nr': nr, 'titel': titel, 'kopf': sprech, 'absaetze': [re.sub(r'\s+', ' ', k) for k in kopf[:-1]]}
            aus.append(kap); i = j; continue
        if kap and absatz_ok(z):
            kap['absaetze'].append(re.sub(r'\s+', ' ', z))
        i += 1
    return aus


WORT = re.compile(r'[A-Za-zÄÖÜäöüß]{6,}')
def woerter(t): return {w.lower() for w in WORT.findall(t or '')}


def geheimschrift(t):
    zeichen = sum(1 for c in t if not (c.isalpha() or c.isspace() or c in '.,;:!?»«–-\'"()„“'))
    return len(t) > 30 and zeichen / len(t) > 0.25


def sprechfassung(absaetze):
    # Fußnotenzeichen „*)“ (Zeitmaschine) wird nicht vorgelesen; die Fußnote selbst steht als eigener Absatz dahinter.
    return '\n\n'.join('(Hier folgt im Buch die Geheimschrift.)' if geheimschrift(a) else re.sub(r'\s*\*\)\s*', ' ', a).strip() for a in absaetze)


def anker_setzen(absaetze, levels):
    """absaetze: [(kapIndex, absatzIndex, text)] eines Abschnitts; levels in Spielreihenfolge → {(kap, abs): bild}.
    Streng aufsteigende Zuordnung mit größter Gesamt-Wortüberschneidung (dynamische Programmierung)."""
    bilder = [x for lv in levels for x in ((lv.get('titel', '') + ' ' + lv.get('szene', ''), lv.get('bild')),
                                           (lv.get('aufloesung', ''), lv.get('bildLoesung'))) if x[1]]
    m, n = len(bilder), len(absaetze)
    if not m or n < m: return {}
    aw = [woerter(t) for _, _, t in absaetze]
    wert = [[len(woerter(t) & aw[p]) / (1 + len(aw[p])) ** 0.3 for p in range(n)] for t, _ in bilder]
    NEG = float('-inf')
    best = [[NEG] * n for _ in range(m)]; zur = [[-1] * n for _ in range(m)]
    for p in range(n): best[0][p] = wert[0][p]
    for i in range(1, m):
        mx, arg = NEG, -1
        for p in range(n):
            if p > 0 and best[i - 1][p - 1] > mx: mx, arg = best[i - 1][p - 1], p - 1
            if arg >= 0: best[i][p], zur[i][p] = mx + wert[i][p], arg
    p = max(range(n), key=lambda q: best[m - 1][q]); pos = [0] * m
    for i in range(m - 1, -1, -1): pos[i] = p; p = zur[i][p]
    return {(absaetze[q][0], absaetze[q][1]): bilder[i][1] for i, q in enumerate(pos)}


def schreiben(buch_id, kapitel, anker, quelle_hinweis, feste_teile=False, schluss_min=0, sprech=lambda t: t):
    """feste_teile: Bildanker beginnen keinen neuen Teil (Teilgrenzen und damit die Aufnahmen bleiben, wenn Bilder erst
    nach der Vertonung kommen); der Bildwechsel steht dann als Zeichenposition in „bilder“ und js/hoerbuch.js blättert mit.
    sprech: Änderungen nur für den Sprechtext (z. B. „Nro.“ → „Nummer“); der angezeigte Text bleibt.
    schluss_min: Ein letzter Absatz unter dieser Länge (z. B. eine Unterschrift) bleibt beim vorigen Teil, auch über MAX hinaus."""
    odir = os.path.join(APP, 'buecher', buch_id, 'original'); os.makedirs(odir, exist_ok=True)
    for f in glob.glob(os.path.join(odir, 'b*k*.js')): os.remove(f)
    # Vor dem ersten Anker (Kapitelkopf, Anfang) schon das erste Bild des Buches zeigen
    erste = min(anker.items(), key=lambda x: x[0])[1] if anker else None
    index, texte, bild = [], {}, erste
    for ki, k in enumerate(kapitel):
        k['id'] = f'b1k{k["nr"]:02d}'
        an = {a: b for (kk, a), b in anker.items() if kk == ki}
        if feste_teile and an: bild = an[min(an)]
        if 0 in an: bild = an[0]
        teile, puffer, start_bild, wechsel = [], [k['kopf']], bild, []
        if k.get('vorab'):  # eigener erster Teil (z. B. Hinweis vorab), damit er getrennt vertont/geändert werden kann
            tid = f'{k["id"]}_01'; teile.append({'id': tid, 'bild': bild, 'text': k['vorab']}); texte[tid] = k['vorab']

        def abschliessen():
            if puffer:
                tid = f'{k["id"]}_{len(teile) + 1:02d}'
                teile.append({'id': tid, 'bild': start_bild, 'text': '\n'.join(puffer)}); texte[tid] = sprech(sprechfassung(puffer))
                if wechsel: teile[-1]['bilder'] = wechsel
        for idx, absatz in enumerate(k['absaetze']):
            if idx in an and idx > 0 and not feste_teile:
                abschliessen(); puffer = []; bild = an[idx]; start_bild = bild
            if puffer and sum(len(p) for p in puffer) + len(absatz) > MAX and not (idx == len(k['absaetze']) - 1 and len(absatz) < schluss_min):
                abschliessen(); puffer, wechsel = [], []; start_bild = bild
            if feste_teile and idx in an and an[idx] != bild:
                bild = an[idx]
                if puffer: wechsel.append([sum(len(p) + 1 for p in puffer), bild])
                else: start_bild = bild
            puffer.append(absatz)
        abschliessen()
        eintrag = {'id': k['id'], 'band': 1, 'nr': k['nr'], 'titel': k['titel'], 'teile': teile}
        open(os.path.join(odir, k['id'] + '.js'), 'w', encoding='utf-8').write(
            f'// AUTOMATISCH ERZEUGT von tools/erzeugen/original_weitere.py – {quelle_hinweis} wörtlich\n'
            f'Buecher.original("{buch_id}", ' + json.dumps(eintrag, ensure_ascii=False) + ');\n')
        index.append({'id': k['id'], 'band': 1, 'nr': k['nr'], 'titel': k['titel'], 'teile': [t['id'] for t in teile],
                      'zeichen': sum(len(t['text']) for t in teile), 'bilder': len(an)})
    json.dump(index, open(os.path.join(odir, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    json.dump(texte, open(os.path.join(APP, 'tools', 'hoerfassung', f'original-texte-{buch_id}.json'), 'w', encoding='utf-8'),
              ensure_ascii=False, indent=0)
    z = sum(e['zeichen'] for e in index)
    print(f'Original {buch_id}: {len(index)} Kapitel, {len(texte)} Teile, {z} Zeichen (ca. {z / 16.3 / 3600:.1f} h), '
          f'{sum(e["bilder"] for e in index)} Bildanker')


def levels(buch_id):
    return [json.load(open(p, encoding='utf-8')) for p in sorted(glob.glob(os.path.join(APP, 'buecher', buch_id, 'levels', '*.json')))]


def poe():
    pfad = os.path.join(QUELLE, 'poe', 'quelle', 'poe-band-etzel.md')
    if not os.path.exists(pfad): return
    kapitel, lv = poe_lesen(pfad), levels('poe')
    anker = {}
    for ki, praefix in enumerate(['gk', 'br', 'ms']):
        absaetze = [(ki, a, t) for a, t in enumerate(kapitel[ki]['absaetze'])]
        reihe = sorted([l for l in lv if l['id'].startswith(praefix + '_')], key=lambda l: l['id'])
        anker.update(anker_setzen(absaetze, reihe))
    schreiben('poe', kapitel, anker, 'Etzel-Übersetzung')


def schatzinsel():
    pfad = os.path.join(QUELLE, 'schatzinsel', 'quelle', 'die-schatzinsel-2.md')
    if not os.path.exists(pfad): return
    lv = levels('schatzinsel')
    # Buchteile nach Stevenson: I Kap. 1–6, II 7–12, III 13–15, IV 16–21, V 22–27, VI 28–34; Titel wie im Spiel (kapitelTitel)
    start = {1: 1, 2: 7, 3: 13, 4: 16, 5: 22, 6: 28}
    titel = {l['kapitel']: l['kapitelTitel'] for l in lv}
    kapitel = schatzinsel_lesen(pfad, {k: (t, titel.get(t, '')) for t, k in start.items()})
    anker = {}
    grenzen = list(start.values()) + [len(kapitel) + 1]
    for t in range(1, 7):
        absaetze = [(ki, a, txt) for ki in range(grenzen[t - 1] - 1, grenzen[t] - 1) for a, txt in enumerate(kapitel[ki]['absaetze'])]
        reihe = sorted([l for l in lv if l['kapitel'] == t], key=lambda l: l['id'])
        anker.update(anker_setzen(absaetze, reihe))
    schreiben('schatzinsel', kapitel, anker, 'Conrad-Übersetzung')



# Silbersee: Das N-Wort (18 Stellen) wird ersetzt, sonst bleibt der Text wörtlich († Florians Sprachregel für dieses Buch).
NWORT = [('Mein Neger', 'Mein schwarzer Diener'), ('seinen Neger', 'seinen schwarzen Diener'), ('Charoys Neger', 'Charoys schwarzer Diener'),
         ('des Negers', 'des Schwarzen'), ('dem Neger', 'dem Schwarzen'), ('den Neger', 'den Schwarzen'), ('der Neger', 'der Schwarze'),
         ('Ein junger Neger', 'Ein junger Schwarzer'), ('Dem Neger', 'Dem Schwarzen'), ('ein Neger', 'ein Schwarzer'), ('beschäftigter Neger', 'beschäftigter Schwarzer'), ('Nigger', 'Schwarze')]


def silbersee_lesen(pfad):
    """Kapitel ab „## Erstes Kapitel.“, Titel in der nächsten „#### …“-Zeile."""
    text = open(pfad, encoding='utf-8').read()
    for alt, neu in NWORT: text = text.replace(alt, neu)
    assert not re.search(r'Neger|Nigger', text), 'N-Wort nicht vollständig ersetzt'
    kap, aus = None, []
    for z in text.split('\n'):
        z = z.strip()
        if z.startswith('## ') and 'Kapitel' in z:
            kap = {'nr': len(aus) + 1, 'titel': '', 'kopf': '', 'absaetze': []}; aus.append(kap); continue
        if kap and z.startswith('#### ') and not kap['titel']:
            kap['titel'] = z[5:].strip().rstrip('.')
            kap['kopf'] = f'Kapitel {kap["nr"]}. {kap["titel"]}.'; continue
        if kap and absatz_ok(z):
            kap['absaetze'].append(re.sub(r'\s+', ' ', z))
    return aus


def aenderungen_schreiben(pfad, kapitel):
    """Liste der ersetzten Stellen (Kapitel, alter und neuer Satzteil) nach entwuerfe/silbersee/original-aenderungen.md."""
    zeilen, nr = [], 0
    for z in open(pfad, encoding='utf-8').read().split('\n'):
        if z.startswith('## ') and 'Kapitel' in z: nr += 1
        for alt, neu in NWORT:
            for m in re.finditer(re.escape(alt), z):
                a, b = max(0, m.start() - 60), min(len(z), m.end() + 40)
                ausschnitt = z[a:b]
                zeilen.append(f'| {nr} – {kapitel[nr - 1]["titel"]} | „…{ausschnitt.replace(alt, "**" + neu + "**")}…“ |')
                z = z[:m.start()] + neu + z[m.end():]
    ziel = '/mnt/project-files/buecher/silbersee/texte/original-aenderungen.md'
    os.makedirs(os.path.dirname(ziel), exist_ok=True)
    open(ziel, 'w', encoding='utf-8').write(
        '# Silbersee-Original: geänderte Stellen\n\nStand: 15.12.2026. Quelle: Union-Ausgabe 1894. Ersetzt ist nur das N-Wort '
        f'(„Neger“, „Nigger“), {len(zeilen)} Stellen (Florian 15.12.2026). Sonst ist der Text wörtlich. Vorne im Hörbuch steht ein Hinweis darauf.\n\n'
        '| Kapitel | Stelle (neu) |\n|---|---|\n' + '\n'.join(zeilen) + '\n')
    print('Änderungsliste:', len(zeilen), 'Stellen →', ziel)


LOVECRAFT = [('cthulhu', 'Der Ruf des Cthulhu'), ('farbe', 'Die Farbe aus dem All'),
             ('dunwich', 'Das Grauen von Dunwich'), ('innsmouth', 'Schatten über Innsmouth')]


def lovecraft_lesen(pfad):
    """Eigene Übersetzung (Markdown): „# Titel“ und Kopfzeile bis „---“ entfallen; „## …“ = Abschnittsüberschrift
    (Innsmouth römisch, Dunwich nur Zahl → „Kapitel N.“), „> “-Zitate und *Hervorhebungen* als schlichter Text."""
    text = open(pfad, encoding='utf-8').read()
    text = text[text.index('\n---\n') + 5:]
    roem = {'I': 1, 'II': 2, 'III': 3, 'IV': 4, 'V': 5}
    aus = []
    for z in text.split('\n'):
        z = z.strip()
        if z.startswith('## '):
            k = z[3:].strip().rstrip('.')
            if k in roem: k = f'Kapitel {roem[k]}'
            elif k.isdigit(): k = f'Kapitel {k}'
            aus.append(k + '.'); continue
        if z.startswith('>'): z = z[1:].strip()
        z = z.replace('\\*', '*')
        if not z or z.replace('*', '').replace(' ', '') == '': continue
        z = re.sub(r'\*\*(.+?)\*\*', r'\1', z); z = re.sub(r'\*(.+?)\*', r'\1', z)
        aus.append(re.sub(r'\s+', ' ', z))
    return aus


def lovecraft():
    """Lovecraft-Band, eigene Übersetzung (Claude, geprüft mit Gemini). Vorne ein Hinweis zu den zeitbedingten Stellen."""
    ordner = os.path.join(QUELLE, 'lovecraft', 'texte', 'entwurf')
    kapitel = []
    for nr, (datei, titel) in enumerate(LOVECRAFT, 1):
        pfad = os.path.join(ordner, f'{datei}-uebersetzung-v0.1.md')
        if not os.path.exists(pfad): return
        kapitel.append({'nr': nr, 'titel': titel, 'kopf': titel + '.', 'absaetze': lovecraft_lesen(pfad)})
    hinweis = open(os.path.join(ordner, 'hinweis-hoerbuch-v0.1.md'), encoding='utf-8').read()
    hinweis = hinweis.split('## Text')[1].split('\n', 1)[1].split('\n## ')[0].strip()
    kapitel[0]['vorab'] = hinweis
    lv = levels('lovecraft') if os.path.isdir(os.path.join(APP, 'buecher', 'lovecraft', 'levels')) else []
    anker = {}
    for ki in range(len(kapitel)):
        praefix = ['ct_', 'fa_', 'du_', 'in_'][ki]  # ein Werk hat mehrere Spielkapitel → Level nach ID-Präfix
        reihe = sorted([l for l in lv if l['id'].startswith(praefix)], key=lambda l: l['id'])
        anker.update(anker_setzen([(ki, a, t) for a, t in enumerate(kapitel[ki]['absaetze'])], reihe))
    schreiben('lovecraft', kapitel, anker, 'eigene Übersetzung (Lovecraft-Band)', feste_teile=True)


def silbersee():
    pfad = os.path.join(QUELLE, 'silbersee', 'quelle', 'dr-karl-may-der-schatz-im-silbersee.md')
    if not os.path.exists(pfad): return
    kapitel, lv = silbersee_lesen(pfad), levels('silbersee')
    # † Hinweis vorab (Florian 15.12.2026: „auch vorne in deinem Hinweis“), dann die Liste der geänderten Stellen
    kapitel[0]['absaetze'].insert(0, 'Hinweis: Dieses Hörbuch folgt dem Text der Ausgabe von 1894. Ein Wort, das schwarze Menschen '
                                     'herabsetzt, ist an achtzehn Stellen durch „Schwarzer“ oder „Schwarzen“ ersetzt. Sonst ist der Text unverändert.')
    aenderungen_schreiben(pfad, kapitel)
    anker = {}
    for ki in range(len(kapitel)):
        absaetze = [(ki, a, t) for a, t in enumerate(kapitel[ki]['absaetze'])]
        reihe = sorted([l for l in lv if l['kapitel'] == ki + 1], key=lambda l: l['id'])
        anker.update(anker_setzen(absaetze, reihe))
    schreiben('silbersee', kapitel, anker, 'Karl May (Union 1894), N-Wort ersetzt, sonst')

def zeitmaschine_lesen(pfad):
    """Abschrift des Scans Bruns/Minden 1904 (Greve): „## I. Einführung“ … „## XVI. Nach der Erzählung“, „## Epilog“."""
    kap, aus = None, []
    for z in open(pfad, encoding='utf-8').read().split('\n'):
        z = z.strip()
        if z.startswith('## '):
            m = re.match(r'## (?:([IVX]+)\. )?(.+)', z)
            nr = len(aus) + 1; titel = m.group(2).strip()
            kopf = f'Kapitel {nr}. {titel}.' if m.group(1) else f'{titel}.'
            kap = {'nr': nr, 'titel': titel, 'kopf': kopf, 'absaetze': []}; aus.append(kap); continue
        if kap and absatz_ok(z):
            kap['absaetze'].append(re.sub(r'\s+', ' ', z))
    return aus


def zeitmaschine():
    pfad = os.path.join(QUELLE, 'zeitmaschine', 'quelle', 'zeitmaschine-greve-1904.md')
    if not os.path.exists(pfad): return
    kapitel, lv = zeitmaschine_lesen(pfad), levels('zeitmaschine')
    absaetze = [(ki, a, t) for ki in range(len(kapitel)) for a, t in enumerate(kapitel[ki]['absaetze'])]
    anker = anker_setzen(absaetze, sorted(lv, key=lambda l: l['id']))
    schreiben('zeitmaschine', kapitel, anker, 'Greve-Übersetzung (Bruns, Minden 1904)')


# Kapiteltitel sind eigene Ergänzungen † (weder Twain noch Lutz haben welche); angezeigt, nicht vorgelesen. '*' = ergänztes Kapitel.
TOM_TITEL = ['Tom, wo steckst du?', 'Der Zaun', 'Schlachten und erste Liebe', 'Die Bibelzettel', '*Der Kneifkäfer in der Kirche',
             'Huck Finn und Becky', 'Verlobung in der Mittagspause', 'Räuber im Wald', 'Nachts auf dem Friedhof', 'Der Schwur',
             'Das schlechte Gewissen', 'Die Katze und der Schmerztöter', 'Die Seeräuber stechen in See', 'Das Lager auf der Insel',
             'Der heimliche Besuch', 'Heimweh und Pfeifenrauch', 'Das Gewitter', 'Das eigene Begräbnis', 'Tante Pollys Kummer',
             'Beckys Buch', 'Prüfungstag', '*Ferien, Masern und Mäßigkeit', 'Der Prozeß', 'Tage des Ruhms, Nächte der Angst',
             'Schatzgräber', 'Das Spukhaus', 'Nummer Zwei', 'Huck hält Wache', 'Der alte Walliser', 'Verirrt in der Höhle',
             'Gerettet', 'Der Schatz unter dem Kreuz', 'Hucks Geheimnis', 'Huck und die Räuberbande']
TOM_NWORT = [('dem kleinen Niggerjungen', 'dem kleinen schwarzen Jungen'), ('ein befreundeter Nigger', 'ein befreundeter Schwarzer'),
             ('der kleine Nigger', 'der kleine Schwarze'), ('Mulatten und Nigger-Jungen und -Mädchen', 'Mulatten und schwarze Jungen und Mädchen'),
             ("'nem alten Nigger", "'nem alten Schwarzen"), ('bis auf den Nigger', 'bis auf den Schwarzen'), ('keinen Nigger', 'keinen Schwarzen'),
             ('sagen die Nigger', 'sagen die Schwarzen'), ("'n elender Nigger", "'n elender Schwarzer"), ('der alte Nigger', 'der alte Schwarze'),
             ("'n guter Nigger", "'n guter Schwarzer"), ('oder einen Nigger', 'oder einen Schwarzen'), ('meine drei Nigger', 'meine drei Schwarzen')]


def tom_sawyer():
    """Lutz 1908 (32 Kapitel) + die dort fehlenden Kapitel V und XXII in eigener Übersetzung = 34 Kapitel."""
    ordner = os.path.join(QUELLE, 'tom-sawyer', 'quelle')
    if not os.path.isdir(ordner): return
    text = open(os.path.join(ordner, 'tom-sawyer-lutz-1908.md'), encoding='utf-8').read()
    stellen = []
    for alt, neu in TOM_NWORT:
        for m in re.finditer(re.escape(alt), text): stellen.append((alt, neu, text[max(0, m.start() - 50):m.end() + 40].replace('\n', ' ')))
        text = text.replace(alt, neu)
    assert not re.search(r'Nigger|Neger', text), 'N-Wort nicht vollständig ersetzt'
    absaetze = lambda t: [re.sub(r'^> ', '', z.strip()) for z in t.split('\n') if absatz_ok(z.strip())]
    vorwort, *lutz = re.split(r'\n## [^\n]+\n', text)[1:]
    neu5, neu22 = re.split(r'\n## [^\n]+\n', open(os.path.join(ordner, 'ergaenzte-kapitel.md'), encoding='utf-8').read())[1:]
    lutz = [absaetze(t) for t in lutz]
    assert len(lutz) == 32 and lutz[-1][-1].startswith('Anmerkung: Der Verfasser hat')
    lutz[-1].pop()  # Verlagshinweis auf den nächsten Band der Reihe
    # Der erste Absatz von Kapitel 21 (1908) fasst das ausgelassene Kapitel XXII zusammen → entfällt, weil das Kapitel jetzt davor steht
    assert lutz[20][0].startswith('Tom fand, daß die ersehnten Ferien'); lutz[20].pop(0)
    inhalt = lutz[:4] + [absaetze(neu5)] + lutz[4:20] + [absaetze(neu22)] + lutz[20:]
    assert len(inhalt) == len(TOM_TITEL) == 34
    zusatz = 'Dieses Kapitel fehlt in der Ausgabe von 1908 und wurde für dieses Hörbuch neu übersetzt.'
    kapitel = [{'nr': i, 'titel': t.lstrip('*'), 'kopf': f'Kapitel {i}.' + (' ' + zusatz if t[0] == '*' else ''), 'absaetze': a}
               for i, (t, a) in enumerate(zip(TOM_TITEL, inhalt), 1)]
    kapitel[0]['vorab'] = ('Hinweis: Dieses Hörbuch folgt der deutschen Ausgabe von 1908. Ein Wort, das schwarze Menschen herabsetzt, ist an '
                           'dreizehn Stellen ersetzt. Zwei Kapitel, die 1908 ausgelassen wurden, sind neu übersetzt und werden an Ort und Stelle '
                           'angesagt. Die Geschichte spielt am Mississippi, in einer Zeit, als es dort noch Sklaverei gab. Einige Figuren reden '
                           'abfällig über Schwarze und Indianer, wie es damals verbreitet war. Diese Sicht teilen wir nicht.\n'
                           'Vorwort des Verfassers.\n' + '\n'.join(absaetze(vorwort)))
    ziel_md = os.path.join(QUELLE, 'tom-sawyer', 'texte', 'original-aenderungen.md')
    open(ziel_md, 'w', encoding='utf-8').write(
        '# Tom Sawyer, Original-Hörbuch: Abweichungen von der Ausgabe Lutz 1908\n\n'
        '1. Ergänzt: Kapitel 5 und 22, eigene Übersetzung aus dem Englischen (`quelle/ergaenzte-kapitel.md`), im Hörbuch angesagt.\n'
        '2. Weggelassen: Verlagsvorwort, der Verlagshinweis auf den Huckleberry-Finn-Band ganz am Schluss und der erste Absatz von Kapitel 21 '
        'der Ausgabe (er fasst das ausgelassene Kapitel nur zusammen).\n3. Kapiteltitel sind eigene Orientierungshilfen, sie werden nicht vorgelesen.\n'
        f'4. N-Wort ersetzt, {len(stellen)} Stellen:\n\n| 1908 | jetzt | Umgebung (1908) |\n|---|---|---|\n'
        + ''.join(f'| {a} | {n} | …{u}… |\n' for a, n, u in stellen))
    print('N-Wort-Stellen:', len(stellen))
    lv = levels('tom-sawyer') if os.path.isdir(os.path.join(APP, 'buecher', 'tom-sawyer', 'levels')) else []
    anker = anker_setzen([(ki, a, t) for ki in range(34) for a, t in enumerate(kapitel[ki]['absaetze'])], sorted(lv, key=lambda l: l['id']))
    schreiben('tom-sawyer', kapitel, anker, 'Ausgabe Lutz 1908, zwei Kapitel ergänzt, N-Wort ersetzt, sonst', feste_teile=True)


# Robinson (Altmüller 1869). Zuerst die zusammengesetzten und die beiden Stellen, an denen Defoe von Mauren (Moors) spricht.
ROBINSON_NWORT = [('Hafenstadt der Neger', 'Hafenstadt der Mohren'), ('an Stelle der Neger', 'an Stelle der Mohren'), ('von Negern', 'von Schwarzen'),
                  ('den Negerstaaten', 'den Staaten der Schwarzen'), ('Negerhandel', 'Sklavenhandel'), ('einen Negersklaven', 'einen schwarzen Sklaven'),
                  ('den Negern', 'den Schwarzen'), ('sondern auch Neger', 'sondern auch Schwarze'), ('nur wenig Neger', 'nur wenig Schwarze'),
                  ('in Guinea Neger', 'in Guinea Schwarze'), ('freundlichen Neger', 'freundlichen Schwarzen'), ('erkauften Neger', 'erkauften Schwarzen'),
                  ('der Neger', 'der Schwarzen'), ('Die Neger', 'Die Schwarzen'), ('die Neger', 'die Schwarzen')]


def robinson():
    """Altmüller 1869, vollständig; Einteilung in 20 Kapitel und Titel † (quelle/werkzeuge/bauen.py), Titel nicht vorgelesen."""
    pfad = os.path.join(QUELLE, 'robinson', 'quelle', 'robinson-altmueller-1869.md')
    if not os.path.exists(pfad): return
    text, stellen = open(pfad, encoding='utf-8').read(), []
    for alt, neu in ROBINSON_NWORT:
        for m in re.finditer(r'\b' + re.escape(alt) + r'\b', text): stellen.append((alt, neu, text[max(0, m.start() - 50):m.end() + 40].replace('\n', ' ')))
        text = re.sub(r'\b' + re.escape(alt) + r'\b', neu, text)
    assert not re.search(r'[Nn]eger|Nigger', text), 'N-Wort nicht vollständig ersetzt'
    koepfe = re.findall(r'\n## \d+\. ([^\n]+)\n', text)
    kapitel = [{'nr': i, 'titel': t, 'kopf': f'Kapitel {i}.', 'absaetze': [z.strip() for z in a.split('\n') if absatz_ok(z.strip())]}
               for i, (t, a) in enumerate(zip(koepfe, re.split(r'\n## [^\n]+\n', text)[1:]), 1)]
    assert len(kapitel) == 20
    kapitel[0]['vorab'] = ('Hinweis: Dieses Hörbuch folgt der deutschen Übersetzung von Karl Altmüller aus dem Jahr 1869. Ein Wort, das schwarze '
                           f'Menschen herabsetzt, ist an {len(stellen)} Stellen ersetzt. Das Buch erschien 1719. Robinson hält Sklavenhandel für ein '
                           'gewöhnliches Geschäft, nennt andere Völker Wilde und macht Freitag zu seinem Diener, ohne ihn zu fragen. '
                           'So dachten damals viele Europäer. Diese Sicht teilen wir nicht. Mit Mohren sind im Buch die Mauren in Nordafrika gemeint.')
    open(os.path.join(QUELLE, 'robinson', 'texte', 'original-aenderungen.md'), 'w', encoding='utf-8').write(
        '# Robinson Crusoe, Original-Hörbuch: Abweichungen von Altmüller 1869\n\n'
        '1. Das Buch hat keine Kapitel. Einteilung in 20 Kapitel nach der verbreiteten englischen Ausgabe (gutenberg.org #521); die Titel sind eigene '
        'Orientierungshilfen† und werden nicht vorgelesen.\n2. Zwei Tabellen (Gut und Böse, Bilanz des Kampfes) stehen als Fließtext.\n'
        '3. Neun falsche Punkte mitten im Satz und 36 Lesefehler der Abschrift (z. B. „Braudung“) sind berichtigt; „&c.“ steht als „und so weiter“.\n'
        f'4. N-Wort ersetzt, {len(stellen)} Stellen:\n\n| 1869 | jetzt | Umgebung (1869) |\n|---|---|---|\n'
        + ''.join(f'| {a} | {n} | …{u}… |\n' for a, n, u in stellen))
    print('N-Wort-Stellen:', len(stellen))
    lv = levels('robinson') if os.path.isdir(os.path.join(APP, 'buecher', 'robinson', 'levels')) else []
    anker = anker_setzen([(ki, a, t) for ki, k in enumerate(kapitel) for a, t in enumerate(k['absaetze'])], sorted(lv, key=lambda l: l['id']))
    schreiben('robinson', kapitel, anker, 'Altmüller-Übersetzung 1869, N-Wort ersetzt, sonst', feste_teile=True)


def jane_eyre():
    """Marie von Borch (Reclam, um 1888), vollständig; Kapitel durchgezählt, Titel † (quelle/werkzeuge/bauen.py), Titel nicht vorgelesen."""
    pfad = os.path.join(QUELLE, 'jane-eyre', 'quelle', 'jane-eyre-borch-1888.md')
    if not os.path.exists(pfad): return
    text = open(pfad, encoding='utf-8').read()
    assert not re.search(r'[Nn]eger|Nigger', text)
    koepfe = re.findall(r'\n## \d+\. ([^\n]+)\n', text)
    kapitel = [{'nr': i, 'titel': t, 'kopf': f'Kapitel {i}.', 'absaetze': [z.strip() for z in a.split('\n') if absatz_ok(z.strip())]}
               for i, (t, a) in enumerate(zip(koepfe, re.split(r'\n## [^\n]+\n', text)[1:]), 1)]
    assert len(kapitel) == 38
    kapitel[0]['vorab'] = ('Hinweis: Dieses Hörbuch folgt der deutschen Übersetzung von Marie von Borch, erschienen um 1888. Das Buch selbst '
                           'erschien 1847. Es spricht abfällig über Menschen mit psychischen Krankheiten, über Menschen aus der Karibik und aus '
                           'Indien und benutzt das Wort Zigeuner. So dachten und redeten damals viele. Diese Sicht teilen wir nicht.')
    lv = levels('jane-eyre') if os.path.isdir(os.path.join(APP, 'buecher', 'jane-eyre', 'levels')) else []
    anker = anker_setzen([(ki, a, t) for ki, k in enumerate(kapitel) for a, t in enumerate(k['absaetze'])], sorted(lv, key=lambda l: l['id']))
    schreiben('jane-eyre', kapitel, anker, 'Übersetzung Marie von Borch (Reclam, um 1888), Lesefehler berichtigt, sonst', feste_teile=True)


def stolz_und_vorurteil():
    """Eigene vollständige Übersetzung (Claude, 22.12.2026) aus Austen 1813; Kapiteltitel † (texte/entwurf/zusammenstellen.py), nicht vorgelesen."""
    pfad = os.path.join(QUELLE, 'stolz-und-vorurteil', 'texte', 'entwurf', 'stolz-und-vorurteil-uebersetzung-v0.1.md')
    if not os.path.exists(pfad): return
    text = open(pfad, encoding='utf-8').read()
    koepfe = re.findall(r'\n## \d+\. ([^\n]+)\n', text)
    kapitel = [{'nr': i, 'titel': t, 'kopf': f'Kapitel {i}.', 'absaetze': [z.strip() for z in a.split('\n') if absatz_ok(z.strip())]}
               for i, (t, a) in enumerate(zip(koepfe, re.split(r'\n## [^\n]+\n', text)[1:]), 1)]
    assert len(kapitel) == 61
    kapitel[0]['vorab'] = ('Hinweis: Dieses Hörbuch folgt einer neuen, vollständigen Übersetzung aus dem Englischen, die mit künstlicher Intelligenz '
                           'erstellt wurde. Der Roman von Jane Austen erschien 1813. Frauen konnten damals oft weder erben noch einen Beruf wählen, '
                           'der sie ernährte. Deshalb geht es in dieser Geschichte so viel um Geld und Heirat.')
    lv = levels('stolz-und-vorurteil') if os.path.isdir(os.path.join(APP, 'buecher', 'stolz-und-vorurteil', 'levels')) else []
    anker = anker_setzen([(ki, a, t) for ki, k in enumerate(kapitel) for a, t in enumerate(k['absaetze'])], sorted(lv, key=lambda l: l['id']))
    schreiben('stolz-und-vorurteil', kapitel, anker, 'eigene Übersetzung (Austen 1813)', feste_teile=True, schluss_min=60)


def auf_zwei_planeten():
    """Laßwitz, Erstausgabe Felber 1897 (Deutsches Textarchiv), Schreibung angeglichen (quelle/werkzeuge/bauen.py); Titel aus dem Buch, vorgelesen."""
    pfad = os.path.join(QUELLE, 'auf-zwei-planeten', 'quelle', 'auf-zwei-planeten-1897.md')
    if not os.path.exists(pfad): return
    text = open(pfad, encoding='utf-8').read()
    assert not re.search(r'[Nn]eger|Nigger|[Zz]igeuner', text)
    koepfe = re.findall(r'\n## \d+\. ([^\n]+)\n', text)
    buch = {1: 'Erstes Buch. ', 27: 'Zweites Buch. '}
    kapitel = [{'nr': i, 'titel': t, 'kopf': f'{buch.get(i, "")}Kapitel {i}. {t}.', 'absaetze': [z.strip() for z in a.split('\n') if absatz_ok(z.strip())]}
               for i, (t, a) in enumerate(zip(koepfe, re.split(r'\n## [^\n]+\n', text)[1:]), 1)]
    assert len(kapitel) == 60
    kapitel[0]['vorab'] = ('Hinweis: Dieses Hörbuch folgt der Erstausgabe von 1897. Was darin über den Mars und den Nordpol steht, war damals '
                           'eine Vermutung; am Nordpol war noch niemand gewesen. Die Inuit heißen im Buch Eskimos, und die Marsbewohner reden '
                           'abfällig über sie. So redeten damals viele Europäer. Diese Sicht teilen wir nicht.')
    lv = levels('auf-zwei-planeten') if os.path.isdir(os.path.join(APP, 'buecher', 'auf-zwei-planeten', 'levels')) else []
    anker = anker_setzen([(ki, a, t) for ki, k in enumerate(kapitel) for a, t in enumerate(k['absaetze'])], sorted(lv, key=lambda l: l['id']))
    schreiben('auf-zwei-planeten', kapitel, anker, 'Erstausgabe 1897, Schreibung angeglichen, sonst', feste_teile=True, schluss_min=60)


def blindsicht():
    """Eigene Übersetzung (Claude, 22.12.2026) von Watts 2006, CC BY-NC-SA 3.0. Der Text kommt aus teile.json der Vertonung
    (audio-original/arbeit): angezeigt wird genau, was gesprochen ist. Teile und Aufnahmen (b1kNN_NN.m4a) stehen fest."""
    pfad = os.path.join(QUELLE, 'blindsight', 'audio-original', 'arbeit', 'teile.json')
    if not os.path.exists(pfad): return
    d = json.load(open(pfad, encoding='utf-8'))
    text = {t: [a for s in ss for a in d['stuecke'][s].split('\n\n')] for t, ss in d['teile'].items()}
    absaetze = [(t, i, a) for t in text for i, a in enumerate(text[t]) if t not in ('b1k01_01', 'b1k01_02') and not t.startswith('b1k25')]
    anker = anker_setzen(absaetze, sorted(levels('blindsicht'), key=lambda l: l['id']))
    odir = os.path.join(APP, 'buecher', 'blindsicht', 'original'); os.makedirs(odir, exist_ok=True)
    bild, index, texte = min(anker.items(), key=lambda x: x[0])[1], [], {}
    for nr, k in enumerate(d['kapitel'], 1):
        teile = []
        for t in k['teile']:
            if (t, 0) in anker: bild = anker[t, 0]
            teil, pos, wechsel = {'id': t, 'bild': bild, 'text': '\n'.join(text[t])}, 0, []
            for i, a in enumerate(text[t]):
                if i and (t, i) in anker: bild = anker[t, i]; wechsel.append([pos, bild])
                pos += len(a) + 1
            if wechsel: teil['bilder'] = wechsel
            teile.append(teil); texte[t] = teil['text']
        eintrag = {'id': k['id'], 'band': 1, 'nr': nr, 'titel': k['titel'], 'teile': teile}
        open(os.path.join(odir, k['id'] + '.js'), 'w', encoding='utf-8').write(
            '// AUTOMATISCH ERZEUGT von tools/erzeugen/original_weitere.py – Blindsight von Peter Watts (2006), eigene Übersetzung, CC BY-NC-SA 3.0\n'
            'Buecher.original("blindsicht", ' + json.dumps(eintrag, ensure_ascii=False) + ');\n')
        index.append({'id': k['id'], 'band': 1, 'nr': nr, 'titel': k['titel'], 'teile': k['teile'], 'zeichen': sum(len(t['text']) for t in teile),
                      'bilder': sum(1 for t, _ in anker if t in k['teile'])})
    json.dump(index, open(os.path.join(odir, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    json.dump(texte, open(os.path.join(APP, 'tools', 'hoerfassung', 'original-texte-blindsicht.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print(f'Original blindsicht: {len(index)} Kapitel, {len(texte)} Teile, {len(anker)} Bildanker')


def kapitel_lesen(datei, anzahl):
    """„## N. Titel †“ → Kapitel; † = eigener Titel, wird nicht vorgelesen."""
    text = open(datei, encoding='utf-8').read()
    koepfe = re.findall(r'\n## \d+\. ([^\n]+)\n', text)
    kapitel = [{'nr': i, 'titel': t.removesuffix(' †'), 'kopf': f'Kapitel {i}.' + ('' if t.endswith('†') else f' {t}{"" if t[-1] in "?!" else "."}'),
                'absaetze': [z.strip() for z in a.split('\n') if absatz_ok(z.strip())]}
               for i, (t, a) in enumerate(zip(koepfe, re.split(r'\n## [^\n]+\n', text)[1:]), 1)]
    assert len(kapitel) == anzahl
    return kapitel


def nummern_sprechen(t):
    return re.sub(r'\b(?:Nro|No|Nr)\. ?(?=\d)', 'Nummer ', t).replace('97 163', '97163').replace('u. drgl.', 'und dergleichen.').replace('z. B.', 'zum Beispiel')


def sherlock_holmes():
    """Margarethe Jacobi (Lutz, Stuttgart); Kapitel 1–13 Späte Rache, 14–26 Das Zeichen der Vier (quelle/werkzeuge/berichtigen.py)."""
    pfad = os.path.join(QUELLE, 'sherlock-holmes', 'quelle', 'sherlock-holmes-jacobi-berichtigt.md')
    if not os.path.exists(pfad): return
    kapitel = kapitel_lesen(pfad, 26)
    for i, titel in ((0, 'Erster Fall: Späte Rache'), (13, 'Zweiter Fall: Das Zeichen der Vier')): kapitel[i]['kopf'] = f'{titel}. ' + kapitel[i]['kopf']
    kapitel[0]['vorab'] = ('Hinweis: Dieses Hörbuch folgt der alten deutschen Übersetzung von Margarethe Jacobi. Die beiden Romane von Arthur Conan Doyle '
                           'erschienen 1887 und 1890. Sie sprechen abfällig über Menschen aus Indien, von den Andamanen und über die Ureinwohner '
                           'Amerikas. Sherlock Holmes nimmt darin Kokain, das damals noch erlaubt war. Es macht süchtig und ist gefährlich. '
                           'So dachten und lebten damals viele. Diese Sicht teilen wir nicht.')
    anker = anker_setzen([(ki, a, t) for ki, k in enumerate(kapitel) for a, t in enumerate(k['absaetze'])], sorted(levels('sherlock-holmes'), key=lambda l: l['id']))
    schreiben('sherlock-holmes', kapitel, anker, 'Übersetzung Margarethe Jacobi (Lutz, Stuttgart), Lesefehler berichtigt, sonst', feste_teile=True, schluss_min=60, sprech=nummern_sprechen)


def seewolf():
    """Erwin Magnus († 1947); Kapiteltitel † (quelle/werkzeuge/berichtigen.py), nicht vorgelesen."""
    pfad = os.path.join(QUELLE, 'seewolf', 'quelle', 'der-seewolf-berichtigt.md')
    if not os.path.exists(pfad): return
    kapitel = kapitel_lesen(pfad, 39)
    kapitel[0]['vorab'] = ('Hinweis: Dieses Hörbuch folgt der deutschen Übersetzung von Erwin Magnus. Der Roman von Jack London erschien 1904. Er erzählt '
                           'von roher Gewalt an Bord und von der Jagd auf Robben, und er spricht zuweilen abfällig über Frauen und über Menschen aus '
                           'anderen Ländern. So dachten damals viele. Diese Sicht teilen wir nicht.')
    anker = anker_setzen([(ki, a, t) for ki, k in enumerate(kapitel) for a, t in enumerate(k['absaetze'])], sorted(levels('seewolf'), key=lambda l: l['id']))
    schreiben('seewolf', kapitel, anker, 'Übersetzung Erwin Magnus, Lesefehler berichtigt, sonst', feste_teile=True, schluss_min=60, sprech=nummern_sprechen)


def alice():
    """Antonie Zimmermann 1869, Schreibung angeglichen; Kapiteltitel † (quelle/werkzeuge/berichtigen.py), nicht vorgelesen."""
    pfad = os.path.join(QUELLE, 'alice', 'quelle', 'alice-berichtigt.md')
    if not os.path.exists(pfad): return
    kapitel = kapitel_lesen(pfad, 12)
    kapitel[0]['vorab'] = ('Hinweis: Dieses Hörbuch folgt der deutschen Übersetzung von Antonie Zimmermann aus dem Jahr 1869. Das Buch von Lewis Carroll erschien 1865. '
                           'Viele Gedichte darin sind Scherze über Verse, die damals jedes Schulkind kannte. Die Übersetzerin hat dafür deutsche Gedichte genommen.')
    anker = anker_setzen([(ki, a, t) for ki, k in enumerate(kapitel) for a, t in enumerate(k['absaetze'])], sorted(levels('alice'), key=lambda l: l['id']))
    schreiben('alice', kapitel, anker, 'Übersetzung Antonie Zimmermann 1869, Schreibung angeglichen, sonst', feste_teile=True, schluss_min=60,
              sprech=lambda t: nummern_sprechen(t).replace('zu p Reisen allein', 'zu preisen allein').replace('etc.', 'et cetera'))


def sturmhoehe():
    """Alfred Wolfenstein († 1945); Kapiteltitel † (quelle/werkzeuge/berichtigen.py), nicht vorgelesen."""
    pfad = os.path.join(QUELLE, 'sturmhoehe', 'quelle', 'umwitterte-hoehen-berichtigt.md')
    if not os.path.exists(pfad): return
    kapitel = kapitel_lesen(pfad, 34)
    kapitel[0]['vorab'] = ('Hinweis: Dieses Hörbuch folgt der deutschen Übersetzung von Alfred Wolfenstein, die Umwitterte Höhen heißt. Der Roman von Emily Brontë '
                           'erschien 1847. Er erzählt von Gewalt in der Familie, auch gegen Kinder und Tiere, von Trunksucht und vom Tod. Außerdem benutzt er das Wort Zigeuner '
                           'als Schimpfwort. So redeten damals viele. Diese Sicht teilen wir nicht.')
    anker = anker_setzen([(ki, a, t) for ki, k in enumerate(kapitel) for a, t in enumerate(k['absaetze'])], sorted(levels('sturmhoehe'), key=lambda l: l['id']))
    schreiben('sturmhoehe', kapitel, anker, 'Übersetzung Alfred Wolfenstein, Lesefehler berichtigt, N-Wort ersetzt, sonst', feste_teile=True, schluss_min=60, sprech=nummern_sprechen)


EIGENE = {  # eigene Übersetzungen (Claude, 23.12.2026); Titel mit † hier ergänzt, nicht vorgelesen. Reihenfolge = Kapitel ohne eigenen Titel
    'dracula': ['Die Reise nach Transsilvanien', 'Das Schloss', 'Gefangen', 'Der Abgrund', 'Briefe zweier Freundinnen', 'Sommer in Whitby', 'Das Schiff im Sturm', 'Die Schlafwandlerin',
                'Post aus Budapest', 'Van Helsing kommt', 'Der entlaufene Wolf', 'Nachtwachen', 'Begegnung in London', 'Minas Abschrift', 'Besuch in der Gruft', 'Nacht auf dem Friedhof',
                'Die Tagebücher', 'Der Bund', 'Das Haus nebenan', 'Die Spur der Kisten', 'Der dritte Oktober', 'Aufbruch am Morgen', 'Warten auf den Grafen', 'Die Spur führt übers Meer',
                'Die Fahrt nach Varna', 'Den Fluss hinauf', 'Das Ende der Jagd'],
    'frankenstein': ['Kindheit in Genf', 'Blitz und Eiche', 'Aufbruch nach Ingolstadt', 'Das Geheimnis des Lebens', 'Eine Nacht im November', 'Ein Brief von zu Hause', 'Trauer in Genf', 'Der Prozess',
                     'Zuflucht in den Bergen', 'Begegnung auf dem Eis', 'Das Geschöpf erzählt', 'Die Familie in der Hütte', 'Die Fremde', 'Die Geschichte der Familie', 'Der blinde alte Mann',
                     'Allein gegen alle', 'Eine Forderung', 'Reise nach England', 'Die Insel im Norden', 'Das zerstörte Werk', 'Unter Verdacht', 'Die Hochzeitsreise', 'Die Verfolgung beginnt', 'Im ewigen Eis'],
    'sinn-und-sinnlichkeit': ['Norland Park', 'Ein Versprechen schrumpft', 'Edward Ferrars', 'Pläne für ein neues Heim', 'Abschied von Norland', 'Das Cottage in Barton', 'Abend in Barton Park',
                              'Mrs. Jennings hat eine Vermutung', 'Sturz im Regen', 'Mariannes Retter', 'Viele Verabredungen', 'Das Pferd', 'Der geplatzte Ausflug', 'Rätsel um den Oberst',
                              'Ein plötzlicher Abschied', 'Der Reiter im Tal', 'Edward in Barton', 'Der Ring', 'Neue Gäste', 'Die Palmers', 'Die Fräulein Steele', 'Lucys Geheimnis', 'Elinor denkt nach',
                              'Gespräch am Kartentisch', 'Einladung nach London', 'Ankunft in London', 'Warten auf Willoughby', 'Der Ball', 'Der Brief', 'Trost von Mrs. Jennings', 'Oberst Brandon erzählt',
                              'Neuigkeiten in der Stadt', 'Beim Juwelier', 'Ein Essen mit Mrs. Ferrars', 'Drei in einem Zimmer', 'Abende in Gesellschaft', 'Das Geheimnis kommt heraus', 'Edward bleibt standhaft',
                              'Ein Angebot', 'Ein Missverständnis', 'Zwei Brüder', 'Fahrt nach Cleveland', 'Mariannes Krankheit', 'Ein Gast in der Nacht', 'Die Mutter kommt', 'Heimkehr nach Barton',
                              'Nachricht vom Diener', 'Unerwarteter Besuch', 'Erklärungen', 'Frieden in der Familie'],
    'hund-der-baskervilles': []}
VORAB = {
    'dracula': ('Der Roman von Bram Stoker erschien 1897. Er ist unheimlich und erzählt von Blut, Gewalt und Tod. Über Frauen, über Menschen mit psychischen Krankheiten und über die Völker '
                'Osteuropas spricht er so, wie es damals viele taten, und er benutzt das Wort Zigeuner. Diese Sicht teilen wir nicht.'),
    'frankenstein': ('Der Roman von Mary Shelley erschien 1818. Vorgelesen wird die Fassung, die sie 1831 selbst überarbeitet hat. Das Buch erzählt von Tod, Schuld und Einsamkeit. '
                     'Über Menschen aus der Türkei und Arabien spricht es abfällig. So dachten damals viele. Diese Sicht teilen wir nicht.'),
    'sinn-und-sinnlichkeit': ('Der Roman von Jane Austen erschien 1811. Frauen konnten damals oft weder erben noch einen Beruf wählen, der sie ernährte. Deshalb geht es in dieser Geschichte so viel um Geld und Heirat.'),
    'hund-der-baskervilles': ('Der Roman von Arthur Conan Doyle erschien 1901 und 1902 in Fortsetzungen. Er benutzt das Wort Zigeuner und beurteilt Menschen nach der Form ihres Schädels. '
                              'Das hielten damals viele für Wissenschaft, es ist aber falsch. Diese Sicht teilen wir nicht.')}


def uhrzeit_sprechen(t):
    return re.sub(r'\b(\d{1,2})\.(\d\d) Uhr', r'\1 Uhr \2', t).replace('17…', 'siebzehnhundert').replace(' & ', ' und ').replace('M.R.C.S.', 'M. R. C. S.').replace('C.C.H.', 'C. C. H.')


def eigene_uebersetzung(buch):
    """Eigene vollständige Übersetzung aus texte/uebersetzung/ („## Kapitel N. Titel“ oder „## Kapitel N“)."""
    ordner = os.path.join(QUELLE, buch, 'texte', 'uebersetzung')
    pfad = os.path.join(ordner, f'{buch}-uebersetzung-v0.1.md')
    if not os.path.exists(pfad): return
    text = open(pfad, encoding='utf-8').read(); vorn, *rest = re.split(r'\n## ', text)
    titel, kapitel = iter(EIGENE[buch]), []
    for i, a in enumerate(rest, 1):
        kopf, _, inhalt = a.partition('\n'); m = re.fullmatch(r'Kapitel \d+(?:\. (.+))?', kopf.strip())
        kapitel.append({'nr': i, 'titel': (m[1] or next(titel)) if m else kopf.strip(), 'kopf': kopf.strip() + '.',
                        'absaetze': [z.strip() for z in inhalt.split('\n') if absatz_ok(z.strip())]})
    assert next(titel, None) is None and len(kapitel) == {'dracula': 27, 'frankenstein': 28, 'sinn-und-sinnlichkeit': 50, 'hund-der-baskervilles': 15}[buch]
    kapitel[0]['vorab'] = 'Hinweis: Dieses Hörbuch folgt einer neuen, vollständigen Übersetzung aus dem Englischen, die mit künstlicher Intelligenz erstellt wurde. ' + VORAB[buch]
    if buch == 'dracula':
        kapitel[0]['kopf'] = vorn.split('\n---\n')[1].strip() + '\nKapitel 1.'  # Stokers Vorbemerkung
        kapitel[25]['vorab'] = re.search(r'^Hinweis: .+$', open(os.path.join(ordner, 'hoerbuch-hinweis-v0.1.md'), encoding='utf-8').read(), re.M)[0]  # Florian 23.12.2026
    anker = anker_setzen([(ki, a, t) for ki, k in enumerate(kapitel) for a, t in enumerate(k['absaetze'])], sorted(levels(buch), key=lambda l: l['id']))
    schreiben(buch, kapitel, anker, 'eigene Übersetzung aus dem Englischen (Claude, 2026),', feste_teile=True, schluss_min=60, sprech=uhrzeit_sprechen)


ziel = sys.argv[2:] or ['poe', 'schatzinsel', 'silbersee', 'zeitmaschine']
if 'poe' in ziel: poe()
if 'schatzinsel' in ziel: schatzinsel()
if 'silbersee' in ziel: silbersee()
if 'lovecraft' in ziel: lovecraft()
if 'zeitmaschine' in ziel: zeitmaschine()
if 'tom-sawyer' in ziel: tom_sawyer()
if 'robinson' in ziel: robinson()
if 'jane-eyre' in ziel: jane_eyre()
if 'stolz-und-vorurteil' in ziel: stolz_und_vorurteil()
if 'auf-zwei-planeten' in ziel: auf_zwei_planeten()
if 'blindsicht' in ziel: blindsicht()
if 'sherlock-holmes' in ziel: sherlock_holmes()
if 'seewolf' in ziel: seewolf()
if 'alice' in ziel: alice()
if 'sturmhoehe' in ziel: sturmhoehe()
for b in EIGENE:
    if b in ziel: eigene_uebersetzung(b)
