# Erzeugt die Bild-Prompts Kapitel 5 (Szenen + Lösungsbilder). Aufruf: python3 tools/erzeugen/bildprompts_k05.py > ziel.md
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import prompts
from prompts import prompt
FUSS = 'feet and shoes, bare feet'
NOWAFFE = 'guns, rifles, harpoons, bows, arrows, slings, axes, knives, hunting, dead animals, blood'
HUELLE = 'the long cigar-shaped hull with blackish iron plates overlapping like roof tiles, a low railing, a low housing with thick lens-shaped glass'
SALON = 'the great salon of the submarine with gilt-framed paintings, glass cases of shells and an organ, electric light from the ceiling'
PAPUA = ('Papuan islanders of athletic build, dignified, with broad high foreheads and woolly reddish hair, dark glossy skin, lead ear pendants, '
         'some chiefs with a crescent ornament at the neck; shown respectfully, naturalistic, as in a careful 19th-century ethnographic engraving, never caricatured')
NOKARIK = 'caricature, grotesque faces, exaggerated lips, savage stereotypes, cannibal clichés, bones, skulls, war paint, violence'
SZ, LO = [], []
def sz(*a, **k): SZ.append(prompt(*a, **k))
def lo(*a, **k): LO.append(prompt(*a, **k))
sz('k05_01_die-baumeister-der-inseln', ['arronax', 'conseil'],
 f'{SALON}; the two large side windows are open onto the sea: outside, lit by the vessel\'s searchlight, rises a vertical wall of white coral limestone, built of madrepores, porous lumps and meandering brain-like corals, gleaming and dropping away into bottomless blue darkness. The professor points at the wall and explains; his servant listens and counts on his fingers.',
 'medium-wide shot from inside the salon towards the window', 'cool electric searchlight beam outside, warm lamplight inside', 'the two men as silhouettes against the glowing coral wall', 'dark salon wall or deep blue water',
 f'{FUSS}, fish swarms covering the wall, divers, readable text', quelle='Bd. 1, Kap. 19')
lo('k05_01b_clermont-tonnere', [],
 'a low, flat coral island seen from the sea at evening: a narrow white beach of coral sand, behind it a dense green wood with coconut palms; surf breaks white on the encircling reef; seabirds over the trees; wide calm Pacific under a soft sky.',
 'wide shot from sea level', 'warm evening light from the side', 'the island as a long low band across the middle', 'sky or sea', 'people, ships, houses, text',
 motiv='Die Insel Clermont-Tonnère, niedrig und bewaldet (Auflösung L1).', quelle='Bd. 1, Kap. 19')
sz('k05_02_vanikoro', ['nemo', 'arronax'],
 f'{SALON}. A large sea chart of the Pacific lies spread on a table. The captain, who has just entered, lays one finger on a small point of the chart without a word; the professor, who was sitting at the chart, has leapt to his feet, astonished and eager.',
 'medium shot at table height', 'warm electric light', 'the captain\'s pointing finger and the professor\'s surprised face as the two poles', 'salon floor or chart edge',
 f'{FUSS}, readable place names, letters on the map, windows', quelle='Bd. 1, Kap. 19')
lo('k05_02b_die-blecherne-buechse', [],
 'close view of an old tin box, heavily corroded by salt water, stamped with a faded royal French coat of arms (three lilies, only suggested), lying open on the edge of a salon window sill; inside a bundle of yellowed papers with only suggested, illegible old handwriting and marginal notes. Behind the glass, blurred, the dim sea with coral-covered ship debris: an anchor, a cannon barrel overgrown with weed.',
 'close-up, slightly from above', 'soft warm lamplight on the box, cool blue from the window', 'the open box in the foreground, the debris as a blurred background', 'window frame or dark water',
 'readable text, letters, numbers, people, skeletons, bones', motiv='Nemos Fund: die Instruktionen für La Pérouse (Auflösung L2). Schrift unlesbar.', quelle='Bd. 1, Kap. 19')
sz('k05_03_ein-glueckliches-neues-jahr', ['arronax', 'conseil'],
 f'early morning on the low platform of the submarine at the surface of a calm tropical sea; {HUELLE}. The servant has come up to wish his master a happy New Year; the professor shakes his hand warmly with a slight smile. Soft pink dawn sky.',
 'medium shot at eye level', 'soft pink morning light', 'the handshake in the centre', 'sky or sea', f'{FUSS}, gifts, bottles, land, other ships, masts, smoke', quelle='Bd. 1, Kap. 20')
lo('k05_03b_das-korallenmeer', [],
 'a long coral barrier reef stretching to the horizon; the restless ocean breaks against it with tremendous force in high white walls of spray; in the foreground deep blue water. No ships.',
 'wide shot from sea level', 'bright tropical daylight, spray glittering', 'the white line of breakers across the frame', 'sea or sky', 'ships, people, text, land',
 motiv='Das große Riff an der Nordostküste Australiens (Auflösung L3).', quelle='Bd. 1, Kap. 20')
sz('k05_04_die-torres-strasse', ['ned', 'arronax', 'conseil'],
 f'a dangerous strait full of small islands, rocks and reefs: the submarine moves slowly at the surface; {HUELLE}. The sea foams furiously around the hull, the current breaks on coral heads that rise here and there above the water. On the platform the tall harpooner points at a coral head close to the hull; the professor and his servant hold on to the railing.',
 'medium-wide shot from the stern of the platform', 'harsh bright tropical light, foam glittering', 'the three men in the foreground, coral heads and surf around', 'sea foam or sky',
 f'{FUSS}, masts, sails, funnels, smoke, people on the islands, text', quelle='Bd. 1, Kap. 20')
lo('k05_04b_festgefahren', [],
 f'the long dark submarine lies stranded and slightly heeled to the left on a coral reef in calm shallow water; {HUELLE}. Two miles beyond, a wooded island whose coast curves like a huge arm. Coral points show above the water to the south and east. Quiet afternoon.',
 'wide shot from slightly above', 'calm afternoon light', 'the heeled hull across the lower middle, the island behind', 'sea or sky', 'people, boats, smoke, damage, text',
 motiv='Der Nautilus sitzt vor Queboroar fest (Auflösung L4).', quelle='Bd. 1, Kap. 20')
sz('k05_05_einige-tage-auf-dem-lande', ['ned', 'conseil', 'arronax'],
 'a clearing at the edge of a tropical forest of trees up to 200 feet high linked by garlands of lianas, with palms, hibiscus and ferns. The tall harpooner kneels at a small fire and roasts thick slices of large round green fruits with a rough, hexagonally patterned skin in the embers; the servant brings an armful of these breadfruits; the professor stands under the lianas and looks up at a breadfruit tree with large deeply lobed leaves.',
 'medium-wide shot at eye level', 'warm green-gold light through the leaves, glow of the fire', 'the fire and the harpooner in the foreground, the forest wall behind', 'forest floor or foliage',
 f'{FUSS}, {NOWAFFE}, game, meat, native people, huts, text', quelle='Bd. 1, Kap. 21')
lo('k05_05b_das-beladene-boot', [],
 'a small open rowing boat pulled up on a sandbank of a tropical island at late afternoon, heavily laden: coconuts, breadfruits, bunches of bananas, huge jackfruits, mangoes, pineapples, palm cabbage, beans, yams and chopped pieces of sago palm trunk. Oars lie across the seats. Behind it the green forest, in front the lagoon.',
 'medium shot from the beach', 'warm late-afternoon light', 'the laden boat in the centre', 'sand or water', f'people, {NOWAFFE}, game, meat, text',
 motiv='Das Boot mit der Ernte (Auflösung L5). Ohne Jagdbeute.', quelle='Bd. 1, Kap. 21')
sz('k05_06_der-sonnenvogel', ['conseil', 'arronax', 'ned'],
 'in a sunny grove under a nutmeg tree the servant holds in both hands, gently and proudly, a living but drowsy bird of paradise: about 30 cm long, small head, yellow beak, brown feet, nut-brown wings with purple tips, pale yellow head and nape, emerald-green throat, chestnut-brown breast and belly, and two very long, light tail feathers with fine down. The professor bends over it in delight; the tall harpooner looks on, unimpressed, arms crossed.',
 'medium shot at eye level', 'warm dappled tropical sunlight', 'the bird in the servant\'s hands as the bright centre', 'foliage or grass', f'{FUSS}, {NOWAFFE}, cages, text', quelle='Bd. 1, Kap. 21')
lo('k05_06b_paradiesvoegel-im-flug', [],
 'several birds of paradise fly up from a bushy plain, flying against the wind in graceful wave-like lines, their long light tail feathers trailing; iridescent colours, yellow, emerald and chestnut; behind them the edge of a tropical forest and hills.',
 'wide shot, slightly from below', 'bright tropical light', 'the curving flight lines across the upper half', 'sky or bushes', f'people, {NOWAFFE}, text',
 motiv='Paradiesvögel fliegen gegen den Wind (Auflösung L6).', quelle='Bd. 1, Kap. 21')
sz('k05_07_steine-aus-dem-wald', ['nemo', 'arronax'],
 f'{SALON}. The captain sits bent over the organ, completely absorbed in his music, his fingers on the black keys; behind him the professor has just come in and touches his shoulder, worried and still out of breath.',
 'medium shot from the side of the organ', 'warm lamplight, deep shadows', 'the captain at the organ, the professor behind him', 'salon wall or organ wood',
 f'{FUSS}, {NOWAFFE}, readable sheet music, windows', quelle='Bd. 1, Kap. 22')
lo('k05_07b_pirogen-um-den-nautilus', [],
 f'evening in a quiet bay: about twenty long narrow dugout canoes, each carved from a single tree trunk, rowed by skilful paddlers, keep a respectful distance around the low dark hull of the stranded submarine ({HUELLE}); on the shore of the wooded island many small fires glow. The paddlers are {PAPUA}; seen only from afar as small figures.',
 'wide shot from slightly above', 'warm sunset fading into dusk, glowing fires', 'the dark hull in the centre, the canoes in a loose ring', 'water or sky',
 f'{NOWAFFE}, {NOKARIK}, close-up faces, text', motiv='Pirogen um den Nautilus (Auflösung L7). Nur aus der Ferne, würdevoll.', quelle='Bd. 1, Kap. 22')
sz('k05_08_nemos-blitzstrahl', ['ned', 'conseil', 'arronax'],
 'inside the submarine at the foot of the main staircase, looking up through the open hatch to bright sky. The tall harpooner has seized the metal handrail of the staircase with both hands and is flung back by an invisible force, small blue sparks at his hands, his face full of surprise and anger; the servant and the professor behind him, half startled, half laughing.',
 'medium shot from below the staircase', 'bright daylight through the hatch, small blue electric sparks', 'the harpooner thrown back in the centre, the open hatch above', 'iron wall or sky',
 f'{FUSS}, {NOWAFFE}, people outside the hatch, lightning bolts, injuries, text', quelle='Bd. 1, Kap. 22')
lo('k05_08b_aus-der-torres-strasse', [],
 f'the long dark submarine leaves a reef-strewn strait at the surface, majestically slowly at first, a white wake behind the stern; {HUELLE}; the wooded island small on the horizon behind; coral heads left behind.',
 'wide shot from behind and slightly above', 'bright afternoon light', 'the vessel moving out of frame towards open sea', 'sea or sky', 'people, boats, smoke, masts, sails, text',
 motiv='Der Nautilus kommt frei (Auflösung L8).', quelle='Bd. 1, Kap. 22')
print('''# Geschichten-Spiel – Bild-Prompts Kapitel 5 „Vanikoro und die Torres-Straße“
Stand: 13.12.2026 (Entwurf) · Gehört zu: bildstil-v0.2.md, drehbuch-kapitel-5.md · Quelle: Bd. 1, Kap. 19–22 (Hartleben) · erzeugt mit tools/erzeugen/bildprompts_k05.py

## 0. Festlegungen
- Szenenbild `k05_NN_name`, Lösungsbild `k05_NNb_name`. Alle Bilder randlos 9:16; Englisch.
- Gewaltfreiheit: keine Gewehre, Bogen, Schleudern, keine Jagdbeute im Bild.
- Papua nur aus der Ferne und würdevoll (k05_07b); keine Karikatur.
- Gäste in der Meerkleidung (Purpur); auch an Land, da das Buch nichts anderes nennt. Füße nicht im Bild.

## 1. Szenenbilder Kapitel 5
''')
print('\n'.join(SZ))
print('## 2. Lösungsbilder Kapitel 5\n')
print('\n'.join(LO))
print('''## 3. Befunde
1. Paradiesvogel nach der Farbbeschreibung im Buch (Kap. 21); Form sonst † nach Gattung.
2. Elektrische Funken am Geländer sind † (das Buch nennt nur einen „unsichtbaren“ Stoß); dezent halten.
''')
