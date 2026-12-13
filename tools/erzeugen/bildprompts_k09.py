# Erzeugt die Bild-Prompts Kapitel 9 (Szenen + Lösungsbilder). Aufruf: python3 tools/erzeugen/bildprompts_k09.py > ziel.md
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from prompts import prompt
from figuren import FUSS, NOWAFFE, HUELLE, SALON, taucher, ausgabe
SZ, LO = [], []
def sz(*a, **k): SZ.append(prompt(*a, **k))
def lo(*a, **k): LO.append(prompt(*a, **k))
Q = 'Bd. 2, Kap. 6'
sz('k09_01_neds-plan', ['ned', 'arronax', 'conseil'],
 f'at dawn on the platform of the submarine; {HUELLE}. The three men sit close together beside the low housing of the searchlight; the tall harpooner, arms folded, leans in and whispers; the professor listens with a troubled, thoughtful face; the servant sits calmly beside his master.',
 'medium shot at eye level', 'pale dawn light, soft haze', 'the three heads close together in the centre', 'sea or sky', f'{FUSS}, {NOWAFFE}, ships, text', quelle=Q)
lo('k09_01b_die-daemme-von-port-said', [],
 'seen from the sea at early morning: a flat, low coast in haze, long stone breakwaters running straight out into the calm sea, a few low buildings far behind them.',
 'wide shot from sea level', 'soft morning haze', 'the long breakwaters leading from the lower corner into the picture', 'sea or sky', 'people, ships, smoke, text', motiv='Die Dämme von Port Said (Auflösung L1).', quelle=Q)
sz('k09_02_der-taucher-nicolas', ['nemo', 'arronax'],
 f'{SALON}; through the large open window in the blue water, a strong swimmer with a leather pouch on his belt, not a diver, holds his breath and looks into the salon; the captain inside raises a hand in greeting, the professor stands beside him in astonishment.',
 'medium-wide shot from inside the salon', 'blue light outside, warm lamplight inside', 'the swimmer\'s face at the glass, the captain\'s raised hand', 'salon wall or water', f'{FUSS}, {NOWAFFE}, text', quelle=Q)
lo('k09_02b_der-goldkoffer', [],
 'still life on the carpet of a dim salon: an iron-bound chest standing open, filled with stacked gold ingots; on its lid a copper plate engraved with a single capital letter N and lines of unreadable small writing.',
 'close-up from slightly above', 'warm electric light, gold glowing', 'the open chest in the centre, the copper plate on the lid', 'dark carpet', 'people, coins scattered, readable text except the letter N', motiv='Der Koffer voll Gold (Auflösung L2).', quelle=Q)
sz('k09_03_siedendes-wasser', ['arronax', 'nemo'],
 f'{SALON}, oppressively hot: the professor in shirtsleeves, damp with sweat, wipes his brow; the captain stands calmly at a wall thermometer; through the large window the sea outside is milky white and boiling, with yellowish vapour of sulphur.',
 'medium shot from inside the salon', 'hot reddish-white glow from outside, lamplight inside', 'the two men in front of the bright window', 'salon wall', f'{FUSS}, readable numbers, fire inside the salon, text', quelle=Q)
lo('k09_03b_feuer-unter-dem-meer', [],
 'underwater near a volcanic island: the water tinted red, scarlet flames and glowing streams of black lava on the seabed, rising bubbles and steam; the submarine\'s window frame barely suggested at the edge.',
 'wide shot through a window', 'red glow from below', 'the glowing lava in the lower half', 'dark water', 'people, animals, text', motiv='Vulkanisches Feuer unter dem Meer bei Santorin (Auflösung L3).', quelle=Q)
Q = 'Bd. 2, Kap. 7'
sz('k09_04_das-blaue-meer', [],
 'deep blue underwater scene: the bright cone of an electric searchlight from the left edge; in it, for a moment, a few dolphins and a monk seal swim alongside, keeping pace; the outline of the submarine barely suggested at the left.',
 'wide shot underwater', 'electric light cone in deep blue', 'the animals in the light cone in the centre', 'dark blue water', f'{NOWAFFE}, people, text', quelle=Q)
lo('k09_04b_der-kamm', [],
 'cross-section-like view underwater: a long submarine ridge rising from the dark seabed toward the surface, and above it, cautious and slow, the small dark cigar-shaped submarine with its searchlight beam.',
 'side view, wide', 'dim blue light, searchlight beam', 'the ridge across the lower third, the vessel above it', 'dark water', 'people, labels, text, maps', motiv='Über den Unterwasserkamm zwischen Sizilien und Tunis (Auflösung L4).', quelle=Q)
sz('k09_05_achtundvierzig-stunden', [],
 'very deep underwater: the small dark cigar-shaped submarine glides fast over the shadowy outlines of old wrecks lying on the seabed, half buried in sand, its searchlight cone ahead.',
 'wide shot from slightly above', 'deep darkness, one searchlight cone', 'the vessel in the upper half, the wrecks below', 'dark water', 'people, skeletons, text', quelle=Q)
lo('k09_05b_der-herkulestempel', [],
 'underwater ruins: remains of ancient columns of a temple standing on the seabed in a current, some broken, covered with sea growth, faint light from above.',
 'wide shot at seabed level', 'faint greenish light, current streaks', 'the columns in the centre', 'dark water', 'people, statues with faces, text', motiv='Die versunkenen Reste des Herkulestempels (Auflösung L5).', quelle=Q)
Q = 'Bd. 2, Kap. 8'
sz('k09_06_diesen-abend-um-neun', ['arronax'],
 'in a sparse, dim cabin with an iron bed and a work table; the professor, dressed for travel with a heavy coat, stands before a wall with framed engraved portraits of men, their faces only vaguely suggested; he looks at them, tense.',
 'medium shot from the doorway', 'dim light, deep shadows', 'the professor before the portrait wall', 'dark wall', f'{FUSS}, recognisable faces, readable names, text', quelle=Q)
lo('k09_06b_nemo-in-der-tuer', ['nemo', 'arronax'],
 f'{SALON}, in half-darkness; the captain steps through the door; the professor starts in fright, turning towards him.',
 'medium-wide shot', 'dim, a single light from the door', 'the captain in the doorway, the professor in the foreground', 'dark salon', f'{FUSS}, {NOWAFFE}, text', motiv='Nemo tritt in den Salon (Auflösung L6).', quelle=Q)
sz('k09_07_die-galionen', ['nemo', 'arronax'],
 f'{SALON}, in half-darkness; the captain and the professor sit on the divan; the captain tells a story with calm gestures; behind them the large window is still dark.',
 'medium shot at eye level', 'dim warm light', 'the two seated men, the dark window behind', 'dark salon wall', f'{FUSS}, ships in battle, fire, smoke, text', quelle=Q)
td = taucher(4, 'they work with calm movements')
lo('k09_07b_vor-dem-fenster', [td],
 'seen through the large window of a salon, in bright electric light in the water: divers walk between broken, half-rotten chests and barrels on the seabed, from which gold ingots, coins and jewels spill out; the hulls of old blackened ships around.',
 'wide shot through the window', 'electric light outside, dark inside', 'the divers and the spilled gold in the centre', 'dark salon frame', f'{FUSS}, {NOWAFFE}, skeletons, text', motiv='Vor dem Fenster: Taucher heben Gold (Auflösung L7).', quelle=Q)
sz('k09_08_der-schatz-von-vigo', ['nemo', 'arronax'],
 f'{SALON}; the captain stands moved at the large window, one hand raised; outside, golden glitter in the lit water; the professor sits on the divan, deeply affected.',
 'medium shot from inside the salon', 'golden reflections from outside, dim inside', 'the captain\'s silhouette against the window', 'salon wall', f'{FUSS}, text', quelle=Q)
lo('k09_08b_gold-im-sand', [],
 'the seabed: sand strewn with gold coins, ingots and precious stones, beside them an old anchor and the blackened ribs of a sunken galleon; lit by a searchlight.',
 'close-to-wide shot at seabed level', 'searchlight, golden glints', 'the gold in the foreground, the ship\'s ribs behind', 'dark water', 'people, skeletons, cannons firing, text', motiv='Gold im Sand der Bucht von Vigo (Auflösung L8).', quelle=Q)
ausgabe(9, 'Griechenland, Mittelmeer, Vigo', 'Bd. 2, Kap. 6–8',
 ['Kein Kampf im Bild: die Seeschlacht von Vigo nur erzählt.', 'Bildnisse in Nemos Zimmer ohne erkennbare Gesichter.'], SZ, LO,
 ['Nicolas als Schwimmer (ohne Taucherhelm), Ledertasche am Gürtel nach dem Buch.', 'Kammansicht k09_04b ist eine vereinfachte Darstellung †.'])
