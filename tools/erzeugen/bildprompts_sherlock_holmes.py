# Bild-Prompts für „Sherlock Holmes, Band 1“. Aufruf (nach sherlock_holmes.py):
# python3 tools/erzeugen/bildprompts_sherlock_holmes.py > /mnt/project-files/buecher/sherlock-holmes/texte/bildprompts-sherlock-holmes.md
from bildpaket import drucken, stil
STIL = stil('fog yellow, slate grey, warm lamplight gold, faded brick red; in the American chapters pale sand and sky blue', 'Mysterious, witty, warm-hearted mood, not frightening.')
ZEIT = 'Period: London about 1881 to 1888 (gas lamps, hansom cabs, frock coats) unless the scene says otherwise.'
FIG = {
 'holmes': "Sherlock Holmes, a very tall, lean man of about thirty with a narrow face, thin hawk-like nose, sharp grey eyes and dark hair combed back, clean-shaven, plain dark frock coat, white shirt and dark tie, bare-headed or with an ordinary black top hat outdoors",
 'watson': "Doctor Watson, a man of about thirty of medium height, upright like a soldier, honest friendly face, brown hair and a brown moustache, brown tweed suit with waistcoat",
 'lestrade': "Lestrade, a small, thin, wiry police detective with a narrow pale face, dark quick eyes and dark hair, neat dark coat",
 'gregson': "Gregson, a tall, pale police detective with flaxen blond hair and a blond moustache, large hands, grey overcoat",
 'wiggins': "Wiggins, a street boy of about twelve, the tallest of his gang, tousled brown hair, bright clever eyes, a much too big ragged jacket with rolled-up sleeves, bare feet",
 'hope': "Jefferson Hope, a very tall, strong man of about forty with a red weathered face, dark hair turning grey, a short dark beard, brown coachman's overcoat",
 'ferrier': "John Ferrier, a tall, gaunt, tough man with a long brown beard streaked with grey, weathered face, plain farmer's clothes of about 1860",
 'lucy': "Lucy Ferrier, a lively young woman of about eighteen with long chestnut curls and rosy cheeks, simple light blue riding dress of about 1860",
 'mary': "Mary Morstan, a graceful blonde young woman of about twenty-seven with large blue eyes and a kind face, plain dark green dress, small matching hat with one white feather, gloves",
 'thaddaeus': "Thaddäus Scholto, a small nervous man of about thirty with a shiny bald head surrounded by a fringe of bristly red hair, clean-shaven, richly embroidered dressing gown",
 'jones': "Athelney Jones, a very stout, red-faced police inspector with small twinkling eyes, tight grey suit",
 'murdo': "Mc. Murdo, a short, broad-shouldered, deep-chested doorkeeper with a boxer's flat nose and a good-natured face, dark jacket, lantern in his hand",
 'toby': "Toby, a shaggy, ugly, lovable mongrel dog with long hanging ears, brown and white fur and a clumsy waddling gait",
 'sherman': "old Sherman, a lean, stooping old man with a stringy neck, white hair and blue-tinted spectacles, worn waistcoat",
 'smith': "Mrs. Smith, a stout, red-faced, friendly woman with a white apron and rolled-up sleeves",
 'small': "Jonathan Small, a strong, sunburnt, middle-aged man with a bearded chin, black curly hair streaked with grey, deep lines in his face, dark jacket, a simple wooden leg below the right knee",
 'tonga': "Tonga, a very small, slender young man from the Andaman Islands with dark skin, short curly black hair and a calm, dignified face, simple cloth around the hips and shoulder",
}
DING = {
 'aurora': "the steam launch Aurora: a slender, fast, small Victorian steam launch with a black hull, two red stripes along the side and a black funnel with one white band",
 'truhe': "the Agra treasure chest: a heavy, foot-wide iron chest of Indian workmanship with a broad hasp shaped like a sitting Buddha",
}
REF_TEXT = {
 'holmes': 'Buch: über sechs Fuß, sehr mager, Habichtsnase, scharfe Augen. Haarfarbe und Kleidung †. Keine karierte Mütze, kein Mantel mit Schulterkragen, keine gebogene Pfeife: Das stammt nicht aus diesen Büchern.',
 'watson': 'Buch: kräftig gebaut, Schnurrbart laut späteren Geschichten. Haarfarbe und Anzug †.', 'lestrade': 'Buch: klein, blass, dunkle Augen, schmal.', 'gregson': 'Buch: groß, blass, flachsblond. Schnurrbart †.',
 'wiggins': 'Buch: größer und älter als die anderen, zerlumpt. Haarfarbe †.', 'hope': 'Buch: sehr groß, rotes Gesicht, brauner Mantel, um vierzig oder älter. Bart †.', 'ferrier': 'Buch: hager, langer brauner Bart mit Weiß.',
 'lucy': 'Buch: kastanienbraunes Haar. Als Kind goldene Locken. Kleid †.', 'mary': 'Buch: blond, klein, zierlich, große blaue Augen, Hut mit weißer Feder. Farbe des Kleids laut Drehbuch.', 'thaddaeus': 'Buch: klein, kahler Schädel, roter Haarkranz, um dreißig.',
 'jones': 'Buch: sehr dick, rot, kleine Augen, grauer Rock.', 'murdo': 'Buch: untersetzt, breite Brust, früher Boxer. Kleidung †.', 'toby': 'Buch: hässlich, langhaarig, Hängeohren, braun und weiß.', 'sherman': 'Buch: hager, blaue Brille.',
 'smith': 'Buch: dick, rotes Gesicht.', 'small': 'Buch: Holzbein rechts, krauses Haar mit Grau, Bart, gebräunt.', 'tonga': 'Buch: sehr klein, von den Andamanen. Doyle beschreibt ihn als Ungeheuer; hier mit Würde.',
 'aurora': 'Buch: schwarz, zwei rote Streifen, schwarzer Schornstein mit weißem Ring.', 'truhe': 'Buch: eiserne indische Truhe, Verschluss in Form eines Buddhas.',
}
NAMEN = [('holmes', r'\bHolmes\b'), ('watson', r'\bWatsons?\b'), ('lestrade', r'\bLestrades?\b'), ('gregson', r'\bGregson\b'), ('wiggins', r'\bWiggins\b'), ('hope', r'\bHope\b|\bJeffersons?\b'),
         ('ferrier', r'\bFerrier\b'), ('lucy', r'\bLucy\b'), ('mary', r'\bMarys?\b'), ('thaddaeus', r'\bThaddäus\b'), ('jones', r'\bJones\b'), ('murdo', r'Mc\. Murdo'), ('toby', r'\bToby\b'),
         ('sherman', r'\bSherman\b'), ('smith', r'Frau Smith'), ('small', r'\bSmall\b'), ('tonga', r'\bTonga\b'), ('aurora', r'Aurora|schwarze[ns]? Dampfboot'), ('truhe', r'(?:Eisen|eiserne)[a-z ]*[Tt]ruhe')]
JUNG = "Jefferson Hope, a very tall, strong young man of about twenty-five with a tanned open face and dark hair, clean-shaven, fringed leather hunter's jacket, broad-brimmed hat, long boots"
FIGUREN = {'01_01b': ['watson'], '02_02b': ['holmes', 'watson', 'lestrade', 'gregson'], '02_04': ['watson'], '03_04b': ['holmes'], '03_02': ['hope'], '03_03b': ['holmes', 'watson'], '04_04b': ['wiggins', 'holmes', 'lestrade', 'gregson'], '09_02b': ['toby', 'holmes', 'watson'], '04_01b': ['wiggins', 'gregson'], '04_03': [], '04_03b': ['holmes', 'lestrade'],
 '04_05': ['holmes', 'hope', 'watson', 'lestrade', 'wiggins'], '04_05b': ['hope', 'holmes', 'watson'], '05_01': ['ferrier'], '05_01b': ['ferrier'], '05_02b': ['hope', 'lucy'], '05_04b': ['hope', 'lucy', 'ferrier'], '05_05b': [], '06_01': ['hope'],
 '07_01b': ['mary'], '07_02b': ['watson'], '07_03': [], '07_04b': [], '08_01b': [], '10_01': ['jones', 'watson'], '10_02': ['aurora'], '10_02b': [], '11_01b': [], '11_04b': ['small', 'tonga'], '11_05b': ['holmes'], '09_05': ['holmes', 'wiggins', 'watson', 'toby']}
SONDER = {
 '01_01b': 'Stamford is a friendly young man in a dark suit.', '01_01': 'Stamford is a friendly young man in a dark suit.', '01_02': 'Stamford is a friendly young man in a dark suit.', '01_03': 'Holmes plays the violin; no pipe.',
 '01_05': 'The number 221 with a small b is painted on the open front door, no other writing.', '02_02': 'No body, no blood visible.', '02_04': 'The wall shows exactly one word in large red painted capital letters: "RACHE". No other writing anywhere.', '02_04b': 'No writing visible.',
 '02_05': 'Seen through the open front of the hansom cab.', '03_01': 'Rance is a sturdy, sleepy constable of about thirty-five.', '03_01b': 'Rance is a sturdy constable of about thirty-five.', '03_02': 'Two London constables in dark uniforms with helmets support him.',
 '03_03b': 'Holmes and Watson are both listening, in the living room.', '03_04': 'The old woman is a disguise, but nothing gives it away.', '04_01': 'Exactly six boys. The landlady is a stout woman with a white cap.', '04_02': 'No cigar.', '04_03': 'The room is empty and peaceful.', '04_04b': 'Three men turn around: Holmes, Lestrade, Gregson.',
 '04_05b': 'Nobody is hurt.', '05_01': 'The little girl is about five years old with golden curls and a pink dress. Both are asleep, exhausted but alive.', '05_01b': 'The little girl is about five years old with golden curls and a pink dress.', '05_03': 'The number 28 is painted in black on the ceiling, no other writing.',
 '05_05': 'The note on the stick shows no readable writing.', '05_05b': 'Only the hand of a young man.', '06_01': 'The map shows no writing; small painted city views only.', '07_02': 'Exactly six large pearls.', '07_03': 'The names on the plan are only illegible scribbles.', '07_05': 'No smoking; the water pipe stands unused.',
 '07_04b': 'The Indian servant is shown with dignity.', '08_01': 'Bartholomäus looks exactly like Thaddäus.', '08_03': 'The high armchair is seen strictly from behind; nobody is visible in it.', '09_01b': 'Toby takes the sugar from Watson\'s hand.', '09_04': 'Little Jack is a curly-haired boy of about six.',
 '09_05': 'About a dozen street boys in a row.', '09_05b': 'Holmes is disguised as a sailor.', '10_01': 'The old sailor has a long white beard, bushy white eyebrows, a colourful scarf, a thick buttoned woollen jacket and a knotted stick. He is a disguise, but nothing gives it away.', '10_01b': 'Holmes wears the woollen jacket and holds a white wig and beard.',
 '10_02': 'The old sailor with white beard looks into the shed.', '10_02b': 'A small street boy waves a white handkerchief.', '10_03': 'Exactly two steam boats in the chase. No weapons.', '10_03b': 'Nobody is hurt.', '10_04': 'The inside of the chest is not visible yet.', '10_04b': 'A warm embrace, no kiss. The chest is completely empty.',
 '11_01': 'Small is a young man of about twenty here, clean-shaven. The two Sikh guards are tall and dignified.', '11_01b': 'Four men: a young Englishman and three bearded men with turbans.', '11_02': 'A young Englishman with a wooden leg and three bearded men with turbans, all shown with dignity.', '11_03': 'Three bearded men with turbans, shown with dignity. Major Scholto is stout, Captain Morstan is slim, both in British uniforms of about 1870.',
 '11_03b': 'Captain Morstan is a slim officer in a British uniform of about 1870.', '11_04': 'Tonga and Small are equal companions.', '11_05': 'The chest is empty.',
}
ANDERS = {**{n: {'hope': JUNG} for n in ('05_02', '05_02b', '05_03b', '05_04', '05_04b', '05_05')},
 '01_01': {'watson': "Doctor Watson, about thirty, thin and sunburnt after an illness, upright like a soldier, brown moustache, his left arm held stiffly, plain brown suit"},
 '01_04': {'watson': "Doctor Watson, about thirty, with hollow cheeks and a sunburnt face, upright like a soldier, brown moustache, his left arm held stiffly, brown suit"},
 '06_01': {'hope': "Jefferson Hope, a very tall man of about forty with a weathered face and dark hair turning grey, clean-shaven, worn travelling coat"},
 '03_02': {'hope': "a very tall man with a red face, a scarf wrapped around his chin, a long brown coat and a hat pulled low"},
 '09_05b': {'holmes': "Sherlock Holmes, very tall and lean with a hawk-like nose, disguised as a sailor in a thick woollen jacket with a coarse red scarf"},
 '10_01b': {'holmes': "Sherlock Holmes, very tall and lean with a hawk-like nose and dark hair, wearing an old sailor's thick woollen jacket"},
 '07_05b': {'thaddaeus': "Thaddäus Scholto, a small nervous man in a thick fur coat and a fur cap with ear flaps"}, **{n: {'mary': "Mary Morstan, a graceful blonde young woman with large blue eyes, white dress with a touch of red at the neck"} for n in ('10_04', '10_04b')},
 '11_01': {'small': "young Jonathan Small, about twenty, strong, sunburnt, clean-shaven, black curly hair, simple uniform jacket, a wooden leg below the right knee, rifle on his shoulder"}}
drucken('sherlock-holmes', 'Sherlock Holmes', 'sh', 11, STIL, ZEIT, FIG, REF_TEXT, NAMEN, FIGUREN, SONDER, ANDERS,
        ['Holmes ohne karierte Mütze, ohne Mantel mit Schulterkragen und ohne gebogene Pfeife. Diese Kennzeichen stammen aus späteren Zeichnungen und Filmen, nicht aus diesen beiden Büchern.',
         'Zwei Bilder enthalten gewollte Schrift: 02_04 (RACHE) und 05_03 (28), dazu die Hausnummer in 01_05.', 'Tonga und die Sikhs werden mit Würde gezeigt, nicht wie in der Vorlage als Schreckbilder.'],
        neg_dazu='deerstalker hat, inverness cape, curved pipe', erlaubt=('02_04', '05_03', '01_05'), ding=DING, erwartet=104)
