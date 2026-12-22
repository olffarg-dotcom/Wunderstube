# Erzeugt die Bild-Prompts für Robinson Crusoe aus den **Bild:**-Zeilen der Drehbücher (drehbuch-kapitel-01.md … -12.md).
# Aufruf: python3 tools/erzeugen/bildprompts_robinson.py > /mnt/project-files/buecher/robinson/texte/bildprompts-robinson.md
# (nach tools/erzeugen/robinson.py, weil die Suchbild-Gegenstände aus den Level-Dateien kommen)
# Stil wie bildstil-v0.2 (kolorierter Holzstich), Tropeninsel im 17. Jahrhundert, Meeres- und Pflanzenfarben†. Keine Künstler- oder Filmnamen.
# Motivbeschreibung deutsch (aus dem Drehbuch), Rahmen englisch. Figuren je Bild von Hand eingetragen.
import glob, json, os, re
TEXTE = '/mnt/project-files/buecher/robinson/texte'
STIL = ("Wood engraving illustration in the style of classic adventure book illustrations, delicately hand-colored: fine black "
        "engraved linework with parallel hatching and cross-hatching remains dominant, soft transparent watercolor washes in a warm, muted palette "
        "(sea blue-green, sand ochre, palm green, earth brown, faded coral), warm aged-paper tone in the highlights. "
        "Adventurous mood, suitable for children. Mobile game scene: vertical portrait format 9:16, full-bleed: the illustration fills the entire frame from "
        "edge to edge, no paper margin, no vignette. One clear main subject with a strong readable silhouette, large simple shapes, little fine detail.")
STIL_REF = STIL.split(' Mobile game scene')[0] + " Character reference: full body, standing, front view, plain light paper background, no scenery."
ZEIT = 'Period: second half of the 17th century (three-masted wooden sailing ships, clothing and tools of about 1650 to 1690).'
NEG = ("text, letters, numbers, signatures, monograms, initials in the corners, watermarks, logos, frames, borders, paper margin, white edges, "
       "vignette, oval cut-out, speech bubbles, modern objects, photorealism, 3D render, anime, cartoon style, neon or saturated colors, blood, wounds, "
       "corpses, bones, skulls, dead animals, smoking, pipes, nudity, ethnic caricature, exaggerated facial features, stereotypes, face paint, feather headdress, "
       "a kneeling or submissive servant, resemblance to any film actor or film set, deformed hands, extra fingers, distorted faces, cluttered composition")
# Figuren: Buchangaben + Ergänzungen (†); Begründung in REF_TEXT
FIG = {
 'jung': "young Robinson Crusoe, a slim Englishman of about twenty with shoulder-length wavy brown hair, clean-shaven, open curious face, white linen shirt, plain dark blue wool jacket, brown knee breeches, stockings and buckled shoes",
 'frueh': "Robinson Crusoe in his first island years, a lean, tanned Englishman of about twenty-eight with tousled shoulder-length brown hair and a short brown beard, worn open white linen shirt, frayed brown knee breeches, no jacket, simple leather belt",
 'fell': "Robinson Crusoe of the later island years, a weathered, tanned man of about fifty with a short greying brown beard and a long moustache, tall shapeless goatskin cap with a flap at the back, goatskin jacket reaching the thighs with the hair outside, wide goatskin knee-length breeches, broad goatskin belt, goatskin leggings",
 'alt': "elderly Robinson Crusoe back in Europe, a weathered man of about fifty-five with neat grey shoulder-length hair and a short trimmed grey beard, dark brown knee-length coat, white cravat, breeches, boots, plain dark hat",
 'vater': "Robinson's father, a dignified, frail old merchant with white hair and a short white beard, dark house gown with a white collar, small dark cap",
 'xury': "Xury, a bright, friendly Moorish boy of about thirteen with short curly black hair and brown skin, knee-length sand-coloured tunic, blue sash, bare feet",
 'kapitaen-portugal': "the Portuguese captain, a kind, stout man of about forty-five with a dark, neatly trimmed beard, dark green coat with brass buttons, white collar, wide-brimmed dark hat",
 'freitag': "Friday, a handsome, strong, slender young Carib man of about twenty-six with long straight black hair, high forehead, lively bright eyes, warm brown skin, an intelligent, friendly expression; light linen knee-length trousers, short goatskin jacket, small hareskin cap",
 'freitags-vater': "Friday's father, a thin, dignified old Carib man with long grey hair, warm brown skin and a deeply lined kind face, a plain knee-length woven wrap and a blanket around his shoulders",
 'spanier': "the Spaniard, a gaunt, brave man of about forty with a full black beard and dark hair, torn white shirt, worn dark breeches, bare feet",
 'kapitaen-england': "the English captain, an upright man of about forty with reddish-brown tied-back hair, clean-shaven, long dark blue coat, white neckcloth, buff breeches, buckled shoes",
}
REF = {k: f'ref_{k}' for k in FIG} | {'jung': 'ref_robinson-jung', 'frueh': 'ref_robinson-erste-jahre', 'fell': 'ref_robinson-fellkleidung', 'alt': 'ref_robinson-alt', 'vater': 'ref_robinsons-vater'}
REF_TEXT = {
 'jung': 'Buch: ein junger Mann aus York, keine Beschreibung. Aussehen ganz †.',
 'frueh': 'Buch: Leinenhemd und Kniehosen beim Schwimmen zum Wrack. Haar und Bart †.',
 'fell': 'Buch: hohe Mütze mit Klappe, Jacke und weite Kniehose aus Ziegenfell, breiter Gürtel, kurzer Bart mit langem Schnurrbart. Haarfarbe †.',
 'alt': 'Aussehen †; im Buch ist er bei der Rückkehr Mitte fünfzig.',
 'vater': 'Buch: alt, gichtkrank, würdevoll. Aussehen †.',
 'xury': 'Buch: Junge aus Saleh, ohne Beschreibung. Aussehen †, mit Würde, keine Klischees.',
 'kapitaen-portugal': 'Buch: gütiger Kapitän, ohne Beschreibung. Aussehen †.',
 'freitag': 'Buch: stattlich, schlank, etwa sechsundzwanzig, langes schwarzes, nicht krauses Haar, hohe Stirn, lebhafte Augen; Leinenhose, Fellwams, Hasenfellmütze. Mit Würde, keine Klischees.',
 'freitags-vater': 'Buch: alter Mann, ohne Beschreibung. Aussehen †, mit Würde.',
 'spanier': 'Buch: weißer Mann mit Bart, geschwächt, tapfer. Kleidung †.',
 'kapitaen-england': 'Buch: gutmütiger, ehrlicher Kapitän, ohne Beschreibung. Aussehen †.',
}
# Figuren je Bild; nicht genannt = keine Referenz
FIGUREN = {
 '01_01': ['vater', 'jung'], '01_01b': ['jung'], '01_02': ['jung'], '01_02b': ['jung'], '01_04': ['jung'], '01_04b': ['jung'],
 '02_01b': ['jung'], '02_02': ['jung'], '02_02b': ['jung', 'xury'], '02_03': ['jung'], '02_03b': ['jung', 'xury'], '02_04': ['xury', 'jung'], '02_04b': ['jung', 'xury'], '02_05b': ['xury', 'jung'],
 '03_01b': ['xury', 'kapitaen-portugal', 'jung'], '03_02': ['jung'], '03_02b': ['jung'], '03_03': ['jung'], '03_03b': ['jung'], '03_05': ['jung'], '03_05b': ['jung'],
 '04_01': ['frueh'], '04_01b': ['frueh'], '04_02': ['frueh'], '04_02b': ['frueh'], '04_03': ['frueh'], '04_03b': ['frueh'], '04_04b': ['frueh'], '04_05': ['frueh'], '04_05b': ['frueh'], '04_06': ['frueh'], '04_06b': ['frueh'],
 '05_01': ['frueh'], '05_01b': ['frueh'], '05_02': ['frueh'], '05_02b': ['frueh'], '05_03': ['frueh'], '05_03b': ['frueh'], '05_04b': ['frueh'], '05_05': ['frueh'], '05_05b': ['frueh'], '05_06': ['frueh'], '05_06b': ['frueh'],
 '06_01b': ['frueh'], '06_02': ['frueh'], '06_02b': ['frueh'], '06_03': ['frueh'], '06_03b': ['frueh'], '06_04': ['frueh'], '06_05': ['frueh'], '06_05b': ['frueh'],
 '07_01': ['frueh'], '07_01b': ['frueh'], '07_02': ['frueh'], '07_02b': ['frueh'], '07_03': ['frueh'], '07_03b': ['fell'], '07_04': ['fell'], '07_04b': ['fell'], '07_05b': ['fell'], '07_06': ['fell'], '07_06b': ['fell'],
 '08_01': ['fell'], '08_01b': ['fell'], '08_02': ['fell'], '08_02b': ['fell'], '08_03': ['fell'], '08_04': ['fell'], '08_04b': ['fell'], '08_05': ['fell'], '08_05b': ['fell'],
 '09_01': ['fell'], '09_02': ['fell'], '09_02b': ['fell'], '09_03': ['fell'], '09_03b': ['fell'], '09_04': ['freitag'], '09_04b': ['fell', 'freitag'], '09_05': ['fell', 'freitag'], '09_05b': ['freitag', 'fell'],
 '10_01': ['freitag', 'fell'], '10_01b': ['freitag', 'fell'], '10_02': ['freitag', 'fell'], '10_02b': ['fell', 'freitag'], '10_03': ['freitag', 'fell'], '10_03b': ['freitag', 'fell'],
 '10_04': ['fell', 'freitag'], '10_04b': ['fell', 'spanier', 'freitag'], '10_05': ['freitag', 'freitags-vater', 'fell'], '10_05b': ['fell', 'freitag', 'freitags-vater', 'spanier'],
 '11_01b': ['fell', 'freitag'], '11_02': ['fell', 'kapitaen-england', 'freitag'], '11_02b': ['fell', 'kapitaen-england'], '11_03': ['freitag'], '11_04b': ['fell', 'freitag'], '11_05b': ['kapitaen-england', 'fell'],
 '12_01': ['kapitaen-portugal', 'alt', 'freitag'], '12_01b': ['alt', 'kapitaen-portugal'], '12_02': ['freitag', 'alt'], '12_02b': ['freitag'], '12_03b': ['alt'],
}
WRAP = 'Friday does not wear the goatskin clothes yet: he wears only a knee-length woven wrap around the hips, bare chest, no cap, no paint, no ornaments.'
REISE = 'Friday wears warm European travelling clothes: a brown wool coat, scarf, breeches and boots, no cap; he is a respected companion.'
SONDER = {
 '01_01': 'Calm, serious conversation.', '02_02': 'Muley is a strong, dignified Moorish man of about thirty with a short black beard, plain light robe and dark red cap.',
 '02_02b': 'Muley is a strong, dignified Moorish man of about thirty with a short black beard, plain light robe and dark red cap. Robinson wears a simple light tunic and trousers instead of his jacket.',
 '02_01b': 'Robinson wears a plain light tunic and trousers, no jacket.', '02_03': 'Robinson wears a plain light tunic and trousers, no jacket. Muley is a strong swimmer, unhurt. No gun in the picture.',
 '02_03b': 'Robinson wears a plain light tunic and trousers, no jacket.', '02_04': 'Robinson wears a plain light tunic and trousers. The lion is asleep and alive. One single water jug and one single anchor, both large in the foreground.',
 '02_04b': 'Robinson wears a plain light tunic and trousers. The lion skin is simply a flat tawny hide, no head.', '02_05b': 'Robinson wears a plain light tunic and trousers.',
 '03_01': 'No people recognisable in detail.', '03_01b': 'The captain from the reference is dignified. The boy looks serious; a sad, thoughtful farewell. Robinson wears a plain light tunic and trousers.',
 '03_02': 'Only Robinson works in the field.', '03_03': 'Only four men in the room. No enslaved people shown.', '03_05b': 'No bodies on the beach, only the hats, the cap and the shoes.',
 '04_01': 'He swims in his breeches. The ship lies close, large and slanting, its bow low in front, its stern high.', '04_02': 'He wears breeches and shirt, waist-deep in water.',
 '04_04': 'Robinson is completely alone in the whole picture: exactly one single man stands on the raft and steers with a pole, there are no other people anywhere.',
 '06_01': 'Robinson is a tiny lone figure in the foreground. The sea is completely empty: no ship, no boat, no sail anywhere in the picture.',
 '04_03': 'Interior of a slanting ship cabin.', '05_01': 'The marks on the post are only plain notches, no writing.', '05_05b': 'Dreamlike, solemn, not gory. The fiery figure has no clear face.',
 '05_04': 'No person in the picture. The crowbar is large and lies alone on the sand.', '06_04b': 'The boy is about ten years old with brown hair, clothes of about 1640.', '06_05': 'The turtle, the lamb and the dog are well apart from each other.',
 '07_03b': 'Robinson is bareheaded or wears the goatskin cap.', '07_04': 'The small saw hangs clearly visible at the front of the belt, the basket is visible beside the shoulder, the umbrella is closed or open in one raised hand, away from the cap.',
 '07_05': 'Robinson is only a tiny figure in the boat.', '08_01': 'Exactly one single footprint in the whole picture, very large in the foreground. The sand everywhere else is completely smooth: no other prints, not even his own. Robinson stands on the grass edge.',
 '08_02': 'Exactly one large footprint in the sand.', '08_03b': 'No person in the picture, only the parrot.', '08_04': 'An empty peaceful beach, nothing lies on the sand.', '08_05': 'Only two glowing eyes in the dark, no body visible.',
 '09_02': 'Robinson bends over the open chest. The two brass kettles stand together, the single copper chocolate pot stands apart from them. Money bags lie at the edge of the chest.',
 '09_03': 'Everything in the dream is small, misty and friendly, nobody is hurt.', '09_04': WRAP + ' The pursuers are only small distant figures.', '09_04b': WRAP + ' Friday stands upright, cautious; Robinson puts his gun on the ground.',
 '09_05': WRAP + ' Both sit side by side as equals.', '10_01': 'Nobody is hurt, no animal visible. Friday stands upright.', '10_04': 'The figures on the beach are tiny and distant.',
 '10_04b': 'The Spaniard is weak but unhurt.', '10_05': 'Tender, joyful reunion.', '10_05b': 'All four sit at the same table as equals.',
 '11_01': 'View through a spyglass without a round frame: the picture fills the whole format. The three prisoners stand close together, hands tied in front; one of them raises both tied hands high.',
 '11_02': 'The mate and the passenger are plain Englishmen of about thirty-five.', '11_03': 'The mate is a plain Englishman in a brown jacket.', '11_04': 'The hidden figures are only dark silhouettes.', '11_05': 'No fighting.',
 '12_01': 'The captain is now an old man of about seventy-five with white hair and a white beard, same kind face. Robinson wears neat clothes; Friday wears a neat brown European coat and stands as a respected companion.',
 '12_01b': 'The captain is now an old man of about seventy-five with white hair and a white beard, same kind face.', '12_02': REISE + ' Comical, light-hearted scene, the bear is unhurt.', '12_02b': REISE + ' The bear is alive and unhurt.',
 '12_03': 'The riders are small. The wolves are at a distance.', '12_03b': 'The people wave in greeting.',
}
SUCH = {}
for f in glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'buecher', 'robinson', 'levels', '*.json')):
    lv = json.load(open(f, encoding='utf-8'))
    for st in lv['schritte']:
        if st['mechanik'] == 'suchbild':
            SUCH[lv['id'][2:].replace('_l', '_')] = [z['name'].replace('†', '') for z in st['ziele'] + st['stoerer']]

def prompt(name, motiv, quelle):
    nr = re.match(r'rc(\d\d_\d\db?)_', name).group(1)
    figuren = FIGUREN.get(nr, []); refs = [REF[f] for f in figuren]
    zusatz = [SONDER[nr]] if nr in SONDER else []
    if nr in SUCH: zusatz.append('This is a hidden-object picture: each of the following must be clearly visible exactly once, well separated from the others, large enough to tap '
                                 'with a finger and easy to point at (named in German): ' + '; '.join(SUCH[nr]) + '.')
    teile = [STIL, ZEIT]
    if refs: teile.append('Use the uploaded images as references for the characters.')
    if figuren: teile.append('Characters: ' + '; '.join(f'({i}) {FIG[f]}' for i, f in enumerate(figuren, 1)) + '.')
    teile.append(f'Scene (described in German): {motiv}' + (' ' + ' '.join(zusatz) if zusatz else ''))
    teile.append('Camera and lighting as the scene suggests; one clear main subject, the background simple. The painted scene continues past all four edges of the picture: no brushed, faded or torn paper edge, no border line. All four corners show only scenery: no initials, no signatures, no marks.')
    teile.append(f'Avoid: {NEG}.')
    return f"### {name}.png · Referenzbilder: {', '.join(refs) if refs else 'keine'} · {quelle}\n```\n" + ' '.join(teile) + '\n```\n'

print('# Geschichten-Spiel – Bild-Prompts Robinson Crusoe')
print('Stand: 22.12.2026 · Gehört zu: bildstil-v0.2.md, spielplan-v0.1.md, drehbuch-kapitel-01 bis -12.md · erzeugt mit tools/erzeugen/bildprompts_robinson.py\n')
print('## 0. Festlegungen')
print('- Stil wie bildstil-v0.2 (dezent kolorierter Holzstich), Tropeninsel im 17. Jahrhundert, Meeres- und Pflanzenfarben†. Keine Künstler- oder Filmnamen. Randlos 9:16.')
print('- Rahmen englisch, Motiv deutsch wörtlich aus der **Bild:**-Zeile des Drehbuchs.')
print('- Dateinamen: `rcNN_MM_…` (Kapitel, Level), Lösungsbild mit `b`; Ordner buecher/robinson/bilder/.')
print('- Für Kinder: keine Toten, kein Blut, keine Knochen am Strand, keine Pfeifen, keine toten Tiere.')
print('- Freitag, sein Vater, Xury und Muley mit Würde, auf Augenhöhe, keine Klischees. Sklavenhandel wird nicht abgebildet.')
print('- Schiffe am Horizont, die die KI ungefragt ergänzt hat, wurden in 16 Bildern nachträglich herausretuschiert (Robinson ist allein auf der Insel).')
print('- Referenzbilder zuerst erzeugen.\n')
print('## 1. Referenzen\n')
for k in REF:
    print(f'### {REF[k]}.png · Referenzbilder: keine · Robinson Crusoe')
    print(f'Motiv: {REF_TEXT[k]}')
    print('```\n' + f'{STIL_REF} {FIG[k][0].upper() + FIG[k][1:]}. Avoid: {NEG}.' + '\n```\n')
anzahl = 0; gesehen = set()
for kap in range(1, 13):
    text = open(f'{TEXTE}/drehbuch-kapitel-{kap:02d}.md', encoding='utf-8').read()
    titel = re.search(r'Drehbuch Kapitel \d+ „([^“]+)“', text).group(1)
    print(f'## Kapitel {kap} – {titel}\n')
    for zeile in re.findall(r'\*\*Bild:\*\* (.+)', text):
        for name, motiv in re.findall(r'`(rc\d\d_\d\db?_[a-z0-9-]+)\.png` – (.+?)(?= · Lösungsbild |$)', zeile):
            motiv = re.sub(r'^Suchbild: ', '', motiv.replace('†', ''))
            print(prompt(name, motiv.rstrip('.') + '.', f'Robinson Crusoe Kapitel {kap}')); anzahl += 1; gesehen.add(name[2:].split('_')[0] + '_' + name.split('_')[1])
fehlt = (set(FIGUREN) | set(SONDER) | set(SUCH)) - gesehen
assert not fehlt, fehlt
assert anzahl == 120, anzahl
print(f'<!-- {anzahl} Szenen- und Lösungsbilder, {len(REF)} Referenzbilder -->')
