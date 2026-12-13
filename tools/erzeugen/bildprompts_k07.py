# Erzeugt die Bild-Prompts Kapitel 7 (Szenen + Lösungsbilder). Aufruf: python3 tools/erzeugen/bildprompts_k07.py > ziel.md
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from prompts import prompt
from figuren import FUSS, NOWAFFE, HUELLE, SALON, taucher, ausgabe
SZ, LO = [], []
def sz(*a, **k): SZ.append(prompt(*a, **k))
def lo(*a, **k): LO.append(prompt(*a, **k))
NOHAI = 'sharks, blood, wounds, fighting, daggers, knives'
CEYLON = 'a slender pearl diver from Ceylon, dark-skinned, wearing only a simple loincloth, shown with dignity and natural proportions, never caricatured'
Q = 'Bd. 2, Kap. 1'
sz('k07_01_der-indische-ozean', ['arronax', 'lieutenant'],
 f'noon on the platform of the submarine on the calm, extremely clear Indian Ocean; {HUELLE}. A strong sailor kneels at the low lantern housing at the front of the platform and polishes its thick lens-shaped glass with concentric lens rings like a lighthouse lens; the lieutenant takes the height of the sun with a brass sextant; the professor stands nearby smoking a cigar and watches.',
 'medium shot at eye level', 'bright noon sun, glittering lens rings', 'the gleaming lantern in the foreground, the three men around it', 'sea or sky',
 f'{FUSS}, masts, sails, funnels, smoke, land, ships, text', quelle=Q)
lo('k07_01b_die-insel-keeling', [],
 'a small uninhabited coral island with steep shores and magnificent coconut palms, seen from the sea at close distance in morning light; clear turquoise water over coral, white surf, no people.',
 'wide shot from sea level', 'fresh morning light', 'the island with its palms across the middle', 'sea or sky', 'people, huts, boats, ships, text',
 motiv='Die Insel Keeling (Auflösung L1).', quelle=Q)
sz('k07_02_die-argonauten', ['arronax', 'conseil'],
 f'five o\'clock in the evening, shortly before the brief tropical dusk; the submarine lies at the surface; {HUELLE}. The professor and his servant lean on the railing and look in wonder at a fleet of several hundred small argonauts drifting on the calm sea: each a delicate, spirally ribbed white shell like an elegant little sloop, six thin arms trailing in the water and two broad, membranous arms raised like small sails.',
 'medium-wide shot from the platform', 'warm golden evening light', 'the two men on one side, the sea full of tiny sailing shells', 'sea', f'{FUSS}, ships, land, text', quelle=Q)
lo('k07_02b_die-flottille-sinkt', [],
 'the calm evening sea at the moment a whole fleet of small argonauts sinks at once: only a few last shells tipping over and disappearing, and many small rings spreading on the water surface; golden evening light.',
 'medium-wide shot just above the water', 'golden evening light', 'the expanding rings across the frame', 'sea', 'people, ships, text', motiv='Die Argonauten tauchen alle zugleich (Auflösung L2).', quelle=Q)
sz('k07_03_das-milchmeer', ['arronax', 'conseil'],
 f'night: the submarine glides half submerged through a sea that is milky white as far as the eye can see, softly glowing, while the starry sky above looks black in contrast; {HUELLE}. On the platform the servant stares at the white water in disbelief, the professor explains calmly.',
 'wide shot from slightly above', 'soft white glow from the water, starlight, no moon', 'the dark hull as a line through the white sea, the two small figures on it', 'white sea or black sky',
 f'{FUSS}, moon, lamps, ships, text', quelle=Q)
lo('k07_03b_nordlichtschimmer', [],
 'midnight: the sea has turned dark again; far behind on the horizon a pale, vague glow lies over the sky like a faint aurora, reflected from the white waters left behind; the low dark hull of a submarine in the foreground.',
 'wide shot from the platform looking astern', 'dark night, faint pale glow on the horizon', 'the glowing horizon band in the upper third', 'dark sea or sky', 'people, moon, ships, text',
 motiv='Nachschimmer des Milchmeers (Auflösung L3).', quelle=Q)
Q = 'Bd. 2, Kap. 2'
sz('k07_04_ein-neuer-vorschlag', ['nemo', 'arronax'],
 f'{SALON}. The captain points with one finger at a chart of a large pear-shaped island at the tip of a peninsula; the professor beside him wipes his brow, a few drops of cold sweat visible, trying to look calm.',
 'medium shot at table height', 'warm electric light', 'the pointing captain and the uneasy professor', 'salon wall or chart edge', f'{FUSS}, readable place names, {NOHAI}, text', quelle=Q)
lo('k07_04b_ceylon-in-sicht', [],
 'noon: from the sea, eight miles away, a green tropical island with a cluster of mountains about two thousand feet high, their outlines softened by haze; calm blue sea in the foreground.',
 'wide shot from sea level', 'bright noon light, light haze', 'the mountains in the upper half', 'sea or sky', 'people, boats, ships, text', motiv='Ceylon in Sicht (Auflösung L4).', quelle=Q)
sz('k07_05_was-ist-eine-perle', ['ned', 'conseil', 'arronax'],
 f'{SALON}. The harpooner and the servant sit on a divan and listen; the professor stands before them and explains, holding up a single small pearl between two fingers. In the background a glass case with a large pearl gleaming on dark velvet.',
 'medium shot at eye level', 'warm lamplight, pearl lustre', 'the small pearl as a bright point between the three men', 'salon wall or floor', f'{FUSS}, {NOWAFFE}, text', quelle=Q)
lo('k07_05b_die-elf-siebe', [],
 'still life: eleven round sieves of brass and wood in a row on a wooden table, from coarse (few large holes) to very fine (many tiny holes); in front of them three small heaps of pearls, large, medium and tiny seed pearls; soft light.',
 'close-up from slightly above', 'soft warm daylight', 'the row of sieves across the frame, the pearl heaps in front', 'table wood', 'people, hands, text, numbers',
 motiv='Die Siebe zum Sortieren (Auflösung L5). Die Zahl der Löcher ist nur angedeutet.', quelle=Q)
Q = 'Bd. 2, Kap. 3'
sz('k07_06_die-riesenmuschel', [taucher(4, 'one leads the way, one carries a long harpoon pointing to the ground')],
 'morning on a shallow pearl-oyster bank at five metres depth, lit by bright sunlight from above: millions of round, thick, wrinkled pearl oysters sit close together, fastened by brown fibres to the ground, the young ones with greenish stripes, the older ones rough and black. Four divers walk across the bank, the leader pointing at the oysters.',
 'wide shot at the divers\' eye level', 'bright sunlight in shallow water, light ripples', 'the oyster bank in the foreground, the divers in the middle', 'water or oysters',
 f'{NOHAI}, lamps, modern divers, hoses', quelle=Q)
lo('k07_06b_die-perle-in-der-grotte', [],
 'inside an underwater grotto with pillars like heavy Tuscan columns, in dim light: a gigantic clam more than two metres wide, fastened to a granite slab, its two wavy shells slightly open; between the folds of its mantle lies a perfectly round, clear pearl the size of a coconut, glowing softly.',
 'medium shot, slightly from above', 'dim blue light from the grotto entrance, the pearl glowing', 'the giant clam in the centre, the pearl as bright point', 'dark rock',
 f'people, hands, {NOHAI}, text', motiv='Nemos Riesenperle (Auflösung L6).', quelle=Q)
sz('k07_07_der-perlentaucher', [taucher(4, 'they crouch hidden behind a rock in the foreground, seen from behind')],
 f'on a sunny shallow pearl bank five metres deep, {CEYLON}, kneels on the bottom and quickly fills a small net bag with oysters; a sugarloaf-shaped stone on a rope lies by his foot; high above him the dark hull of his small canoe floats at anchor in the bright surface. Four divers in copper helmets watch him, hidden behind a rock.',
 'medium-wide shot from behind the hidden divers', 'bright sunlight from above', 'the kneeling diver in the centre, the canoe above, the helmets as dark shapes in the foreground', 'water or rock',
 f'{NOHAI}, caricature, text', quelle=Q)
lo('k07_07b_das-saeckchen-perlen', [],
 f'in a small canoe on a calm morning sea: {CEYLON}, still dazed, sits up and holds with trembling hands a small leather pouch full of pearls; four men in rubber diving suits and round copper helmets with glass windows bend over him from the water at the side of the canoe.',
 'medium shot from the side of the canoe', 'soft morning sunlight', 'the pouch of pearls in the centre, the helmets around', 'sea or sky',
 f'{NOHAI}, dead shark, caricature, text', motiv='Das Geschenk der Perlen (Auflösung L7).', quelle=Q)
ausgabe(7, 'Indischer Ozean und die Perle', 'Bd. 2, Kap. 1–3',
 ['Gewaltfreiheit: kein Hai im Bild, kein Kampf, kein Blut; Ned trägt die Harpune nur gesenkt.',
  'Der Taucher aus Ceylon würdevoll und natürlich, ohne Karikatur.',
  'Unter Wasser keine Gesichter hinter den Helmgläsern; keine Referenzbilder.',
  'k07_01 braucht ref_lieutenant.png.'],
 SZ, LO, ['Lendenschurz des Tauchers ist † (das Buch beschreibt seine Kleidung nicht).', 'Lederbeutel für die Perlen ist † (Buch: „Säckchen“).'])
