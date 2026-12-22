# Erzeugt alle fehlenden Bilder eines Prompt-Dokuments (bildprompts-*.md) mit Gemini. Fortsetzbar: vorhandene Bilder werden übersprungen.
# Kostet Geld, also erst nach Freigabe. Aufruf:
#   GEMINI_KEY_DATEI=… GRENZE_DOLLAR=7.5 python3 tools/bilder/serie.py PROMPTS.md ZIELORDNER [Namensmuster]
# Referenzbilder (ref_…) kommen zuerst. Die Kosten werden vorsichtig mit 0,05 $ je Anfrage gerechnet und in ZIELORDNER/kosten.txt fortgeschrieben.
import base64, json, os, re, sys, threading, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
MODELL = os.environ.get('GEMINI_MODELL', 'gemini-nano-banana-3'); PREIS = 0.05
SCHLUESSEL = open(os.environ['GEMINI_KEY_DATEI'], encoding='utf-8-sig').read().strip()
GRENZE = float(os.environ['GRENZE_DOLLAR'])
PROMPTS, ZIEL = sys.argv[1:3]; MUSTER = re.compile(sys.argv[3] if len(sys.argv) > 3 else '.')
os.makedirs(ZIEL, exist_ok=True)
KOSTEN = os.path.join(ZIEL, 'kosten.txt')
stand = float(open(KOSTEN).read()) if os.path.exists(KOSTEN) else 0.0
sperre, halt = threading.Lock(), threading.Event()

def datei(name): return next((p for e in ('jpg', 'png', 'webp') if os.path.exists(p := os.path.join(ZIEL, f'{name}.{e}'))), None)

def buchen():
    """Vor jeder Anfrage: Betrag vormerken; False, wenn die Grenze erreicht ist."""
    global stand
    with sperre:
        if stand + PREIS > GRENZE: print('Kostengrenze erreicht'); halt.set(); return False
        stand = round(stand + PREIS, 2)
        open(KOSTEN, 'w').write(str(stand)); return True

def zurueck():
    global stand
    with sperre: stand = round(stand - PREIS, 2); open(KOSTEN, 'w').write(str(stand))

def bild(auftrag):
    name, refs, prompt = auftrag
    if halt.is_set() or datei(name): return
    fehlend = [r for r in refs if not datei(r)]
    if fehlend: print(name, 'übersprungen, Referenz fehlt:', *fehlend); return
    teile = []
    for r in refs:
        p = datei(r); teile.append({'inlineData': {'mimeType': {'jpg': 'image/jpeg', 'png': 'image/png', 'webp': 'image/webp'}[p.rsplit('.', 1)[1]], 'data': base64.b64encode(open(p, 'rb').read()).decode()}})
    koerper = json.dumps({'contents': [{'parts': teile + [{'text': prompt}]}],
                          'generationConfig': {'responseModalities': ['IMAGE'], 'imageConfig': {'aspectRatio': '9:16', 'imageSize': '2K'}}}).encode()
    for versuch in range(3):
        if halt.is_set() or not buchen(): return
        try:
            anfrage = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{MODELL}:generateContent', koerper,
                                             {'x-goog-api-key': SCHLUESSEL, 'Content-Type': 'application/json'})
            antwort = json.load(urllib.request.urlopen(anfrage, timeout=240))
        except urllib.error.HTTPError as f:
            zurueck(); text = f.read().decode(errors='replace')[:300]; print(name, f.code, text)
            if f.code in (400, 401, 402, 403) or 'spending' in text: halt.set(); return
            time.sleep(20 * (versuch + 1)); continue
        except OSError as f: print(name, f); time.sleep(10); continue
        for kand in antwort.get('candidates', []):
            for t in kand.get('content', {}).get('parts', []):
                if 'inlineData' in t and not t.get('thought'):
                    endung = 'png' if 'png' in t['inlineData']['mimeType'] else 'jpg'
                    weg = os.path.join(ZIEL, f'{name}.{endung}')
                    open(weg + '.neu', 'wb').write(base64.b64decode(t['inlineData']['data'])); os.replace(weg + '.neu', weg)
                    print('✓', name, f'{stand:.2f} $', flush=True); return
        print(name, 'kein Bild:', json.dumps(antwort)[:200])

if __name__ == '__main__':
    text = open(PROMPTS, encoding='utf-8').read()
    auftraege = [(n, re.findall(r'ref_[\w-]+', refs), p.strip()) for n, refs, p in
                 re.findall(r'^### (\S+)\.png · Referenzbilder: ([^·\n]+) ·[^\n]*\n(?:Motiv:[^\n]*\n)?```\n(.*?)\n```', text, re.M | re.S)]
    if '--liste' in os.environ.get('OPTION', ''): print(len(auftraege), auftraege[0][0], auftraege[-1][:2]); sys.exit()
    for stufe in (True, False):
        with ThreadPoolExecutor(4) as pool:
            list(pool.map(bild, [a for a in auftraege if a[0].startswith('ref_') == stufe and (stufe or MUSTER.search(a[0]))]))
    offen = [a[0] for a in auftraege if not datei(a[0]) and MUSTER.search(a[0])]
    print(f'{len(auftraege) - len(offen)} vorhanden, {len(offen)} offen, vorgemerkt {stand:.2f} $')
