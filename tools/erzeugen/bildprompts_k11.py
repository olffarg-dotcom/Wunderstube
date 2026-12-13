# Erzeugt die Bild-Prompts Kapitel 11 (Szenen + Lösungsbilder). Aufruf: python3 tools/erzeugen/bildprompts_k11.py > ziel.md
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from prompts import prompt
from figuren import FUSS, NOWAFFE, HUELLE, SALON, ausgabe
SZ, LO = [], []
def sz(*a, **k): SZ.append(prompt(*a, **k))
def lo(*a, **k): LO.append(prompt(*a, **k))
PELZ = 'all wrapped in heavy fur coats of seal skin'
Q = 'Bd. 2, Kap. 11'
sz('k11_01_das-tangmeer', [],
 'view from below the surface of a calm sea: a dense brownish carpet of seaweed and sea grass floats just under the surface, with tree trunks and pieces of old ship planks caught in it, heavy with shells; pink and blue jellyfish drift between the weeds; below, the long dark cigar-shaped hull of a submarine glides a few metres under the carpet.',
 'low angle wide shot from below', 'sunlight filtered green-brown through the weeds', 'the weed carpet in the upper half, the vessel below', 'water', 'people, ships, text', quelle=Q)
lo('k11_01b_maurys-gefaess', [],
 'still life: a simple round earthenware basin filled with water set in circular motion, small cork pieces gathered in a cluster in the calm centre; on a plain wooden table.',
 'close-up from above at an angle', 'soft daylight', 'the cork cluster exactly in the centre', 'wooden table', 'people, hands, text', motiv='Maurys Versuch (Auflösung L1).', quelle=Q)
sz('k11_02_sechzehntausend-meter', ['nemo', 'arronax'],
 f'{SALON}; the captain and the professor stand close to a large round pressure gauge on the wall, watching the needle; through the large window the water is empty and astonishingly clear, far below rise black pointed rock peaks.',
 'medium shot from inside the salon', 'cold electric light outside, warm lamp inside', 'the two men at the gauge, the window behind', 'salon wall', f'{FUSS}, readable numbers, fish, text', quelle=Q)
lo('k11_02b_schwarze-spitzen', [],
 'in completely empty deep water lit by an electric searchlight beam: smooth, black, shining rock peaks rise from the dark, without any growth or life.',
 'wide shot', 'single cold searchlight beam, deep blackness', 'the peaks rising in the centre', 'black water', 'people, fish, plants, text', motiv='Schwarze Spitzen in 14 000 m Tiefe (Auflösung L2).', quelle=Q)
sz('k11_03_die-photographie', ['nemo', 'arronax'],
 f'{SALON}; before the large open window stands a big brass-and-wood photographic camera on a tripod; the captain adjusts it; the professor watches in astonishment; outside, brightly lit, black smooth rocks and grottoes without shadows.',
 'medium shot from the side', 'bright even electric light from outside', 'the camera in the centre aimed at the window', 'salon wall', f'{FUSS}, modern cameras, text', quelle=Q)
lo('k11_03b_das-positiv', [],
 'an old photograph print in black and white with silvery tones: primeval smooth black shining rocks, deep grottoes, sand in the foreground, and a wavy line of mountains on the horizon; slightly aged paper edges are NOT shown, the photograph fills the frame.',
 'flat frontal view of the image content', 'monochrome silver tones', 'the mountain line across the upper third', 'dark rock', 'people, fish, plants, colour, text, frames', motiv='Das Photo aus 16 000 m Tiefe (Auflösung L3).', quelle=Q)
Q = 'Bd. 2, Kap. 12'
sz('k11_04_wie-viele-mann', ['arronax', 'conseil', 'ned'],
 'in a small cabin of the submarine with a bed and a little desk: the professor sits writing a calculation with a pencil on a sheet of paper; the servant looks over his shoulder with interest; the tall harpooner stands at the door with crossed arms, dark-faced.',
 'medium shot at eye level', 'warm lamplight', 'the paper and pencil in the centre', 'cabin wall', f'{FUSS}, {NOWAFFE}, readable numbers, text', quelle=Q)
lo('k11_04b_ned-geht', ['ned'],
 'in a narrow iron corridor of the submarine lit by a single lamp: the tall harpooner walks away with lowered head, one hand passing over his forehead, seen from behind and slightly from the side.',
 'medium shot from behind', 'one lamp, long shadows', 'the lonely figure in the corridor', 'dark wall', f'{FUSS}, {NOWAFFE}, text', motiv='Ned geht wortlos (Auflösung L4).', quelle=Q)
sz('k11_05_die-suedwale', ['ned', 'nemo'],
 f'on the platform of the submarine in calm autumn-like sunlight; {HUELLE}. The tall harpooner points excitedly at a distant herd of black whales blowing fountains; the captain stands calmly beside him, one hand raised in a gesture of refusal.',
 'medium shot at eye level', 'soft clear light', 'the harpooner\'s pointing arm leading to the whales', 'sea or sky', f'{FUSS}, {NOWAFFE}, boats, text', quelle=Q)
lo('k11_05b_die-wale-in-ruhe', [],
 'a group of black southern right whales with flat heads swims peacefully in a calm sea, several blowing fountains; a mother with her calf.',
 'wide shot from sea level', 'soft clear daylight', 'the whales across the middle band', 'sea or sky', f'{NOWAFFE}, ships, people, sperm whales, text', motiv='Die Wale bleiben in Ruhe (Auflösung L5). Kein Kampf.', quelle=Q)
Q = 'Bd. 2, Kap. 13'
sz('k11_06_ins-packeis', ['nemo'],
 f'the submarine at the surface between huge floating icebergs, some streaked with green veins, one glowing like a giant amethyst; thousands of polar birds nest on them; {HUELLE}. The captain stands alone on the platform in a fur coat, motionless, watching.',
 'wide shot from slightly above', 'cold pale light, white glare on the horizon', 'the small vessel in a narrow channel between icebergs', 'ice or sky', f'{FUSS}, other ships, text', quelle=Q)
lo('k11_06b_die-eisdecke', [],
 'an endless wall of icebergs under a grey sky, peaks up to two hundred feet high, grey cliffs reflecting faint sun; in front, small and covered with ice, the long dark hull of a submarine frozen in; petrels flying.',
 'very wide shot', 'grey, cold, pale light', 'the ice wall across the frame, the vessel small in front', 'ice or sky', 'people, ships, text', motiv='Die Eisdecke versperrt den Weg (Auflösung L6).', quelle=Q)
sz('k11_07_darunter-her', [],
 'deep under water: the long dark cigar-shaped submarine glides beneath a gigantic wavy ceiling of ice; its searchlight beam brushes the rough underside of the ice; dark blue water below.',
 'wide shot from below and to the side', 'one searchlight beam, dark blue', 'the vessel under the massive ice ceiling', 'dark water or ice', 'people, fish, text', quelle=Q)
lo('k11_07b_das-freie-meer', [],
 'open, dark blue polar sea with scattered ice floes and small moving icebergs, many birds in the air; far on the northern horizon the white line of the ice barrier; grey sky.',
 'wide shot from sea level', 'pale grey light', 'open water in the lower half, ice line on the horizon', 'sea or sky', 'people, ships, text', motiv='Das freie Meer (Auflösung L7).', quelle=Q)
Q = 'Bd. 2, Kap. 14'
sz('k11_08_das-land-am-pol', ['nemo', 'arronax', 'conseil'],
 f'a flat reddish volcanic beach of tuff and lava under fog; the captain stands with crossed arms on an overhanging rock above the shore, motionless, gazing at the land; below, a small rowing boat on the sand with two sailors; the professor and the servant look up at him; {PELZ}.',
 'medium-wide shot from the beach', 'grey foggy light', 'the captain on the rock as the main silhouette', 'fog or rock', f'{FUSS}, {NOWAFFE}, flags, text', quelle=Q)
lo('k11_08b_die-walrosse', ['arronax', 'conseil'],
 f'a wide white plain covered with many walruses with long ivory tusks playing together; in the foreground, on a rocky ridge, the professor and the servant watch, {PELZ}.',
 'wide shot from the ridge', 'cold daylight under broken clouds', 'the walrus herd in the middle', 'snow or sky', f'{FUSS}, {NOWAFFE}, text', motiv='Die Walrosse (Auflösung L8).', quelle=Q)
sz('k11_09_zwoelf-uhr', ['nemo', 'arronax'],
 f'on a snowy summit of porphyry and basalt: the captain looks through a telescope to the north, where the golden sun disc stands exactly half below the sea horizon; the professor beside him holds a chronometer; {PELZ}; at their feet blinding snowfields, far below the small submarine like a sleeping whale.',
 'medium shot from the side', 'low golden sunlight, long shadows', 'the captain\'s telescope pointing at the half sun', 'sky or snow', f'{FUSS}, flags, readable dials, text', quelle=Q)
lo('k11_09b_die-schwarze-flagge', ['nemo'],
 f'on the snowy summit the captain unfurls a black flag bearing a large golden letter N, facing the last rays of the sun at the horizon; {PELZ}; below him snowfields and chaotic ice.',
 'low angle medium shot', 'last golden sunlight, blue shadows', 'the black flag with the golden N against the sky', 'sky', f'{FUSS}, other letters, text', motiv='Die schwarze Flagge mit dem goldenen N (Auflösung L9).', quelle=Q)
LO[-1] = LO[-1].replace('Avoid: text, letters,', 'Avoid:')
ausgabe(11, 'Tangmeer und Südpol', 'Bd. 2, Kap. 11–14',
 ['Kein Pottfisch-Kampf im Bild; Wale nur friedlich.', 'Am Pol tragen alle Pelze aus Robbenfell (Buch, Kap. 13).', 'Einziger Bildtext: das goldene N in k11_09b.'], SZ, LO,
 ['Der Photoapparat ist nicht beschrieben („ein Objectiv“); Form nach Zeit (1860er) †.', 'Die Pelze der Gäste nennt das Buch in Kap. 13.'])
