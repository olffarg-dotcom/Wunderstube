"""Original-Hörbuch im Batch vertonen, mit möglichst gleichbleibendem Sprecherklang.
  python3 tools/hoerfassung/gleichklang.py TEXTE.json AUSGABEORDNER ARBEITSORDNER [messen]
TEXTE.json: {teilId: text} → AUSGABEORDNER/<teilId>.m4a (nur Erzähler Charon). ARBEITSORDNER hält Status und Rohaufnahmen (FLAC).

Warum: Jede Anfrage (ca. 1.800 Zeichen) wird für sich gesprochen. Gemessen an 20.000 Meilen (15.12.2026) schwankt dabei
die mittlere Tonhöhe der Stimme zwischen etwa 95 und 130 Hz und die Lautheit um bis zu 4 LU. Das hört man als
„anderer Sprecher“ an den Nahtstellen. Stilanweisungen gehen im Batch nicht (sie würden mitgelesen).
Deshalb:
  1. Jede Rohaufnahme wird gemessen (mittlere Tonhöhe, Sprechtempo in Zeichen/s).
  2. Aufnahmen, die mehr als 7 % von der mittleren Tonhöhe oder mehr als 8 % vom Tempo abweichen, werden neu
     angefordert (bis zu 2 Runden); behalten wird die Aufnahme, die dem Mittel am nächsten liegt.
  3. Beim Zusammensetzen wird jede Aufnahme auf dieselbe Lautheit gebracht und das Tempo um höchstens ±5 % angeglichen.
Mit „messen“ wird nur der Stand ausgegeben."""
import json, os, re, subprocess, sys, tempfile, time, urllib.error
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tts

STIMME = 'Charon'
ZEICHEN_JE_BATCH = 60000
GRENZE_TON, GRENZE_TEMPO, RUNDEN = 0.07, 0.08, 2
LAUTHEIT = -19


def tonhoehe(wav):
    """Median der Grundfrequenz (Autokorrelation, 60–300 Hz) über die stimmhaften Stellen."""
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, np.int16).astype(float); f = []
    for i in range(0, len(x) - 1024, 1600):
        w = x[i:i + 1024]
        if np.sqrt((w ** 2).mean()) < 500: continue
        w = w - w.mean(); c = np.correlate(w, w, 'full')[1023:]
        k = 53 + int(np.argmax(c[53:267]))
        if c[k] > 0.4 * c[0]: f.append(16000 / k)
    return float(np.median(f)) if len(f) > 20 else 0.0


def dauer(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p],
                                capture_output=True, text=True).stdout.strip() or 0)


def speichern(roh, schluessel, wav):
    tmp = tempfile.mktemp(suffix='.wav'); open(tmp, 'wb').write(wav)
    ziel = os.path.join(roh, schluessel.replace('|', '__') + '.flac')
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', tmp, ziel], check=True); os.remove(tmp)
    return ziel


def senden_und_abholen(status, auftraege, statusdatei, roh, runde):
    """auftraege: [(aufnahmeSchlüssel, request)] → sendet in Gruppen, holt ab, misst; trägt in status['aufnahmen'] ein."""
    gruppen, akt, laenge = [], [], 0
    for k, r in auftraege:
        akt.append((k, r)); laenge += len(r['contents'][0]['parts'][0]['text'])
        if laenge > ZEICHEN_JE_BATCH: gruppen.append(akt); akt, laenge = [], 0
    if akt: gruppen.append(akt)
    namen = status.setdefault('batches', {}).setdefault(str(runde), [])
    for i in range(len(namen), len(gruppen)):
        while True:
            try:
                namen.append({'name': tts.batch_senden_datei(gruppen[i], f'gleichklang-{runde}-{i}'), 'fertig': False}); break
            except urllib.error.HTTPError as e:
                if e.code != 429: raise
                print('429 beim Senden, warte 5 min', flush=True); abholen(status, namen, statusdatei, roh); time.sleep(300)
        json.dump(status, open(statusdatei, 'w'))
    print(f'Runde {runde}: {len(auftraege)} Aufnahmen in {len(gruppen)} Batches', flush=True)
    while not all(b['fertig'] for b in namen):
        abholen(status, namen, statusdatei, roh); time.sleep(60)


def abholen(status, namen, statusdatei, roh):
    for b in namen:
        if b['fertig']: continue
        r, zustand, _ = tts.batch_status(b['name'])
        if zustand not in ('BATCH_STATE_SUCCEEDED', 'BATCH_STATE_FAILED', 'BATCH_STATE_CANCELLED', 'BATCH_STATE_EXPIRED'): continue
        ok, fehler, tok = tts.batch_ergebnisse_datei(r)
        status['tokens'] = status.get('tokens', 0) + tok
        for k, wav in ok.items():
            p = speichern(roh, k, wav)
            status['aufnahmen'][k] = {'datei': p, 'hz': round(tonhoehe(p), 1), 'sek': round(dauer(p), 2)}
        b['fertig'] = True
        print(b['name'], zustand, len(ok), 'ok', len(fehler), 'Fehler', list(fehler.items())[:2], flush=True)
        json.dump(status, open(statusdatei, 'w'))


def bewerten(status):
    """→ (Ziel-Tonhöhe, Ziel-Tempo, {stück: beste Aufnahme}, [Ausreißer-Stücke])"""
    stuecke = status['stuecke']
    werte = {}
    for k, a in status['aufnahmen'].items():
        s = k.split('#')[0]
        if a['hz'] and a['sek']: werte.setdefault(s, []).append((k, a['hz'], stuecke[s]['zeichen'] / a['sek']))
    lang = [w for s, ws in werte.items() if stuecke[s]['zeichen'] > 300 for w in ws]
    ton = float(np.median([h for _, h, _ in lang])); tempo = float(np.median([t for _, _, t in lang]))
    abw = lambda h, t: max(abs(np.log(h / ton)) / GRENZE_TON, abs(np.log(t / tempo)) / GRENZE_TEMPO)
    beste, aus = {}, []
    for s in stuecke:
        ws = werte.get(s)
        if not ws:
            k = next((k for k in status['aufnahmen'] if k.split('#')[0] == s), None)
            if k: beste[s] = k  # zu kurz zum Messen
            continue
        k, h, t = min(ws, key=lambda w: abw(w[1], w[2]))
        beste[s] = k
        if abw(h, t) > 1 and stuecke[s]['zeichen'] > 300: aus.append(s)
    return ton, tempo, beste, aus


def zusammensetzen(status, ziel, tempo, beste):
    os.makedirs(ziel, exist_ok=True)
    index_pfad = os.path.join(ziel, 'index.json')
    index = json.load(open(index_pfad)) if os.path.exists(index_pfad) else {}
    tmp = tempfile.mkdtemp()
    stille = os.path.join(tmp, 'stille.wav')
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', str(tts.PAUSE_TEIL),
                    '-c:a', 'pcm_s16le', stille], check=True)
    for tid, schluessel in status['teile'].items():
        dateien = []
        for s in schluessel:
            k = beste.get(s)
            if not k: break
            a = status['aufnahmen'][k]
            faktor = 1.0
            if a['sek']:
                faktor = min(1.05, max(0.95, tempo / (status['stuecke'][s]['zeichen'] / a['sek'])))
            p = os.path.join(tmp, f'{len(dateien):03d}.wav')
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', a['datei'], '-af',
                            f'loudnorm=I={LAUTHEIT}:TP=-2:LRA=9,atempo={faktor:.4f}', '-ar', '24000', '-ac', '1', p], check=True)
            if dateien: dateien.append(stille)
            dateien.append(p)
        else:
            liste = os.path.join(tmp, 'liste.txt')
            open(liste, 'w').write(''.join(f"file '{d}'\n" for d in dateien))
            aus = os.path.join(ziel, f'{tid}.m4a')
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', liste, '-ar', '24000', '-ac', '1',
                            '-c:a', 'aac', '-movflags', '+faststart', '-b:a', '48k', aus], check=True)
            index[f'{tid}.m4a'] = {'sek': round(dauer(aus), 1), 'gleichklang': True}
            for d in dateien:
                if d != stille: os.remove(d)
    json.dump(index, open(index_pfad, 'w'), indent=0)


def main(quelle, ziel, arbeit, nur_messen=''):
    os.makedirs(arbeit, exist_ok=True); roh = os.path.join(arbeit, 'roh'); os.makedirs(roh, exist_ok=True)
    statusdatei = os.path.join(arbeit, 'status.json')
    status = json.load(open(statusdatei)) if os.path.exists(statusdatei) else {}
    if not status.get('stuecke'):
        texte = json.load(open(quelle, encoding='utf-8'))
        status = {'teile': {}, 'stuecke': {}, 'anfragen': {}, 'aufnahmen': {}}
        for tid, text in texte.items():
            af = tts.batch_auftraege([{'id': tid, 'turns': [('Erzähler', text)], 'stimmen': {'Erzähler': STIMME}}])
            status['teile'][tid] = [k for k, _ in af]
            for k, r in af:
                status['stuecke'][k] = {'zeichen': len(r['contents'][0]['parts'][0]['text'])}
                status['anfragen'][k] = r
        json.dump(status, open(statusdatei, 'w'))
    if nur_messen:
        ton, tempo, beste, aus = bewerten(status)
        print(f'{len(status["aufnahmen"])} Aufnahmen, Ziel {ton:.0f} Hz / {tempo:.1f} Zeichen/s, Ausreißer {len(aus)}'); return
    offen = [(k, status['anfragen'][k]) for k in status['stuecke'] if k not in status['aufnahmen']]
    if offen: senden_und_abholen(status, offen, statusdatei, roh, 0)
    for runde in range(1, RUNDEN + 1):
        ton, tempo, beste, aus = bewerten(status)
        print(f'Ziel {ton:.0f} Hz, {tempo:.1f} Zeichen/s; Ausreißer nach Runde {runde - 1}: {len(aus)} von {len(status["stuecke"])}', flush=True)
        if not aus: break
        neu = [(f'{s}#{runde}', status['anfragen'][s]) for s in aus if f'{s}#{runde}' not in status['aufnahmen']]
        senden_und_abholen(status, neu, statusdatei, roh, runde)
    ton, tempo, beste, aus = bewerten(status)
    print(f'Ende: Ziel {ton:.0f} Hz, {tempo:.1f} Zeichen/s, verbleibende Ausreißer {len(aus)}', flush=True)
    zusammensetzen(status, ziel, tempo, beste)
    print(f'Tokens gesamt: {status.get("tokens", 0)} ≈ {status.get("tokens", 0) * 4.5 / 1e6:.2f} $', flush=True)


if __name__ == '__main__':
    main(*sys.argv[1:5])
