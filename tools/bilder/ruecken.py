# Buchrücken und Deckel fürs Regal je Autor mit Gemini erzeugen und zuschneiden (bilder/regal/ruecken_<name>.webp, deckel_<name>.webp).
# Kostet Geld (rund 0,08 $ je Autor), also erst nach Freigabe. Aufruf: GEMINI_KEY_DATEI=… python3 tools/bilder/ruecken.py NAME "Beschreibung des Einbands (englisch)"
# Originale und Prompts: /mnt/project-files/entwuerfe/regal/. Danach Eintrag in BUCHART (js/regal.js). Vorhandene Originale werden nur zugeschnitten.
import base64, json, os, sys, urllib.request
from PIL import Image, ImageChops
REPO = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); ORT = '/mnt/project-files/entwuerfe/regal/'
RUECKEN = ('ONE single old book spine standing upright, straight front view, centered, filling about 90% of the image height, on a plain solid pure black background. Worn and well-used: rubbed corners, '
           'scuffed edges, faded gilt. The large middle panel of the spine is EMPTY and plain (no title, no letters, no numbers, no symbols) so a title label can be added later. '
           'Style: 19th-century wood engraving, subtly hand-colored, fine cross-hatching. No text anywhere, no people, no other objects.')


def bild(prompt, seiten, ziel, vorlage=None):
    teile = [{'inlineData': {'mimeType': 'image/png', 'data': base64.b64encode(open(vorlage, 'rb').read()).decode()}}] if vorlage else []
    koerper = {'contents': [{'parts': teile + [{'text': prompt}]}], 'generationConfig': {'responseModalities': ['IMAGE'], 'imageConfig': {'aspectRatio': seiten, 'imageSize': '1K'}}}
    anfrage = urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/gemini-nano-banana-3:generateContent', json.dumps(koerper).encode(),
                                     {'x-goog-api-key': open(os.environ['GEMINI_KEY_DATEI'], encoding='utf-8-sig').read().strip(), 'Content-Type': 'application/json'})
    for t in json.load(urllib.request.urlopen(anfrage, timeout=240))['candidates'][0]['content']['parts']:
        if 'inlineData' in t and not t.get('thought'):
            open(ziel + '.roh', 'wb').write(base64.b64decode(t['inlineData']['data'])); Image.open(ziel + '.roh').convert('RGB').save(ziel); os.remove(ziel + '.roh'); return
    sys.exit('kein Bild erhalten')


def zuschneiden(b):  # auf den Inhalt vor schwarzem Grund, 1 % nach innen
    maske = ImageChops.difference(b, Image.new('RGB', b.size)).convert('L').point(lambda v: 255 if v > 40 else 0).resize((b.width // 8, b.height // 8), Image.BOX).point(lambda v: 255 if v > 128 else 0)
    x0, y0, x1, y1 = (8 * v for v in maske.getbbox()); r = round((x1 - x0) * .01)
    return b.crop((x0 + r, y0 + r, x1 - r, y1 - r))


if __name__ == '__main__':
    name, art = sys.argv[1:3]; r, d = f'{ORT}ruecken/{name}.png', f'{ORT}3d/deckel/{name}.png'
    if not os.path.exists(r): open(f'{ORT}ruecken/prompts/{name}.txt', 'w').write(f'{art} {RUECKEN}'); bild(f'{art} {RUECKEN}', '9:16', r)
    if not os.path.exists(d): p = open(f'{ORT}3d/deckel/prompts/defoe.txt').read(); open(f'{ORT}3d/deckel/prompts/{name}.txt', 'w').write(p); bild(p, '2:3', d, r)
    b = zuschneiden(Image.open(r).convert('RGB')); b.resize((120, round(b.height * 120 / b.width)), Image.LANCZOS).save(f'{REPO}/bilder/regal/ruecken_{name}.webp', quality=88, method=6)
    zuschneiden(Image.open(d).convert('RGB')).resize((300, 450), Image.LANCZOS).save(f'{REPO}/bilder/regal/deckel_{name}.webp', quality=88, method=6)
    print(name, 'fertig')
