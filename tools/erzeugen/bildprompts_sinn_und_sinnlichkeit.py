# Bild-Prompts für „Sinn und Sinnlichkeit“. Aufruf (nach sinn_und_sinnlichkeit.py):
# python3 tools/erzeugen/bildprompts_sinn_und_sinnlichkeit.py > /mnt/project-files/buecher/sinn-und-sinnlichkeit/texte/bildprompts-sinn-und-sinnlichkeit.md
from bildpaket import drucken, stil
STIL = stil('sage green, cream, rain blue, rosewood', 'Warm, witty, tender mood, sometimes melancholy.')
ZEIT = 'Period: about 1800, southern England and London (candles, coaches, high-waisted long dresses, tailcoats, bonnets).'
FIG = {
 'elinor': "Elinor, a calm, gentle young woman of nineteen with light brown hair in a neat bun, clear grey eyes and delicate fair skin, simple sage green high-waisted dress",
 'marianne': "Marianne, a tall, lively young woman of seventeen with loose dark brown curls, a light, warm, slightly sun-tanned complexion with rosy cheeks and sparkling dark eyes, cream dress with a rose-coloured ribbon",
 'margaret': "Margaret, a cheerful girl of thirteen with two light brown plaits and freckles, light blue dress with a white apron",
 'mutter': "Mrs. Dashwood, a warm-hearted woman of about forty with dark brown hair under a small lace cap, dark grey dress",
 'john': "John Dashwood, a stout, self-important man of about thirty-five with thin brown hair, brown tailcoat and tight waistcoat",
 'fanny': "Fanny, a thin, elegant woman of about thirty with narrow lips and elaborately curled dark blonde hair, violet silk dress",
 'edward': "Edward, a shy, plain but kind-looking young man of twenty-four with untidy brown hair, simple dark blue coat",
 'sirjohn': "Sir John, a broad, jolly, good-looking man of about forty with red cheeks and brown sideburns, green hunting coat",
 'lady': "Lady Middleton, a tall, elegant, cool woman of about twenty-seven with blonde pinned-up hair, white silk dress",
 'jennings': "Mrs. Jennings, a fat, merry, elderly woman with rosy cheeks, large frilled cap and a colourful shawl",
 'brandon': "Colonel Brandon, a serious, upright man of about thirty-six with dark hair greying at the temples and kind eyes, dark brown coat over a pale flannel waistcoat",
 'willoughby': "Willoughby, a strikingly handsome young man of twenty-five with dark wavy hair and lively dark eyes, elegant bottle-green riding coat and boots",
 'mrpalmer': "Mr. Palmer, a grave young man of about twenty-six with a bored face and neat dark hair, grey tailcoat",
 'mrspalmer': "Mrs. Palmer, a short, plump, laughing young woman with a very pretty face and blonde curls, yellow dress",
 'lucy': "Lucy, a pretty young woman of about twenty-two with sharp quick eyes and smooth black hair, smart but slightly showy pink dress",
 'nancy': "Nancy, a plain, giggling woman of nearly thirty with reddish hair and many pink ribbons on her dress",
 'ferrars': "Mrs. Ferrars, a little, thin, very upright elderly woman with a sallow, sour face, black silk dress with lace collar",
 'robert': "Robert, a vain young dandy of twenty-three with carefully curled brown hair, extremely high collar, striped waistcoat and lilac tailcoat",
}
REF_TEXT = {
 'elinor': 'Buch: neunzehn, zarte Haut, ebenmäßige Züge. Haar und Kleid †.', 'marianne': 'Buch: größer als Elinor, sehr brauner klarer Teint (Florian 23.12.: nur leicht gebräunt malen), dunkle lebhafte Augen. Haar †.', 'margaret': 'Buch: dreizehn. Aussehen †.', 'mutter': 'Buch: vierzig. Aussehen †.',
 'john': 'Buch: Aussehen nicht beschrieben †.', 'fanny': 'Buch: Aussehen nicht beschrieben †.', 'edward': 'Buch: nicht schön, schüchtern, vierundzwanzig. Haar †.', 'sirjohn': 'Buch: gut aussehend, um vierzig, gutmütig. Kleidung †.', 'lady': 'Buch: groß, schön, elegant, 26 bis 27. Haar †.',
 'jennings': 'Buch: ältlich, dick, fröhlich, laut. Kleidung †.', 'brandon': 'Buch: still und ernst, über fünfunddreißig, nicht unangenehm; Flanellweste. Haar †.', 'willoughby': 'Buch: ungewöhnlich schön, anmutig, lebhaft, fünfundzwanzig, Jagdkleidung. Haar †.', 'mrpalmer': 'Buch: ernster junger Mann von 25 oder 26. Aussehen †.',
 'mrspalmer': 'Buch: klein, rundlich, sehr hübsches Gesicht, lacht ständig. Haar †.', 'lucy': 'Buch: 22 oder 23, hübsch, scharfe schnelle Augen. Haar †.', 'nancy': 'Buch: fast dreißig, unscheinbar, trägt gern rosa Bänder. Haar †.', 'ferrars': 'Buch: klein, dünn, aufrecht, fahle Haut, mürrisch.', 'robert': 'Buch: geschniegelt, eitel. Aussehen †.',
}
NAMEN = [('elinor', r'\bElinors?\b'), ('marianne', r'\bMariannes?\b'), ('margaret', r'\bMargaret\b'), ('mutter', r'Mrs\. Dashwood|weinenden Mutter'), ('john', r'(?<!Sir )\bJohn\b'), ('fanny', r'\bFanny\b'), ('edward', r'\bEdwards?\b'),
         ('sirjohn', r'Sir John'), ('lady', r'Lady Middleton'), ('jennings', r'Mrs\. Jennings'), ('brandon', r'Brandon\b'), ('willoughby', r'Willoughby'), ('mrpalmer', r'Mr\. Palmer'), ('mrspalmer', r'Mrs\. Palmer'), ('lucy', r'\bLucy\b'), ('nancy', r'\bNancy\b'), ('ferrars', r'Mrs\. Ferrars'), ('robert', r'\bRobert\b')]
FIGUREN = {
 '02_01b': ['margaret', 'elinor', 'jennings', 'marianne'], '03_03': ['brandon', 'sirjohn', 'jennings', 'marianne', 'willoughby', 'elinor'], '03_03b': ['brandon'], '04_04': ['lady', 'lucy', 'nancy'],
 '05_06b': ['brandon'], '07_03b': [], '07_01': ['edward', 'ferrars', 'fanny', 'john'], '09_02b': ['lucy'], '09_05': ['elinor', 'edward', 'marianne', 'brandon', 'margaret', 'mutter'],
}
SONDER = {
 '01_01b': 'Only porcelain in the cupboard, no writing.', '01_02': 'Marianne plays passionately, not looking at anyone.', '01_04': 'Exactly one piano, one wooden crate of books, one open paintbox, one chest with bed linen and a stack of blue and white porcelain, all clearly separate.', '01_04b': 'Marianne is small under the tall tree.',
 '02_03': 'Nobody is injured; the foot is only twisted. The scene is rainy but not dangerous.', '03_01': 'The horse appears only in the dream cloud.', '03_02': 'Exactly one pair of scissors, one lock of hair, one sheet of blank white paper, two teacups, one sewing basket; Margaret peeks out from behind a curtain.', '03_02b': 'No real scissors, only her fingers.', '03_03': 'The letter has no legible writing.',
 '04_02': 'Exactly one ring on his finger, one teapot, one sugar bowl, one open music book with simple staves, one landscape drawing leaning against the wall.', '04_03': 'The newspaper shows only grey lines, no legible text.', '04_04': 'The little girl is about three, the two boys about five and six. Comical, nobody is really hurt.', '04_05': 'The miniature is small and oval.',
 '05_01b': 'On the folded letter only a single large letter W.', '05_02': 'The card is blank.', '05_03': 'The young lady in silk is haughty and richly dressed.', '05_04': 'The letters have no legible writing.', '05_05': 'Exactly one small bowl of olives, one plate of sweets, one bowl of dried cherries, one glass of golden wine in her hand, one empty armchair by the fire.', '05_06b': 'Eliza is about seventeen, dark-haired, in a simple grey dress; peaceful mood.',
 '06_01': 'Exactly one small ivory case in his hand, a string of pearls, a small brass scale, a pair of gloves and a magnifying glass on the counter.', '06_03': 'Everybody looks comically embarrassed.', '06_04': 'Comical, theatrical chaos; nobody is hurt.', '07_01': 'The document has no legible writing.', '07_03b': 'No people visible.',
 '08_02': 'Marianne looks feverish and confused, not frightening.', '08_03': 'Quiet, hopeful first light.', '08_04': 'Willoughby is exhausted and remorseful, not threatening.',
 '09_01b': 'Morning mood, dew on the meadow outside.', '09_02b': 'The man in the shadow is unrecognizable.', '09_03': 'Exactly one pair of scissors in his hand, one cut leather sheath, one sewing basket, one hat on the table, one horse outside the window at a garden gate.', '09_05': 'Exactly six people.',
}
ANDERS = {}
drucken('sinn-und-sinnlichkeit', 'Sinn und Sinnlichkeit', 'sn', 9, STIL, ZEIT, FIG, REF_TEXT, NAMEN, FIGUREN, SONDER, ANDERS,
        ['Mode der Regency-Zeit wie in „Stolz und Vorurteil“, aber andere Gesichter und Farben. Keine Ähnlichkeit mit Schauspielern der Verfilmungen.', 'Oberst Brandon trägt immer eine helle Flanellweste, sie ist ein Scherz durch das ganze Buch.'],
        neg_dazu='resemblance to film actors, legible text on letters', erwartet=82)
