# Vorlesetexte = angezeigter Spieltext (Regel Florian 18.12.2026: Gelesenes und Gehörtes müssen wortgleich sein).
# Liest Szene, Auflösung und Erklärungen (Feld notiz) jedes Levels (Nautilus: levels/*.json, sonst buecher/<buch>/levels/*.json) und schreibt
# buecher/<buch>/hoertexte.json, aus der die Vertonung (tools/hoerfassung) und das Hörbuch im Spiel lesen.
# Nur was man nicht vorlesen kann, fällt weg: † (wird auch im Spiel nicht gezeigt), Sternchen der Hervorhebung und
# die Zeichenkette der Geheimschrift im Goldkäfer (gk_l12), die im Spiel als Bildtext steht.
# Aufruf: python3 tools/erzeugen/hoertexte.py (auch aus tools/bundle.mjs).
import glob, json, os, re
APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
BUECHER = {'nautilus': 'levels', 'poe': 'buecher/poe/levels', 'schatzinsel': 'buecher/schatzinsel/levels',
           'silbersee': 'buecher/silbersee/levels', 'zeitmaschine': 'buecher/zeitmaschine/levels', 'lovecraft': 'buecher/lovecraft/levels',
           'tom-sawyer': 'buecher/tom-sawyer/levels', 'robinson': 'buecher/robinson/levels',
           'jane-eyre': 'buecher/jane-eyre/levels',
           'stolz-und-vorurteil': 'buecher/stolz-und-vorurteil/levels',
           'auf-zwei-planeten': 'buecher/auf-zwei-planeten/levels',
           'blindsicht': 'buecher/blindsicht/levels',
           'sherlock-holmes': 'buecher/sherlock-holmes/levels',
           'seewolf': 'buecher/seewolf/levels',
           'alice': 'buecher/alice/levels',
           'sturmhoehe': 'buecher/sturmhoehe/levels',
           'hund-der-baskervilles': 'buecher/hund-der-baskervilles/levels',
           'dracula': 'buecher/dracula/levels',
           'frankenstein': 'buecher/frankenstein/levels',
           'sinn-und-sinnlichkeit': 'buecher/sinn-und-sinnlichkeit/levels'}
GEHEIMSCHRIFT = re.compile(r':\s*„[0-9†‡*;:()?.+\-–¶\]\[I]{20,}“')


def vorlese(t):
    t = GEHEIMSCHRIFT.sub('', t or '')
    t = re.sub(r'^† ?', '', t); t = re.sub(r' ?†', '', t)
    t = t.replace('**', '').replace('*', '')
    return re.sub(r'\s+', ' ', t).strip()

# Erklärungen, in denen Zeichen vorkommen, die eine Stimme übergeht: (angezeigt, gesprochen)
GESPROCHEN = {'gk_l12': [('Die 8 kommt 33-mal vor, ; 26-mal, 4 19-mal. Die Folge ;48 steht',
                          'Die 8 kommt 33-mal vor, das Semikolon 26-mal, die 4 19-mal. Die Folge Semikolon, 4, 8 steht')]}


def notiz(lid, t):
    t = vorlese(t)
    for a, b in GESPROCHEN.get(lid, []):
        assert a in t, f'{lid}: Sprechfassung passt nicht mehr zur Erklärung'
        t = t.replace(a, b)
    return t


for buch, ordner in BUECHER.items():
    dateien = sorted(glob.glob(os.path.join(APP, ordner, '*.json')))
    if not dateien: continue
    texte = {}
    for pfad in dateien:
        lv = json.load(open(pfad, encoding='utf-8'))
        texte[lv['id']] = {f: vorlese(lv.get(f)) for f in ('szene', 'aufloesung') if lv.get(f)}
        # Erklärungen der Rätselschritte (Feld notiz): notiz, bei mehreren je Level notiz2, notiz3 … (wie audioVon in js/kern.js)
        for n, t in enumerate([s['notiz'] for s in lv.get('schritte', []) if s.get('notiz')], 1):
            texte[lv['id']]['notiz' if n == 1 else f'notiz{n}'] = notiz(lv['id'], t)
    open(os.path.join(APP, 'buecher', buch, 'hoertexte.json'), 'w', encoding='utf-8').write(
        json.dumps(texte, ensure_ascii=False, indent=0) + '\n')  # bundle.mjs fügt sie als lv.hoer in die Kapiteldateien ein
    print(f'Hörtexte {buch}: {len(texte)} Level aus dem Spieltext')
