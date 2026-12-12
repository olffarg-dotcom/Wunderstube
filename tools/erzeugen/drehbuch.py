# Liest Szene, Auflösung, Belohnung und Logbuch je Level aus einem Drehbuch (Markdown).
import re, json, sys
def lies(pfad):
    t = open(pfad, encoding='utf-8').read()
    teile = re.split(r'\n## Level (\d+) – ', t)
    out = {}
    for i in range(1, len(teile), 2):
        nr = int(teile[i]); body = teile[i+1]
        titel = body.split('\n', 1)[0].strip()
        def abschnitt(name):
            m = re.search(r'\*\*' + name + r'\*\*[^\n]*\n(.*?)(?=\n\*\*|\n---|\Z)', body, re.S)
            return m.group(1).strip() if m else None
        auf = abschnitt('Auflösung')
        if auf: auf = re.sub(r'\s*\*\([^)]*\)\*', '', auf).strip()
        bel = re.search(r'\*\*Belohnung:\*\*\s*(\d+) EP,\s*(\d+) Perlen(?:,\s*Gegenstand „([^“]+)“)?', body)
        lb = re.search(r'\*\*Logbuch „([^“]+)“:\*\*\s*(.+)', body)
        out[nr] = dict(titel=titel, szene=abschnitt('Szene'), aufloesung=auf,
                       belohnung=dict(ep=int(bel.group(1)), perlen=int(bel.group(2)), gegenstand=bel.group(3), hinweis='† Platzhalter') if bel else None,
                       logbuch=dict(titel=lb.group(1), text=lb.group(2).replace('*','').strip()) if lb else None)
    return out
if __name__ == '__main__':
    print(json.dumps(lies(sys.argv[1]), ensure_ascii=False, indent=1)[:3000])
