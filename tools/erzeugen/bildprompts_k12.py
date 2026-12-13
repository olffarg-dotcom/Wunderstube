# Erzeugt die Bild-Prompts Kapitel 12 (Szenen + Lösungsbilder). Aufruf: python3 tools/erzeugen/bildprompts_k12.py > ziel.md
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from prompts import prompt
from figuren import FUSS, NOWAFFE, HUELLE, SALON, taucher, ausgabe
SZ, LO = [], []
def sz(*a, **k): SZ.append(prompt(*a, **k))
def lo(*a, **k): LO.append(prompt(*a, **k))
LEID = 'suffering faces, choking, blue lips, unconscious bodies, death'
Q = 'Bd. 2, Kap. 15'
sz('k12_01_ein-unfall', ['arronax', 'nemo'],
 f'{SALON}, tilted strongly to the right: furniture overturned on the carpet, the paintings on one wall hang flat while those on the other stand away from the wall; the glass cases stay fixed; the professor braces himself against the sloping wall; the captain stands calmly at the pressure gauge, studying it.',
 'medium-wide shot with a tilted horizon', 'electric ceiling light, hard shadows', 'the tilted room, the calm captain in the centre', 'salon wall', f'{FUSS}, broken glass, injuries, text', quelle=Q)
lo('k12_01b_der-umgestuerzte-berg', [],
 'cross-section view under polar water: a huge iceberg has toppled over; beneath its slanting underwater base the small dark cigar-shaped submarine is lifted and lies tilted on its side; above, the underside of a thick ice ceiling.',
 'side view, wide', 'dim blue light, white ice', 'the tilted vessel under the toppled iceberg', 'dark water', 'people, labels, text', motiv='Der umgestürzte Eisberg (Auflösung L1).', quelle=Q)
sz('k12_02_der-eistunnel', ['conseil', 'ned'],
 f'{SALON}; the servant and the tall harpooner stand before the large open window, amazed; outside, a tunnel of ice: glittering walls ten metres away reflect the searchlight in blue sapphire and green emerald sparkles, like a mine of gems.',
 'medium shot from behind the two men', 'brilliant blue-green reflected light flooding the salon', 'the two silhouettes against the glittering ice', 'ice glitter or salon wall', f'{FUSS}, {NOWAFFE}, text', quelle=Q)
lo('k12_02b_der-kerker', [],
 'cross-section view: the small dark submarine trapped in a narrow pocket of water, enclosed by the thick ice ceiling above, a wedged ice block below and ice walls on both sides; faint light inside the pocket.',
 'side view, wide', 'dim blue light, white ice', 'the vessel boxed in at the centre', 'ice', 'people, labels, text', motiv='Eingesperrt im Eis (Auflösung L2).', quelle=Q)
Q = 'Bd. 2, Kap. 16'
sz('k12_03_zwei-arten-zu-sterben', ['nemo', 'ned', 'arronax', 'conseil'],
 f'{SALON}; the captain stands with crossed arms and speaks calmly, like a teacher; the tall harpooner has just struck the table with his fist; the professor and the servant listen gravely.',
 'medium-wide shot at eye level', 'cold electric light, the window dark', 'the calm captain against the angry harpooner', 'salon wall', f'{FUSS}, {NOWAFFE}, {LEID}, text', quelle=Q)
lo('k12_03b_die-grube', [taucher(12, 'they hold pick-axes and work on an ice floor; one of them is noticeably taller than the others')],
 'under water on a bench of ice: divers hack at the ice floor beside the dark hull of a submarine; cut-away blocks of ice float upward towards the ice ceiling; the water is lit by the vessel\'s windows.',
 'wide shot', 'bluish light from the vessel, white ice', 'the working divers in the centre, blocks rising', 'ice', f'{FUSS}, lanterns, text', motiv='Die Grube im Eis (Auflösung L3).', quelle=Q)
sz('k12_04_siedendes-wasser', ['nemo', 'arronax', 'crew'],
 'in the galley of the submarine: large copper distilling apparatuses with coiled pipes steam and glow; the captain and the professor stand before them; a sailor opens a valve.',
 'medium shot', 'warm glow from the apparatus, steam', 'the coiled copper pipes in the centre', 'iron wall', f'{FUSS}, fire, readable dials, text', quelle=Q)
lo('k12_04b_dampf-im-eis', [],
 'under water in an ice pocket: hot water jets stream from openings in the dark hull of a submarine, with shimmering streaks and bubbles; the ice walls around glisten wet and smooth.',
 'medium-wide shot', 'blue light, shimmering heat streaks', 'the jets from the hull into the ice pocket', 'ice', 'people, steam above water, text', motiv='Warmes Wasser gegen das Gefrieren (Auflösung L4).', quelle=Q)
td = taucher(2, 'one of them hands over the air tank knapsack he carries to the other')
sz('k12_05_ein-apparat-fuer-zwei', [td, 'nemo'],
 'in the narrow iron dressing chamber of the submarine: one diver, helmet off and visibly exhausted but upright, helps a comrade into the air tank knapsack; the captain, in a diving suit without helmet, helps fasten the straps.',
 'medium shot', 'dim lamplight', 'the knapsack passing from hand to hand', 'iron wall', f'{FUSS}, {LEID}, text', quelle=Q)
lo('k12_05b_conseil-wacht', ['conseil', 'arronax'],
 'in a dim cabin: the professor lies resting on his bed; the servant sits beside him and holds his hand, faithful and calm.',
 'medium shot at eye level', 'dim lamplight', 'the two hands in the centre', 'cabin wall', f'{FUSS}, {LEID}, text', motiv='Conseil wacht (Auflösung L5).', quelle=Q)
sz('k12_06_durchbruch', [],
 'under water, seen from below at an angle: the long dark submarine with its bow raised rams like a battering ram against the underside of a thick ice field; cracks run through the ice in all directions; light shines through the cracks from above.',
 'low angle wide shot', 'blue darkness below, white light through cracks', 'the bow hitting the ice in the upper centre', 'dark water', 'people, explosions, text', quelle=Q)
lo('k12_06b_die-reine-luft', ['ned', 'conseil', 'arronax'],
 f'the open hatch of the submarine on top of broken ice; the tall harpooner and the servant support the professor, who breathes in the cold air with closed eyes and relief; around them broken ice floes, a bright pale sky.',
 'medium shot from the side', 'bright cold daylight', 'the three men at the open hatch', 'sky or ice', f'{FUSS}, {NOWAFFE}, {LEID}, text', motiv='Die reine Luft (Auflösung L6).', quelle=Q)
ausgabe(12, 'Gefangen im Eis', 'Bd. 2, Kap. 15–16',
 ['Keine Leidensbilder: keine erstickenden Gesichter, keine Bewusstlosen.', 'Taucherbilder zeigen Arbeit und Zusammenhalt.'], SZ, LO,
 ['Küche und Destillierapparate sind im Buch nur genannt; Form †.', 'k12_05 zeigt die Ablösung vereinfacht.'])
