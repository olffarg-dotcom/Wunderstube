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
