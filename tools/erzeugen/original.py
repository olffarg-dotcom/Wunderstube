#!/usr/bin/env python3
"""Original-Hörbuch „Zwanzigtausend Meilen unter dem Meer“ (Hartleben, wörtlich, nur Erzählerstimme).

Liest die beiden Bände (knowledge/zwanzigtausend-meilen-unterm-meer-*-band.md) und schreibt
  buecher/nautilus/original/bXkNN.js   – je Buchkapitel: Titel + Teile [{id, bild, text}] (Buecher.original(...))
  buecher/nautilus/original/index.json – Kapitelliste für bundle.mjs (→ buch.original)
  tools/hoerfassung/original-texte.json – Teil-ID → Text, Vorlage für die Vertonung (je Teil eine Audiodatei
                                          buecher/nautilus/original/<teilId>.m4a)
Bilder: Jedes Szenen- und Lösungsbild bekommt einen Anker-Absatz im Original. Gesucht wird im Buchkapitel des Levels
(Feld „buch“, mit Hinweis erster Teil/zweiter Teil/Schluss) der Absatz mit der größten Wortüberschneidung zur Szene
bzw. Auflösung. Ein Teil endet immer vor einem Anker, damit das Bild an der richtigen Stelle wechselt.
Aufruf: python3 tools/erzeugen/original.py [max. Zeichen je Teil, Standard 4500]"""
import glob, json, os, re, sys

APP = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
QUELLE = '/mnt/project-files/buecher/nautilus/quelle'
MAX = int(sys.argv[1]) if len(sys.argv) > 1 else 4500
BAENDE = {1: 'zwanzigtausend-meilen-unterm-meer-erster-band.md', 2: 'zwanzigtausend-meilen-unterm-meer-zweiter-band.md'}


def kapitel_lesen(band, pfad):
    zeilen = open(pfad, encoding='utf-8').read().split('\n')
    kap, aus, i = None, [], 0
    while i < len(zeilen):
        z = zeilen[i].strip()
        if z.startswith('## ') and z[3:] not in ('Titelseite',) and not z[3:].startswith('Zwanzigtausend'):
            # Kapitelkopf: „## Titel“ + „#### Erstes Capitel“ oder umgekehrt
            a = z[3:].strip(); j = i + 1
            while j < len(zeilen) and not zeilen[j].strip(): j += 1
            b = zeilen[j].strip()[5:].strip() if zeilen[j].strip().startswith('#### ') else ''
            titel = b if 'Capitel' in a else a
            kap = {'band': band, 'nr': len(aus) + 1, 'titel': titel.rstrip('.'), 'absaetze': []}
            aus.append(kap); i = j + 1 if b else i + 1; continue
        if kap and z and not z.startswith(('#', '![', '---')) and z != '* * *':
            kap['absaetze'].append(re.sub(r'\s+', ' ', z))
        i += 1
    for k in aus: k['id'] = f'b{band}k{k["nr"]:02d}'
    return aus


WORT = re.compile(r'[A-Za-zÄÖÜäöüß]{6,}')
def woerter(t): return {w.lower() for w in WORT.findall(t or '')}


def bereich(hinweis, n):
    if 'erster Teil' in hinweis: return 0, max(1, int(n * 0.6))
    if 'zweiter Teil' in hinweis: return int(n * 0.4), n
    if 'Schluss' in hinweis: return int(n * 0.6), n
    return 0, n


def bester(kap, von, bis, text, ab=0):
    w = woerter(text); best, wert = max(von, ab), -1
    for k in range(max(von, ab), bis):
        s = len(w & woerter(kap['absaetze'][k]))
        if s > wert: best, wert = k, s
    return best


def main():
    kapitel = []
    for band, datei in BAENDE.items():
        kapitel += kapitel_lesen(band, os.path.join(QUELLE, datei))
    nach_id = {k['id']: k for k in kapitel}
    anker = {}  # kapitelId → {absatzIndex: bild}
    for pfad in sorted(glob.glob(os.path.join(APP, 'levels', '*.json'))):
        lv = json.load(open(pfad, encoding='utf-8'))
        m = re.match(r'Bd\. (\d), Kap\. (\d+)(?:[–-](\d+))?\s*(.*)', lv.get('buch', ''))
        if not m: continue
        band, a, b, hinweis = int(m[1]), int(m[2]), int(m[3] or m[2]), m[4]
        erst, letzt = nach_id.get(f'b{band}k{a:02d}'), nach_id.get(f'b{band}k{b:02d}')
        if not erst: continue
        n = len(erst['absaetze']); von, bis = bereich(hinweis if a == b else '', n)
        i = bester(erst, von, bis, lv.get('titel', '') + ' ' + lv.get('szene', ''))
        if lv.get('bild'): anker.setdefault(erst['id'], {}).setdefault(i, lv['bild'])
        if lv.get('bildLoesung'):
            ziel = letzt or erst; n2 = len(ziel['absaetze']); v2, b2 = bereich(hinweis if a == b else 'Schluss', n2)
            j = bester(ziel, v2, b2, lv.get('aufloesung', ''), ab=(i + 1 if ziel is erst else 0))
            anker.setdefault(ziel['id'], {}).setdefault(j, lv['bildLoesung'])
    odir = os.path.join(APP, 'buecher', 'nautilus', 'original'); os.makedirs(odir, exist_ok=True)
    for f in glob.glob(os.path.join(odir, 'b*k*.js')): os.remove(f)
    index, texte, bild = [], {}, None
    for k in kapitel:
        an = anker.get(k['id'], {})
        if 0 in an: bild = an[0]
        teile, puffer, start_bild = [], [], bild
        def abschliessen():
            if puffer:
                tid = f'{k["id"]}_{len(teile) + 1:02d}'
                teile.append({'id': tid, 'bild': start_bild, 'text': '\n'.join(puffer)}); texte[tid] = '\n\n'.join(puffer)
        kopf = f'{"Erster" if k["band"] == 1 else "Zweiter"} Band, Kapitel {k["nr"]}. {k["titel"]}.'
        puffer.append(kopf)
        for idx, absatz in enumerate(k['absaetze']):
            if idx in an and idx > 0:
                abschliessen(); puffer = []; bild = an[idx]; start_bild = bild
            if puffer and sum(len(p) for p in puffer) + len(absatz) > MAX:
                abschliessen(); puffer = []; start_bild = bild
            puffer.append(absatz)
        abschliessen()
        eintrag = {'id': k['id'], 'band': k['band'], 'nr': k['nr'], 'titel': k['titel'], 'teile': teile}
        open(os.path.join(odir, k['id'] + '.js'), 'w', encoding='utf-8').write(
            '// AUTOMATISCH ERZEUGT von tools/erzeugen/original.py – Hartleben-Text wörtlich\nBuecher.original("nautilus", '
            + json.dumps(eintrag, ensure_ascii=False) + ');\n')
        index.append({'id': k['id'], 'band': k['band'], 'nr': k['nr'], 'titel': k['titel'], 'teile': [t['id'] for t in teile],
                      'zeichen': sum(len(t['text']) for t in teile), 'bilder': len(an)})
    json.dump(index, open(os.path.join(odir, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    hdir = os.path.join(APP, 'tools', 'hoerfassung'); os.makedirs(hdir, exist_ok=True)
    json.dump(texte, open(os.path.join(hdir, 'original-texte.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    z = sum(e['zeichen'] for e in index)
    print(f'Original: {len(index)} Kapitel, {len(texte)} Teile, {z} Zeichen (ca. {z / 16.3 / 3600:.1f} h), '
          f'{sum(e["bilder"] for e in index)} Bildanker')


main()
