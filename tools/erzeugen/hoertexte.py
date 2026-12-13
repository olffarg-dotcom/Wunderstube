# Liest die Hörtexte (hoertexte-kapitel-N.md: „## kNN_lMM – Titel“, darunter **Szene** und **Auflösung**) und schreibt js/hoertexte.js.
# Freigegebene Fassung unter knowledge/claude/ geht vor dem Entwurf. Aufruf: python3 tools/erzeugen/hoertexte.py (auch aus tools/bundle.mjs).
import glob, json, os, re
APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
QUELLEN = ['/mnt/project-files/knowledge/claude', '/mnt/project-files/entwuerfe']

def lies(pfad):
    text, aus = open(pfad, encoding='utf-8').read(), {}
    for block in re.split(r'^## ', text, flags=re.M)[1:]:
        m = re.match(r'(k\d\d_l\d\d)\b', block)
        if not m: continue
        teile = dict(re.findall(r'\*\*(Szene|Auflösung)\*\*\n(.*?)(?=\n\*\*|\n---|\Z)', block, flags=re.S))
        aus[m.group(1)] = {k: ' '.join(z.strip() for z in v.strip().splitlines() if z.strip())
                           for k, v in (('szene', teile.get('Szene', '')), ('aufloesung', teile.get('Auflösung', ''))) if v.strip()}
    return aus

texte, kapitel = {}, {}
for ordner in reversed(QUELLEN):  # Entwurf zuerst, freigegebene Fassung überschreibt
    for pfad in sorted(glob.glob(os.path.join(ordner, 'hoertexte-kapitel-*.md'))):
        kapitel[os.path.basename(pfad)] = pfad
for pfad in kapitel.values(): texte.update(lies(pfad))
if not kapitel: raise SystemExit('Hörtexte: keine Dokumente gefunden, js/hoertexte.js bleibt unverändert')
open(os.path.join(APP, 'js', 'hoertexte.js'), 'w', encoding='utf-8').write(
    '/* Erzeugt von tools/erzeugen/hoertexte.py – nicht von Hand ändern. Hörfassung je Level (Hörbuch-Modus). */\nwindow.HOERTEXTE = '
    + json.dumps(texte, ensure_ascii=False, indent=0) + ';\n')
print(f'Hörtexte: {len(texte)} Level aus {len(kapitel)} Dokumenten')
