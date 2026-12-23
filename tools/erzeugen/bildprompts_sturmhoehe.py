# Bild-Prompts für „Sturmhöhe“. Aufruf (nach sturmhoehe.py):
# python3 tools/erzeugen/bildprompts_sturmhoehe.py > /mnt/project-files/buecher/sturmhoehe/texte/bildprompts-sturmhoehe.md
import re
from bildpaket import drucken, stil
STIL = stil('heather purple, moor brown, storm grey, warm hearth orange', 'Wild, windy, melancholy but tender mood, never horrific.')
ZEIT = 'Period: Yorkshire moors in northern England, about 1770 to 1802 (candles, open fires, plain country clothes; long skirts with natural waist).'
FIG = {
 'lockwood': "Mr. Lockwood, a polite, slightly vain London gentleman of about thirty with neat light brown hair, clean-shaven, dark green riding coat, cream cravat, tall hat",
 'nelly': "Nelly Dean, a sturdy, kind housekeeper of about forty with a round sensible face, brown hair under a white cap, plain grey-blue dress and white apron",
 'heathcliff': "Heathcliff, a tall, strong, upright man of about forty with dark skin, thick black hair, deep-set black eyes under heavy brows and a grim face, well-cut dark coat, shown with dignity",
 'heathcliff-kind': "young Heathcliff, a thin, serious boy of about ten with dark skin, tousled black hair and large black eyes, worn simple linen shirt and patched breeches, shown with dignity",
 'catherine': "Catherine, a beautiful, passionate young woman of about nineteen with long brown curls, dark lively eyes, elegant pale green dress",
 'catherine-kind': "little Cathy, a wild, cheerful girl of about eight with messy brown curls, dark lively eyes, simple dark red dress, bare legs and muddy boots",
 'cathy': "young Cathy, a lively girl of about sixteen with long golden blonde curls and dark eyes, blue riding dress and a small straw hat",
 'hareton': "Hareton, a tall, strong, handsome but rough young man of about twenty-one with thick brown curly hair, brown eyes, large work-worn hands, coarse brown work jacket",
 'hareton-kind': "little Hareton, a tousled small boy of about five with brown curls and brown eyes, a too large linen shirt",
 'linton': "Linton, a very pale, delicate youth of about fifteen with fine flaxen blond hair and large blue eyes, soft light grey suit, a shawl around his shoulders",
 'edgar': "Edgar Linton, a gentle, slim gentleman of about twenty-five with long soft blond hair tied back, blue eyes, fine light grey coat",
 'isabella': "Isabella, a graceful, blonde young woman of about eighteen with blue eyes, pink silk dress",
 'hindley': "Hindley, a heavy, sullen man of about twenty-five with untidy brown hair and an angry face, dark red waistcoat",
 'josef': "Josef, a gaunt, grumpy old servant of about seventy with a wrinkled sour face, white stubble, worn black coat and flat hat",
 'zillah': "Zillah, a stout, brisk housekeeper of about fifty with red cheeks, scarlet shawl and black bonnet",
}
DING = {
 'hoehen': "the house Wuthering Heights: a low, sturdy old farmhouse of dark grey stone on a bare windy hilltop, narrow deep-set windows, jutting corner stones, worn carvings above the door without readable writing, a few stunted fir trees all leaning to one side",
 'grange': "the house Thrushcross Grange: an elegant light sandstone country house with tall windows in a green park in the valley",
}
REF_TEXT = {
 'lockwood': 'Buch: Mieter aus der Stadt. Aussehen †.', 'nelly': 'Buch: Haushälterin, vernünftig, gesund. Aussehen †. In Kapitel 2 bis 6 jünger (siehe Bilder).',
 'heathcliff': 'Buch: groß, aufrecht, dunkle Haut, schwarze Augen unter dichten Brauen, Kleidung eines Herrn. Nicht dämonisch zeichnen.', 'heathcliff-kind': 'Buch: dunkelhaariges, dunkelhäutiges Findelkind in Lumpen. Mit Würde zeigen.',
 'catherine': 'Buch: braune Ringellocken, dunkle Augen. Kleid †.', 'catherine-kind': 'Buch: wild, schön, braune Locken. Kleid †.', 'cathy': 'Buch: dunkle Augen der Mutter, blonde Locken des Vaters. Kleidung †.',
 'hareton': 'Buch: groß, stark, wohlgebildet, braune Locken, grobe Hände.', 'hareton-kind': 'Buch: strubbeliger Junge mit braunen Augen.', 'linton': 'Buch: flachsblond, blass, große blaue Augen, kränklich.',
 'edgar': 'Buch: blond, hellhäutig, sanft. Kleidung †.', 'isabella': 'Buch: blond, jung, verwöhnt. Kleid †.', 'hindley': 'Buch: jähzornig, verwahrlost. Aussehen †.', 'josef': 'Buch: alt, mürrisch, fromm. Aussehen †.', 'zillah': 'Buch: kräftige Frau, scharlachroter Schal, schwarze Haube.',
 'hoehen': 'Buch: fester Bau, schmale tiefe Fenster, vorspringende Ecksteine, Figuren und Jahreszahl über der Tür, schiefe Föhren.', 'grange': 'Buch: vornehmes Haus im Park. Steinfarbe †.',
}
NAMEN = [('lockwood', r'Lockwood'), ('nelly', r'Nelly'), ('heathcliff', r'Heathcliff'), ('catherine', r'Catherine|Cathy'), ('hareton', r'Hareton'), ('linton', r'\bLinton\b'), ('edgar', r'\bEdgar\b'), ('isabella', r'Isabella'),
         ('hindley', r'Hindley'), ('josef', r'Josef'), ('zillah', r'Zillah'), ('hoehen', r'Steinhaus|alten Hauses'), ('grange', r'[Ll]andhaus|Thrushcross|hellen Haus')]
# Figuren wachsen im Lauf des Buchs: Kürzel je Kapitel ersetzen
FIGUREN = {}
for kap in range(1, 12):
    text = open(f'/mnt/project-files/buecher/sturmhoehe/texte/drehbuch-kapitel-{kap:02d}.md', encoding='utf-8').read()
    for name, motiv in re.findall(r'`(wh\d\d_\d\db?_[a-z0-9-]+)\.png` – (.+?)(?= · Lösungsbild |$)', text, re.M):
        wer = [k for k, m in NAMEN if re.search(m, motiv)]
        tausch = {'catherine': 'catherine-kind' if kap <= 3 else 'catherine' if kap <= 6 else 'cathy', 'heathcliff': 'heathcliff-kind' if kap in (2, 3) else 'heathcliff', 'hareton': 'hareton-kind' if kap in (4, 6) else 'hareton'}
        FIGUREN['_'.join(name[2:].split('_')[:2])] = [tausch.get(k, k) for k in wer][:5]
FIGUREN |= {'01_02': ['lockwood', 'heathcliff', 'cathy', 'hareton'], '01_03b': ['catherine-kind', 'heathcliff-kind'], '01_05': ['lockwood', 'heathcliff'], '02_01': ['hoehen', 'grange'], '04_02b': ['catherine', 'edgar', 'heathcliff'], '05_01': ['nelly', 'heathcliff', 'grange'],
            '09_01b': ['linton', 'heathcliff'], '10_01': ['heathcliff', 'cathy', 'nelly', 'catherine'], '10_01b': ['heathcliff', 'catherine'], '11_05': ['hoehen'], '06_03': [], '02_02b': ['heathcliff-kind', 'hindley', 'catherine-kind'], '09_04b': ['cathy', 'edgar']}
SONDER = {
 '01_01b': 'Nobody is bitten.', '01_04': 'The hand is only a small pale hand, eerie but not horrific.', '01_05': 'The two men are small in the wide white landscape.', '02_02b': 'He looks lost, shown with sympathy.', '02_03b': 'He is not visibly hurt.', '02_04': 'A peaceful picture; the father dozes.',
 '03_01b': 'The dog is unhurt.', '03_02': 'The dog is still a few steps behind them, no bite visible.', '04_01': 'The child is caught safely.', '04_03b': 'Nobody else is visible.', '04_04': 'She stands at a safe distance from the tree.', '05_04': 'She is awake and calm.', '05_05': 'She is not visibly hurt.', '06_01': 'No threat with weapons.',
 '06_02': 'No kiss.', '06_04': 'She is not visibly hurt and looks determined.', '07_02b': 'The dog has a drooping ear, no blood.', '07_04': 'The coat and the cap lie on a chair.', '08_01b': 'A friendly hug between cousins, no kiss.', '09_02': 'Nobody is touched.', '09_03': 'Exactly four simple strokes on the wall.', '09_04b': 'Peaceful and tender.',
 '10_02': 'He sleeps peacefully.', '10_03': 'The gun leans untouched in the corner.', '10_03b': 'He does not touch her.', '10_05': 'He is sad rather than violent.', '11_02': 'He sits by the hearth with one arm in a sling.', '11_05': 'Nobody is visible.', '11_05b': 'Nobody is visible in the box bed.', '11_06': 'The gravestones carry no writing.',
}
JUNG_N = "Nelly, a sturdy, kind servant girl of about fourteen with a round sensible face, brown plaits, plain grey-blue dress and apron"
NELLY20 = "Nelly, a sturdy, kind young housekeeper of about twenty-two with a round sensible face, brown hair under a white cap, plain grey-blue dress and white apron"
CAT13 = "Cathy, a girl of about twelve with long carefully dressed brown curls and dark lively eyes, fine plaid silk dress, feathered beaver hat only when outdoors"
HC13 = "young Heathcliff, a strong, serious boy of about thirteen with dark skin, black curls and large black eyes, simple linen shirt, shown with dignity"
HC19 = "young Heathcliff, a tall strong lad of about sixteen with dark skin, tousled black hair, deep black eyes, rough work clothes, shown with dignity"
ED13 = "young Edgar, a slim, delicate boy of about fifteen with long soft blond hair and blue eyes, fine velvet suit"
IS11 = "little Isabella, a small blonde girl of about eleven with blue eyes, white dress with a pink sash"
HIND = "Hindley, a sturdy, sulky boy of about fourteen with untidy brown hair, dark red waistcoat"
C13 = "young Cathy, a lively girl of thirteen with long golden blonde curls and dark eyes, blue dress"
H18 = "Hareton, a tall, strong lad of eighteen with thick brown curly hair, brown eyes, large work-worn hands, coarse dirty work clothes"
L12 = "little Linton, a very pale, delicate boy of about twelve with fine flaxen blond hair and large blue eyes, wrapped in warm clothes"
SCHWARZ = "young Cathy, a proud, sad young woman of about seventeen with long golden blonde curls and dark eyes, plain black mourning dress"
ANDERS = {}
def a(nummern, **wer):
    for n in nummern.split(): ANDERS.setdefault(n, {}).update({k.replace('_', '-'): v for k, v in wer.items()})
a('02_01b 02_02 02_03b 02_04', nelly=JUNG_N); a('02_01b 02_02 02_02b 02_03', hindley=HIND)
a('03_03 03_04 03_05b', nelly=NELLY20.replace('twenty-two', 'nineteen')); a('03_03 03_03b 03_05 03_05b', catherine_kind=CAT13); a('03_01 03_02 03_02b', catherine_kind="little Cathy, a wild girl of about twelve with messy brown curls, dark lively eyes, simple dark red dress"); a('03_01 03_02 03_02b 03_03b 03_04 03_04b 03_05b', heathcliff_kind=HC13)
a('03_01b 03_04b', edgar=ED13, isabella=IS11)
a('04_01 04_01b 04_02 04_03 04_04b 05_01 05_03 05_04 06_01 06_01b 06_02b 06_04b 06_05', nelly=NELLY20); a('04_01 04_01b 04_02b 04_03', heathcliff=HC19); a('04_02 04_02b 04_03 04_03b 04_04', catherine="Catherine, a beautiful, passionate girl of about sixteen with long brown curls, dark lively eyes, pale green dress")
a('05_01 05_01b 05_02 05_02b 05_03 06_01 06_02 06_03b 06_05', heathcliff="Heathcliff, a tall, strong, upright man of about twenty with dark skin, thick black hair, deep-set black eyes, elegant dark coat, shown with dignity")
a('04_01 04_01b', hareton_kind="little Hareton, a tousled toddler of about two with brown curls and brown eyes, linen shirt"); a('07_01 07_01b 07_02 07_03 07_03b', cathy=C13); a('07_04', cathy=C13.replace('blue dress', 'plain black mourning dress'), linton=L12); a('07_05 07_05b', linton=L12); a('07_03 07_03b 07_05', hareton=H18)
a('07_01b 07_04b 09_04b', edgar="Edgar Linton, a gentle, slim gentleman of about forty with soft greying blond hair tied back, blue eyes, fine dark grey coat")
a('01_02 10_01 10_02 10_02b 10_03 10_03b 10_04 10_04b 10_05', cathy=SCHWARZ); a('10_01 10_01b', catherine="on the painting: Catherine, a beautiful young woman with long brown curls, dark eyes and a pale green dress")
a('11_01 11_02 11_02b 11_03 11_03b 11_04 11_06b', cathy="young Cathy, a happy young woman of about eighteen with long golden blonde curls and dark eyes, light yellow summer dress", hareton="Hareton, a tall, strong, handsome young man of about twenty-three with neat brown curls, dark brown eyes, clean shirt and good brown coat")
drucken('sturmhoehe', 'Sturmhöhe', 'wh', 11, STIL, ZEIT, FIG, REF_TEXT, NAMEN, FIGUREN, SONDER, ANDERS,
        ['Kinder und Erwachsene haben eigene Vorlagen (Heathcliff, Catherine, Hareton); Zwischenalter stehen im jeweiligen Prompt.', 'Die Mutter Catherine hat braune Locken, die Tochter Cathy blonde. Beide haben dunkle Augen, Hareton auch.', 'Über der Tür von Wuthering Heights nur unleserliche Verzierung.', 'Eigene Figuren, keine Ähnlichkeit mit Verfilmungen.'],
        ding=DING, erwartet=106)
