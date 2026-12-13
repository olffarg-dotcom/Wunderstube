# Erzeugt die Bild-Prompts Kapitel 14 (Szenen + Lösungsbilder). Aufruf: python3 tools/erzeugen/bildprompts_k14.py > ziel.md
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from prompts import prompt
from figuren import FUSS, NOWAFFE, HUELLE, SALON, ausgabe
SZ, LO = [], []
def sz(*a, **k): SZ.append(prompt(*a, **k))
def lo(*a, **k): LO.append(prompt(*a, **k))
KRIEG = 'cannon fire, explosions, sinking ships, drowning people, smoke from guns hitting, wreckage with bodies, blood, daggers'
Q = 'Bd. 2, Kap. 20'
sz('k14_01_ueber-den-atlantik', ['conseil', 'arronax'],
 f'{SALON}; through the large window, dense shoals of plump round cod swim in greenish misty water; long fishing lines with many hooks hang down from far above; the servant presses close to the glass in amazement, the professor explains.',
 'medium shot from inside the salon towards the window', 'dim greenish light outside, warm lamp inside', 'the cod shoals filling the window', 'water or salon wall', f'{FUSS}, {NOWAFFE}, text', quelle=Q)
lo('k14_01b_hier', ['nemo'],
 f'on the platform of the submarine; {HUELLE}. The captain holds a brass sextant to his eye, measuring the sun; far away on the horizon, about eight miles off, a large steamship without any flag.',
 'medium shot from the side', 'bright midday light over a calm sea', 'the sextant and the distant ship on the horizon', 'sea or sky', f'{FUSS}, {NOWAFFE}, flags, text', motiv='Nemo misst die Sonnenhöhe: „Hier!“ (Auflösung L1).', quelle=Q)
sz('k14_02_das-kabel', [],
 'deep sea floor at 2800 metres: a long thick cable crusted with shells and a stony layer winds like a giant snake across the dark seabed into the distance, lit by a beam of electric light from above.',
 'low angle along the cable', 'single cone of electric light, deep darkness around', 'the cable as a leading line into depth', 'dark water', 'people, animals, text', quelle=Q)
lo('k14_02b_die-great-eastern', [],
 'a gigantic iron steamship with five masts and four funnels in light fog on the open sea; from her stern a thick cable runs down into the water.',
 'wide shot from sea level', 'soft grey fog light', 'the huge ship across the frame, the cable at the stern', 'sea or fog', 'people close-up, flags, text, ship names', motiv='Die Great Eastern legt das Kabel (Auflösung L2).', quelle=Q)
sz('k14_03_der-vengeur', ['nemo', 'arronax'],
 f'{SALON}; the captain stands with arms crossed at the large window, grave; beside him the professor, deeply moved; outside, in the beam of the searchlight, the old wreck of a large sailing warship without masts, covered with white shells like snow.',
 'medium shot from behind, both men framed by the window', 'cold searchlight outside, dim lamp inside', 'the two silhouettes and the snow-white wreck', 'water or salon wall', f'{FUSS}, {KRIEG}, text', quelle=Q)
lo('k14_03b_das-wrack-im-schnee', [],
 'on the sea floor: the old hull of a large wooden sailing warship without masts, two rows of empty gun ports, completely covered with white shells and limestone like a blanket of snow; quiet water around it.',
 'wide shot underwater', 'pale bluish light from above', 'the snowy wreck in the middle', 'dark water', f'{KRIEG}, people, skeletons, text, ship names', motiv='Der Vengeur auf dem Meeresgrund (Auflösung L3).', quelle=Q)
Q = 'Bd. 2, Kap. 21'
sz('k14_04_das-kriegsschiff', ['ned', 'conseil', 'arronax'],
 f'on the platform of the submarine; {HUELLE}. The three men look tensely towards a distant armoured steam warship with two rows of gun ports, a ram bow, two funnels with thick smoke and a long pennant on the main mast, no flag; a small white cloud near its bow.',
 'medium shot from behind the three men', 'bright day, hazy sea', 'the three figures in front, the warship on the horizon', 'sea or sky', f'{FUSS}, {NOWAFFE}, {KRIEG}, flags, text', quelle=Q)
lo('k14_04b_die-schwarze-flagge', ['nemo'],
 f'on the front of the platform of the submarine; {HUELLE}. The captain unfurls a black flag bearing a large golden letter N, his face turned towards a warship far away on the horizon.',
 'low angle medium shot', 'grey day, wind', 'the black flag with the golden N against the sky', 'sky or sea', f'{FUSS}, {KRIEG}, other letters, text', motiv='Nemo zeigt seine Farbe (Auflösung L4). Einziger Bildtext: das goldene N.', quelle=Q)
LO[-1] = LO[-1].replace('Avoid: text, letters,', 'Avoid:')
sz('k14_05_gehen-sie-hinab', ['nemo', 'arronax', 'crew'],
 f'on the platform of the submarine; {HUELLE}. The captain points with an outstretched arm towards the open hatch; behind him fifteen sailors stand in a row; facing him, the professor raises a hand in pleading.',
 'medium-wide shot at eye level', 'harsh grey daylight', 'the pointing arm between the two men', 'sea or sky', f'{FUSS}, {NOWAFFE}, {KRIEG}, text', quelle=Q)
lo('k14_05b_das-bild-an-der-wand', ['nemo'],
 'in the captain\'s dark cabin: the captain kneels with outstretched arms before a portrait of a young woman with two small children hanging on the wall; the faces in the portrait only softly suggested; above it, darker portraits.',
 'medium shot from behind and to the side', 'single dim lamp', 'the kneeling captain and the portrait', 'dark cabin wall', f'{FUSS}, {KRIEG}, detailed faces in the portraits, readable text', motiv='Nemo vor dem Bild seiner Familie (Auflösung L5).', quelle=Q)
Q = 'Bd. 2, Kap. 22'
sz('k14_06_die-letzte-fahrt', ['arronax'],
 f'{SALON}, brightly lit and empty of other people; the professor stands alone before the glass cases of shells and pearls, hands clasped behind his back, taking a last look.',
 'medium shot from the side', 'bright electric light', 'the professor before the glittering cases', 'salon wall', f'{FUSS}, {NOWAFFE}, text', quelle=Q)
lo('k14_06b_die-notizen', [],
 'close-up of a man\'s hands sliding a bundle of handwritten pages into the inner pocket of a sturdy dark coat.',
 'close-up', 'warm lamplight', 'the hands and the papers in the centre', 'dark fabric', f'faces, readable text, {NOWAFFE}', motiv='Arronax steckt seine Notizen ein (Auflösung L6).', quelle=Q)
sz('k14_07_genug', ['nemo', 'arronax'],
 f'{SALON}, almost completely dark: in the background the captain stands before the organ with arms crossed, his face in shadow; in the foreground the professor creeps on tiptoe towards a door.',
 'wide shot from a low corner', 'deep darkness, a faint glow from the organ', 'the dim figure at the organ and the creeping figure in front', 'darkness', f'{FUSS}, {NOWAFFE}, text', quelle=Q)
lo('k14_07b_das-boot', ['ned', 'conseil', 'arronax'],
 'inside a narrow small boat fitted into the back of the submarine: the tall harpooner turns a bolt with a large wrench, the servant holds up a lamp, the professor climbs in through an opening above.',
 'close medium shot', 'single warm lamp, deep shadows', 'the wrench and the lamp in the centre', 'dark boat wall', f'{FUSS}, {NOWAFFE}, text', motiv='Im Boot (Auflösung L7).', quelle=Q)
Q = 'Bd. 2, Kap. 22–23'
sz('k14_08_der-maelstrom', [],
 'night sea off a rugged northern coast: a gigantic whirlpool, waves turning in spirals down into a dark funnel; near its edge the dark cigar-shaped submarine, and a small boat being flung away from it.',
 'high wide shot', 'cold moonless night, white foam', 'the spiral leading to the centre, the small boat clearly visible', 'black sea or sky', 'people visible, wreckage, drowning, text', quelle=Q)
lo('k14_08b_die-fischerhuette', ['arronax', 'ned', 'conseil'],
 'inside a simple wooden fisherman\'s hut: the professor lies awake on a plain bed; the tall harpooner and the servant sit beside him, holding his hands, relieved; through a small window a fjord and steep mountains.',
 'medium shot at eye level', 'soft northern daylight through the window', 'the three men close together', 'wooden walls', f'{FUSS}, {NOWAFFE}, bandages, injuries, text', motiv='Gerettet auf den Lofoten (Auflösung L8).', quelle=Q)
ausgabe(14, 'Der Vengeur, die Flucht und der Maelstrom', 'Bd. 2, Kap. 20–23',
 ['Kein sinkendes Schiff, kein Kanonenfeuer, keine Ertrinkenden im Bild.', 'Einziger Bildtext: das goldene N in k14_04b.', 'Das Bild der Familie: Gesichter nur angedeutet.'], SZ, LO,
 ['Die Hütte auf den Lofoten ist nicht beschrieben; Einrichtung †.', 'Das Boot innen ist nur knapp beschrieben; Gestaltung †.'])
