# Erzeugt die Bild-Prompts Kapitel 10 (Szenen + Lösungsbilder). Aufruf: python3 tools/erzeugen/bildprompts_k10.py > ziel.md
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import prompts
from prompts import prompt
from figuren import FUSS, NOWAFFE, HUELLE, SALON, taucher, ausgabe
SZ, LO = [], []
def sz(*a, **k): SZ.append(prompt(*a, **k))
def lo(*a, **k): LO.append(prompt(*a, **k))
# Nachtwanderung: Nemo und Arronax ohne Lampen, mit eisenbeschlagenen Stöcken.
NACHT = taucher(2, 'one of them is taller and walks ahead; each holds a long iron-tipped walking staff; this time they carry no lanterns at all')
prompts.FIG[NACHT] = prompts.FIG[NACHT].replace('a small lantern with a glowing glass coil on the belt; ', '').replace(', empty hands', '')
Q = 'Bd. 2, Kap. 9'
sz('k10_01_kein-land-in-sicht', ['ned', 'lieutenant'],
 f'on the platform of the submarine under a grey, overcast sky, the sea getting rough; {HUELLE}. The tall harpooner stares angrily into the misty horizon where only a few distant sails show; behind him the lieutenant holds a sextant to his eye to measure the height of the sun breaking through the clouds for a moment.',
 'medium shot at eye level', 'grey overcast light, one brief ray of sun', 'the harpooner in the foreground, the lieutenant behind', 'sea or sky', f'{FUSS}, {NOWAFFE}, land, text', quelle=Q)
lo('k10_01b_die-karte', [],
 'still life on a table in a dim salon: a large old sea chart of the Atlantic Ocean with faint coastlines at the edges, a small pencil cross marked in the middle of the open sea, a pencil and a pair of dividers beside it.',
 'close-up from above', 'warm lamplight', 'the pencil cross in the centre of empty sea', 'chart paper', 'people, readable text, readable numbers', motiv='Die Lage auf der Karte (Auflösung L1).', quelle=Q)
sz('k10_02_der-rote-schein', [NACHT],
 'deep night on the floor of the Atlantic Ocean, three hundred metres down: two divers walk side by side over dark muddy ground strewn with flat stones and algae, leaning on their staffs; far ahead a reddish point of light glows faintly on the horizon; far behind, tiny, the pale light of the submarine.',
 'wide shot from low behind the two divers', 'almost dark, faint reddish glow ahead', 'the two silhouettes leading the eye to the red point', 'black water', f'{FUSS}, lamps, lanterns, torches, fish, text', quelle=Q)
lo('k10_02b_regen-ueber-dem-meer', [NACHT],
 'view upward from under the sea at night: the surface far above is dimpled by countless raindrops, a faint shimmer; below, small and dark, two divers with staffs walk on; phosphorescent jellyfish glow faintly near the stony ground.',
 'low angle looking up', 'very dim, faint shimmer at the surface', 'the rain-pocked surface in the upper half, the divers below', 'dark water', f'{FUSS}, lamps, text', motiv='Regen auf dem Meer, darunter die Wanderer (Auflösung L2).', quelle=Q)
sz('k10_03_der-versteinerte-wald', [NACHT],
 'two divers climb a steep mountainside under the sea through a forest of dead, leafless trees turned to stone, with giant stone pines towering here and there; the branches stand out like paper cut-outs against the water above; the lower forest is dark and wild, the upper part tinted red by a glow from beyond the summit; one diver balances on a fallen trunk bridging a chasm.',
 'wide shot from slightly below', 'dark below, reddish glow above', 'the fallen trunk across the chasm in the centre', 'dark rock', f'{FUSS}, lamps, green leaves, text', quelle=Q)
lo('k10_03b_die-augen-im-fels', [],
 'deep underwater darkness: a rock wall full of crevices and holes; in them, thousands of glowing points, the eyes of giant crustaceans; huge lobsters only hinted at, upright like halberdiers, crab claws barely visible in the shadows; small fish flee like birds.',
 'medium shot', 'almost dark, glowing eye points', 'the eyes scattered over the rock wall', 'black rock', 'people, attack, blood, text', motiv='Augen in den Felslöchern (Auflösung L3).', quelle=Q)
sz('k10_04_atlantis', [NACHT],
 'on a mountain summit under the sea at night: the taller diver writes with a piece of white chalky stone the single word ATLANTIS in capital letters on a black basalt rock; the other diver stands beside him in amazement; behind and below, a submarine volcano crater throws glowing red lava streams (no flames) that light the scene like a giant torch.',
 'medium shot at eye level', 'strong red lava glow from below', 'the word on the basalt rock in the centre', 'dark water', f'{FUSS}, lamps, flames, any other text', quelle=Q)
lo('k10_04b_die-versunkene-stadt', [],
 'panorama of a sunken ancient city on the floor of the Atlantic in the red glow of a lava stream: collapsed roofs, ruined temples, fallen columns, a huge aqueduct in the distance, an acropolis on a hill like a Parthenon, the remains of a harbour quay, long rows of ruined walls and deserted streets; everything overgrown with seaweed like ivy.',
 'very wide shot from a height', 'red lava glow, deep shadows', 'the acropolis in the middle, aqueduct and quay at the sides', 'dark water', 'people, statues with faces, text', motiv='Die versunkene Stadt (Auflösung L4).', quelle=Q)
sz('k10_05_platons-bericht', [NACHT],
 'on the summit of the sunken mountain: the taller diver leans motionless against a moss-covered ancient column, lost in silent dreaming; the other diver sits on a stone beside him looking down over the ruined plain; a pale moonbeam falls through the water from above onto the sunken continent.',
 'medium shot at eye level', 'pale silver moonlight mixed with faint red glow', 'the column and the leaning figure, moonbeam diagonal', 'dark water', f'{FUSS}, lamps, text', quelle=Q)
lo('k10_05b_die-gipfel-der-atlantis', [],
 'dawn over the calm Atlantic Ocean: on the horizon several distant mountainous islands rise from the sea; first red light of morning on the water.',
 'wide shot from sea level', 'first rosy dawn light', 'the island peaks on the horizon line', 'sea or sky', 'people, ships, text, maps', motiv='Die Gipfel der Atlantis ragen noch aus dem Meer (Auflösung L5).', quelle=Q)
Q = 'Bd. 2, Kap. 10'
sz('k10_06_ueber-der-atlantis', ['conseil'],
 f'{SALON}; the servant stands at the large open window, absorbed, notebook in hand; outside, lit by the electric light, the submarine skims only ten metres above fantastic rocks, petrified trees and lava blocks covered with anemones, with large fish swimming past.',
 'medium-wide shot from inside the salon', 'electric light outside, warm lamplight inside', 'the servant\'s silhouette against the window', 'salon wall or water', f'{FUSS}, text', quelle=Q)
lo('k10_06b_die-schwertfische', [],
 'a troop of large swordfish swimming together through blue water, long sword-like upper jaws, yellowish sickle-shaped fins.',
 'wide shot underwater', 'clear blue light', 'the troop diagonally across the frame', 'water', f'{NOWAFFE}, people, text', motiv='Ein Trupp Schwertfische (Auflösung L6).', quelle=Q)
sz('k10_07_unter-der-erde', ['nemo', 'arronax'],
 f'inside a gigantic cave in an extinct volcano: the submarine lies motionless on a black, mirror-smooth lake beside a steep rock bank like a quay; {HUELLE}; its searchlight blazes; high above, a round opening of the crater lets in faint daylight; the captain and the professor stand on the platform, the professor looks around in amazement.',
 'wide shot from slightly above', 'harsh electric searchlight, deep shadows, faint daylight above', 'the vessel in the lower third, the crater opening at the top', 'dark rock', f'{FUSS}, {NOWAFFE}, text', quelle=Q)
lo('k10_07b_der-kohlenschacht', [taucher(3, 'they work with pick and shovel')],
 'underwater mine: in a dark gallery under the sea, divers dig coal from a black seam of petrified trees, a small heap of coal at their feet; the light of their lanterns.',
 'medium shot', 'dim lantern light, black coal shining', 'the divers and the coal seam', 'dark rock', f'{FUSS}, explosions, text', motiv='Nemos Kohlenminen (Auflösung L7).', quelle=Q)
sz('k10_08_der-bienenstock', ['ned', 'conseil', 'arronax'],
 'on a rocky ledge inside the vast volcanic cave: a hollow tree grows from the rock wall; the tall harpooner holds a small smoking heap of dry leaves near the hole; bees swarm out; the servant and the professor watch from a step behind; far below the dark lake with the lit submarine.',
 'medium shot at eye level', 'mixed searchlight from below and dim daylight from above', 'the harpooner and the smoking hole in the centre', 'rock wall', f'{FUSS}, {NOWAFFE}, text', quelle=Q)
lo('k10_08b_die-flut', ['conseil', 'arronax', 'ned'],
 'inside a small grotto with walls glazed smooth by fire and glittering with mica dust: seawater rushes in like a mountain torrent; the three men scramble up to the highest point, the servant shouting a warning.',
 'medium-wide shot', 'glittering light on the walls', 'the rushing water below, the men above', 'grotto wall', f'{FUSS}, {NOWAFFE}, text', motiv='Die Flut in der Grotte (Auflösung L8).', quelle=Q)
# k10_04 zeigt das Wort ATLANTIS: Textverbot aus der Standardliste nehmen.
SZ[3] = SZ[3].replace('Avoid: text, letters, numbers,', 'Avoid: numbers,').replace(', any other text.', ', any other text or letters.')
ausgabe(10, 'Atlantis und die Kohlenminen', 'Bd. 2, Kap. 9–10',
 ['Nachtwanderung: Nemo und Arronax im Taucheranzug ohne Lampe, mit Stock.', 'Riesenkrebse nur als leuchtende Augen; keine Jagd, kein Angriff.', 'Einziger Bildtext: ATLANTIS in k10_04.'], SZ, LO,
 ['Nemos Taucheranzug ist von Arronax’ nicht unterscheidbar; „der Größere“ nach Kap. 9 („seine hohe Gestalt“).', 'Die Inselgipfel in k10_05b sind nicht benannt.'])
