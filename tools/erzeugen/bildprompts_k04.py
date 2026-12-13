# Erzeugt die Bild-Prompts Kapitel 4 (Szenen + Lösungsbilder). Aufruf: python3 tools/erzeugen/bildprompts_k04.py > ziel.md
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import prompts
from prompts import prompt
TAUCHER = ("a diving suit of rubber (trousers and waistcoat in one), boots with heavy lead soles, small copper plates protecting the chest, supple gloves; "
           "a spherical copper helmet with three round windows of thick glass, screwed onto a copper collar; an air tank of thick sheet metal strapped on the back "
           "like a knapsack; a small lantern with a glowing glass coil on the belt; no hoses to the surface, empty hands")
prompts.FIG['taucher4'] = f"four divers, all in identical gear: {TAUCHER}; one is taller and leads, one is herculean and broad, two are of medium build"
prompts.FIG['lieutenant'] = ("a ship's lieutenant: short, very muscular, broad shoulders, sturdy limbs, large head with thick black hair, dense black moustache, otherwise clean-shaven, "
                             "lively piercing eyes, cap of sea-otter fur, close-fitting clean dark blue-grey clothes, holding a strong brass telescope")
prompts.FIG['crew'] = "about twenty strong, robust, taciturn sailors of different European nations in simple close-fitting dark blue-grey trousers and jackets"
prompts.REF.update({'taucher4': '', 'lieutenant': 'ref_lieutenant', 'crew': ''})
FUSS = 'feet and shoes, bare feet'
NOWAFFE = 'guns, rifles, harpoons, knives, hunting, dead animals, blood'
HUELLE = 'the long cigar-shaped hull with blackish iron plates overlapping like roof tiles, a low railing, two low housings with thick lens-shaped glass, faded red'
SZ, LO = [], []
SZ.append(prompt('k04_01_nautron-respoc', ['lieutenant', 'arronax'],
 f'six o\'clock in the morning on the low platform of a submarine, 80 cm above a calm grey sea; the rising sun breaks through the mist in the east and sets the sea ablaze, the scattered clouds glowing in wonderful shades. {HUELLE}. The lieutenant stands at the edge of the platform and scans the horizon through his telescope with utmost attention; the professor sits a little apart on a projection of the hull, breathing the sea air, watching him.',
 'medium-wide shot from the platform', 'golden low sunrise light from the side, long shadows', 'the lieutenant as a strong silhouette against the glowing sea, the professor smaller at the side', 'sky or sea',
 f'{FUSS}, speech bubbles, masts, sails, funnels, smoke, land, other ships, conning tower, periscope', quelle='Bd. 1, Kap. 15', refs_extra=['ref_nautilus']))
LO.append(prompt('k04_01b_billett', [],
 "close view of a small folded letter card lying on a wooden table in an elegant cabin; the handwriting on it is only suggested by fine, illegible, slightly gothic-looking strokes. Beside it a sea chart edge and an inkwell. Soft electric light.",
 'close-up from slightly above', 'warm, soft electric light', 'the letter in the center', 'table wood', 'readable text, letters, words, numbers, signature, people, hands',
 motiv='Das Billett mit der Einladung (Auflösung L1). Schrift nur angedeutet, unlesbar.', quelle='Bd. 1, Kap. 15'))
SZ.append(prompt('k04_02_eine-briefliche-einladung', ['nemo', 'arronax'],
 'the dining room of the submarine with tall oak sideboards holding faience, porcelain and glass, under a glowing ceiling. At the table the captain sits at breakfast and explains calmly, one hand raised as if counting arguments; the professor sits opposite him with a sceptical, doubtful look. On the table dishes of fish, sea cucumbers and algae, a carafe of clear water.',
 'medium shot at table height', 'soft, warm light from the glowing ceiling', 'the two men facing each other across the table', 'sideboards, ceiling or tablecloth',
 f'{FUSS}, windows, portholes, sea view, {NOWAFFE}, wine bottles, bread, meat of land animals, readable text', quelle='Bd. 1, Kap. 15'))
LO.append(prompt('k04_02b_kleiderkammer', [],
 'a small iron room inside a submarine, the wardrobe of the vessel: along the wall hang a dozen diving suits of dark rubber, each with a spherical copper helmet with three round glass windows on a shelf above it, air tanks like knapsacks and small lanterns with glass coils beside them. Clean, orderly, lit by a white electric lamp.',
 'medium-wide shot straight at the wall', 'cool white electric light, copper helmets gleaming', 'the row of suits and helmets filling the frame', 'iron wall or floor',
 f'people, {NOWAFFE}, modern diving equipment, hoses, oxygen bottles of modern shape, readable text', motiv='Die Kleiderkammer mit einem Dutzend Taucheranzügen (Auflösung L2). Gewehre bewusst nicht im Bild.', quelle='Bd. 1, Kap. 16'))
SZ.append(prompt('k04_03_die-taucherkammer', ['ned', 'arronax', 'conseil'],
 f'the small wardrobe room of the submarine; diving suits hang on the wall. Two crew members help the professor and his servant into heavy diving suits ({TAUCHER}); both are already in the suits up to the neck, their helmets not yet on, held ready by the crew members. The tall harpooner, still in his purple waistcoat, stands apart with arms crossed and an ironic, refusing look.',
 'medium shot at eye level', 'white electric light, copper and rubber gleaming', 'the harpooner on one side, the two half-dressed divers in the center', 'iron wall or floor',
 f'{NOWAFFE}, modern diving equipment, hoses to the surface, readable text, the harpooner in diving gear', quelle='Bd. 1, Kap. 16'))
LO.append(prompt('k04_03b_auf-dem-meeresgrund', ['taucher4'],
 'the sea floor at 30 feet depth, bright as day: fine sand without ripples, dusted with shell powder, reflecting the sunlight. Four divers walk away from the viewer across the sand; behind them in the distance the dark, long submarine lies on the bottom like a long reef. The water is clear for a hundred metres, then fades into blue.',
 'wide shot at the divers\' eye level', 'bright sunlight filtered from above, light ripples on the sand', 'the four divers small in the middle ground, the long dark vessel behind them', 'sand or blue water',
 f'{NOWAFFE}, fish, sharks, modern divers, air bubbles from hoses, flippers, snorkels', motiv='Erste Schritte auf dem Meeresgrund (Auflösung L3).', quelle='Bd. 1, Kap. 16'))
SZ.append(prompt('k04_04_spaziergang-im-freien', ['taucher4'],
 'ten o\'clock in the morning on the sea floor: the sunlight falls slanting and breaks as through a prism, so that rocks covered like a carpet with corals, mushroom-shaped corals, anemones and starfish show rainbow-coloured edges (green-yellow, orange, violet, indigo, light blue). Above the divers float jellyfish with opal and soft pink umbrellas and Portuguese man-of-war with ultramarine tentacles, shading them from the sun. The four divers walk between the rocks.',
 'medium-wide shot, slightly from below', 'bright slanting underwater light with prismatic colour fringes', 'the colourful rocks in the foreground, the divers in the middle, jellyfish above', 'blue water or rocks',
 f'{NOWAFFE}, sharks, modern divers, hoses, neon colours, cartoon fish', quelle='Bd. 1, Kap. 16'))
LO.append(prompt('k04_04b_wald-am-abhang', ['taucher4'],
 'at about 100 m depth, at the foot of a steep slope in reddish twilight, the leading diver stops and points with his arm at some dark, tall masses that rise out of the shadow not far ahead: the edge of an underwater forest. The other three divers come down the slope behind him.',
 'from behind the divers, looking down the slope', 'dim reddish twilight, no lamps lit yet', 'the pointing diver in the foreground, the dark forest shapes ahead', 'dark water or slope',
 f'{NOWAFFE}, sharks, lamps lit, sunbeams, modern divers', motiv='Nemo zeigt auf den Wald der Insel Crespo (Auflösung L4).', quelle='Bd. 1, Kap. 16'))
SZ.append(prompt('k04_05_der-unterseeische-wald', ['taucher4'],
 'an underwater forest of large tree-like seaweeds: all stems and ribbon-like fronds rise strictly vertically towards the surface, as if made of iron, none bends or hangs; the fronds are ribbons with narrow coloured edges in pink, carmine, green, olive, fawn and brown, without flowers. Between them hedges of coral-like plant animals; small fish flit from branch to branch like hummingbirds. One diver gently parts two fronds with his hand; the four divers walk in single file through the dim green forest.',
 'medium-wide shot among the stems', 'dim, greenish light from above, soft and diffuse', 'strong vertical lines of the stems, the divers small between them', 'seaweed stems or dark water',
 f'{NOWAFFE}, land trees, leaves, flowers, roots, sharks, giant spider, modern divers', quelle='Bd. 1, Kap. 17'))
LO.append(prompt('k04_05b_rast-im-wald', ['taucher4'],
 'in the underwater forest of vertical seaweed, the four divers lie stretched out on the sea floor to rest; two of them have brought their copper helmets close together as if to talk; one diver makes a comical, happy gesture. Clear water, dim green light, small fish around.',
 'medium shot at floor level', 'soft, dim green light', 'the resting divers across the lower half, vertical fronds rising behind', 'seaweed or water',
 f'{NOWAFFE}, giant spider, crabs attacking, sharks, modern divers', motiv='Rast im Wald (Auflösung L5).', quelle='Bd. 1, Kap. 17'))
SZ.append(prompt('k04_06_im-licht-der-lampen', ['taucher4'],
 'a narrow valley between steep walls at 150 m depth, in total darkness; four divers have switched on their belt lanterns, which glow with a white light and light up the water around them for about 25 metres. Ahead rises an enormous wall of granite blocks piled on top of each other, with dark grottoes, impossible to climb. Many small sea creatures, fish and shells appear at the edge of the light.',
 'wide shot from behind the divers towards the granite wall', 'four circles of white electric light in deep black-blue darkness', 'the granite wall filling the upper half, the four lights in the lower half', 'dark water or granite',
 f'{NOWAFFE}, sharks, monsters, sunlight, modern divers, torches with fire', quelle='Bd. 1, Kap. 17'))
LO.append(prompt('k04_06b_spiegelbild', ['taucher4'],
 'a sandy plain only two metres below the calm water surface; the four divers walk across it, and above them the underside of the smooth surface mirrors them exactly upside down: a second, identical troop walking head down, feet in the air. Late afternoon sun, colourful edges from refraction.',
 'wide side view', 'warm low afternoon light from above the surface', 'the divers in the lower half, their mirror image in the upper half', 'sand or water surface',
 f'{NOWAFFE}, birds, otters, sharks, modern divers', motiv='Die Taucher und ihr umgekehrtes Spiegelbild an der Oberfläche (Szene/Auflösung L6). Ohne Seeotter und Albatros.', quelle='Bd. 1, Kap. 17'))
SZ.append(prompt('k04_07_viertausend-meilen', ['nemo', 'crew'],
 f'morning on the open Pacific, the sea a wonderful deep indigo blue, empty to the horizon. On the low platform of the submarine ({HUELLE}) the sailors haul in large drag nets full of fish (mackerel and tuna among them) and lower the catch through the hatch. The captain stands apart, leaning with one elbow on the lantern housing, gazing over the sea, lost in thought.',
 'medium-wide shot along the platform', 'clear morning light, deep blue sea', 'the captain as a calm silhouette on one side, the busy sailors and nets on the other', 'sky or sea',
 f'masts, sails, funnels, smoke, land, other ships, conning tower, periscope, flags, blood, gutting fish, readable text', quelle='Bd. 1, Kap. 18', refs_extra=['ref_nautilus']))
LO.append(prompt('k04_07b_florida-sunderland', [],
 'deep under water at 1000 m depth, lit by a strong electric beam from the side: a three-masted sailing ship lies sunk on its side in the dark water, its masts cut off two feet above the deck, cut ropes hanging down from their chains, the hull intact. The deck is empty. Dark, still water all around.',
 'wide shot from slightly above', 'one strong white beam of electric light, deep blue-black darkness', 'the wreck diagonally across the frame', 'dark water',
 'people, bodies, skeletons, corpses, sharks, ship names, readable letters, nameboard text, fire, explosions, horror', motiv='Das Wrack der Florida (Auflösung L7), bewusst ohne Menschen.', quelle='Bd. 1, Kap. 18'))
print('''# Geschichten-Spiel – Bild-Prompts Kapitel 4 „Spaziergang unter Wasser“ (Szenen + Lösungsbilder)
Stand: 13.12.2026 (Entwurf) · Gehört zu: bildstil-v0.2.md, drehbuch-kapitel-4.md · Quelle: Bd. 1, Kap. 15–18 (Hartleben) · erzeugt mit tools/erzeugen/bildprompts_k04.py

## 0. Festlegungen
- Szenenbild `k04_NN_name`, Lösungsbild `k04_NNb_name`. Ablage wie Kapitel 3; alle Bilder randlos 9:16; Englisch.
- **Taucheranzug (neu, Vorschlag für bildstil):**
```
''' + TAUCHER + '''
```
- Unter Wasser sind die Gesichter hinter den Helmgläsern nicht erkennbar; dort keine Referenzbilder.
- Gewaltfreiheit: keine Gewehre, keine erlegten Tiere, keine Haie im Bild; Wrack ohne Menschen.
- Gäste in der Meerkleidung (Purpur), Füße nicht im Bild (Schuhwerk unbekannt).
- k04_01 braucht ref_lieutenant.png (Prompt in bildstil-v0.2, Abschn. 6), sonst ohne Referenz erzeugen.

## 1. Szenenbilder Kapitel 4
''')
print('\n'.join(SZ))
print('## 2. Lösungsbilder Kapitel 4\n')
print('\n'.join(LO))
print('''## 3. Reihenfolge
Erst ref_lieutenant (falls noch offen), dann k04_01–k04_07, danach die 7 Lösungsbilder.

## 4. Befunde
1. Im Buch tragen alle Taucher eine Windbüchse; im Bild bewusst nicht (†, Gewaltfreiheit).
2. Lampen am Gürtel: Das Buch beschreibt eine Laterne mit gläserner Serpentine; die Form ist sonst nicht beschrieben (†).
3. k04_02b: Das Buch nennt die Zelle „Arsenal und Kleiderkammer“; nur die Kleiderkammer ist im Bild.
''')
