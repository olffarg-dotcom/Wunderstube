# Erzeugt die Bild-Prompts Kapitel 13 (Szenen + Lösungsbilder). Aufruf: python3 tools/erzeugen/bildprompts_k13.py > ziel.md
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from prompts import prompt
from figuren import FUSS, NOWAFFE, HUELLE, SALON, ausgabe
SZ, LO = [], []
def sz(*a, **k): SZ.append(prompt(*a, **k))
def lo(*a, **k): LO.append(prompt(*a, **k))
KAMPF = 'fighting, axes, severed arms, ink clouds, people grabbed by tentacles, blood'
Q = 'Bd. 2, Kap. 17'
sz('k13_01_luft', ['ned', 'arronax', 'conseil'],
 f'on the platform of the submarine among broken ice floes under a pale bright sky; {HUELLE}. The three men breathe the fresh sea air deeply; the professor, still weak, sits leaning against the low housing; the tall harpooner stands with his mouth wide open drawing in air; the servant smiles with relief.',
 'medium shot at eye level', 'bright, cold, clear light', 'the three figures close together', 'ice or sky', f'{FUSS}, {NOWAFFE}, crew, text', quelle=Q)
lo('k13_01b_der-sarmiento', [],
 'far beyond a low dark coastline, a lone pyramid-shaped mountain of slate with a very sharp peak rises against a clear sky; its summit free of clouds; calm sea in front.',
 'wide shot from sea level', 'clear daylight', 'the sharp peak in the upper third', 'sea or sky', 'people, ships, text', motiv='Der Sarmiento mit freiem Gipfel: gutes Wetter (Auflösung L1).', quelle=Q)
sz('k13_02_an-suedamerika-entlang', ['ned', 'arronax'],
 f'on the platform of the submarine; {HUELLE}. The tall harpooner points across a low coast towards a distant sharp mountain peak; the professor beside him looks through a field glass.',
 'medium shot from behind the two men', 'clear afternoon light', 'the pointing arm leading to the distant peak', 'sea or sky', f'{FUSS}, {NOWAFFE}, text', quelle=Q)
lo('k13_02b_der-amazonas', [],
 'the vast mouth of a huge river flowing into the ocean: brown river water spreads far into the blue sea in swirling bands; low green jungle coast; dark storm clouds and rough waves.',
 'very wide shot from above', 'stormy light breaking through clouds', 'the brown and blue water meeting across the frame', 'sea or sky', 'people, ships, text, maps', motiv='Die Mündung des Amazonas (Auflösung L2).', quelle=Q)
sz('k13_03_der-zitterrochen', ['conseil', 'arronax', 'ned'],
 f'on the wet platform of the submarine beside a fishing net full of catch: a flat, perfectly round ray, white on top with large deep-blue spots, lies flapping; the servant lies on his back beside it, legs in the air, stunned; the professor and the tall harpooner rush to help him.',
 'medium shot at eye level', 'bright tropical daylight', 'the round ray and the fallen servant in the centre', 'sea or sky', f'{FUSS}, {NOWAFFE}, sparks, lightning, text', quelle=Q)
lo('k13_03b_conseils-rache', ['conseil', 'arronax'],
 'in the dining room of the submarine: the servant sits at the table chewing a tough bite with a grim, determined face; the professor beside him laughs.',
 'medium shot at eye level', 'warm lamplight', 'the servant\'s chewing face', 'room wall', f'{FUSS}, text', motiv='Conseils Rache (Auflösung L3).', quelle=Q)
sz('k13_04_die-seekuehe', [],
 'under water near a river mouth: several large peaceful manatees, rounded grey bodies with paddle-like tails, graze slowly on a meadow of sea grass; light falls from the surface.',
 'wide shot underwater', 'soft green-gold light from above', 'the manatees grazing across the middle', 'water', f'{NOWAFFE}, people, boats, text', quelle=Q)
lo('k13_04b_der-schiffshalter', [],
 'under water: a slender sucker-fish with a ring around its tail and a long line attached clings to the belly shell of a large swimming sea turtle.',
 'medium shot underwater', 'clear blue light', 'the fish on the turtle\'s belly shell in the centre', 'water', f'{NOWAFFE}, people, text', motiv='Fang mit dem Schiffshalter (Auflösung L4).', quelle=Q)
Q = 'Bd. 2, Kap. 18'
sz('k13_05_kraken', ['conseil', 'ned', 'arronax'],
 f'{SALON}; the servant stands earnestly at the large window, pointing outside; the tall harpooner laughs in disbelief; the professor listens; outside, steep dark rock walls with black holes and giant kelp.',
 'medium shot from inside the salon', 'dim blue light outside, warm inside', 'the servant\'s pointing hand', 'salon wall', f'{FUSS}, {NOWAFFE}, squid, text', quelle=Q)
lo('k13_05b_das-bild-in-st-malo', [],
 'an old church painting in a dark carved wooden frame: a giant polyp wraps its arms around a sailing ship and pulls it down into a stormy sea; naive, legendary style.',
 'frontal view of the painting', 'dim church light', 'the polyp and the ship in the centre', 'dark frame', 'people looking, text, inscriptions', motiv='Das Bild in St. Malo, eine Legende (Auflösung L5).', quelle=Q)
LO[-1] = LO[-1].replace('frames, ', '')
sz('k13_06_der-kalmar', ['arronax', 'ned', 'conseil'],
 f'{SALON}; the professor sits drawing with a pencil on a sketch pad; outside the large window a gigantic squid, eight metres long, with huge grey-green eyes and long snake-like arms with suction cups, swims close to the glass; the harpooner and the servant step back in disgust.',
 'medium-wide shot from inside the salon', 'electric light outside, lamp inside', 'the squid\'s eye at the window, the drawing professor in front', 'water or salon wall', f'{FUSS}, {KAMPF}, text', quelle=Q)
lo('k13_06b_nemos-traenen', ['nemo'],
 f'after a storm of events: at dusk the captain stands alone beside the searchlight housing on the platform of the submarine, looking out to sea, motionless, grief on his face; {HUELLE}; the platform clean and empty.',
 'medium shot from the side', 'grey dusk light', 'the lonely captain against the sea', 'sea or sky', f'{FUSS}, {KAMPF}, text', motiv='Nemo trauert (Auflösung L6). Keine Spuren des Kampfes.', quelle=Q)
Q = 'Bd. 2, Kap. 19'
sz('k13_07_der-golfstrom', ['conseil', 'arronax'],
 f'on the platform of the submarine at noon; {HUELLE}. The servant kneels and dips both hands into the water; the professor explains; next to the hull the water is deep indigo blue, farther away green, with a sharp borderline between them.',
 'medium shot from slightly above', 'bright noon light', 'the hands in the blue water, the colour border behind', 'sea', f'{FUSS}, {NOWAFFE}, text', quelle=Q)
lo('k13_07b_die-zwei-wasser', [],
 'seen from high above: a broad indigo-blue current flows like a river through a green ocean, with a clear borderline; a few sailing ships tiny on the green side.',
 'aerial view', 'bright daylight', 'the blue band diagonally across the frame', 'sea', 'people, text, maps, labels', motiv='Der Golfstrom im grünen Meer (Auflösung L7).', quelle=Q)
sz('k13_08_die-frage', ['nemo', 'arronax'],
 'in the captain\'s sparse cabin with an iron bed and a work table: the captain rises from the table, frowning, a thick manuscript lies before him; the professor stands facing him, determined.',
 'medium shot at eye level', 'single lamp, strong shadows', 'the two men facing each other across the table', 'cabin wall', f'{FUSS}, {NOWAFFE}, portraits with faces, readable text', quelle=Q)
lo('k13_08b_das-manuskript', [],
 'still life on a dark table: a thick handwritten manuscript tied with a cord, beside it a small sealed metal container, watertight, like a little buoy.',
 'close-up from above at an angle', 'warm lamplight', 'manuscript and container side by side', 'dark table', 'people, readable text', motiv='Nemos Manuskript (Auflösung L8).', quelle=Q)
sz('k13_09_der-orkan', ['nemo'],
 f'night storm: gigantic soot-black waves; lightning fills the sky; the submarine rears up like a mast, its steel spur pointing to the sky like a lightning rod with sparks; the captain stands on the platform, tied at the waist, motionless, gazing into the storm.',
 'wide shot from wave level', 'lightning flashes, deep darkness', 'the rearing bow and the captain\'s silhouette', 'black waves or sky', f'{FUSS}, other people, text', quelle=Q)
lo('k13_09b_die-stille-tiefe', [],
 f'{SALON}, seen towards the large window: outside, calm still water fifty metres deep, a few large fish gliding; far above, only a faint flicker of light.',
 'medium-wide shot from inside', 'quiet blue light, faint flicker above', 'the calm window view', 'salon wall', f'{FUSS}, people, text', motiv='Die Ruhe in der Tiefe (Auflösung L9).', quelle=Q)
ausgabe(13, 'Riesenpolypen und Golfstrom', 'Bd. 2, Kap. 17–19',
 ['Kein Kampf gegen die Kalmare im Bild; nur der Kalmar vor dem Fenster und Nemo danach allein.', 'Manati und Schildkröten lebend, keine Jagd.'], SZ, LO,
 ['Das Gemälde in St. Malo ist nur erwähnt; Gestaltung †.', 'Das unversenkbare Gerät ist nicht beschrieben; Form †.'])
