# Bild-Prompts für „Dracula“. Aufruf (nach dracula.py):
# python3 tools/erzeugen/bildprompts_dracula.py > /mnt/project-files/buecher/dracula/texte/bildprompts-dracula.md
from bildpaket import drucken, stil
STIL = stil('night blue, fog grey, candle gold, muted wine red', 'Eerie, suspenseful gothic mood, but child-friendly and never gory.')
ZEIT = 'Period: 1893, England and the Carpathian mountains (gas lamps, candles, steam trains, long skirts with high collars, dark suits).'
FIG = {
 'jonathan': "Jonathan Harker, a slim, gentle young Englishman of about twenty-five with neat brown hair, clean-shaven, honest hazel eyes, dark grey travelling suit",
 'mina': "Mina, a brave, intelligent young woman of about twenty-three with dark brown hair pinned up, warm brown eyes, plain navy blue dress with a small white collar",
 'graf': "Count Dracula, a tall, thin old man with a long white moustache, high aquiline nose, thick white hair receding at the temples, massive eyebrows, pointed ears and very pale skin, dressed all in plain black without any colour",
 'lucy': "Lucy, a sweet, lively young woman of nineteen with soft light golden-blonde hair and blue eyes, white dress with a pale pink ribbon",
 'seward': "Doctor Seward, a serious, kind doctor of twenty-nine with dark hair, a strong jaw, clean-shaven, dark brown suit",
 'quincey': "Quincey Morris, a tall, sun-tanned Texan of about thirty with sandy hair and a drooping moustache, long light brown coat, wide-brimmed hat",
 'arthur': "Arthur Holmwood, a tall, handsome young nobleman of about twenty-eight with curly blond hair, clean-shaven, elegant dark blue suit",
 'helsing': "Professor Van Helsing, a sturdy man of about sixty with a broad forehead, reddish-grey hair brushed back, big bushy eyebrows, large dark blue eyes, clean-shaven square chin, old-fashioned black frock coat",
 'renfield': "Renfield, a strong, polite man of about fifty-nine with tousled grey hair and intense eyes, plain light grey clinic clothes, shown with dignity",
 'swales': "old Mr. Swales, a nearly hundred-year-old sailor with a deeply wrinkled face, white beard, dark blue knitted jumper and a stick",
}
DING = {
 'schloss': "the Count's castle: a vast half-ruined castle on a high rock above a deep gorge, tall black windows, broken battlements",
 'carfax': "the house Carfax: a large gloomy medieval stone house with a chapel behind a high old wall with dark trees",
}
REF_TEXT = {
 'jonathan': 'Buch: jung, still, klug. Aussehen †.', 'mina': 'Buch: tatkräftig, dunkle Haare laut mehreren Stellen nicht festgelegt. Aussehen †.', 'graf': 'Buch: groß, alt, langer weißer Schnurrbart, Adlernase, spitze Ohren, ganz in Schwarz. Ab Kapitel 5 jünger (siehe Bilder). Kein Umhang mit rotem Futter, kein Frack.',
 'lucy': 'Buch: blond („sunny ripples“). Kleid †.', 'seward': 'Buch: 29, festes Kinn, gute Stirn. Haarfarbe †.', 'quincey': 'Buch: Texaner, jung. Aussehen †.', 'arthur': 'Buch: groß, lockiges Haar. Haarfarbe †.', 'helsing': 'Buch: breite Stirn, rötliches Haar, buschige Brauen, dunkelblaue Augen, glatt rasiert.',
 'renfield': 'Buch: 59, sehr stark. Aussehen †. Mit Würde zeigen.', 'swales': 'Buch: fast hundert, Gesicht wie Rinde. Kleidung †.', 'schloss': 'Buch: riesige Ruine, hohe schwarze Fenster, zerbrochene Zinnen.', 'carfax': 'Buch: groß, alt, Kapelle, hohe Mauer, dunkle Bäume.',
}
NAMEN = [('jonathan', r'\bJonathans?\b'), ('mina', r'\bMinas?\b'), ('graf', r'\bGraf(?:en)?\b'), ('lucy', r'\bLucy\b'), ('seward', r'Doktor Seward'), ('quincey', r'Quincey Morris'), ('arthur', r'\bArthur\b'), ('helsing', r'Van Helsing|der Professor\b'), ('renfield', r'\bRenfield\b'), ('swales', r'\bSwales\b'),
         ('schloss', r'verfallenes Schloss|altes Schloss|Schloss auf'), ('carfax', r'düsteres altes Haus')]
FIGUREN = {'01_03b': [], '02_03': ['graf'], '03_01': ['lucy', 'seward', 'quincey'], '03_04b': [], '04_04b': ['lucy'], '05_03': ['jonathan', 'mina', 'graf'], '05_05': ['helsing'], '05_05b': ['seward', 'quincey', 'arthur', 'helsing'], '06_04b': ['mina'], '08_01b': ['jonathan', 'seward', 'quincey', 'arthur', 'helsing'],
            **{n: ['helsing', 'mina', 'jonathan', 'seward', 'quincey', 'arthur'] for n in ('06_03', '06_04', '08_01', '09_02b', '09_03', '10_01')}, '07_01': ['renfield', 'seward', 'helsing', 'arthur', 'quincey', 'jonathan'],
            '09_02': ['graf'], '10_05b': ['mina', 'jonathan', 'schloss']}
SONDER = {
 '01_01b': 'Jonathan is young and slightly amused.', '01_02b': 'The villagers are shown with dignity.', '01_03': 'Exactly four black horses in two pairs, all four clearly visible. The coachman is not visible. The wolves sit still.', '01_03b': 'The coachman is tall, his face hidden by hat and beard.', '01_04': 'The Count smiles politely; his mouth is closed.', '01_04b': 'No blood, no attack.',
 '02_01': 'The mirror clearly shows only Jonathan and the empty room, not the Count. No blood.', '02_01b': 'Only the Count is visible.', '02_03': 'He is small on the huge wall, seen from above.', '02_04': 'No readable writing.', '02_05': 'All boxes are closed or show only earth. No body is visible.', '02_05b': 'He holds on securely.',
 '03_01': 'The two men are seen small through an open door.', '03_02': 'No cruelty; the sparrow sits calmly.', '03_03': 'The gravestones carry no writing.', '03_04': 'No person and no body is visible on deck.', '03_04b': 'No person is visible.', '03_05': 'The captain is alive and determined. The figure in the fog is only a vague outline.', '03_05b': 'Quiet, solemn mood; no coffin visible.',
 '04_01': 'The figure behind the bench is only a vague long shadow without a face.', '04_01b': 'Lucy wears a long white nightgown.', '04_02': 'The nun wears a white cap.', '04_03': 'No blood and no medical instruments except the bag.', '04_03b': 'Only a small clean bandage.', '04_04b': 'Lucy sleeps in the background.', '04_05': 'The wolf looks in curiously; nobody is hurt.', '04_05b': 'The zookeeper is an elderly friendly man in a flat cap.',
 '05_01': 'No blood, no instruments.', '05_01b': 'The bat is far away against the sky.', '05_02': 'Peaceful, tender mood; she looks asleep.', '05_03': 'The Count is much younger here, with a black moustache and a pointed black beard. He is not looking at the couple.', '05_05': 'The pale woman resembles Lucy, but with cold eyes and darker hair; mouth closed. The child sleeps safely on the grass a few steps away from her.', '05_05b': 'No coffin visible.',
 '06_03': 'His shadow looks large but friendly.', '06_04': 'Exactly six people.', '06_04b': 'The five men are seen small from behind.', '07_01': 'Shown with sympathy.', '07_02': 'The rats are small and only seen at the edges of the light.', '07_04': 'Only two faint red lights, no figure.', '07_05': 'No blood; a clean bandage.', '07_05b': 'Mina is unharmed and safely in his arms.',
 '08_01': 'The mark is a small faint red spot, not a wound.', '08_02b': 'Exactly eight boxes, all closed.', '08_03': 'The Count is only partly visible outside the window.', '08_03b': 'He is younger, with a black pointed beard. No weapon.', '09_01b': 'The box is closed.', '09_02': 'The Count is younger, with a black pointed beard, seen from a distance.', '09_02b': 'Six people.', '09_04b': 'The rowers are seen only as distant silhouettes.',
 '10_03': 'The shapes in the snow are only vague wisps of mist, no women.', '10_04': 'The box is closed. No blood, nobody is hurt. Weapons are not raised at anyone.', '10_04b': 'No blood visible; peaceful and moving. The mark on her forehead is gone.', '10_05': 'The boy is about six years old with sandy hair.', '10_05b': 'The boy is about six years old with sandy hair.',
}
ANDERS = {}
def a(nummern, **wer):
    for n in nummern.split(): ANDERS.setdefault(n, {}).update({k.replace('_', '-'): v for k, v in wer.items()})
JUNG = "Count Dracula, now looking much younger: a tall, thin man of about fifty with a high aquiline nose, dark hair with a few white strands, black moustache and a pointed black beard, very pale skin, dressed all in black"
a('05_03 07_05b 08_03 08_03b', graf=JUNG); a('09_02', graf=JUNG + ', a cheap light yellow straw hat')
a('04_02', jonathan="Jonathan Harker, a very thin, pale young man of about twenty-five with neat brown hair, clean-shaven, white nightshirt"); a('02_01', jonathan="Jonathan Harker, a slim young man of about twenty-five with neat brown hair, white shirt with open collar, shaving foam on one cheek, a small cross on a chain around his neck")
a('04_01', lucy="Lucy, a young woman of nineteen with soft light golden-blonde hair, asleep, long white nightgown"); a('04_01b', lucy="Lucy, a sleepy young woman of nineteen with soft light golden-blonde hair, long white nightgown, barefoot")
a('04_03 04_04 04_04b 05_01 05_02', lucy="Lucy, a very pale young woman of nineteen with soft light golden-blonde hair, white high-necked nightgown, a black velvet ribbon around her neck")
a('07_04 09_01', mina="Mina, a pale, tired young woman of about twenty-three with long loose dark brown hair, white high-necked nightgown")
a('08_01 09_02b 09_03 09_04 10_01', mina=FIG['mina'] + ', a small faint red spot on her forehead')
a('10_01b 10_03', mina="Mina, a pale young woman with dark brown hair, wrapped in a thick brown fur coat, a small faint red spot on her forehead"); a('10_04b', mina="Mina, a young woman with dark brown hair, thick brown fur coat, a clear smooth forehead")
a('10_02 10_02b 10_04 10_04b', jonathan="Jonathan Harker, a slim young man with tired face and hair that has turned almost white, thick dark fur coat", arthur="Arthur Holmwood, a tall young nobleman with curly blond hair, thick brown fur coat")
a('08_01 08_01b 08_02b 08_03 09_01 09_02b 09_03 09_04 10_01', jonathan="Jonathan Harker, a slim young man of about twenty-five with a tired face and hair that has turned white, clean-shaven, dark grey suit")
a('10_05 10_05b', jonathan="Jonathan Harker, a happy man of about thirty-two with short white-streaked hair, light summer suit", mina="Mina, a happy woman of about thirty with dark brown hair pinned up, light blue dress"); a('10_05', helsing="Professor Van Helsing, a cheerful old man with a broad forehead, white hair brushed back, big bushy eyebrows, black frock coat")
a('08_02', arthur="Arthur Holmwood, a tall, handsome young nobleman with curly blond hair, very elegant grey morning coat and a black top hat")
drucken('dracula', 'Dracula', 'dr', 10, STIL, ZEIT, FIG, REF_TEXT, NAMEN, FIGUREN, SONDER, ANDERS,
        ['Der Graf sieht in Kapitel 1 bis 2 alt aus (weißer Schnurrbart), ab Kapitel 5 jünger mit schwarzem Spitzbart. So steht es im Buch.', 'Jonathans Haar wird nach der Nacht in Kapitel 7 weiß, auch das steht im Buch.', 'Von Kapitel 8 bis 10 hat Mina einen kleinen roten Fleck auf der Stirn, im letzten Kampfbild ist er weg.', 'Kein Umhang mit rotem Futter und hohem Kragen, kein Blut, keine Ähnlichkeit mit Verfilmungen.'],
        neg_dazu='bared fangs, cape with red lining, high stand-up cape collar, coffins', ding=DING, erwartet=90)
