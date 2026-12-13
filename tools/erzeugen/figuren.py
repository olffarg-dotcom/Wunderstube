# Wiederkehrende Bild-Bausteine ab Kapitel 5 (gleiche Texte wie in bildprompts_k04.py), registriert in prompts.FIG/REF.
import prompts
TAUCHER = ("a diving suit of rubber (trousers and waistcoat in one), boots with heavy lead soles, small copper plates protecting the chest, supple gloves; "
           "a spherical copper helmet with three round windows of thick glass, screwed onto a copper collar; an air tank of thick sheet metal strapped on the back "
           "like a knapsack; a small lantern with a glowing glass coil on the belt; no hoses to the surface, empty hands")
prompts.FIG['lieutenant'] = ("a ship's lieutenant: short, very muscular, broad shoulders, sturdy limbs, large head with thick black hair, dense black moustache, otherwise clean-shaven, "
                             "lively piercing eyes, cap of sea-otter fur, close-fitting clean dark blue-grey clothes, holding a strong brass telescope")
prompts.FIG['crew'] = "strong, robust, taciturn sailors of different European nations in simple close-fitting dark blue-grey trousers and jackets"
prompts.REF.update({'lieutenant': 'ref_lieutenant', 'crew': ''})
FUSS = 'feet and shoes, bare feet'
NOWAFFE = 'guns, rifles, harpoons, bows, arrows, slings, axes, knives, hunting, dead animals, blood'
HUELLE = 'the long cigar-shaped hull with blackish iron plates overlapping like roof tiles, a low railing, a low housing with thick lens-shaped glass'
SALON = 'the great salon of the submarine with gilt-framed paintings, glass cases of shells and an organ, electric light from the ceiling'
def taucher(n, rest=''):
    zeug = TAUCHER if not any(w in rest for w in ('carr', 'hold', 'pick', 'harpoon', 'staff')) else TAUCHER.replace(', empty hands', '')
    prompts.FIG[f'taucher{n}'] = f"{n} divers, all in identical gear: {zeug}" + (f'; {rest}' if rest else '')
    prompts.REF[f'taucher{n}'] = ''
    return f'taucher{n}'
def kopf(kap, titel, quelle, fest):
    return f'''# Geschichten-Spiel – Bild-Prompts Kapitel {kap} „{titel}“
Stand: 13.12.2026 (Entwurf) · Gehört zu: bildstil-v0.2.md, drehbuch-kapitel-{kap}.md · Quelle: {quelle} (Hartleben) · erzeugt mit tools/erzeugen/bildprompts_k{kap:02d}.py

## 0. Festlegungen
- Szenenbild `k{kap:02d}_NN_name`, Lösungsbild `k{kap:02d}_NNb_name`. Alle Bilder randlos 9:16; Englisch.
''' + ''.join(f'- {f}\n' for f in fest) + f'\n## 1. Szenenbilder Kapitel {kap}\n'
def ausgabe(kap, titel, quelle, fest, SZ, LO, befunde=()):
    print(kopf(kap, titel, quelle, fest))
    print('\n'.join(SZ))
    print(f'## 2. Lösungsbilder Kapitel {kap}\n')
    print('\n'.join(LO))
    if befunde: print('## 3. Befunde\n' + ''.join(f'{i}. {b}\n' for i, b in enumerate(befunde, 1)))
