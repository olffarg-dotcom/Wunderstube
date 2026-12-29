# Bild-Prompts für „Der Seewolf“. Aufruf (nach seewolf.py):
# python3 tools/erzeugen/bildprompts_seewolf.py > /mnt/project-files/buecher/seewolf/texte/bildprompts-seewolf.md
from bildpaket import drucken, stil
STIL = stil('cold sea green, slate blue, pale fog grey, warm lantern amber; on the island moss green and dark basalt', 'Adventurous, tense but never cruel mood, great sea and sky.')
ZEIT = 'Period: about 1893, North Pacific sealing schooner (canvas sails, wooden deck, oil lamps, oilskins).'
FIG = {
 'humphrey': "Humphrey van Weyden, a man of about thirty-five of medium height, slender, sensitive intelligent face, brown hair, clean-shaven, dark blue seaman's jacket, simple trousers and seaboots",
 'larsen': "Wolf Larsen, a ship's captain of about thirty, not very tall but massively broad-shouldered and deep-chested, strikingly handsome strong square face, clean-shaven, large grey wide-set eyes under heavy brows, sunburnt skin, short brown hair, dark captain's jacket, no cigar",
 'maud': "Maud Brewster, a slender, delicate young woman of about twenty-seven with an oval face, large brown eyes and light brown hair pinned up loosely, long plain warm coat over a dark dress",
 'mugridge': "Thomas Mugridge, the ship's cook, a small thin man of about forty with a sly narrow face and a greasy smile, dirty white apron, rolled-up shirt sleeves",
 'johnson': "Johnson, a tall, heavy-boned blond Scandinavian sailor of about thirty with a serious honest face, blue eyes, rough knitted sweater",
 'leach': "George Leach, a strong, stocky youth of eighteen with a defiant face and tousled dark hair, striped sailor's shirt",
 'louis': "Louis, a round, jolly, fat sailor of about fifty with a friendly face and grey stubble, woollen cap",
 'johansen': "Johansen, a heavily built Scandinavian sailor of thirty-eight with blond hair and a broad weathered face, dark jacket",
 'harrison': "Harrison, a clumsy, good-natured farm boy of about twenty with straw-coloured hair and freckles, too large sailor's clothes",
 'oofty': "Oofty-Oofty, a slender, graceful, athletic Pacific Islander seaman of about twenty-five with brown skin, black hair and a calm friendly face, simple sailor's clothes, shown with dignity",
}
DING = {
 'ghost': "the schooner Ghost: a sleek, low, fast two-masted wooden sailing schooner of about 1890 with a dark hull, white sails, three triangular headsails and small open hunting boats on deck",
 'macedonia': "the steamship Macedonia: a large black sealing steamer of about 1890 with one very tall black funnel, two bare masts and many small boats along its sides",
 'boot': "the small open boat: a slender wooden sealing boat, pointed at both ends, about seven metres long, with one short mast, a small spritsail and oars",
}
REF_TEXT = {
 'humphrey': 'Buch: 35 Jahre, Mittelgröße, ungeübte Muskeln. Haarfarbe und Kleidung †. In den ersten Kapiteln andere Kleidung (siehe Bilder).',
 'larsen': 'Buch: knapp 1,80 m, sehr breite Schultern, bartlos, schön, große graue Augen. Haarfarbe und Alter †. Kein Wolfsgesicht.',
 'maud': 'Buch: zart, ovales Gesicht, große braune Augen, hellbraunes Haar, langer Mantel. Alter und Kleid †.',
 'mugridge': 'Buch: Londoner Schiffskoch, unterwürfiges Lächeln, schmutzige Schürze. Alter †.', 'johnson': 'Buch: groß, schwer, Skandinavier, ernst. Haarfarbe †.', 'leach': 'Buch: mindestens achtzehn, untersetzt, kräftig. Haarfarbe †.',
 'louis': 'Buch: dick, fröhlich, freundlich. Alter †.', 'johansen': 'Buch: 38 Jahre, Schwede. Aussehen †.', 'harrison': 'Buch: ungeschickter Bauernbursche. Aussehen †.', 'oofty': 'Buch: Südseeinsulaner, sehr schön und geschmeidig, ausgezeichneter Seemann. Mit Würde zeigen.',
 'ghost': 'Buch: Schoner von achtzig Tonnen, früher eine Jacht, sehr schnell. Rumpffarbe †.', 'macedonia': 'Buch: großer schwarzer Dampfer mit vielen Booten. Schornstein †.', 'boot': 'Buch: Robbenfängerboot mit Spriet-Segel und Mast. Farbe †.',
}
NAMEN = [('humphrey', r'\bHumphreys?\b'), ('larsen', r'\bWolf Larsens?\b'), ('maud', r'\bMaud\b'), ('mugridge', r'\bMugridge\b|\bder (?:grinsende |nasse )?Koch\b'), ('johnson', r'\bJohnson\b'), ('leach', r'\bLeach\b'),
         ('louis', r'\bLouis\b'), ('johansen', r'\bJohansen\b'), ('harrison', r'\bHarrison\b'), ('oofty', r'Oofty'), ('ghost', r'\bGhost\b'), ('macedonia', r'\bMacedonia\b'), ('boot', r'offene Boot|(?:kleine[ns]?|winziges) (?:Segelb|B)oot')]
FIGUREN = {'07_02': ['humphrey', 'larsen', 'maud', 'ghost'], '04_02b': ['macedonia'], '05_05': ['boot', 'ghost'], '05_05b': ['harrison', 'boot'], '06_02': ['humphrey', 'ghost'], '07_01b': ['ghost'], '08_01': ['humphrey', 'larsen', 'maud', 'macedonia'], '08_05b': ['humphrey', 'maud', 'boot', 'ghost'],
 '02_02': ['humphrey', 'larsen', 'ghost'], '07_05b': ['mugridge', 'humphrey', 'maud'], '09_01b': ['humphrey', 'maud', 'boot'], '09_02b': ['humphrey', 'maud', 'boot'], '09_03': ['humphrey', 'maud', 'boot'], '09_03b': ['humphrey', 'maud', 'boot'], '10_01': ['humphrey', 'maud', 'boot'],
 '10_02b': ['humphrey', 'maud'], '11_03b': ['humphrey', 'maud', 'boot'], '08_04b': ['humphrey', 'larsen', 'maud', 'macedonia']}
SONDER = {
 '01_01': 'The other man is a stout, red-faced passenger with a cap; only faint shapes in the fog.', '01_01b': 'The other man is a stout, red-faced passenger with a cap.', '01_02': 'Nobody is hurt.', '01_02b': 'He is cold but alive and looks up.', '01_03': 'No cigar visible.',
 '01_05': 'Humphrey is small in the foreground, seen from behind.', '02_01': 'No smoking.', '02_02': 'The small white pilot schooner is clearly smaller than the Ghost.', '02_05': 'The books have no readable titles; the loose sheet shows only triangles and circles.', '03_01': 'We are standing on the deck of the Ghost.',
 '03_02': 'Extreme height; the boy holds on safely with both arms.', '03_04': 'Coins and banknotes only as simple shapes without writing.', '03_05': 'Nobody is threatened; both men are seated and stare at each other.', '04_01': 'The big round dial on transparent paper has only fine marks, no numbers.', '04_03': 'Nobody is hurt in this picture.',
 '04_03b': 'A clean white bandage, no blood.', '04_04': 'Clean white bandage, no blood.', '05_01': 'Harrison alone holds the wheel with both hands; Johansen stands beside him and does not touch the wheel. The compass stands in a small wooden binnacle with a faint lamp on the low cabin roof right in front of the wheel. No other lantern. Exactly three people.', '05_02': 'No wound visible.', '05_03': 'The lamp in the hand of Humphrey gives the only light, no second lamp. Johnson lies still under a blanket with closed eyes in the lower bunk. Leach lies in the bunk directly above him, only his raised head and one hand are visible over the edge of the bunk; Wolf Larsen does not notice him. Exactly four people.', '05_03b': 'No fight in close-up, no wounds, only silhouettes of the men.', '05_04': 'Clean white bandage, no blood.', '05_05b': 'A second sailor sits beside him. Nobody is hurt.',
 '06_04': 'The drifting boat is empty; no people in the water.', '07_02': 'The young woman in the boat is Maud Brewster exactly as in her reference image, but with a rain hat over her light brown hair, the long blue-grey coat, a sunburnt face and a faint smile. She is a grown woman of twenty-seven with adult face and adult body proportions, almost as tall as the sailors: standing next to the sailor who lifts her she would reach to his eyes. She must never look like a child or a girl. Her rain hat and her long coat are clearly visible and not covered. Exactly four sailors and one woman are in the boat; all four sailors wear dark knitted caps without a brim, only the woman wears a hat with a brim. On board only Wolf Larsen and Humphrey at the rail. Humphrey stands upright with his arms hanging down and does not help.', '07_03': 'The tiny boat is far away.', '07_03b': 'Nothing drifts in the water.', '07_05': 'The fin is far away, nobody is visible in the water.', '07_05b': 'Clean white bandage, no blood.',
 '08_02': 'The hunter is a giant with a golden beard.', '08_03': 'The cannon has only a small white cloud of smoke; nobody is hit.', '08_04b': 'Three dark figures seen from behind. The passing ship is only a blurred dark steamship with a tall funnel, no sails.', '08_05': 'Exactly two people.', '09_02': 'The sea anchor is a tied bundle of canvas and poles on a rope.', '09_04': 'No gun visible.', '10_01': 'The seals rest peacefully.',
 '10_02': 'No animals.', '10_04': 'The Ghost has no masts at all here; broken rigging hangs over the side.', '10_04b': 'The rifle points to the floor. The deck has no masts.', '10_05': "Wolf Larsen's eyes are open but unseeing; he does not look at Humphrey.", '10_05b': 'The hut is built of field stones with a low roof of oars and moss.', '11_01': 'The Ghost has no masts here. The crane is an upside-down V made of two poles.', '11_01b': 'The deck has no masts.',
 '11_02': 'Wolf Larsen is blind: his open eyes look past them. He holds nothing in his hands. The deck has no masts.', '11_03': 'Humphrey holds a small knife at the tow rope, not towards anybody.', '11_04': 'No fight. The deck has no masts, no sails and no rigging, only the crane.', '11_04b': 'Calm and caring.', '11_05': 'A respectful, quiet scene.', '11_06': 'The masts are visibly shorter than normal and the sails have patches.', '11_06b': 'A warm embrace, no kiss. The dead captain is not shown.',
}
KLEIDER = "Humphrey van Weyden, a slender man of about thirty-five with a sensitive intelligent face, brown hair, clean-shaven, "
KOCHSACHEN = KLEIDER + "in absurd borrowed clothes: light blue trousers with one short leg, tight striped jacket with far too short sleeves, tiny boy's cap, heavy seaboots"
KAJUETE = KLEIDER + "plain shirt with rolled-up sleeves, simple apron and dark trousers"
HERR = KLEIDER + "light-coloured elegant overcoat and dark suit of about 1893"
WASSER = KLEIDER + "soaking wet dark suit, a cork life belt around his chest"
ZERZAUST = "Wolf Larsen, massively broad-shouldered and deep-chested, strong square face, now with a short unkempt beard, hollow cheeks, blind grey eyes, worn dark jacket"
MAUD_INSEL = "Maud Brewster, a slender young woman of about twenty-seven with an oval face, large brown eyes and light brown wind-blown hair under a small boy's cap, thick man's jacket and warm coat"
ANDERS = {}
for n in ('01_01', '01_01b', '01_02'): ANDERS[n] = {'humphrey': HERR}
for n in ('01_02b', '01_03', '01_03b'): ANDERS[n] = {'humphrey': WASSER}
for n in ('01_04', '01_04b', '01_05', '02_01', '02_02', '02_02b', '02_03', '02_03b'): ANDERS[n] = {'humphrey': KOCHSACHEN}
for n in ('02_04', '02_04b'): ANDERS[n] = {'humphrey': KLEIDER + "rumpled dark suit of about 1893"}
for n in ('02_05', '02_05b', '03_01', '03_01b', '03_03', '03_04', '03_04b', '03_05', '03_05b', '04_01', '04_02', '04_03', '04_04', '04_04b', '05_01', '05_01b', '05_02', '05_02b', '05_03', '05_04'): ANDERS[n] = {'humphrey': KAJUETE}
for n in ('08_05', '08_05b', '09_01', '09_01b', '09_02', '09_02b', '09_03', '09_03b', '09_04', '09_04b', '10_01', '10_01b', '10_02', '10_02b', '10_03', '10_03b', '10_05b', '11_01', '11_01b', '11_02', '11_02b', '11_03', '11_03b', '11_04', '11_04b', '11_05', '11_05b', '11_06', '11_06b'): ANDERS[n] = {'maud': MAUD_INSEL}
for n in ('10_04b', '10_05', '11_02', '11_04', '11_04b', '11_05'): ANDERS.setdefault(n, {})['larsen'] = ZERZAUST
OHNE_MAST = "the schooner Ghost without any masts: a sleek, low wooden hull, torn sails and ropes hanging over the sides"
for n in ('10_04', '11_01'): ANDERS.setdefault(n, {})['ghost'] = OHNE_MAST
drucken('seewolf', 'Der Seewolf', 'sw', 11, STIL, ZEIT, FIG, REF_TEXT, NAMEN, FIGUREN, SONDER, ANDERS,
        ['Wolf Larsen ist im Buch ein auffallend schöner, bartloser Mann. Keine Augenklappe, kein Wolfsgesicht. Ab Kapitel 10 krank und blind, mit Mitgefühl gezeigt (Bart dort †).',
         'Gewalt nie im Bild: Man sieht den Augenblick davor oder die Hilfe danach. Keine Robbenjagd, nur ruhende Robben.', 'Oofty-Oofty wird mit Würde gezeigt.', 'Ab Kapitel 10 liegt die Ghost ohne Masten da, erst in 11_05b und 11_06 stehen sie wieder (kürzer).'],
        neg_dazu='eye patch, wolf features, pirate costume, weapons pointed at people, dead animals, cigar', ding=DING, erwartet=106)
