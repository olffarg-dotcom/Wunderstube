# Liest die Hörtexte (hoertexte-kapitel-N.md: „## kNN_lMM – Titel“, darunter **Szene** und **Auflösung**; wörtliche Rede als
# „> Name (Stil): Text“, siehe knowledge/claude/hoerfassung-stimmen-v0.1.md) und schreibt js/hoertexte.js.
# Freigegebene Fassung unter knowledge/claude/ geht vor dem Entwurf. Aufruf: python3 tools/erzeugen/hoertexte.py (auch aus tools/bundle.mjs).
import glob, json, os, re
APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
QUELLEN = ['/mnt/project-files/knowledge/claude', '/mnt/project-files/entwuerfe']

REDE = re.compile(r'^>\s*(Arronax|Conseil|Ned|Nemo|Neben)\s*(?:\(([^)]*)\))?\s*:\s*(.+)$')

def teile_von(roh):
    """Zeilen in Sprecherteile: Erzählzeilen → Erzähler, „> Name (Stil): Text“ → Figur. Benachbarte Erzählzeilen werden verbunden."""
    aus = []
    for z in (z.strip() for z in roh.strip().splitlines()):
        if not z: continue
        m = REDE.match(z)
        t = dict(s=m.group(1), t=m.group(3).strip()) if m else dict(s='Erzähler', t=z)
        if m and m.group(2): t['stil'] = m.group(2).strip()
        if aus and t['s'] == 'Erzähler' == aus[-1]['s']: aus[-1]['t'] += ' ' + t['t']
        else: aus.append(t)
    return aus

def lies(pfad):
    """Je Level: szene/aufloesung als glatter Text (Gerätestimme, Untertitel) und szeneTeile/aufloesungTeile mit Sprechern (Vertonung)."""
    text, aus = open(pfad, encoding='utf-8').read(), {}
    for block in re.split(r'^## ', text, flags=re.M)[1:]:
        m = re.match(r'(k\d\d_l\d\d)\b', block)
        if not m: continue
        roh = dict(re.findall(r'\*\*(Szene|Auflösung)\*\*\n(.*?)(?=\n\*\*|\n---|\Z)', block, flags=re.S))
        eintrag = {}
        for feld, name in (('szene', 'Szene'), ('aufloesung', 'Auflösung')):
            tl = teile_von(roh.get(name, ''))
            if not tl: continue
            # Rede für die Gerätestimme in Anführungszeichen, ohne Namen
            eintrag[feld] = ' '.join(t['t'] if t['s'] == 'Erzähler' else f'„{t["t"]}“' for t in tl)
            if any(t['s'] != 'Erzähler' for t in tl): eintrag[feld + 'Teile'] = tl
        aus[m.group(1)] = eintrag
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
