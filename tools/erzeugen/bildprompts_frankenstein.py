# Bild-Prompts für „Frankenstein“. Aufruf (nach frankenstein.py):
# python3 tools/erzeugen/bildprompts_frankenstein.py > /mnt/project-files/buecher/frankenstein/texte/bildprompts-frankenstein.md
from bildpaket import drucken, stil
STIL = stil('glacier blue, fir green, candle gold, ochre', 'Melancholy, thoughtful, tender mood, sometimes eerie but never gory.')
ZEIT = 'Period: about 1790, Switzerland, Bavaria and the Arctic sea (candles, coaches, sailing ships, tailcoats, long simple dresses).'
FIG = {
 'walton': "Captain Walton, a young English sea captain of twenty-eight with wind-tanned face, short reddish-blond hair and sideburns, dark blue captain's coat with brass buttons, thick scarf",
 'viktor': "Viktor, a slim young man of about twenty-two with dark wavy chin-length hair, pale fine face and large dark eyes, simple dark green coat, white shirt with loose neckcloth",
 'geschoepf': "the Creature, a gigantic man about two and a half metres tall with long flowing black hair, pale yellowish skin, faint fine seams at the temples, light watery sad eyes, a much too small worn brown cloak, shown with dignity and compassion; no bolts, no flat head, no green skin",
 'elizabeth': "Elizabeth, a gentle young woman of about twenty-one with long golden hair and clear blue eyes, simple light blue dress",
 'henry': "Henry, a cheerful young man of about twenty-two with curly light brown hair, bright brown eyes, warm red-brown travelling coat, a book in his pocket",
 'william': "little William, a boy of about five with curly brown hair, laughing blue eyes and two dimples, light blue jacket and knee breeches",
 'justine': "Justine, a gentle young woman of about twenty with chestnut hair under a white cap, plain grey dress with a white apron",
 'waldman': "Professor Waldman, a short, upright, kind man of about fifty with black hair greying at the temples, dark brown coat",
 'delacey': "the blind father De Lacey, an old man with silver hair, a gentle face and closed or unfocused eyes, plain dark grey coat, an old guitar",
 'agatha': "Agatha, a gentle young woman of about twenty with a fair plait, coarse blue skirt and a linen jacket",
 'felix': "Felix, a slender, melancholy young man of about twenty-five with brown hair, worn but clean grey clothes",
 'safie': "Safie, a beautiful young Turkish woman with raven-black braided hair and gentle dark eyes, dark travelling dress with a rose-coloured scarf, shown with dignity",
}
DING = {'schiff': "Walton's ship: a sturdy three-masted wooden sailing ship of about 1790 with a dark hull and patched off-white sails, coated with ice"}
REF_TEXT = {
 'walton': 'Buch: 28 Jahre. Aussehen †.', 'viktor': 'Buch: Aussehen kaum beschrieben †. In Kapitel 1 und 8 abgemagert und älter wirkend.', 'geschoepf': 'Buch: acht Fuß groß (rund 2,40 m), langes schwarzes Haar, gelbe Haut, wässrige Augen, weiße Zähne, schwarze Lippen. Keine Schrauben, kein flacher Kopf, keine grüne Haut: Das stammt aus dem Film von 1931 und ist geschützt.',
 'elizabeth': 'Buch: goldenes Haar, blaue Augen. Kleid †.', 'henry': 'Buch: fröhlich, poetisch. Aussehen †.', 'william': 'Buch: blaue Augen, dunkle Wimpern, Locken, Grübchen. Haarfarbe †.', 'justine': 'Buch: sanft, hübsch. Haarfarbe †.', 'waldman': 'Buch: um fünfzig, klein, aufrecht, schwarzes Haar mit Grau an den Schläfen.',
 'delacey': 'Buch: blind, silbernes Haar.', 'agatha': 'Buch: blonder Zopf, blauer Rock.', 'felix': 'Buch: schlank, traurig. Haarfarbe †.', 'safie': 'Buch: rabenschwarze Zöpfe, dunkle sanfte Augen, dunkles Kleid, Schleier. Tuch †.', 'schiff': 'Buch: ein Segelschiff. Aussehen †.',
}
NAMEN = [('walton', r'\bWalton\b'), ('viktor', r'\bViktors?\b'), ('geschoepf', r'\bGeschöpfs?\b|riesenhafte|riesige dunkle Gestalt|große dunkle Gestalt|riesigen Gestalt'), ('elizabeth', r'\bElizabeth\b'), ('henry', r'\bHenry\b'), ('william', r'\bWilliam\b'), ('justine', r'\bJustine\b'), ('waldman', r'\bWaldman\b'),
         ('delacey', r'De Lacey'), ('agatha', r'\bAgatha\b'), ('felix', r'\bFelix\b'), ('safie', r'\bSafie\b'), ('schiff', r'[Ss]egelschiff')]
FIGUREN = {'01_01b': ['walton'], '01_03b': ['viktor', 'walton'], '03_03b': ['geschoepf'], '08_02b': [], '06_02b': ['geschoepf'], '05_01b': ['agatha', 'felix', 'delacey'], '07_04b': [], '08_01b': []}
SONDER = {
 '01_02': 'The giant is far away and only a dark silhouette.', '02_01b': 'The mother is a kind, elegantly but simply dressed woman.', '02_02': 'Nobody is hurt.', '02_03': 'Professor Krempe is a little squat man with a grumpy face.', '02_04': 'Only a cloth-covered table; no body parts visible. The drawing shows simple proportions of a human figure without writing.', '02_05': 'The Creature looks confused and helpless, not aggressive. It is wrapped in a cloth.', '02_05b': 'Tender and sad rather than frightening.',
 '03_01b': 'Viktor is asleep.', '03_03': 'The giant stands in the background between the trees. No child visible.', '03_03b': 'He is seen tiny and from a distance.', '03_04': 'Justine is calm and dignified, no chains.', '04_01': 'He does not threaten anyone.', '04_03': 'A few snowballs and small stones lie in the snow; nobody is hit.', '04_04': 'Seen through a narrow gap with dark wooden edges.', '04_04b': 'Only a glimpse of an eye behind the boards.',
 '05_02b': 'Split view of the wall with the room on one side and the dark hovel on the other.', '05_03': 'No writing on the books.', '05_05b': 'Nobody follows him.', '06_01b': 'Only a distant reddish glow, no burning house visible.', '06_02': 'The girl is about ten years old, awake and safe, holding on to his arm.', '06_02b': 'The gun is not aimed. Nobody is hurt.', '06_03': 'A bright, peaceful moment. Nobody is touched.', '06_03b': 'No person visible.',
 '07_02': 'Only a covered table; nothing on it is recognizable.', '07_03': 'His torso is covered by an open coat.', '07_04b': 'Peaceful and tender, no person visible.', '08_01b': 'No person visible.', '08_02b': 'The scratched marks are illegible.', '08_03': 'Exactly six sailors.', '08_04': 'Viktor looks peaceful, as if asleep.',
}
ANDERS = {}
def a(nummern, **wer):
    for n in nummern.split(): ANDERS.setdefault(n, {}).update({k.replace('_', '-'): v for k, v in wer.items()})
a('01_03 01_03b 08_02 08_03 08_04', viktor="Viktor, an emaciated man of about twenty-seven who looks older, with long dark hair, hollow cheeks and large dark gentle eyes, a worn fur coat or a woollen blanket")
a('02_01', viktor="young Viktor, a curious boy of about nine with dark wavy hair, dark green jacket", elizabeth="little Elizabeth, a girl of about nine with golden hair, light blue dress", henry="young Henry, a cheerful boy of about nine with curly light brown hair, a cardboard helmet and a wooden sword")
a('02_01b', viktor="little Viktor, a boy of about five with dark wavy hair", elizabeth="little Elizabeth, a girl of about five with golden hair, simple worn dress")
a('02_02 02_02b', viktor="young Viktor, a boy of fifteen with dark wavy hair, dark green jacket"); a('02_03 02_03b', viktor="young Viktor, a slim youth of seventeen with dark wavy hair, dark green coat")
a('03_04', justine="Justine, a gentle, calm young woman with chestnut hair, plain black mourning dress")
drucken('frankenstein', 'Frankenstein', 'fr', 8, STIL, ZEIT, FIG, REF_TEXT, NAMEN, FIGUREN, SONDER, ANDERS,
        ['Das Geschöpf ist die Hauptfigur: groß und fremd, aber mit Würde und Gefühl. Niemals als Filmmonster (keine Schrauben, kein flacher Kopf, keine grüne Haut).', 'Viktor wird im Lauf des Buchs älter und magerer, siehe die einzelnen Prompts.', 'Keine Körperteile, keine Särge, kein Blut.'],
        neg_dazu='neck bolts, flat square head, green skin, laboratory with electric sparks, body parts', ding=DING, erwartet=66)
