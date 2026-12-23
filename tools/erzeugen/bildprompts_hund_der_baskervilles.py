# Bild-Prompts für „Der Hund der Baskervilles“. Aufruf (nach hund_der_baskervilles.py):
# python3 tools/erzeugen/bildprompts_hund_der_baskervilles.py > /mnt/project-files/buecher/hund-der-baskervilles/texte/bildprompts-hund-der-baskervilles.md
from bildpaket import drucken, stil
STIL = stil('moor green, fog grey, night blue, warm candle gold', 'Eerie, suspenseful but child-friendly mood, never gory.')
ZEIT = 'Period: England in the autumn of 1889, London and the Dartmoor moorland (gas lamps, candles, hansom cabs, tweed suits, long skirts).'
FIG = {
 'holmes': "Sherlock Holmes, a very tall, lean man of about thirty-five with a narrow face, thin hawk-like nose, sharp grey eyes and dark hair combed back, clean-shaven, plain dark frock coat, white shirt and dark tie, bare-headed or with an ordinary black top hat outdoors",
 'watson': "Doctor Watson, a man of about thirty-five of medium height, upright like a soldier, honest friendly face, brown hair and a brown moustache, brown tweed suit with waistcoat",
 'mortimer': "Doctor Mortimer, a very tall, thin, slightly stooping young country doctor with a long nose, close-set grey eyes, gold-rimmed glasses, clean-shaven, a somewhat worn dark frock coat",
 'henry': "Sir Henry Baskerville, a small, alert, very sturdy man of about thirty with dark eyes, thick black eyebrows, a weathered face, clean-shaven, ruddy brown tweed suit",
 'stapleton': "Stapleton, a small, slim, neat man of about thirty-five with flaxen blond hair, thin lips and lean jaws, clean-shaven, grey suit, straw hat",
 'beryl': "Frau Stapleton, a tall, elegant, beautiful young woman with dark hair, dark eager eyes and a proud finely cut face, elegant deep green dress",
 'barrymore': "Barrymore the butler, a tall, handsome, pale man with a full square black beard and distinguished features, black butler's suit",
 'frau-barrymore': "Frau Barrymore, a large, heavy, stern-looking woman of about forty-five with a firm mouth, dark hair in a bun, plain black dress",
 'frankland': "old Frankland, an elderly man with a very red face, white hair and white side-whiskers, dark green coat",
 'laura': "Laura Lyons, a pretty young woman with rich hazel-brown hair, hazel eyes and many freckles on rosy cheeks, simple blue blouse with a high collar",
 'lestrade': "Lestrade, a small, thin, wiry police detective with a narrow pale face, dark quick eyes and dark hair, neat dark coat",
}
DING = {
 'hall': "the house Baskerville Hall: an old grey stone manor house draped in ivy, with two tall narrow crenellated towers, mullioned windows and tall chimneys, among storm-bent oaks and firs",
}
REF_TEXT = {
 'holmes': 'Wie in Band 1. Keine karierte Mütze, kein Schulterkragen, keine gebogene Pfeife.', 'watson': 'Wie in Band 1.', 'mortimer': 'Buch: lang, dünn, gebeugt, Nase wie ein Schnabel, goldene Brille.', 'henry': 'Buch: klein, wach, kräftig, dunkle Augen, dichte schwarze Brauen, rötlicher Tweedanzug.',
 'stapleton': 'Buch: klein, schmal, glatt rasiert, flachsblond, grauer Anzug, Strohhut. Ein harmlos wirkendes Gesicht.', 'beryl': 'Buch: groß, schlank, dunkel, elegant. Farbe des Kleids †. Im Text bis Kapitel 6 „Schwester“.', 'barrymore': 'Buch: groß, blass, eckiger schwarzer Vollbart.', 'frau-barrymore': 'Buch: groß, schwer, streng. Kleidung †.',
 'frankland': 'Buch: rotes Gesicht, weißes Haar, weißer Backenbart. Mantel †.', 'laura': 'Buch: haselnussbraune Augen und Haare, Sommersprossen. Kleidung †.', 'lestrade': 'Wie in Band 1.', 'hall': 'Buch: Efeu, zwei schmale Türme mit Zinnen, graue Mauern.',
}
NAMEN = [('holmes', r'\bHolmes\b'), ('watson', r'\bWatson\b'), ('mortimer', r'\bMortimer\b'), ('henry', r'Sir Henry'), ('stapleton', r'(?<!Frau )(?<!Fräulein )\bStapleton\b'), ('beryl', r'(?:Frau|Fräulein) Stapleton|dunkelhaarige Frau'), ('barrymore', r'(?<!Frau )\bBarrymore\b'), ('frau-barrymore', r'Frau Barrymore'),
         ('frankland', r'\bFrankland\b'), ('laura', r'\bLaura\b'), ('lestrade', r'\bLestrade\b'), ('hall', r'Haus mit zwei Türmen')]
FIGUREN = {'03_04b': ['beryl'], '05_01b': ['laura'], '03_01': ['henry', 'watson', 'mortimer'], '04_05': [], '04_03b': ['frau-barrymore', 'watson', 'henry', 'barrymore']}
SONDER = {
 '01_01b': 'The spaniel is small, curly and brown.', '01_02': 'The rider and the girl are not visible. The hound is a huge, lean, black dog, a cross between a bloodhound and a mastiff, as large as a small lioness.', '01_03': 'No person visible.', '02_01': 'No readable writing; the snippets show only tiny illegible marks.', '02_02': 'The man in the cab wears an obviously thick black beard; he is not recognizable. Nobody else is close.', '02_02b': 'No weapons.',
 '02_03': 'The boot is black and worn.', '02_03b': 'The boot is new and light brown.', '02_04b': 'The spaniel is small, curly and brown.', '03_01': 'The soldier is small in the distance. A driver sits in front.', '03_02': 'He looks curious, not terrified.', '04_02': 'Nobody is hit.', '04_03b': 'The three men in the room are Watson, Sir Henry and Barrymore.', '04_04b': 'Both children look happy. The picture has no drawn frame line and no paper margin; the garden continues past all edges.', '04_05': 'The man on the rock is only a black silhouette and not recognizable. Two tiny men in the dark below.', '04_05b': 'He is not close to anyone and carries no weapon.',
 '05_03': 'Everything is seen inside one round telescope view with a dark border.', '05_04': 'The shadow is only a long human shape, not recognizable.', '05_04b': 'Only the shadow is visible, not the man.', '06_02': 'Both halves show the same man; in the right half he wears an obviously false black beard.', '06_02b': 'No smoking.', '06_03': 'Nobody is hurt. The shape on the hill is only a vague dark outline.',
 '06_04': 'The painted man wears black velvet and lace of about 1650, a plumed hat and long curls.', '06_04b': 'The visible painted face looks like Stapleton: small, thin lips, lean.', '06_05b': 'The photograph is seen only from behind.', '07_01': 'The three men are seen from behind and stay hidden.', '07_02': 'The hound is a huge, lean, black dog, a cross between a bloodhound and a mastiff, as large as a small lioness. The hound glows but is not biting. No blood.', '07_02b': 'Nobody is hurt.', '07_03': 'The hound is a huge solid black dog, not a ghost and not transparent; it lies still as if asleep in dark grass, only a faint bluish shimmer around its muzzle and head. No blood, no wound.',
 '07_04': 'Bright, calm morning. The path is marked by small wands.', '07_04b': 'He is safe and laughing.', '08_01b': 'The hound is a huge, lean, black dog, a cross between a bloodhound and a mastiff, as large as a small lioness. The dog wears a muzzle and is on a chain; no glow.', '08_02b': 'The snippets show no readable writing.', '08_03b': 'The spaniel is small, curly and brown.',
}
MOOR = "Sherlock Holmes, a very tall, lean, sunburnt man of about thirty-five with a narrow face, thin hawk-like nose and sharp grey eyes, clean-shaven, a plain tweed suit and a simple soft cloth cap like a hiking tourist"
ANDERS = {}
def a(nummern, **wer):
    for n in nummern.split(): ANDERS.setdefault(n, {}).update({k.replace('_', '-'): v for k, v in wer.items()})
a('06_01 06_01b 06_02b 06_03 06_03b', holmes=MOOR)
a('04_01', barrymore="Barrymore the butler, a tall, pale man with a full square black beard, barefoot, white shirt and dark trousers")
a('04_03b 04_04', frau_barrymore="Frau Barrymore, a large, heavy woman of about forty-five with dark hair, a shawl over a long white nightgown and a white nightcap, eyes red from crying")
a('06_02', stapleton="Stapleton, a small, slim man of about thirty-five with flaxen blond hair, thin lips and lean jaws")
a('08_03', holmes="Sherlock Holmes, a very tall, lean man with a narrow face, thin hawk-like nose, sharp grey eyes and dark hair combed back, clean-shaven, black evening dress with a white bow tie", watson="Doctor Watson, a man of medium height with an honest friendly face, brown hair and a brown moustache, black evening dress with a white bow tie")
drucken('hund-der-baskervilles', 'Der Hund der Baskervilles', 'hb', 8, STIL, ZEIT, FIG, REF_TEXT, NAMEN, FIGUREN, SONDER, ANDERS,
        ['Holmes, Watson und Lestrade: dieselben Vorlagen wie „Sherlock Holmes, Band 1“ verwenden, falls schon vorhanden.', 'Holmes ohne karierte Mütze, Schulterkragen und gebogene Pfeife. Im Moor trägt er laut Buch Tweed und eine Stoffmütze.', 'In 02_02 und 04_05 darf niemand erkennbar sein.'],
        neg_dazu='deerstalker hat, inverness cape, curved pipe', ding=DING, erwartet=68)
