"""Alles, was im Spiel vorgelesen wird, mit Aufnahmen auf dem Stand halten (ein Sprecher, Gemini-Batch).
  python3 tools/hoerfassung/vertonen.py pruefen                     listet fehlende, veraltete und überzählige Aufnahmen (kostenlos, Exit 1 bei Lücken)
  python3 tools/hoerfassung/vertonen.py vertonen ARBEITSORDNER [N]   spricht genau das Fehlende und Veraltete neu (kostet Geld: vorher von Florian freigeben
                                                                    lassen; braucht GEMINI_KEY_DATEI; NUR=buch,buch beschränkt auf diese Bereiche). N = Nachsprech-Runden für Ausreißer (Standard 1).
Danach node tools/bundle.mjs. Das Spiel hat keine Gerätestimme mehr: Was hier fehlt, hat im Spiel keinen Vorlese-Knopf.

Geprüft werden
  - Bücher: buecher/<id>/hoertexte.json (Szene, Auflösung, Erklärungen „notiz“) → buecher/<id>/hoerbuch/<levelId>_<teil>.m4a, Stand in hoerbuch/index.json
  - Texte über das Spiel: tools/hoerfassung/spieltexte.json (aus spieltexte.cjs) → audio/spiel/<kennung>.m4a, Stand in audio/spiel/index.json, js/spieltexte-audio.js
  - Fabeln (vertonen mit fabeln.py batch) und Original-Hörbücher (vertonen mit gleichklang.py): nur Prüfung
Neue Bücher werden von selbst mitgeprüft, sobald sie in tools/erzeugen/hoertexte.py (BUECHER) stehen."""
import glob, hashlib, json, os, re, shutil, sys, unicodedata
HIER = os.path.dirname(os.path.abspath(__file__)); APP = os.path.join(HIER, '..', '..')
sys.path.insert(0, HIER)
import buch, tts

SPIEL = os.path.join(APP, 'audio', 'spiel')


def lies(p, sonst=None):
    return json.load(open(p, encoding='utf-8')) if os.path.exists(p) else sonst


def hash_neu(text):
    return hashlib.sha1(text.encode()).hexdigest()[:12]


def hash_buch(text):  # Schreibweise von buch.py (ältere Aufnahmen)
    return hashlib.sha1(json.dumps([[('Erzähler', text)], buch.STIMMEN, tts.MODELL], ensure_ascii=False).encode()).hexdigest()[:12]


def kennung(titel):
    t = titel.lower().translate(str.maketrans({'ä': 'ae', 'ö': 'oe', 'ü': 'ue', 'ß': 'ss'}))
    return re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode()).strip('-')


def bereiche():
    """→ [(name, Audio-Ordner, {datei ohne Endung: text})]"""
    aus = []
    for p in sorted(glob.glob(os.path.join(APP, 'buecher', '*', 'buch.json'))):
        ordner = os.path.dirname(p); d = lies(os.path.join(ordner, 'hoertexte.json'), {})
        aus.append((os.path.basename(ordner), os.path.join(ordner, 'hoerbuch'), {f'{lid}_{teil}': t for lid, v in d.items() for teil, t in v.items()}))
    aus.append(('spiel', SPIEL, {kennung(k): t for k, t in lies(os.path.join(HIER, 'spieltexte.json'), {}).items()}))
    return aus


def stand(ordner, texte):
    """→ (fehlend, veraltet, überzählig)"""
    index = lies(os.path.join(ordner, 'index.json'), {})
    da = {f[:-4] for f in os.listdir(ordner) if f.endswith('.m4a')} if os.path.isdir(ordner) else set()
    fehlt = [k for k in texte if k not in da]
    alt = [k for k, t in texte.items() if k in da and index.get(k + '.m4a', {}).get('hash') not in (hash_neu(t), hash_buch(t))]
    return fehlt, alt, sorted(da - set(texte))


def pruefen():
    luecken = 0
    for name, ordner, texte in bereiche():
        if not texte: print(f'✗ {name}: keine Hörtexte (Buch in tools/erzeugen/hoertexte.py eintragen)'); luecken += 1; continue
        fehlt, alt, zuviel = stand(ordner, texte); luecken += len(fehlt) + len(alt)
        print(f"{'✗' if fehlt or alt else '✓'} {name}: {len(texte)} Texte, {len(fehlt)} ohne Aufnahme, {len(alt)} veraltet" + (f', {len(zuviel)} überzählig' if zuviel else ''))
        for art, l in (('fehlt', fehlt), ('veraltet', alt), ('überzählig', zuviel)):
            if l: print(f'    {art}: ' + ', '.join(l[:12]) + (f' … (+{len(l) - 12})' if len(l) > 12 else ''))
        o = os.path.join(os.path.dirname(ordner), 'original'); kap = lies(os.path.join(o, 'index.json')) if name != 'spiel' else None
        if kap:
            weg = [t for k in kap for t in k['teile'] if not os.path.exists(os.path.join(o, t + '.m4a'))]; luecken += len(weg)
            if weg: print(f'✗ {name}, Original-Hörbuch: {len(weg)} Teile ohne Aufnahme: ' + ', '.join(weg[:12]))
    import fabeln
    offen = [e['titel'] for e in fabeln.plan()[0] if not e['vertont']]; luecken += len(offen)
    print(f"{'✗' if offen else '✓'} Fabeln: {len(offen)} ohne aktuelle Aufnahme" + (': ' + ', '.join(offen[:12]) if offen else ''))
    return luecken


def vertonen(arbeit, runden=1):
    import gleichklang
    auftrag, ziel = {}, {}
    for name, ordner, texte in bereiche():
        if os.environ.get('NUR') and name not in os.environ['NUR'].split(','): continue
        fehlt, alt, _ = stand(ordner, texte)
        for k in fehlt + alt: auftrag[f'{name}--{k}'] = texte[k]; ziel[f'{name}--{k}'] = (ordner, k)
    if not auftrag: print('Alles vertont.'); return
    zeichen = sum(map(len, auftrag.values()))
    print(f'{len(auftrag)} Aufnahmen, {zeichen} Zeichen, ca. {zeichen / 16.3 / 60:.0f} min', flush=True)
    os.makedirs(arbeit, exist_ok=True)
    # Arbeitsordner gehört zu genau diesen Texten: anderer Auftrag → eigener Unterordner (abgebrochene Läufe setzen fort)
    lauf = os.path.join(arbeit, hash_neu(json.dumps(auftrag, ensure_ascii=False, sort_keys=True))); os.makedirs(lauf, exist_ok=True)
    quelle, aus = os.path.join(lauf, 'texte.json'), os.path.join(lauf, 'aus')
    json.dump(auftrag, open(quelle, 'w', encoding='utf-8'), ensure_ascii=False)
    gleichklang.RUNDEN = int(runden)
    gleichklang.main(quelle, aus, lauf)
    uebernehmen(aus, {k: (*ziel[k], t) for k, t in auftrag.items()})


def uebernehmen(aus, liste):
    """Fertige Aufnahmen aus dem Ordner aus an ihren Platz kopieren und den Stand eintragen. liste: {datei: (ordner, name, text)}"""
    indexe, ohne = {}, []
    for k, (ordner, name, text) in liste.items():
        p = os.path.join(aus, k + '.m4a')
        if not os.path.exists(p): ohne.append(k); continue
        os.makedirs(ordner, exist_ok=True); shutil.copyfile(p, os.path.join(ordner, name + '.m4a'))
        import gleichklang
        indexe.setdefault(ordner, lies(os.path.join(ordner, 'index.json'), {}))[name + '.m4a'] = {'hash': hash_neu(text), 'sek': round(gleichklang.dauer(p), 1), 'gleichklang': True}
    for ordner, index in indexe.items(): json.dump(index, open(os.path.join(ordner, 'index.json'), 'w'), indent=0)
    titel = lies(os.path.join(HIER, 'spieltexte.json'), {})
    da = {t: f'audio/spiel/{kennung(t)}.m4a' for t in titel if os.path.exists(os.path.join(SPIEL, kennung(t) + '.m4a'))}
    open(os.path.join(APP, 'js', 'spieltexte-audio.js'), 'w', encoding='utf-8').write(
        '/* Erzeugt von tools/hoerfassung/vertonen.py – nicht von Hand ändern. Aufnahmen der Texte über das Spiel (Überschrift → Datei). */\n'
        'window.WUNDERSTUBE_SPIELTEXTE = ' + json.dumps(da, ensure_ascii=False, indent=1) + ';\n')
    print(f'{len(liste) - len(ohne)} Aufnahmen übernommen' + (f', ohne Ergebnis: {ohne}' if ohne else ''))


if __name__ == '__main__':
    if len(sys.argv) > 2 and sys.argv[1] == 'vertonen': vertonen(*sys.argv[2:4])
    elif sys.argv[1:] == ['pruefen']: sys.exit(1 if pruefen() else 0)
    else: sys.exit(__doc__)
