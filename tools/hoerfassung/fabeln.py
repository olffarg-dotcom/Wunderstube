"""Hörfassung des Fabelbuchs (Wunderstube).
  python3 tools/hoerfassung/fabeln.py pruefen          – Auszeichnung prüfen, Liste schreiben
  python3 tools/hoerfassung/fabeln.py vertonen [N]     – fehlende/geänderte Texte einzeln vertonen (höchstens N; Tageslimit 100 Anfragen)
  python3 tools/hoerfassung/fabeln.py batch [STATUS]   – alle fehlenden im Batch-Verfahren (halber Preis, ohne Tageslimit, ohne Stilangaben);
                                                         wartet auf das Ergebnis, Fortsetzen über die Statusdatei
Quellen: js/zeitvertreib/daten/fabeln.js (Wortlaut), tools/wunderstube/fabeln/sprecher.json (Sprecherauszeichnung).
Ausgabe: audio/fabeln/<kennung>.mp3, js/zeitvertreib/daten/fabeln-audio.js (für die App), tools/hoerfassung/fabeln-liste.md.
Der Wortlaut wird nie verändert: die Abschnitte werden aus dem Originaltext geschnitten und zeichengleich geprüft."""
import hashlib, json, os, re, sys, unicodedata
from concurrent.futures import ThreadPoolExecutor, as_completed
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tts

APP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
FABELN = os.path.join(APP, 'js/zeitvertreib/daten/fabeln.js')
SPRECHER = os.path.join(APP, 'tools/wunderstube/fabeln/sprecher.json')
AUDIO = os.path.join(APP, 'audio/fabeln')
INDEX_JS = os.path.join(APP, 'js/zeitvertreib/daten/fabeln-audio.js')
LISTE = os.path.join(APP, 'tools/hoerfassung/fabeln-liste.md')

ERZAEHLER = 'Erzähler'
ERZ_STIMME = 'Charon'
# Florian 14.12.2026: nur EIN Sprecher, keine Figurenstimmen (Auszeichnung bleibt zur Prüfung erhalten)
EIN_SPRECHER = True
ERZ_STIL = ('Warm, lively German storyteller reading a classic fable or fairy tale aloud, clear articulation, '
            'natural pacing, keep old spellings and dialect words as written')
# Stimmen je Typ (Gemini-Fertigstimmen; Geschlecht laut Google-Stimmenliste)
POOL = {'mt': ['Algenib', 'Alnilam', 'Orus'], 'mh': ['Puck', 'Sadachbia', 'Zubenelgenubi', 'Fenrir'],
        'ma': ['Sadaltager', 'Schedar', 'Rasalgethi'], 'mn': ['Achird', 'Umbriel', 'Iapetus', 'Algieba', 'Enceladus'],
        'wh': ['Leda', 'Laomedeia', 'Autonoe', 'Zephyr'], 'wa': ['Gacrux', 'Pulcherrima', 'Vindemiatrix'],
        'wn': ['Sulafat', 'Aoede', 'Despina', 'Kore', 'Erinome'], 'k': ['Leda', 'Zephyr', 'Puck']}
STIL = {'mt': 'deep, strong, gruff voice', 'mh': 'young, bright, lively male voice', 'ma': 'old, slow, wise male voice',
        'mn': 'natural adult male voice', 'wh': 'young, bright female voice', 'wa': 'older, mature female voice',
        'wn': 'natural adult female voice', 'k': 'childlike, light, innocent voice'}
QUOTE = re.compile(r'"[^"]*"|„[^“]*“|»[^«]*«')


def lade_fabeln():
    s = open(FABELN, encoding='utf-8').read()
    return json.loads(s[s.index('['):s.rindex(']') + 1])


def kennung(titel):
    t = unicodedata.normalize('NFKD', titel.replace('ß', 'ss')).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', t).strip('-')


def abschnitte(text, ausz):
    """Liefert [(sprecher, textstück)] – zusammengefügt exakt der Originaltext."""
    if 'wechsel' in ausz:
        pos, punkte = 0, []
        for s, anfang in ausz['wechsel']:
            i = text.find(anfang, pos)
            if i < 0:
                raise ValueError(f'Wechsel nicht gefunden: {anfang!r}')
            punkte.append((i, s)); pos = i + 1
        teile = []
        if punkte[0][0] > 0:
            teile.append((ERZAEHLER, text[:punkte[0][0]]))
        for k, (i, s) in enumerate(punkte):
            ende = punkte[k + 1][0] if k + 1 < len(punkte) else len(text)
            teile.append((s, text[i:ende]))
    else:
        rede, teile, p, k = ausz.get('rede', []), [], 0, 0
        for m in QUOTE.finditer(text):
            if m.start() > p:
                teile.append((ERZAEHLER, text[p:m.start()]))
            if k >= len(rede):
                raise ValueError(f'mehr Anführungen als Sprecher ({len(rede)})')
            teile.append((rede[k], m.group())); k += 1; p = m.end()
        if k != len(rede):
            raise ValueError(f'{len(rede)} Sprecher, aber {k} Anführungen')
        if p < len(text):
            teile.append((ERZAEHLER, text[p:]))
    assert ''.join(t for _, t in teile) == text, 'Wortlaut verändert'
    # gleiche Nachbarn zusammenlegen, reine Satzzeichen-/Leerstücke an den Vorgänger hängen
    aus = []
    for s, t in teile:
        if aus and (aus[-1][0] == s or not re.search(r'\w', t)):
            aus[-1] = (aus[-1][0], aus[-1][1] + t)
        else:
            aus.append((s, t))
    assert ''.join(t for _, t in aus) == text
    return aus


def besetzung(ausz):
    stimmen, stile, belegt = {ERZAEHLER: ERZ_STIMME}, {ERZAEHLER: ERZ_STIL}, {ERZ_STIMME}
    for rolle, typ in ausz.get('rollen', {}).items():
        frei = [v for v in POOL[typ] if v not in belegt] or \
               [v for t, vs in POOL.items() if t[0] == typ[0] for v in vs if v not in belegt]
        stimmen[rolle] = frei[0]; belegt.add(frei[0])
        stile[rolle] = f'Voice of the character "{rolle}" in a German fable or fairy tale: {STIL[typ]}, expressive, speaking German'
    return stimmen, stile


def plan():
    fabeln, ausz = lade_fabeln(), json.load(open(SPRECHER, encoding='utf-8'))
    index = {}
    if os.path.exists(INDEX_JS):
        s = open(INDEX_JS, encoding='utf-8').read()
        index = json.loads(s[s.index('{'):s.rindex('}') + 1])
    eintraege = []
    for nr, f in enumerate(fabeln, 1):
        a = ausz.get(f['titel'])
        e = {'nr': nr, 'titel': f['titel'], 'autor': f['autor'], 'fabel': f, 'ausz': a, 'fehler': None}
        if a is None and EIN_SPRECHER:
            e['teile'] = [(ERZAEHLER, f['text'])]  # ein Sprecher: Auszeichnung nicht nötig (Seiten 121–260)
        elif a is None:
            e['fehler'] = 'noch nicht ausgezeichnet'
        else:
            try:
                e['teile'] = abschnitte(f['text'], a)
                if EIN_SPRECHER:
                    e['teile'] = [(ERZAEHLER, f['text'])]
            except Exception as ex:
                e['fehler'] = str(ex)
        e['hash'] = hashlib.sha1(json.dumps([f['titel'], f['autor'], f['text'], a, ERZ_STIMME, tts.MODELL, EIN_SPRECHER],
                                            ensure_ascii=False).encode()).hexdigest()[:12]
        alt = index.get(f['titel'])
        e['vertont'] = bool(alt and alt['hash'] == e['hash'] and os.path.exists(os.path.join(APP, alt['datei'])))
        e['alt'] = alt
        eintraege.append(e)
    return eintraege, index


def schreibe(eintraege, index):
    aktuell = {e['titel'] for e in eintraege}
    index = {k: v for k, v in index.items() if k in aktuell}
    open(INDEX_JS, 'w', encoding='utf-8').write(
        '/* Erzeugt von tools/hoerfassung/fabeln.py – nicht von Hand ändern. Vertonte Fabelbuch-Seiten (Titel → mp3). */\n'
        'window.WUNDERSTUBE_FABEL_AUDIO = ' + json.dumps(index, ensure_ascii=False, indent=0) + ';\n')
    n_a = sum(1 for e in eintraege if not e['fehler'])
    n_v = sum(1 for e in eintraege if e['vertont'])
    sek = sum(e['alt']['sek'] for e in eintraege if e['vertont'])
    z = ['# Fabelbuch – Hörfassung: Fortschrittsliste', '',
         'Erzeugt von `tools/hoerfassung/fabeln.py` – nicht von Hand ändern. Neue Texte aus fabeln.js erscheinen automatisch als offen.', '',
         f'**Stand:** {len(eintraege)} Texte · {n_a} ausgezeichnet · {n_v} vertont ({sek / 60:.0f} min)', '',
         '| Nr | Titel | Autor | Sprecher | Vertont | Rollen |', '|---|---|---|---|---|---|']
    for e in eintraege:
        rollen = ', '.join(e['ausz'].get('rollen', {})) if e['ausz'] and not EIN_SPRECHER else ''
        z.append(f"| {e['nr']} | {e['titel']} | {e['autor']} | {'✓' if not e['fehler'] else '✗ ' + e['fehler']} | "
                 f"{'✓ ' + str(round(e['alt']['sek'])) + ' s' if e['vertont'] else '–'} | {rollen or 'nur Erzähler'} |")
    open(LISTE, 'w', encoding='utf-8').write('\n'.join(z) + '\n')
    return n_a, n_v


def vertonen(maximal):
    eintraege, index = plan()
    offen = [e for e in eintraege if not e['fehler'] and not e['vertont']][:maximal]
    print(f'{len(offen)} zu vertonen')
    tokens = 0

    def eins(e):
        stimmen, stile = besetzung(e['ausz'])
        f = e['fabel']
        von = {'Brüder Grimm': 'den Brüdern Grimm'}.get(f['autor'], f['autor'])
        turns = [(ERZAEHLER, f"{f['titel']}. Von {von}.\n\n")] + e['teile']
        datei = f"audio/fabeln/{kennung(f['titel'])}.mp3"
        r = tts.vertone(turns, stimmen, stile, os.path.join(APP, datei))
        return e, datei, r

    with ThreadPoolExecutor(4) as ex:
        futs = [ex.submit(eins, e) for e in offen]
        for fu in as_completed(futs):
            try:
                e, datei, r = fu.result()
            except tts.Abbruch as a:
                print('ABBRUCH (Guthaben?):', a); ex.shutdown(cancel_futures=True); break
            except Exception as a:
                print('FEHLER:', a); continue
            index[e['titel']] = {'datei': datei, 'hash': e['hash'], 'sek': r['sekunden']}
            e['vertont'], e['alt'] = True, index[e['titel']]
            tokens += r['tokens']
            print(f"✓ {e['nr']:3d} {e['titel']} {r['sekunden']} s, {r['tokens']} Tokens")
            schreibe(eintraege, index)
    print(f'Tokens gesamt: {tokens} ≈ {tokens * 9 / 1e6:.2f} $ (Preis bis 31.12.2026)')
    return schreibe(eintraege, index)


def batch(statusdatei='/tmp/fabeln-batch.json', zeichen_je_batch=15000):
    import time
    eintraege, index = plan()
    status = json.load(open(statusdatei)) if os.path.exists(statusdatei) else {'batches': [], 'jobs': {}}
    if not status['batches']:
        offen = [e for e in eintraege if not e['fehler'] and not e['vertont']]
        print(f'{len(offen)} Texte im Batch')
        jobs, gruppe, laenge = [], [], 0
        for e in offen:
            f = e['fabel']; stimmen, _ = besetzung(e['ausz'] or {})
            von = {'Brüder Grimm': 'den Brüdern Grimm'}.get(f['autor'], f['autor'])
            j = {'id': str(e['nr']), 'turns': [(ERZAEHLER, f"{f['titel']}. Von {von}.")] + e['teile'], 'stimmen': stimmen}
            status['jobs'][j['id']] = {'titel': f['titel'], 'hash': e['hash'], 'datei': f"audio/fabeln/{kennung(f['titel'])}.mp3",
                                       'schluessel': [k for k, _ in tts.batch_auftraege([j])]}
            gruppe.append(j); laenge += len(f['text'])
            if laenge > zeichen_je_batch:
                jobs.append(gruppe); gruppe, laenge = [], 0
        if gruppe: jobs.append(gruppe)
        for i, g in enumerate(jobs):
            status['batches'].append({'name': tts.batch_senden_datei(tts.batch_auftraege(g), f'fabeln-{i}'), 'fertig': False})  # Datei-Modus: große Inline-Antworten liefern 500
        json.dump(status, open(statusdatei, 'w'), ensure_ascii=False)
        print('gesendet:', [b['name'] for b in status['batches']])
    tokens, puffer = 0, {}
    while not all(b['fertig'] for b in status['batches']):
        for b in status['batches']:
            if b['fertig']: continue
            r, zustand, stat = tts.batch_status(b['name'])
            if zustand in ('BATCH_STATE_SUCCEEDED', 'BATCH_STATE_FAILED', 'BATCH_STATE_CANCELLED', 'BATCH_STATE_EXPIRED'):
                ok, fehler, tok = tts.batch_ergebnisse_datei(r); tokens += tok
                print(b['name'], zustand, len(ok), 'ok', len(fehler), 'Fehler', list(fehler.items())[:2])
                puffer.update(ok); b['fertig'] = True
                # fertige Texte zusammensetzen
                for jid, j in status['jobs'].items():
                    if j.get('erledigt') or not all(k in puffer for k in j['schluessel']): continue
                    teile = [(k.split('|')[2], puffer[k]) for k in j['schluessel']]
                    sek = tts.zusammenfuegen(teile, os.path.join(APP, j['datei']))
                    index[j['titel']] = {'datei': j['datei'], 'hash': j['hash'], 'sek': sek}; j['erledigt'] = True
                    print('✓', j['titel'], sek, 's')
                json.dump(status, open(statusdatei, 'w'), ensure_ascii=False)
                e2, _ = plan(); 
                for e in e2:
                    if e['titel'] in index and index[e['titel']]['hash'] == e['hash']: e['vertont'], e['alt'] = True, index[e['titel']]
                schreibe(e2, index)
        time.sleep(60)
    print(f'Tokens: {tokens} ≈ {tokens * 4.5 / 1e6:.2f} $ (Batch, bis 31.12.2026)')
    offen = [j['titel'] for j in status['jobs'].values() if not j.get('erledigt')]
    print('nicht fertig:', offen)


if __name__ == '__main__':
    befehl = sys.argv[1] if len(sys.argv) > 1 else 'pruefen'
    if befehl == 'batch':
        batch(*sys.argv[2:3])
    elif befehl == 'vertonen':
        print(vertonen(int(sys.argv[2]) if len(sys.argv) > 2 else 10 ** 6))
    else:
        e, i = plan()
        for x in e:
            if x['fehler']:
                print('✗', x['nr'], x['titel'], x['fehler'])
        print(schreibe(e, i))
