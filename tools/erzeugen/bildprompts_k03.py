# Erzeugt die Bild-Prompts Kapitel 3 (Szenen + Lösungsbilder) als Markdown. Aufruf: python3 tools/erzeugen/bildprompts_k03.py > ziel.md
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from prompts import prompt
FUSS = 'feet and shoes, bare feet'  # Schuhwerk der Gäste ab Kap. 11 unbekannt: Füße nicht im Bild
INNEN = 'windows, portholes, sea view'
SZ, LO = [], []
SZ.append(prompt('k03_01_zwoelftausend-baende', ['nemo', 'arronax'],
 'a library inside a submarine, as large as a salon. Tall bookcases of black rosewood inlaid with copper run around all walls, filled with thousands of uniformly bound books; below them wide divans upholstered in dark brown leather; light movable reading desks; a large central table covered with brochures and a few old journals. Electric light falls from four polished hemispheres half set into the ceiling. The captain stands calmly with one hand open towards the shelves; the professor, seen from the side, looks up at the books in sheer admiration.',
 'medium-wide shot at eye level, the figures shown from the knees up', 'soft, even white electric light from the ceiling, warm reflections on the copper inlays',
 'both men in the middle ground, the towering bookcases framing them left and right', 'bookcases, ceiling or table', f'{FUSS}, {INNEN}, readable book titles, cigar, weapons, frock coat',
 quelle='Bd. 1, Kap. 11'))
LO.append(prompt('k03_01b_seegras-zigarre', ['arronax', 'nemo'],
 'the same library with black rosewood bookcases and brown leather divans. The professor sits on a divan and lights a slim cigar that looks as if rolled from golden leaves at a small brazier on an elegant bronze stand; a thin wisp of smoke rises; his face shows pleased surprise. The captain stands beside him, watching calmly.',
 'medium shot, the professor from the waist up in the foreground', 'warm glow of the small brazier mixing with the white electric light',
 'the cigar and brazier as the main subject in the lower half, bookcases behind', 'bookcases or divan', f'{FUSS}, {INNEN}, cigarette, pipe, modern lighter, matches box with print, readable book titles',
 motiv='Arronax zündet die Zigarre aus Goldblättern am Kohlenbecken an (Auflösung L1).', quelle='Bd. 1, Kap. 11'))
SZ.append(prompt('k03_02_das-museum', ['nemo', 'arronax'],
 'a very large, brightly lit salon inside a submarine, a rectangle with truncated corners, 10 m long, 6 m wide, 5 m high, under an illuminated ceiling decorated with light arabesques. On the back wall several large paintings in identical gilt frames hang side by side; below them an organ-piano with sheet music lying on it. In two corners marble and bronze statues after antique models. In the middle a fountain whose basin is one single enormous seashell with a finely scalloped rim. Around the fountain three low glass display cases with copper fittings hold shells, corals and other marine treasures, neatly arranged; in two smaller side cases strings of pearls glow, pink, green, yellow, black and blue. The captain and the professor stand to one side, small in the room, the professor gazing in wonder.',
 'wide shot from slightly above, the whole room visible', 'bright, mild light from the glowing ceiling, pearls and shells catching the light',
 'paintings in the upper third, fountain with shell basin in the center, the three glass cases in the lower third, statues at the left and right edges; all objects clearly separated with space between them', 'ceiling, carpet or wall',
 f'{FUSS}, {INNEN}, panoplies, weapons, armor, crowded shelves, readable sheet music, labels with text', quelle='Bd. 1, Kap. 11 · Suchbild: Muschelbecken, 3 Glaskästen, 2 Perlenschnüre gut getrennt von Gemälden, Statuen, Orgel'))
LO.append(prompt('k03_02b_nemos-zimmer', ['nemo', 'arronax'],
 "the captain's own cabin inside a submarine: severe, almost monastic, in half-darkness: an iron bed, a plain work table, a chair, a few toilet articles, nothing for comfort. On the wall above the table hang brass instruments with round dials. The captain gestures towards the chair; the professor is about to sit down.",
 'medium shot at eye level', 'dim half-light, one soft electric lamp, the brass dials gleaming faintly', 'both men by the table, the instruments on the wall behind them', 'iron wall or floor',
 f'{FUSS}, {INNEN}, luxury furniture, paintings, carpets, readable dial numbers', motiv='Nemos karges Zimmer, „nur das streng Notwendige“ (Auflösung L2).', quelle='Bd. 1, Kap. 11'))
SZ.append(prompt('k03_03_alles-durch-elektrizitaet', ['nemo', 'arronax'],
 "the captain's austere cabin. A whole wall is covered with navigation instruments: thermometer, barometer, hygrometer, storm glass, compass, sextant, chronometer, telescopes, and a large manometer dial with a single moving pointer. The captain points at the manometer while explaining; the professor listens with great interest.",
 'medium shot, the instrument wall filling the background', 'clear electric light, polished brass and glass gleaming',
 'the wall of instruments as the main subject, the two men in the lower half', 'iron wall or floor', f'{FUSS}, {INNEN}, readable numbers or scales, sparks, lightning bolts, modern electronics',
 quelle='Bd. 1, Kap. 12'))
LO.append(prompt('k03_03b_elektrische-uhr', [],
 "close view of two large instrument dials mounted side by side on a submarine's wall: an electric clock whose face is divided into twenty-four hours, and a speed indicator with a pointer, connected by a thin wire. Polished brass rims, glass covers.",
 'close-up straight on', 'steady, even electric light', 'the two round dials fill the frame', 'brass panel or iron wall',
 'readable numbers, digits, roman numerals, words on the dials, people, hands', motiv='24-Stunden-Uhr und Log-Zifferblatt (Auflösung L3). Ziffern sollen unlesbar bleiben.', quelle='Bd. 1, Kap. 12'))
SZ.append(prompt('k03_04_rundgang', ['nemo', 'arronax'],
 'a narrow vertical shaft amidships inside a submarine, between two watertight iron bulkheads with heavy hermetic doors. An iron ladder fixed to the wall leads up to a round opening in the ceiling (the way to the small boat). The captain stands at the foot of the ladder, one hand on a rung, looking up; the professor stands behind him in the corridor, looking up as well.',
 'from a low angle at the foot of the ladder, looking up', 'cool electric light from the corridor, the shaft darker towards the top',
 'the ladder as a strong vertical line in the center, the two men at the bottom', 'iron wall or ceiling', f'{FUSS}, {INNEN}, water inside, crew members, weapons',
 quelle='Bd. 1, Kap. 12'))
LO.append(prompt('k03_04b_maschinenzimmer', ['nemo', 'arronax'],
 'a long, brightly lit engine room inside a submarine, 20 m long. In the front part a few large, strong electric batteries in tall cells; at the back huge electromagnets acting on a system of levers and gear wheels that turn the thick propeller shaft running aft. The captain explains; the professor looks at the machinery, astonished.',
 'wide shot along the length of the room', 'clear white electric light, steel and copper reflections', 'the machinery receding in perspective, the two small figures in the foreground', 'machinery, iron wall or floor',
 f'{FUSS}, {INNEN}, steam, fire, coal, furnaces, smoke, sparks, lightning, modern electronics', motiv='Maschinenzimmer mit Bunsen-Elementen, Elektromagneten und Schraubenwelle (Auflösung L4).', quelle='Bd. 1, Kap. 12'))
SZ.append(prompt('k03_05_wie-der-nautilus-taucht', ['nemo', 'arronax'],
 'the great salon of the submarine. The captain and the professor sit on a divan, each with a cigar; on a low table before them lie large sheets with technical drawings of a long cigar-shaped vessel with pointed ends: plan, cross-section and elevation. The captain explains with one finger on the drawing; the professor follows attentively.',
 'medium shot from slightly above the table', 'bright, mild light from the illuminated ceiling', 'the technical drawings in the foreground, the two men behind them', 'carpet, divan or wall',
 f'{FUSS}, {INNEN}, readable labels, numbers, measurements on the drawings', quelle='Bd. 1, Kap. 13'))
LO.append(prompt('k03_05b_steuergehaeuse', [],
 'under water at night: a long, dark, cigar-shaped submarine with blackish plates overlapping like roof tiles glides through the deep. On its back a low housing with sloping walls and thick lens-shaped windows, behind which a helmsman is dimly visible; from a second housing a powerful electric searchlight casts a broad beam of light far ahead into the water, lighting up the sea for half a mile.',
 'wide side view, slightly from below', 'deep blue darkness, one strong white beam of electric light', 'the vessel diagonally across the lower half, the light beam towards the upper corner', 'dark sea water',
 'masts, sails, funnels, smoke, portholes along the hull, modern submarine, conning tower with periscope, fish, sea monsters', motiv='Gehäuse mit Linsengläsern und Reflektor erklären das Leuchten des „Narwals“ (Auflösung L5).', quelle='Bd. 1, Kap. 13', refs_extra=['ref_nautilus (nur Form)']))
SZ.append(prompt('k03_06_kapitaen-erbauer-ingenieur', ['nemo'],
 'in the salon the captain stands upright and speaks with quiet pride. Behind him, as a faint, dreamlike, monochrome memory image blended into the background, a lonely rocky islet in the wide ocean with simple open workshops where workmen assemble the steel hull of a long cigar-shaped vessel.',
 'medium shot, the captain from the waist up in the foreground', 'warm interior light in front, pale grey-blue for the memory image behind', 'the captain on the left half, the memory image of the island workshop on the right half', 'wall or sea in the memory image',
 f'{INNEN}, fire, explosions, factories with chimneys, flags, readable signs, company names', quelle='Bd. 1, Kap. 13'))
LO.append(prompt('k03_06b_unendlich-reich', ['arronax', 'nemo'],
 'in the salon with paintings and glass cases, the professor stares fixedly at the captain, unsure whether he is being mocked. The captain stands calmly, arms crossed, with a hint of a cool smile.',
 'medium close shot of both men, the professor in three-quarter view in the foreground', 'bright, mild ceiling light', 'the two faces as the main subject', 'wall, paintings or glass cases',
 f'{FUSS}, {INNEN}, gold coins, money, jewels piled up, readable text', motiv='„Unendlich reich“ – Arronax blickt Nemo starr an (Auflösung L6).', quelle='Bd. 1, Kap. 13'))
SZ.append(prompt('k03_07_der-schwarze-strom', ['nemo', 'arronax'],
 'noon on the calm open Pacific, clear sky, light east wind, nothing in sight, no ship, no island. On the low platform of the submarine, only 80 cm above the water, the captain takes the height of the sun with a brass sextant, perfectly motionless; the professor stands a step behind him. The long cigar-shaped hull with blackish iron plates overlapping like roof tiles stretches fore and aft; in the middle a slight bulge of the half-recessed small boat; fore and aft two low housings with sloping walls and thick lens-shaped glass, faded red; a low railing.',
 'medium-wide shot from the platform, slightly from the side', 'bright midday sun, glittering sea, slightly yellowish water', 'the captain with the sextant as the main silhouette against the sky', 'sky or sea',
 f'{FUSS}, masts, sails, funnels, smoke, flags, land, other ships, modern submarine, conning tower, periscope', quelle='Bd. 1, Kap. 14', refs_extra=['ref_nautilus']))
LO.append(prompt('k03_07b_seekarte', ['arronax'],
 'alone in the great salon, the professor stands at a large table on which a big sea chart of the North Pacific is spread; with one finger he marks a point and follows a broad current drawn on the chart in dark indigo, curving north-east. Paintings and glass cases in the background, softly lit.',
 'medium shot from slightly above the table', 'warm, quiet light from the ceiling, the chart well lit', 'the chart and the hand as main subject, the professor bending over it', 'chart, table or wall',
 f'{FUSS}, {INNEN}, readable place names, letters on the map, compass rose with letters, other people', motiv='Arronax verfolgt den Kuro-Scivo auf der Karte, in Gedanken bei Nemo (Auflösung L7).', quelle='Bd. 1, Kap. 14'))
SZ.append(prompt('k03_08_vor-den-fenstern', ['ned', 'arronax', 'conseil'],
 'the great salon of the submarine is completely dark. On one side a wall panel has slid open and reveals a large oblong window of thick glass in a strong copper frame; behind it the sea glows, brightly lit by electric light from outside, clear blue liquid light fading into the depths. The three men stand close to the glass, seen from behind and in half profile as dark silhouettes against the glowing water: the tall harpooner, the slim professor, the sturdy servant.',
 'from inside the dark salon towards the window', 'the only light comes from the glowing sea outside, strong backlight on the figures', 'the bright window in the upper two thirds, the three silhouettes in front', 'dark salon or glowing sea',
 f'{FUSS}, fish, sea creatures, divers, cracks in the glass, portholes, round windows', quelle='Bd. 1, Kap. 14'))
LO.append(prompt('k03_08b_hornfische', [],
 'seen through a large oblong window of thick glass with a copper frame, out into the electrically lit sea: a shoal of boxfish-like horned fish with flat bodies, a spine on the back and four rows of bristling spines on each side of the tail, grey above, white below with golden spots; among them rays, one of them yellowish above and delicate pink beneath, with three spines behind the eye.',
 'straight through the window', 'bright, clear electric light in the water, the salon frame dark', 'the fish in the glowing water, the copper window frame along the edges', 'copper frame or blue water',
 'people, divers, hooks, nets, harpoons, sharks attacking, readable labels, aquarium decoration', motiv='Ned erkennt den chinesischen Hornfisch, dazu ein chinesischer Rochen (Auflösung L8).', quelle='Bd. 1, Kap. 14'))
print('''# Geschichten-Spiel – Bild-Prompts Kapitel 3 „Das Wunderschiff“ (Szenen + Lösungsbilder)
Stand: 13.12.2026 (Entwurf) · Gehört zu: bildstil-v0.2.md, drehbuch-kapitel-3.md · Quelle: Bd. 1, Kap. 11–14 (Hartleben) · erzeugt mit tools/erzeugen/bildprompts_k03.py

## 0. Festlegungen
- Szenenbild `k03_NN_name` erscheint mit der Szene, Lösungsbild `k03_NNb_name` nach dem gelösten Rätsel. Ablage: Originale nach `C:\\Claude\\spiel\\Bilder`; Claude wandelt sie in .webp unter `bilder/kap03/`.
- Stil, Negativblock und Figuren nach bildstil-v0.2; alle Bilder randlos 9:16; Englisch.
- Kostüm: Arronax, Conseil und Ned in Meerkleidung aus Muschelseide (Purpur). Das Buch nennt ab Kap. 11 kein Schuhwerk; die Prompts zeigen die Füße nicht (†).
- Nemo ohne Mütze in Innenräumen, auf der Plattform ebenso (Buch Kap. 14 nennt keine Mütze; †).
- Rumpf ab Kap. 14 dachziegelartig, Gehäuse verblichenes Rot (bildstil-v0.2, Nautilus-Block).
- Wichtig für das Suchbild k03_02: Muschelbecken, drei Glaskästen und zwei Perlenschnüre sollen gut getrennt von Gemälden, Statuen und Orgel liegen. Nach dem Bild trägt Claude die Tippflächen neu ein.

## 1. Szenenbilder Kapitel 3 (ersetzen die Platzhalter)
''')
print('\n'.join(SZ))
print('## 2. Lösungsbilder Kapitel 3\n')
print('\n'.join(LO))
print('''## 3. Reihenfolge
Zuerst k03_01–k03_08 (Platzhalter im Spiel), zuerst k03_02 (Suchbild). Danach die 8 Lösungsbilder.

## 4. Befunde
1. k03_06: Die Werkstatt auf der Insel ist nur Nemos Erzählung; als Erinnerungsbild im Hintergrund (†).
2. k03_05b zeigt die Außenansicht, die Nemo nur beschreibt (†).
3. Panoplien (Waffengehänge) im Salon bewusst weggelassen (Gewaltfreiheit).
''')
