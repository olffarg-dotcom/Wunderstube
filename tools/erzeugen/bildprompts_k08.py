# Erzeugt die Bild-Prompts Kapitel 8 (Szenen + Lösungsbilder). Aufruf: python3 tools/erzeugen/bildprompts_k08.py > ziel.md
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from prompts import prompt
from figuren import FUSS, NOWAFFE, HUELLE, SALON, ausgabe
SZ, LO = [], []
def sz(*a, **k): SZ.append(prompt(*a, **k))
def lo(*a, **k): LO.append(prompt(*a, **k))
Q = 'Bd. 2, Kap. 4'
sz('k08_01_ins-rote-meer', ['ned', 'arronax', 'conseil'],
 f'on the platform of the submarine in hot, hazy sunlight on a calm sea; {HUELLE}. The tall harpooner argues with the professor, counting the months of captivity on his fingers, frowning; the professor answers calmly with a slight shrug; the servant listens a little apart.',
 'medium shot at eye level', 'hot, hazy, bright light', 'the harpooner and the professor facing each other', 'sea or sky', f'{FUSS}, land, ships, {NOWAFFE}, text', quelle=Q)
lo('k08_01b_maskat', [],
 'seen from the sea: a city of white houses and fortifications in stark contrast to surrounding black rocks, round domes of mosques and slender minarets, terraces with fresh green; calm sea in the foreground; bright sunlight.',
 'wide shot from sea level', 'bright, harsh sunlight', 'the white city in the middle band between black rocks', 'sea or sky', 'people, ships, text', motiv='Maskat für einen Augenblick (Auflösung L1).', quelle=Q)
sz('k08_02_die-schwaemme', ['conseil', 'arronax'],
 f'{SALON}; through the large open window, in crystal-clear water lit by the searchlight, rocks covered with sponges of every shape: stalked, leaf-shaped, round, finger-shaped, like baskets, cups and spindles, between bright corals and walls of seaweed. The servant presses close to the glass, the professor explains beside him.',
 'medium-wide shot from inside the salon', 'cool clear light outside, warm lamplight inside', 'the two silhouettes against the window full of sponges', 'salon wall or water', f'{FUSS}, divers, sharks, text', quelle=Q)
lo('k08_02b_schwaemme-der-fischer', [],
 'underwater still life on a rock in clear water: sponges shaped like a basket, a cup, a spindle, a lion\'s paw, a peacock\'s tail and a glove, in muted natural colours, tiny water droplets streaming from their pores; small fish around.',
 'close-up at rock level', 'clear blue underwater light', 'the different sponge shapes side by side', 'water or rock', 'people, divers, text, labels', motiv='Die Schwammformen mit den Namen der Fischer (Auflösung L2).', quelle=Q)
sz('k08_03_der-kanal-der-alten', ['nemo', 'arronax'],
 f'noon on the platform of the submarine in the Red Sea; {HUELLE}. The captain, cigar in hand, points northwards with a calm, knowing smile; the professor, also with a cigar, looks at him in astonishment. Hazy desert coast far away.',
 'medium shot at eye level', 'bright noon light, heat haze', 'the two men, the pointing gesture leading the eye north', 'sea or sky', f'{FUSS}, ships, canal, text', quelle=Q)
lo('k08_03b_die-rote-bucht', [],
 'a quiet bay beneath bare mountains of the Sinai: the water shimmers purple-red, coloured by countless microscopic plants, as if a lake of wine; late afternoon light.',
 'wide shot from the sea', 'warm late-afternoon light', 'the red water in the lower half, bare mountains above', 'water or sky', 'people, ships, blood, text', motiv='Die rot schimmernde Bucht von Tor (Auflösung L3).', quelle=Q)
sz('k08_04_die-beringten-fische', ['nemo'],
 'on the platform of the submarine at dusk the captain explains with one raised hand; behind him, as a faint dreamlike monochrome memory image blended into the sky, a hand releases a fish with a narrow copper ring around its tail into the sea.',
 'medium shot at eye level', 'soft dusk light', 'the captain in the foreground, the memory image in the upper background', 'sky or sea', f'{FUSS}, text', quelle=Q)
lo('k08_04b_der-kupferring', [],
 'close-up: a living silvery striped fish held gently in a hand above the water, a narrow shining copper ring fastened around the base of its tail.',
 'close-up', 'clear daylight, copper glinting', 'the ring at the tail in the centre', 'water', 'faces, text, numbers, blood', motiv='Ein beringter Fisch (Auflösung L4).', quelle=Q)
Q = 'Bd. 2, Kap. 5'
sz('k08_05_der-dugong', [],
 'midday on a calm sea with a misty coast: in the foreground a huge dugong, at least seven metres long, floats asleep on its back at the surface, its elongated body, very long tail and finger-like flippers visible, two long pointed tusks in the upper jaw. Far behind, small, the low dark hull of a submarine with three tiny figures on its platform.',
 'wide shot from water level', 'soft midday light through haze', 'the dugong in the lower half, the small vessel behind', 'sea or sky', f'{NOWAFFE}, boats, mermaids, text', quelle=Q)
lo('k08_05b_conseils-einwand', ['conseil', 'ned'],
 'in an open rowing boat on a calm sea, crewed by silent sailors in dark blue-grey; the servant raises his index finger and speaks earnestly; the tall harpooner beside him listens with a sceptical frown, his harpoon resting upright at his side, not raised.',
 'medium shot inside the boat', 'bright midday light', 'the servant\'s raised finger and the harpooner\'s frown', 'sea or sky', f'{FUSS}, dead animals, blood, throwing, text', motiv='Conseils Einwand (Auflösung L5). Keine Jagd im Bild.', quelle=Q)
sz('k08_06_der-schwimmende-leuchtturm', ['nemo', 'arronax'],
 f'night with mist on the platform of the submarine; {HUELLE}. A mile away a pale light, half smothered by fog, from a lightship. The professor stands at the railing, the captain has just stepped up behind him and points to the light.',
 'medium shot from behind the two men', 'dark night, pale foggy light in the distance', 'the two silhouettes against the faint light', 'darkness or fog', f'{FUSS}, harbour, city, text', quelle=Q)
lo('k08_06b_das-steuerhaus', [],
 'inside a small dark steering cabin six feet square on a submarine: in the middle a vertical steering wheel, four round windows of thick lens-shaped glass on all sides, a compass hanging from the ceiling, a strong helmsman with his hands on the wheel in half-darkness; outside the windows bright water lit by the vessel\'s searchlight.',
 'medium shot from a corner of the cabin', 'dark cabin, bright blue light from the windows', 'the wheel and helmsman in the centre', 'dark wall', f'{FUSS}, readable dials, text, modern controls', motiv='Das Steuerhaus (Auflösung L6).', quelle=Q)
sz('k08_07_der-arabische-tunnel', ['nemo'],
 'view from inside the dark steering cabin through the front lens window: the captain stands at the vertical wheel, his face lit from outside; ahead a broad, dark, deep rock gallery; the rock walls rushing past turn into streaks of light by the speed; a strong current foams.',
 'over-the-shoulder shot behind the captain', 'electric searchlight beam, streaks of light, deep darkness', 'the captain\'s silhouette against the rushing tunnel', 'dark cabin wall', f'{FUSS}, modern controls, text, explosions', quelle=Q)
lo('k08_07b_das-mittelmeer', [],
 'early morning on the calm blue Mediterranean: the low dark hull of a submarine at the surface, far on the horizon a flat strip of coast; soft light, a few gulls.',
 'wide shot from slightly above', 'soft early morning light', 'the vessel small in the lower third, wide sea and sky', 'sea or sky', 'people, ships, smoke, text', motiv='Im Mittelmeer (Auflösung L7).', quelle=Q)
ausgabe(8, 'Rotes Meer und Arabischer Tunnel', 'Bd. 2, Kap. 4–5',
 ['Gewaltfreiheit: Dugong nur schlafend, keine Jagd, keine Harpune im Wurf.', 'Erinnerungsbild in k08_04 dezent, einfarbig.'], SZ, LO,
 ['Dugong-Größe nach dem Buch (sieben Meter), sachlich übertrieben.', 'Das Steuerhaus folgt der Beschreibung in Kap. 5; die Kompassform ist †.'])
