# Lösungsbild je Level: Datei bilder/kapKK/kKK_NNb_*.webp (oder .jpg/.png). Fehlt sie, zeigt die Auflösung das Szenenbild.
import glob, os
APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
def loesungsbild(kap, nr):
    for endung in ('webp', 'jpg', 'png', 'svg'):
        f = sorted(glob.glob(os.path.join(APP, 'bilder', f'kap{kap:02d}', f'k{kap:02d}_{nr:02d}b_*.{endung}')))
        if f: return f'bilder/kap{kap:02d}/' + os.path.basename(f[0])
    return None
