"""Gemini-Sprachausgabe für die Hörfassung (Hybrid: Erzähler + Figurenstimmen).
vertone(turns, stimmen, stile, ausgabe_mp3) -> {'tokens': n, 'sekunden': s}
turns: [(sprecher, text)], stimmen: {sprecher: Gemini-Stimme}, stile: {sprecher: Stilangabe}.
Je Anfrage höchstens 2 Sprecher (API-Grenze) und etwa MAX_ZEICHEN Zeichen; die Teile werden mit kurzen Pausen verbunden.
Schlüssel aus der Datei in GEMINI_KEY_DATEI, wird nie ausgegeben."""
import base64, json, os, re, subprocess, tempfile, time, urllib.request, urllib.error

MODELL = 'gemini-3.8-flash-tts'
URL = 'https://generativelanguage.googleapis.com/v1beta/interactions'
MAX_ZEICHEN = 1800
PAUSE = 0.35


class Abbruch(Exception):
    pass


def _key():
    return open(os.environ['GEMINI_KEY_DATEI'], encoding='utf-8-sig').read().strip()


def teile_lang(turns):
    """Lange Abschnitte an Absatz- oder Satzgrenzen teilen (Text bleibt zeichengleich)."""
    aus = []
    for s, t in turns:
        while len(t) > MAX_ZEICHEN:
            fenster = t[:MAX_ZEICHEN]
            cut = fenster.rfind('\n\n')
            if cut < MAX_ZEICHEN // 3:
                m = list(re.finditer(r'[.!?;:]["“«»]?\s', fenster))
                cut = m[-1].end() if m and m[-1].end() > MAX_ZEICHEN // 3 else MAX_ZEICHEN
            aus.append((s, t[:cut])); t = t[cut:]
        if t.strip():
            aus.append((s, t))
    return aus


def gruppen(turns):
    g, akt, laenge = [], [], 0
    for s, t in turns:
        sprecher = {x for x, _ in akt} | {s}
        if akt and (len(sprecher) > 2 or laenge + len(t) > MAX_ZEICHEN):
            g.append(akt); akt, laenge = [], 0
        akt.append((s, t)); laenge += len(t)
    if akt:
        g.append(akt)
    return g


def _such_audio(o):
    if isinstance(o, dict):
        if o.get('type') == 'audio' and 'data' in o:
            return o['data']
        o = list(o.values())
    if isinstance(o, list):
        for v in o:
            x = _such_audio(v)
            if x:
                return x


def anfrage(gruppe, stimmen, stile, versuche=4):
    sprecher = list(dict.fromkeys(s for s, _ in gruppe))
    inhalt = []
    for s, t in gruppe:
        meta = {'type': 'speech_metadata', 'style': stile.get(s, '')}
        if len(sprecher) > 1:
            meta['speaker'] = s
        inhalt.append({'type': 'text', 'text': t.strip(), 'annotations': [meta]})
    sc = ([{'voice': stimmen[sprecher[0]]}] if len(sprecher) == 1 else
          {'speakers': [{'speaker': s, 'voice': stimmen[s]} for s in sprecher]})
    body = {'model': MODELL, 'input': [{'type': 'user_input', 'content': inhalt}],
            'response_format': {'type': 'audio'}, 'generation_config': {'speech_config': sc}}
    for v in range(versuche):
        req = urllib.request.Request(URL, data=json.dumps(body).encode(),
                                     headers={'Content-Type': 'application/json', 'x-goog-api-key': _key()})
        try:
            r = json.load(urllib.request.urlopen(req, timeout=300))
        except urllib.error.HTTPError as e:
            text = e.read().decode()[:600]
            if e.code in (402, 403) or 'billing' in text.lower() or 'credit' in text.lower():
                raise Abbruch(f'{e.code} {text}')
            if v == versuche - 1:
                raise RuntimeError(f'{e.code} {text}')
            time.sleep(10 * (v + 1)); continue
        except Exception as e:
            if v == versuche - 1:
                raise
            time.sleep(10 * (v + 1)); continue
        d = _such_audio(r)
        if d:
            tok = (r.get('usage') or {}).get('total_output_tokens', 0)
            return base64.b64decode(d), tok
        if v == versuche - 1:
            raise RuntimeError('kein Audio: ' + json.dumps(r)[:600])
    raise RuntimeError('unerreichbar')


def vertone(turns, stimmen, stile, ausgabe, kbit=48):
    tmp = tempfile.mkdtemp()
    dateien, tokens = [], 0
    stille = os.path.join(tmp, 'stille.wav')
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono',
                    '-t', str(PAUSE), '-c:a', 'pcm_s16le', stille], check=True)
    for i, gr in enumerate(gruppen(teile_lang(turns))):
        wav, tok = anfrage(gr, stimmen, stile)
        tokens += tok
        p = os.path.join(tmp, f'{i:03d}.wav'); open(p, 'wb').write(wav)
        if dateien:
            dateien.append(stille)
        dateien.append(p)
    liste = os.path.join(tmp, 'liste.txt')
    open(liste, 'w').write(''.join(f"file '{d}'\n" for d in dateien))
    os.makedirs(os.path.dirname(ausgabe) or '.', exist_ok=True)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', liste,
                    '-ar', '24000', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', f'{kbit}k', ausgabe], check=True)
    dauer = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', ausgabe],
                                 capture_output=True, text=True).stdout.strip() or 0)
    return {'tokens': tokens, 'sekunden': round(dauer, 1)}


# ---------------------------------------------------------------- Batch-Verfahren
# Halber Preis, eigenes Limit (nicht die 100 Anfragen/Tag). Nur generateContent mit einer Stimme je Anfrage,
# ohne Stilangabe (Anweisungen würden mitgelesen, systemInstruction und Mehrsprecher werden abgelehnt; getestet 14.12.2026).
BATCH_URL = 'https://generativelanguage.googleapis.com/v1beta'
PAUSE_SPRECHER, PAUSE_TEIL = 0.3, 0.12


def _json(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None,
                                 headers={'Content-Type': 'application/json', 'x-goog-api-key': _key()})
    return json.load(urllib.request.urlopen(req, timeout=600))


def sprechtext(t):
    """Nur für die Stimme: Trennzeilen aus Sternen weglassen. Der angezeigte Text bleibt unverändert."""
    return re.sub(r'(?m)^\s*\*\s\*\s\*\s*$', '', t).strip()


def batch_auftraege(jobs):
    """jobs: [{'id', 'turns': [(sprecher, text)], 'stimmen': {sprecher: stimme}}] -> [(schlüssel, request)]"""
    aus = []
    for j in jobs:
        for k, (s, t) in enumerate(teile_lang(j['turns'])):
            t = sprechtext(t)
            if not re.search(r'\w', t):
                continue
            aus.append((f"{j['id']}|{k:03d}|{s}", {
                'contents': [{'parts': [{'text': t}]}],
                'generationConfig': {'responseModalities': ['AUDIO'],
                                     'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': j['stimmen'][s]}}}}}))
    return aus


def batch_senden(auftraege, name='hoerfassung'):
    body = {'batch': {'display_name': name, 'input_config': {'requests': {'requests': [
        {'request': r, 'metadata': {'key': k}} for k, r in auftraege]}}}}
    return _json(f'{BATCH_URL}/models/{MODELL}:batchGenerateContent', body)['name']


def batch_status(name):
    r = _json(f'{BATCH_URL}/{name}')
    m = r.get('metadata', {})
    return r, m.get('state'), m.get('batchStats', {})


def batch_ergebnisse(r):
    """-> ({schlüssel: wav-bytes}, {schlüssel: fehler}, tokens)"""
    resp = r.get('response', {})
    inl = resp.get('inlinedResponses', [])
    if isinstance(inl, dict):
        inl = inl.get('inlinedResponses', [])
    ok, fehler, tokens = {}, {}, 0
    for x in inl:
        k = (x.get('metadata') or {}).get('key')
        if 'error' in x:
            fehler[k] = x['error']; continue
        try:
            d = x['response']['candidates'][0]['content']['parts'][0]['inlineData']['data']
            ok[k] = base64.b64decode(d)
            tokens += x['response'].get('usageMetadata', {}).get('candidatesTokenCount', 0)
        except Exception as e:
            fehler[k] = str(e)
    return ok, fehler, tokens


def zusammenfuegen(teile, ausgabe, codec='mp3', kbit=48):
    """teile: [(sprecher, wav-bytes)] in Reihenfolge -> Audiodatei (mp3 oder m4a/AAC)."""
    tmp = tempfile.mkdtemp(); dateien = []
    stille = {}
    for sek in (PAUSE_SPRECHER, PAUSE_TEIL):
        p = os.path.join(tmp, f's{int(sek * 1000)}.wav')
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono',
                        '-t', str(sek), '-c:a', 'pcm_s16le', p], check=True)
        stille[sek] = p
    vorher = None
    for i, (s, wav) in enumerate(teile):
        p = os.path.join(tmp, f'{i:03d}.wav'); open(p, 'wb').write(wav)
        if vorher is not None:
            dateien.append(stille[PAUSE_SPRECHER if s != vorher else PAUSE_TEIL])
        dateien.append(p); vorher = s
    liste = os.path.join(tmp, 'liste.txt')
    open(liste, 'w').write(''.join(f"file '{d}'\n" for d in dateien))
    os.makedirs(os.path.dirname(ausgabe) or '.', exist_ok=True)
    enc = ['-c:a', 'libmp3lame'] if codec == 'mp3' else ['-c:a', 'aac', '-movflags', '+faststart']
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', liste,
                    '-ar', '24000', '-ac', '1', *enc, '-b:a', f'{kbit}k', ausgabe], check=True)
    dauer = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', ausgabe],
                                 capture_output=True, text=True).stdout.strip() or 0)
    return round(dauer, 1)


# Batch mit Datei-Ein-/Ausgabe: für große Mengen (inline-Antworten über ~130 MB liefert die API nicht mehr aus).
UPLOAD_URL = 'https://generativelanguage.googleapis.com/upload/v1beta/files'


def datei_hochladen(daten, name):
    h = {'x-goog-api-key': _key(), 'X-Goog-Upload-Protocol': 'resumable', 'X-Goog-Upload-Command': 'start',
         'X-Goog-Upload-Header-Content-Length': str(len(daten)), 'X-Goog-Upload-Header-Content-Type': 'application/jsonl',
         'Content-Type': 'application/json'}
    r = urllib.request.urlopen(urllib.request.Request(UPLOAD_URL, data=json.dumps({'file': {'display_name': name}}).encode(), headers=h), timeout=120)
    ziel = r.headers['X-Goog-Upload-URL']
    r = urllib.request.urlopen(urllib.request.Request(ziel, data=daten, headers={
        'X-Goog-Upload-Command': 'upload, finalize', 'X-Goog-Upload-Offset': '0', 'Content-Length': str(len(daten))}), timeout=600)
    return json.load(r)['file']['name']


def batch_senden_datei(auftraege, name='hoerfassung'):
    zeilen = ''.join(json.dumps({'key': k, 'request': r}, ensure_ascii=False) + '\n' for k, r in auftraege).encode()
    datei = datei_hochladen(zeilen, name)
    body = {'batch': {'display_name': name, 'input_config': {'file_name': datei}}}
    return _json(f'{BATCH_URL}/models/{MODELL}:batchGenerateContent', body)['name']


def batch_ergebnisse_datei(r):
    """Ergebnisdatei laden (JSONL) -> ({schlüssel: wav}, {schlüssel: fehler}, tokens)"""
    resp = r.get('response', {}) or {}
    datei = resp.get('responsesFile') or (r.get('metadata', {}).get('output', {}) or {}).get('responsesFile')
    if not datei:
        return {}, {'_': 'keine Ergebnisdatei'}, 0
    url = f'https://generativelanguage.googleapis.com/download/v1beta/{datei}:download?alt=media'
    roh = urllib.request.urlopen(urllib.request.Request(url, headers={'x-goog-api-key': _key()}), timeout=1800)
    ok, fehler, tokens = {}, {}, 0
    for zeile in roh:
        if not zeile.strip(): continue
        x = json.loads(zeile); k = x.get('key')
        if 'error' in x or 'response' not in x:
            fehler[k] = x.get('error', 'leer'); continue
        try:
            ok[k] = base64.b64decode(x['response']['candidates'][0]['content']['parts'][0]['inlineData']['data'])
            tokens += x['response'].get('usageMetadata', {}).get('candidatesTokenCount', 0)
        except Exception as e:
            fehler[k] = str(e)
    return ok, fehler, tokens
