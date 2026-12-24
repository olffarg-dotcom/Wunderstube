#!/usr/bin/env python3
"""Lesefassung der vollständigen Bücher (Lesen in der App, PDF, ePub).

Grundlage ist der Text des Original-Hörbuchs (buecher/<paket>/original/bXkNN.js) mit seinen Bildankern. Daraus wird je
Kapitel buecher/<paket>/lesen/<kapitel>.js: Buecher.lesetext(paket, {id, nr, band, titel, teil, abs}) und lesen/index.json.
Was die Vorlesefassung nicht braucht, kommt aus dem Buchtext im Projektordner zurück: Kursives, Trennzeichen zwischen
Szenen, Zwischentitel, Verse. „Blindsicht“ wird ganz aus der Übersetzung gelesen (Mottos, Anmerkungen).

Ein Eintrag in abs ist ein Absatz (Text) oder eine Liste:
  ["b", Bild] · ["t"] Szenentrenner · ["h", Zwischentitel] · ["m", Motto, Quelle] · ["v", [Verszeilen]] · ["n", Hinweis der Ausgabe]
Kursiv steht zwischen den Zeichen U+E000 und U+E001.
Aufruf: python3 tools/erzeugen/lesetext.py [paket …]"""
import difflib, glob, json, os, re, sys

APP = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
QUELLE = '/mnt/project-files/buecher'
AN, AUS = '\ue000', '\ue001'
VORLAGEN = {  # Buchtexte, aus denen Kursives, Trenner und Verse zurückgeholt werden
    'nautilus': ['nautilus/quelle/zwanzigtausend-meilen-unterm-meer-erster-band.md', 'nautilus/quelle/zwanzigtausend-meilen-unterm-meer-zweiter-band.md'],
    'poe': ['poe/quelle/poe-band-etzel.md'],
    'schatzinsel': ['schatzinsel/quelle/die-schatzinsel-2.md'],
    'silbersee': ['silbersee/quelle/dr-karl-may-der-schatz-im-silbersee.md'],
    'dracula': ['dracula/texte/uebersetzung/dracula-uebersetzung-v0.1.md'],
    'lovecraft': [f'lovecraft/texte/entwurf/{n}-uebersetzung-v0.1.md' for n in ('cthulhu', 'farbe', 'dunwich', 'innsmouth')],
}
BLINDSICHT = 'blindsight/texte/entwurf/blindsight-uebersetzung-v0.1.md'


def original(paket):
    ordner = os.path.join(APP, 'buecher', paket, 'original')
    for k in json.load(open(os.path.join(ordner, 'index.json'), encoding='utf-8')):
        s = open(os.path.join(ordner, k['id'] + '.js'), encoding='utf-8').read()
        yield json.loads(s[s.index('{'):s.rindex(')')])


def auszeichnen(t):
    """Markdown → Klartext mit Kursivzeichen."""
    t = re.sub(r'\\([\\*_.\[\]()#+-])', lambda m: {'*': '\ue002'}.get(m[1], m[1]), t).replace('&emsp;', '\u2003')
    t = re.sub(r'\*\*(.+?)\*\*', r'\1', t)
    t = re.sub(r'\*(.+?)\*', AN + r'\1' + AUS, t)
    return re.sub(r'[ \t]+', ' ', t.replace('\ue002', '*')).strip()


def schlicht(t):
    return re.sub(r'[^a-z0-9äöüßA-ZÄÖÜ]', '', t)


def vorlage_lesen(paket):
    """[(schlichter Text, ausgezeichneter Text, Trenner davor, Zwischentitel, Block-Nr.)] in Buchreihenfolge."""
    aus, trenner, block = [], False, 0
    for datei in VORLAGEN.get(paket, []):
        pfad = os.path.join(QUELLE, datei)
        if not os.path.exists(pfad): sys.exit(f'{pfad} fehlt – Lesefassung braucht den Projektordner')
        for z in open(pfad, encoding='utf-8').read().split('\n'):
            z = z.strip()
            if z.startswith('>'): z = z[1:].strip()
            if not z: block += 1; continue
            if re.fullmatch(r'(\\?\*\s*){3}', z): trenner = True; continue
            if z.startswith(('---', '![')): trenner = False; continue
            titel = z.startswith('#')
            if titel: z, trenner = z.lstrip('# '), False
            t = re.sub(r'\\([.\-*])', r'\1', z) if paket == 'poe' else auszeichnen(z)
            aus.append((schlicht(t), t, trenner, titel, block)); trenner = False
    return aus


def verse(abs_, bloecke):
    """Zeilen aus einem Block der Vorlage oder drei und mehr kurze Zeilen ohne Satzschluss → ein Vers."""
    aus, i = [], 0
    while i < len(abs_):
        j = i
        if isinstance(abs_[i], str):
            b = bloecke[i]
            while b is not None and j + 1 < len(abs_) and isinstance(abs_[j + 1], str) and bloecke[j + 1] == b: j += 1
            if j == i:
                kurz = lambda t: isinstance(t, str) and len(t) < 60
                while j + 1 < len(abs_) and kurz(abs_[i]) and kurz(abs_[j + 1]) and not re.search(r'[«“]$', abs_[j]): j += 1
                offen = sum(1 for t in abs_[i:j + 1] if re.search(r'[,;–\wäöüß]$', t))
                if j - i < 2 or offen < (j - i + 1) / 3 or any(re.match(r'[»„]', t) and re.search(r'[«“]$', t) for t in abs_[i:j + 1]): j = i
            elif any(len(t) > 110 for t in abs_[i:j + 1]): j = i
        if j > i: aus.append(['v', abs_[i:j + 1]])
        else: aus.append(abs_[i])
        i = j + 1
    return aus


def aus_original(paket):
    vorlage, zeiger, letztes = vorlage_lesen(paket), 0, None
    for k in original(paket):
        zeilen = []  # Text oder ('b', Bild)
        for t in k['teile']:
            wechsel, pos = {ab: b for ab, b in t.get('bilder', [])}, 0
            if t.get('bild') and t['bild'] != letztes: letztes = t['bild']; zeilen.append(('b', letztes))
            for z in t['text'].split('\n'):
                if pos in wechsel and wechsel[pos] != letztes: letztes = wechsel[pos]; zeilen.append(('b', letztes))
                pos += len(z.encode('utf-16-le')) // 2 + 1
                z = re.sub(r'^>\s*', '', z.strip()).replace('\\.', '.')  # Reste der Vorlage (Silbersee, Nautilus)
                if z: zeilen.append(z)
        teil, abs_, bloecke, kopf_offen = '', [], [], True
        for nr, z in enumerate(zeilen):
            if isinstance(z, tuple): abs_.append(['b', z[1]]); bloecke.append(None); continue
            if re.match(r'(Hinweis:|Ein Hinweis vorab\.) ', z):
                z = re.sub(r'^(Hinweis:|Ein Hinweis vorab\.) ', '', z).replace('Dieses Hörbuch folgt', 'Diese Ausgabe folgt') \
                    .replace('Vorgelesen wird die Fassung', 'Zugrunde liegt die Fassung').replace(' und werden an Ort und Stelle angesagt', '')
                assert 'Hörbuch' not in z, z
                abs_.append(['n', z]); bloecke.append(None); continue
            m = re.fullmatch(r'(?:(.+?)[.,]? )?Kapitel \d+\.(?: (.+))?', z) if kopf_offen else None
            if m or (kopf_offen and schlicht(z) == schlicht(k['titel'])):
                if m and m[1] and paket != 'nautilus': teil = m[1]
                kopf_offen = False
                if m and m[2] and 'neu übersetzt' in m[2]: abs_.append(['n', m[2].replace('dieses Hörbuch', 'diese Ausgabe')]); bloecke.append(None)
                continue
            s, block = schlicht(z), None
            if vorlage:
                treffer = next((i for i in range(zeiger, len(vorlage)) if vorlage[i][0] == s), None)
                if treffer is not None and (treffer - zeiger < 40 or len(s) > 60):
                    zeiger = treffer + 1; _, text, trenner, titel, block = vorlage[treffer]
                    if trenner and any(isinstance(a, str) for a in abs_): abs_.append(['t']); bloecke.append(None)
                    if titel: abs_.append(['h', text.rstrip('.')]); bloecke.append(None); continue
                    if AN in text: z = text
            m = re.fullmatch(r'Kapitel (\d+)\.', z)
            if m: abs_.append(['h', m[1]]); bloecke.append(None); continue
            abs_.append(z); bloecke.append(block)
        yield {'id': k['id'], 'nr': k['nr'], 'band': k['band'], 'titel': k['titel'], 'teil': teil, 'abs': verse(abs_, bloecke)}


def blindsicht():
    """Ganzer Roman mit Mottos und Anmerkungen aus der Übersetzung; Kapitel und Bilder wie im Original-Hörbuch."""
    pfad = os.path.join(QUELLE, BLINDSICHT)
    if not os.path.exists(pfad): sys.exit(f'{pfad} fehlt')
    text = open(pfad, encoding='utf-8').read().split('\n---\n', 1)[1]
    kapitel, trenner, neu, nummer, abschnitt = [], False, False, 0, ''
    def beginne(titel):
        kapitel.append({'titel': titel, 'abs': []})
    beginne('Prolog')
    for block in re.split(r'\n\s*\n', text):
        b = block.strip()
        if not b: continue
        if b == '---': trenner = True; continue
        if b.startswith('## '):
            abschnitt, nummer, trenner = b[3:].strip(), 0, False
            if abschnitt != 'Prolog':
                neu = abschnitt in ('Theseus', 'Rorschach')
                if not neu: beginne(abschnitt)
            continue
        if b.startswith('>'):
            zeilen = [auszeichnen(z.lstrip('> ')) for z in b.split('\n') if z.lstrip('> ').strip()]
            quelle = zeilen.pop()[1:].strip() if zeilen[-1].startswith('—') else ''
            if abschnitt in ('Theseus', 'Rorschach') and (neu or trenner): nummer += 1; beginne(f'{abschnitt} {nummer}'); neu = False
            kapitel[-1]['abs'].append(['m', '\n'.join(zeilen), quelle]); trenner = False; continue
        a = kapitel[-1]['abs']
        if trenner and any(isinstance(x, str) for x in a): a.append(['t'])
        trenner = False
        if b.startswith('!['): a.append(['b', 'necker']); continue
        if b.startswith('### '): a.append(['h', auszeichnen(b[4:])]); continue
        a.extend(auszeichnen(z) for z in b.split('\n'))
    orig = list(original('blindsicht'))
    assert [k['titel'] for k in orig] == [k['titel'] for k in kapitel[:-1]], ([k['titel'] for k in orig], [k['titel'] for k in kapitel])
    letztes = None
    for i, k in enumerate(kapitel):
        k.update(id=f'b1k{i + 1:02d}', nr=i + 1, band=1, teil=''); a = k['abs']
        anker, ab = [], 0
        for t in orig[i]['teile'] if i < len(orig) else []:
            stellen = ([(0, t['bild'])] if t.get('bild') else []) + [tuple(x) for x in t.get('bilder', [])]
            for pos, bild in stellen:
                if bild == letztes: continue
                letztes = bild; s = schlicht(t['text'][pos:].split('\n')[0])[:60]
                kand = [j for j in range(ab, len(a)) if isinstance(a[j], str)]
                j = next((j for j in kand if schlicht(a[j])[:60] == s), None)
                if j is None: j = max(kand or [0], key=lambda j: difflib.SequenceMatcher(None, schlicht(a[j])[:60] if kand else '', s).ratio())
                anker.append((j, bild)); ab = j
        for j, bild in reversed(anker): a.insert(j, ['b', bild])
        yield {x: k[x] for x in ('id', 'nr', 'band', 'titel', 'teil', 'abs')}


def verse_nachtragen(paket, kapitel):
    """Zeilenumbrüche und fehlende Strophen aus lesetext-verse.json (von Hand); jeder Eintrag muss genau einmal passen."""
    d = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lesetext-verse.json'), encoding='utf-8'))
    umbruch = {z.replace('|', ' '): z.split('|') for z in d['umbruch'].get(paket, [])}; benutzt = set()
    for k in kapitel:
        for i, a in enumerate(k['abs']):
            if isinstance(a, str) and a in umbruch: k['abs'][i] = ['v', umbruch[a]]; benutzt.add(a)
    assert benutzt == set(umbruch), set(umbruch) - benutzt
    if paket in d['hinweis']:  # Hinweis auf Ergänztes, an den Anfang des Buchs
        a = kapitel[0]['abs']; n = a.pop(next(i for i, x in enumerate(a) if x[0] == 'n')); a.insert(0, ['n', n[1] + ' ' + d['hinweis'][paket]])
    for e in d['ergaenzt'].get(paket, []):
        a = next(k for k in kapitel if k['id'] == e['kapitel'])['abs']; text = lambda x: x if isinstance(x, str) else ' '.join(x[1]) if x[0] == 'v' else ''
        wo = e.get('vor', e.get('nach')); stellen = [i for i, x in enumerate(a) if text(x) and text(x).startswith(wo)] if wo else [next(i for i, x in enumerate(a) if x[0] != 'n')]
        assert len(stellen) == 1 or not wo, (e['kapitel'], wo, stellen)
        i = stellen[0] + (0 if 'vor' in e else 1); a[i:i] = [['v', z.split('|')] for z in e['zeilen']] + ([['t']] if not wo else [])


def laenge(a):
    return len(a) if isinstance(a, str) else 0 if a[0] in 'bt' else sum(map(len, a[1])) if a[0] == 'v' else sum(map(len, a[1:]))


def schreiben(paket):
    ordner = os.path.join(APP, 'buecher', paket, 'lesen'); os.makedirs(ordner, exist_ok=True)
    kapitel = list(blindsicht() if paket == 'blindsicht' else aus_original(paket))
    verse_nachtragen(paket, kapitel)
    titel = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lesetext-verse.json'), encoding='utf-8'))['titel'].get(paket)
    if titel:  # Kapiteltitel des Buchs statt der im Spiel vergebenen
        assert len(titel) == len(kapitel)
        for k, t in zip(kapitel, titel): k['titel'] = t
    for f in glob.glob(os.path.join(ordner, 'b*k*.js')): os.remove(f)
    if paket == 'blindsicht':
        from PIL import Image
        ziel = os.path.join(ordner, 'necker-wuerfel.webp')
        Image.open(os.path.join(QUELLE, 'blindsight', 'quelle', 'necker-wuerfel.png')).convert('RGB').save(ziel, quality=85)
        for k in kapitel:
            for a in k['abs']:
                if a[0] == 'b' and a[1] == 'necker': a[1] = 'buecher/blindsicht/lesen/necker-wuerfel.webp'
    index = []
    for k in kapitel:
        with open(os.path.join(ordner, k['id'] + '.js'), 'w', encoding='utf-8') as f:
            f.write('// AUTOMATISCH ERZEUGT von tools/erzeugen/lesetext.py – nicht von Hand ändern\n'
                    f'Buecher.lesetext({json.dumps(paket)}, {json.dumps(k, ensure_ascii=False)});\n')
        index.append({'id': k['id'], 'band': k['band'], 'nr': k['nr'], 'titel': k['titel'], **({'teil': k['teil']} if k['teil'] else {}), 'zeichen': sum(map(laenge, k['abs']))})
    json.dump(index, open(os.path.join(ordner, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    alle = [a for k in kapitel for a in k['abs']]; n = lambda art: sum(1 for a in alle if not isinstance(a, str) and a[0] == art)
    kursiv = sum(a.count(AN) for a in alle if isinstance(a, str))
    print(f'Lesefassung {paket}: {len(kapitel)} Kapitel, {sum(k["zeichen"] for k in index)} Zeichen, Bilder {n("b")}, Trenner {n("t")}, Zwischentitel {n("h")}, Mottos {n("m")}, Verse {n("v")}, Hinweise {n("n")}, kursiv {kursiv}')
    # Kontrolle: Es darf kein Absatz des Original-Hörbuchs fehlen
    if paket != 'blindsicht':
        da = schlicht(''.join(x for a in alle for x in ([a] if isinstance(a, str) else a[1] if a[0] == 'v' else a[1:2] if a[0] in 'hn' else [])))
        fehlt = [z for k in original(paket) for t in k['teile'] for z in t['text'].split('\n') if z.strip('> ') and schlicht(z) not in da and not re.search(r'Kapitel \d+\.|Hinweis', z) and schlicht(z) != schlicht(k['titel'])]
        if fehlt: sys.exit(f'{paket}: {len(fehlt)} Absätze fehlen, z. B. {fehlt[0][:120]}')


if __name__ == '__main__':
    alle = sorted(os.path.basename(os.path.dirname(os.path.dirname(p))) for p in glob.glob(os.path.join(APP, 'buecher', '*', 'original', 'index.json')))
    for p in sys.argv[1:] or alle: schreiben(p)
