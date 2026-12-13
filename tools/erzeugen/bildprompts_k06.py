# Erzeugt die Bild-Prompts Kapitel 6 (Szenen + Lösungsbilder). Aufruf: python3 tools/erzeugen/bildprompts_k06.py > ziel.md
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from prompts import prompt
from figuren import FUSS, NOWAFFE, HUELLE, SALON, taucher, ausgabe
SZ, LO = [], []
def sz(*a, **k): SZ.append(prompt(*a, **k))
def lo(*a, **k): LO.append(prompt(*a, **k))
Q = 'Bd. 1, Kap. 23'
sz('k06_01_westwaerts', ['arronax'],
 f'the submarine races westward at the surface of a tropical sea at tremendous speed; {HUELLE}. The propeller at the stern is only a white whirl of foam, the bow cuts a high wave. The professor stands on the platform, holding the railing, looking back at the whirling wake in boundless admiration.',
 'wide shot from slightly above and behind', 'bright midday light, spray glittering', 'the long hull diagonally across the frame, the professor small on the platform', 'sea or sky',
 f'{FUSS}, masts, sails, funnels, smoke, land, other ships', quelle=Q)
lo('k06_01b_timor-in-sicht', ['lieutenant'],
 f'on the platform of the submarine the lieutenant takes the position of the sun with a brass sextant; far on the horizon the mountainous silhouette of a large island, only briefly visible. Calm tropical sea. {HUELLE}.',
 'medium shot from behind the lieutenant', 'clear morning light', 'the lieutenant in the foreground, the island silhouette on the horizon', 'sea or sky',
 f'{FUSS}, crocodiles, people on the island, boats, text', motiv='Timor kurz in Sicht (Auflösung L1).', quelle=Q)
sz('k06_02_nemos-messungen', ['nemo', 'arronax'],
 f'the captain and the professor walk side by side on the platform of the submarine on a bright morning; the captain explains calmly with one raised hand, the professor listens attentively. {HUELLE}. Wide empty ocean.',
 'medium shot at eye level', 'clear morning light', 'the two walking men in the centre', 'sea or sky', f'{FUSS}, land, ships, text, numbers', quelle=Q)
lo('k06_02b_das-thermometer', [],
 f'close view inside the salon: on a table by the large window lie a long precision thermometer in a brass casing, a notebook with only suggested, illegible notes and a pair of glass flasks with sea water samples; behind the thick glass the deep blue sea.',
 'close-up at table height', 'warm lamplight on the instruments, cool blue from the window', 'the thermometer diagonally in the foreground', 'table or water',
 'people, readable text, numbers, modern instruments, digital displays', motiv='Nemos Messgeräte (Auflösung L2).', quelle=Q)
sz('k06_03_das-lebendige-licht', ['arronax', 'conseil', 'ned'],
 f'{SALON}, the lamps switched off; the two large windows are open onto a sea that glows by itself: a dazzling green-white phosphorescent light made of countless tiny luminous creatures, brighter where they touch the hull, like molten lead in a furnace. The three men stand at the window as dark silhouettes, faces lit from outside, amazed.',
 'medium-wide shot from inside the salon', 'only the living green-white glow from outside', 'the three silhouettes against the glowing window', 'dark salon wall or glowing water',
 f'{FUSS}, lamps switched on, electric searchlight beam, neon colours, text', quelle=Q)
lo('k06_03b_salamander-im-feuer', [],
 'under water in a layer of glowing, living light: graceful dolphins and three-metre sailfish with high fan-like dorsal fins play in the brilliant phosphorescent water like salamanders in a fire that does not burn; smaller coloured fish around them; medusas glowing softly.',
 'wide shot in open water', 'luminous green-white glow from all sides', 'two dolphins and a sailfish as main shapes', 'glowing water', f'people, {NOWAFFE}, neon colours, text',
 motiv='Tiere im Meeresleuchten (Auflösung L3).', quelle=Q)
sz('k06_04_das-fernrohr', ['nemo', 'arronax', 'lieutenant'],
 f'a threatening grey morning on the platform of the submarine, rough hollow waves, strong wind. The captain stands rigid, transformed by a dark fury: frowning brows, fierce burning eyes, clenched fists, head drawn between the shoulders, but his gaze fixed not on the professor but on an invisible point on the empty horizon. A telescope lies on the deck at his feet. The professor, a little behind, looks at him in shock. In the background the lieutenant scans the horizon with his telescope, agitated.',
 'medium shot at eye level', 'cold grey storm light', 'the captain dominant in the foreground, the empty horizon behind', 'sea or cloudy sky',
 f'{FUSS}, ships on the horizon, smoke, land, {NOWAFFE}, text', quelle=Q)
lo('k06_04b_die-dunkle-zelle', [],
 'a small bare iron cell inside the submarine; the frosted light globe in the ceiling is just going out, its glow fading; on a table the remains of breakfast; three men lie asleep, slumped in corners, only as dark shapes.',
 'medium-wide shot from a corner', 'last faint glow of the ceiling globe, deep darkness', 'the fading globe above, the sleeping shapes below', 'darkness',
 f'faces, {NOWAFFE}, text', motiv='Eingesperrt und eingeschläfert (Auflösung L4).', quelle=Q)
Q = 'Bd. 1, Kap. 24'
sz('k06_05_sind-sie-arzt', ['nemo', 'arronax'],
 f'{SALON}. The professor sits at a table ordering his notes; the captain has come up to him, tired and deeply sad, his eyes reddened, and asks him a question; the professor looks up, surprised.',
 'medium shot at table height', 'subdued warm lamplight', 'the two men, the standing captain and the seated professor', 'salon floor or table',
 f'{FUSS}, readable text, windows, {NOWAFFE}', quelle=Q)
lo('k06_05b_nemos-traenen', ['nemo'],
 'in the dim iron corridor of the submarine the captain stands turned half away, one hand pressed to his brow, his shoulders bowed with grief; a single electric lamp behind him.',
 'medium shot from behind and to the side', 'single dim electric lamp, deep shadows', 'the bowed figure against the lamplight', 'iron wall or darkness',
 f'{FUSS}, sick bed, wounds, blood, bandages, other people, text', motiv='Nemos Kummer (Auflösung L5). Kein Kranker, keine Wunde im Bild.', quelle=Q)
sz('k06_06_der-korallenfriedhof', [taucher(12, 'they walk in a solemn procession; four of them carry on their shoulders a long object wrapped in white cloth')],
 'a procession of divers walks through a petrified forest of enormous coral trees at 300 m depth, linked by garlands of feathery sea lianas, the ground a carpet of jewel-like coral flowers; their belt lanterns cast a twilight glow and long shadows; beyond the circle of light deep darkness.',
 'wide shot at the divers\' eye level', 'only the warm glow of the lanterns, long shadows', 'the procession winding from the foreground into the coral forest', 'darkness or coral branches',
 f'{NOWAFFE}, sharks, skeletons, bones, horror, sunlight, modern divers', quelle=Q)
lo('k06_06b_das-korallenkreuz', [taucher(15, 'they kneel in a semicircle with bowed helmets')],
 'a clearing in a forest of coral trees at 300 m depth: low mounds with a crust of lime in regular rows; in the middle on a pedestal of roughly piled stones a cross made of red coral. Divers kneel in silence in a semicircle around a fresh low mound before the cross. Lantern light, stillness.',
 'wide shot at kneeling height', 'warm glow of the lanterns, deep darkness around', 'the coral cross in the centre, the kneeling semicircle around it', 'darkness',
 f'{NOWAFFE}, skeletons, bones, open grave, body, horror, sharks, text', motiv='Das Begräbnis (Auflösung L6). Still und würdevoll.', quelle=Q)
ausgabe(6, 'Das Korallenreich', 'Bd. 1, Kap. 23–24',
 ['Ernst: Kein Verwundeter, keine Wunde, kein Leichnam sichtbar; der Tote nur als weiß verhüllte Last.',
  'Unter Wasser keine Gesichter hinter den Helmgläsern; keine Referenzbilder.',
  'k06_01b und k06_04 brauchen ref_lieutenant.png (Prompt in bildstil-v0.2, Abschn. 6).'],
 SZ, LO, ['Thermometer und Proben in k06_02b sind † (das Buch nennt nur das Thermometer).'])
