# Erzeugt die Bild-Prompts für „Blindsicht“ aus den **Bild:**-Zeilen der Drehbücher (drehbuch-kapitel-01.md … -12.md).
# Aufruf: python3 tools/erzeugen/bildprompts_blindsicht.py > /mnt/project-files/buecher/blindsight/texte/bildprompts-blindsicht.md
# Stil wie bildstil-v0.2 (kolorierter Holzstich), hier kalt und dunkel; Technik von 2082 im Stil eines alten Stichs†. Keine Künstler- oder Filmnamen.
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bs_daten import T
TEXTE = '/mnt/project-files/buecher/blindsight/texte'
STIL = ("Wood engraving illustration in the style of classic 19th-century science-adventure book illustrations, delicately hand-colored: fine black "
        "engraved linework with parallel hatching and cross-hatching remains dominant, soft transparent watercolor washes in a cold, dark, muted palette "
        "(ink black, steel blue, slate grey, bone white). "
        "Eerie, lonely, thoughtful mood. Mobile game scene: vertical portrait format 9:16, full-bleed: the illustration fills the entire frame from "
        "edge to edge, no paper margin, no vignette. One clear main subject with a strong readable silhouette, large simple shapes, little fine detail.")
STIL_REF = STIL.split(' Mobile game scene')[0]
ZEIT = 'Setting: a plausible spacecraft and cities of the late 21st century, drawn as if by a master wood engraver.'
NEG = ("text, letters, numbers, readable screens, signatures, monograms, initials in the corners, watermarks, logos, frames, borders, paper margin, white edges, "
       "vignette, oval cut-out, speech bubbles, photorealism, 3D render, anime, cartoon style, neon or saturated colors, blood, wounds, gore, "
       "severed parts, weapons being fired, nudity, bare skin below the collarbone, vampire cape, gothic castle, octopus or squid with suckers, faces on alien creatures, "
       "additional people who are not mentioned in the scene, alien objects or thorny shapes that are not mentioned in the scene, planets or ships that are not mentioned, resemblance to any film actor or film design, deformed hands, extra fingers, distorted faces, cluttered composition")
BORD = 'plain close-fitting slate-grey ship overalls'
FIG = {
 'siri': f"Siri Keeton, a lean, narrow man in his early thirties, pale, short dark brown hair, clean-shaven, a smooth, attentive, strangely expressionless face with grey eyes, {BORD}",
 'sarasti': "Jukka Sarasti, a vampire commander: extremely tall and lean man, about a head and a half taller than everyone else, very long limbs and long fingers, chalk-white skin, angular face, short black hair, a dark smooth wraparound visor completely hiding his eyes, plain close-fitting black ship overalls, no cape",
 'sarasti-ohne': "Jukka Sarasti without his visor: extremely tall and lean man, about a head and a half taller than everyone else, very long limbs and long fingers, chalk-white skin, angular face, short black hair, no visor, naked pale reddish eyes that shine like a cat's eyes, plain close-fitting black ship overalls, no cape",
 'bates': "Amanda Bates, an athletic woman in her late thirties with a completely shaved head, rust-brown eyebrows, a calm, alert, upright soldier's bearing, plain charcoal-grey ship overalls with a high collar",
 'szpindel': f"Isaac Szpindel, a gaunt, wiry man of about forty with a high forehead, very dark, unruly short hair and a long lively face with a crooked ironic smile, {BORD}, thick iridescent data gloves shimmering like dragonfly wings on both hands",
 'james': f"Susan James, a woman in her mid-thirties with chin-length dark-blonde hair and a clever, warm, open face, {BORD} with a pale blue collar",
 'cunningham': "Robert Cunningham, a dark-haired man in his mid-forties with hollow cheeks, a chin straight as a ruler and an almost motionless waxen face, plain dark grey ship overalls with a biologist's apron-like vest, a thin cigarette in one hand",
 'chelsea': "Chelsea, a slender young woman in her late twenties with a big, soft, floating cloud of dark hair, warm brown eyes and an open smile, a simple high-necked dark green dress, a small softly glowing greenish butterfly drawn on her cheek",
 'pag': "Robert Paglino, called Pag, a lively man in his early thirties with tousled brown hair, round glasses, stubble and a broad mocking grin, a rumpled brown jacket over a plain shirt",
 'jim': "Jim, an upright man in his late fifties with short grey hair, a weathered, disciplined, sad face, a long plain dark coat",
 'helen': "Helen, a beautiful cool-looking woman who appears about thirty-five, long smooth chestnut hair, a perfect distant smile, a simple high-necked pale dress",
 'theseus': "the spaceship Theseus seen from outside: a very long, slender, dark steel vessel, rounded armoured back like the carapace of a crustacean, plates overlapping, tapering to a narrow bow that ends in a small dome, a thicker drum-shaped belly in the middle, a flared ring-shaped drive at the stern, no wings, no windows, no flags",
 'trommel': "the drum of the Theseus from inside: a huge rotating cylindrical hall, the floor curves up on both sides and closes overhead; along the central axis runs a bundle of thick pipes; on the curved floor a small galley with a curved conference table and stools, workbenches, two spiral stairways leading up to the axis; dim bluish light, no people",
 'rorschach': "Rorschach, a gigantic alien structure: a twisted, knotted crown of thorns as large as a city, matt black like burnt wood, countless ribbed, spiky, curved spires, arches and loops growing into each other, dull dark-red glow in the cracks, faint lightning between the thorns, no windows, no lights in rows, no right angles",
 'scrambler': "a scrambler, an alien creature: a compact smooth ball-shaped body without head, face or mouth, from which exactly nine very long, thin, bony arms radiate, each arm a chain of about twelve stiff segments with clearly visible angular joints like a spine or a crab leg, all arms equally solid, grey glossy skin with fine shifting dark-blue mosaic patterns, tiny dark eye-dots all over the skin; it floats weightless",
 'grunt': "a grunt, a military robot: a squat egg-shaped body of dull grey-green armour plates, about chest-high, a cluster of small round lenses at the front, several folded insect-like metal limbs tucked against the body, no weapons visible",
}
ORT = {'theseus', 'trommel', 'rorschach', 'scrambler', 'grunt'}
REF = {k: f'ref_{k}' for k in FIG}
AUS = {'sarasti-ohne': 'ref_sarasti'}
REF_TEXT = {
 'siri': 'Buch: Mensch mit unbewegtem Gesicht. Alter und Aussehen †.', 'sarasti': 'Buch: sehr groß, überlange Glieder, kalkweiß, umlaufendes dunkles Visier. Haar †.', 'sarasti-ohne': 'Buch: ohne Visier, Augen reflektieren wie bei einer Katze.',
 'bates': 'Buch: kahlrasiert, rostfarbene Brauen, Majorin. Sonst †.', 'szpindel': 'Buch: fast schwarzes Haar, Zuckungen, Datenhandschuhe. Sonst †.', 'james': 'Buch: dunkelblond. Sonst †.',
 'cunningham': 'Buch: dunkelhaarig, hohlwangig, Kinn wie ein Lineal, Wachsgesicht, Zigarette.', 'chelsea': 'Buch: leuchtender Schmetterling, schwebendes Haar. Sonst †.', 'pag': 'Aussehen †.', 'jim': 'Aussehen †.', 'helen': 'Buch: wirkt zwanzig Jahre jünger. Aussehen †.',
 'theseus': 'Buch: Rückenpanzer, Kuppel am Bug, Trommel, Trichter. Form im Einzelnen †.', 'trommel': 'Buch: drehende Trommel, Messe, Treppen, Rohrbündel in der Achse.', 'rorschach': 'Buch: verdrehte Dornenkrone, schwarz, Bögen und Stacheln.',
 'scrambler': 'Buch: neun gegliederte Arme, kein Kopf, Augen am ganzen Körper.', 'grunt': 'Buch: gepanzert, eiförmig, viele Werkzeuge.',
}
NAMEN = [('siri', r'\bSiris?\b'), ('sarasti', r'\bSarastis?\b'), ('bates', r'\bBates\b'), ('szpindel', r'\bSzpindel\b'), ('james', r'\b(?:Susan|James|Michelle|Sascha)\b'), ('cunningham', r'\bCunningham\b'), ('chelsea', r'\bChelsea\b'),
         ('pag', r'\bPag\b'), ('jim', r'\bJim\b'), ('helen', r'\bHelen\b'), ('theseus', r'\bTheseus\b|das lange Schiff'), ('trommel', r'\bTrommel\b'), ('rorschach', r'\bRorschachs?\b'), ('scrambler', r'\bWesen\b'), ('grunt', r'\bRoboter[n]?\b')]
FIGUREN = {
 '01_01': [], '01_01b': [], '01_02': ['szpindel', 'james', 'bates', 'siri'], '02_01b': ['jim', 'siri', 'helen'], '02_03': [], '05_03b': ['trommel', 'siri'], '05_01': ['theseus'], '05_01b': [], '05_03': ['rorschach'], '05_04b': ['james', 'bates', 'szpindel'], '05_05': ['rorschach'], '05_05b': ['rorschach'],
 '06_02b': ['bates', 'siri', 'grunt'], '06_04': ['james', 'szpindel', 'bates', 'trommel'], '06_04b': ['sarasti', 'trommel', 'siri'], '07_01': ['rorschach'], '07_02': ['grunt'], '07_03b': [], '07_04b': ['bates', 'szpindel', 'james'], '07_05': ['james', 'szpindel', 'siri'], '08_01': [], '08_01b': ['bates', 'grunt', 'siri'], '08_02': ['james'], '08_02b': ['james', 'bates', 'siri'], '08_03': [],
 '08_03b': ['cunningham', 'siri', 'sarasti-ohne'], '08_04': ['theseus', 'rorschach'], '08_04b': [], '09_02': ['grunt', 'rorschach'], '09_02b': ['bates'], '09_03': ['siri', 'scrambler', 'grunt'], '09_03b': ['scrambler'], '09_04': ['scrambler', 'cunningham', 'james', 'bates', 'siri'],
 '09_04b': ['james', 'bates', 'sarasti-ohne'], '09_05b': ['siri'], '09_06': ['grunt', 'bates', 'siri', 'james', 'scrambler'], '09_06b': ['scrambler', 'james', 'bates', 'siri'], '10_01': ['scrambler'], '10_02': ['scrambler'], '10_02b': ['james', 'cunningham', 'sarasti-ohne', 'trommel'], '10_05': ['james', 'scrambler'],
 '10_05b': ['siri'], '10_04b': ['theseus', 'rorschach'], '10_06': [], '10_06b': ['siri', 'bates', 'james', 'cunningham'], '10_07b': ['siri'], '11_01b': ['siri'], '11_02': ['sarasti-ohne', 'siri', 'scrambler'], '11_03': ['siri', 'james', 'cunningham', 'sarasti-ohne'], '11_05': ['scrambler'], '12_01': ['rorschach', 'scrambler'],
 '12_02': ['theseus', 'rorschach'], '12_02b': ['scrambler'], '12_03': ['sarasti-ohne', 'siri'], '12_03b': ['siri', 'sarasti-ohne'], '12_04': ['grunt', 'siri'], '09_01b': ['siri', 'chelsea'], '12_04b': [], '12_05': ['siri'], '07_01b': [], '06_03': [], '06_03b': [], '03_04b': [], '04_04b': [], '03_01': [], '03_01b': [],
}
ANZUG = 'All people wear identical bulky silver-grey space suits like old deep-sea diving dress, with a round clear helmet; faces visible through the glass.'
SCHWEBEN = 'Weightless: people and things float.'
BEN = 'Big Ben is a gigantic dark gas planet, almost black with dull red-brown cloud bands, never bright, no rings.'
SCHEIBE = 'In this picture the creature is a young one: its body is a flat disc instead of a ball, still nine long segmented arms.'
SONDER = {
 '01_01': 'Two boys of about eight are the main figures; Pag has tousled brown hair and round glasses, Siri is thin with short dark hair. Plain modern children\'s clothes. Nobody is hurt.', '01_01b': 'Only two boys of about eight in the picture: Pag with round glasses, Siri with short dark hair. Nobody is hurt, nobody lies on the ground.',
 '01_02': SCHWEBEN + ' Everyone is wrapped in grey sheets up to the shoulders except Bates, who is dressed. Very thin, tired people after long sleep. Exactly five capsules.', '01_02b': 'Both wrapped in grey sheets up to the neck.', '01_03': 'No other persons. A drawn star map of light, no writing.', '01_04': SCHWEBEN, '01_04b': SCHWEBEN,
 '02_01': 'Empty smooth beige void, no furniture.', '02_01b': 'The sleepers wear plain white gowns and smooth helmets covering the face; the lying woman is not recognisable.', '02_02': 'Main hidden objects large. The inhaler is a small white device held up clearly in Jim\'s hand in the foreground. The very tall pale woman has black hair, a dark coat and yellow shining eyes.', '02_02b': 'Siri is seen from behind at a window.',
 '02_04': 'Siri wears dark simple clothes. The moon is clearly visible.', '03_04': 'Siri wears dark simple clothes. Pag appears only as a floating image of light.', '03_05': 'Dim red light. Siri wears dark simple clothes. High-necked dress. No drinks with labels.', '03_05b': 'Symbolic picture.', '03_03b': 'Sarasti wears his dark visor. His teeth are slightly pointed, the smile is subtle.',
 '03_04b': 'Prehistoric scene, simple fur clothing; the tall pale figure has very long limbs. No crosses except the timber beams.', '04_01': BEN + ' The big egg-shaped machine dives in a sheath of flame. Our own scout is a small slim human space probe with solar panels at the top.', '04_01b': BEN, '04_02b': BEN + ' The machines are egg-shaped with an open funnel mouth and stub fins.', '04_03': 'Everyone in the picture is clearly separated.',
 '04_04': SCHWEBEN + ' Michelle is Susan James with a softer, shy face.', '05_01': BEN, '05_01b': BEN, '05_03': BEN + ' In this picture Rorschach is a ghostly, smoky, semi-transparent tangle of glass. The mirrors are large round thin discs in the foreground. No people.', '05_04': 'The man is a neutral middle-aged European clerk. All signs are invented scribbles, not Chinese characters.', '05_04b': 'Sascha is Susan James with a cheeky broad grin.',
 '05_05': 'Rorschach is a ghostly, semi-transparent tangle here. No people.', '05_05b': BEN + ' No people.', '06_01': 'Szpindel and Michelle are only black silhouettes in the background.', '06_01b': 'The arm is thin, dark, bony with many joints, only half visible.', '06_03': 'Cutaway view, no people.', '06_03b': 'No people.', '06_04b': 'Sarasti wears his dark visor and floats in the centre; the others stand on the curved floor.', '06_05': 'One woman, four overlapping faces of the same woman, no other person.',
 '07_01': 'The shuttle is small, stubby and dark, without wings. The dome tent is pale and small. No people.', '07_01b': ANZUG, '07_02': ANZUG + ' The tent is a steel-grey inflated bubble as large as a small car. The battery is a clearly visible metal cylinder floating in the middle. The fourth person stands alone in front of the tent.', '07_02b': ANZUG,
 '07_03': 'Chelsea and Siri are fully dressed.', '07_03b': 'The boy is about ten, seen from behind, pyjamas. Only shadows of the two parents, standing apart.', '07_04': ANZUG, '07_04b': ANZUG, '07_05b': 'The arm is grey, glossy, bony, with too many joints. Seen from inside the capsule, no people except perhaps a hand.', '07_06': 'Bates is younger here with very short cropped rust-brown hair and a plain olive uniform without insignia. The other woman is a stern woman of about forty in plain grey prison clothes. A small flat metal device lies on the table; it does not look like a gun.', '07_06b': 'Bates is younger here with very short cropped rust-brown hair and a plain olive uniform without insignia. The other woman is a stern woman of about forty in plain grey prison clothes.',
 '08_01': 'Cutaway like an ant hill, tiny figures in silver-grey space suits.', '08_01b': ANZUG, '08_02': ANZUG + ' The five signs are large, simple and pale.', '08_02b': 'A quiet, respectful mourning scene: the body is completely covered by a sheet.', '08_03': 'Grainy, monochrome. The two outlines stand clearly beside each other inside the bright hole: a person in a space suit and a round body with thin segmented arms.', '08_04': BEN, '08_03b': 'Siri lies on a couch, covered with a blanket up to the chest.',
 '09_01': 'Both fully dressed in simple clothes; the green butterfly glows on the fabric at her shoulder. A quiet quarrel.', '09_01b': 'Chelsea and Siri sit at the two ends of a sofa, fully dressed.', '09_02': ANZUG, '09_02b': ANZUG, '09_03': ANZUG + ' ' + SCHEIBE + ' The creature is large and clearly visible in the middle.', '09_03b': ANZUG + ' ' + SCHEIBE, '09_04': SCHEIBE + ' It is only a transparent image of light above the table.', '09_05b': 'The laughing boy is about seven with short dark hair; only this dream part may have warm strong colours.', '09_05': 'Simple everyday clothes.', '09_06': ANZUG + ' Sascha is Susan James. The net thrower is a big cone-shaped device on a tripod.', '09_06b': ANZUG,
 '10_01': 'Exactly two creatures, one in each cage. The wrapped gripper arm hangs from the ceiling under a cloth. The sensor is a round lens head on the wall. No people.', '10_02': 'Cross-section through the wall. Exactly two creatures, one on each side. No people.', '10_02b': 'Sarasti floats high above the others.', '10_03': 'No creature in pain is shown; the image of the cages is only a blurred glow.', '10_03b': 'The two creatures are ball-shaped with nine long segmented arms, pale, unhurt.', '10_04': 'Bates and Siri are small and seen from behind. The machines are rusty cubes.', '10_04b': BEN + ' No people.',
 '10_06': 'Three horizontal bands blending into each other without frame lines.', '10_06b': 'There is one empty chair at the head of the table; exactly four people.', '10_07': 'Siri wears dark simple clothes. No face in any of the glowing windows.', '10_07b': 'Siri wears dark simple clothes.', '11_01': BEN, '11_01b': 'Pale blue corridor light.', '11_02': 'A calm moment, no violence.', '11_02b': 'Only Siri\'s face, unhurt.', '11_03': 'A smooth clean white cast on the right forearm, no wound.', '11_03b': 'Only Siri.', '11_04': 'Siri\'s hand is healed.', '11_04b': 'Symbolic picture, only Siri and his shadow.', '11_05': 'One single creature. The tiny blue dot is the distant Earth. The waves consist of colourful tangled shapes without letters.',
 '11_05b': SCHWEBEN, '12_01': 'Exactly two fleeing creatures, far apart from the chain. The gun is a plain rusty cube with a short closed barrel. The torn chamber is a white balloon-like module. No people.', '12_01b': 'Red alarm light.', '12_02': 'One single tiny figure in a silver-grey space suit in a round airlock. The torn laboratory looks like a crumpled white snowdrift with a dark crack.', '12_02b': 'Two separate figures: in the foreground from behind a person in a silver-grey space suit; far away a small black silhouette of a space suit wrapped by thin segmented arms, against pale green aurora.',
 '12_03': 'The faces are transparent masks of light, unhurt, eyes intact, expressions of silent sorrow.', '12_03b': 'Only Siri and Sarasti, in profile facing each other.', '12_04': 'The very tall figure behind Siri is only a black shadow without details.', '12_04b': BEN + ' It eclipses a blinding light behind it. No sun visible. No people.', '12_05': 'Siri is seen through the small window. The fragments are small floating glowing pictures.', '12_05b': 'Close portrait, only Siri, looking straight at the viewer.',
}
OHNE_BORD = {'02_01', '02_02', '02_02b', '02_04', '03_04', '03_05', '07_03', '09_01', '09_01b', '09_05', '10_07', '10_07b', '02_01b'}   # Siri auf der Erde: Alltagskleidung
SUCH = {f'{k:02d}_{l:02d}': next(e[2] for e in v if isinstance(e, tuple) and e[0] == 'such') for (k, l), v in T.items() if any(isinstance(e, tuple) and e[0] == 'such' for e in v)}

IM_BAU = {'06_03', '06_03b', '07_01b', '07_02', '07_02b', '07_04', '07_04b', '08_01', '08_01b', '08_02', '08_03', '08_04b', '09_02b', '09_03', '09_03b', '09_06'}
BAU = 'Inside the alien structure: twisted organic tunnel, black ribbed glistening walls like petrified intestines, a dull ember-red glow in the cracks, thin mist.'

# Nachbesserungen nach Sichtung der ersten Bilder (22.12.2026)
NACH = {
 '04_02b': 'Only clouds and machines: below the clouds there is nothing but more clouds, no ground, no buildings, no city.',
 '05_01b': 'Deep space high above cloud tops: no ground, no buildings, no city, no landscape, no aircraft, no spaceship. The bright thin trail is cut twice; its middle piece is shifted sideways. Around the shifted piece a faint ring-shaped outline full of spines, visible only as a subtle distortion.',
 '05_02b': 'Exactly four people besides Sarasti sit at the table, looking down: a bald-shaven woman, a dark-blonde woman with chin-length hair, a gaunt dark-haired man with a high forehead, a slim young dark-haired man. No other people anywhere, nobody in the background.',
 '05_03': 'The towers are organic, smooth, twisted glass spires, not buildings: no castle, no battlements, no windows. The whole structure is pale smoky grey glass, not black, not red.',
 '07_03b': 'Setting of this picture: an ordinary family kitchen in a house on Earth at night, wooden cupboards, tiled floor, a normal wooden door; not a spaceship, no portholes, no pipes, no rivets.',
 '08_02b': 'The three standing people are pale-skinned Europeans seen in soft half-shadow: the dark-blonde woman Susan, the completely bald woman Bates with pale skin, the dark-haired man Siri.',
 '09_01b': 'Setting of this picture: an ordinary small city flat on Earth at night, wallpaper, a normal rectangular window with dark city lights outside; not a spaceship, no portholes, no pipes. Chelsea has a big soft cloud of dark hair and a dark green dress.',
 '09_03b': 'The creature has exactly nine arms, no more: count them. It is seen as a dark silhouette. The three people look up at it.',
 '10_04b': 'Two small plain rusty metal cubes float beside the ship, and between them a small glowing round laboratory module like a lantern; all three clearly separate from the thorny structure.',
 '12_02b': 'The person stands on the grey armoured hull of a spaceship in deep space: below and behind only hull, stars and aurora; no planet surface, no city, no buildings, no balcony.',
}
def figuren_von(nr, motiv):
    if nr in FIGUREN: return FIGUREN[nr]
    liste = [k for k, muster in NAMEN if re.search(muster, motiv)]
    if 'ohne Visier' in motiv: liste = ['sarasti-ohne' if k == 'sarasti' else k for k in liste]
    return liste[:5]
def beschreibung(f, nr, anzug):
    t = FIG[f]
    if f == 'siri' and nr in OHNE_BORD: t = t.replace(BORD, 'plain dark everyday clothes')
    if anzug and f not in ORT:
        for k in (BORD, 'plain charcoal-grey ship overalls with a high collar', 'plain close-fitting black ship overalls'): t = t.replace(', ' + k, '')
        t = t.replace(', thick iridescent data gloves shimmering like dragonfly wings on both hands', '').replace(' with a pale blue collar', '')
    return t
ERDE = {'07_03b', '09_01b'}
def prompt(name, motiv, quelle):
    nr = re.match(r'bs(\d\d_\d\db?)_', name).group(1); figuren = figuren_von(nr, motiv); refs = [REF[f] for f in figuren]
    zusatz = [SONDER[nr]] if nr in SONDER else []
    if nr in NACH: zusatz.append(NACH[nr])
    if nr in IM_BAU: zusatz.append(BAU)
    if nr in SUCH: zusatz.append('This is a hidden-object picture: each of the following must be clearly visible exactly once, well separated from the others, large enough to tap '
                                 'with a finger and easy to point at (named in German): ' + '; '.join(SUCH[nr]) + '.')
    teile = [STIL] + ([] if nr in ERDE else [ZEIT])
    if refs: teile.append('Use the uploaded images only as references for the look of the characters and things, in this order; not for pose, background or composition.')
    if figuren: teile.append('References: ' + '; '.join(f'({i}) {beschreibung(f, nr, ANZUG in SONDER.get(nr, ""))}' for i, f in enumerate(figuren, 1)) + '.')
    teile.append(f'Scene (described in German): {motiv}' + (' ' + ' '.join(zusatz) if zusatz else ''))
    teile.append('Camera and lighting as the scene suggests; one clear main subject, the background simple. The painted scene continues past all four edges of the picture: no brushed, faded or torn paper edge, no border line. All four corners show only scenery: no initials, no signatures, no marks.')
    teile.append(f'Avoid: {NEG}.')
    return f"### {name}.png · Referenzbilder: {', '.join(refs) if refs else 'keine'} · {quelle}\n```\n" + ' '.join(teile) + '\n```\n'

print('# Geschichten-Spiel – Bild-Prompts Blindsicht')
print('Stand: 22.12.2026 · Gehört zu: bildstil-v0.2.md, spielplan-v0.1.md, drehbuch-kapitel-01 bis -12.md · erzeugt mit tools/erzeugen/bildprompts_blindsicht.py\n')
print('## 0. Festlegungen')
print('- Stil wie bildstil-v0.2 (dezent kolorierter Holzstich), aber kalt und dunkel: Schwarz, Stahlblau, für Rorschach trübes Rot†. Randlos 9:16. Keine Künstler- oder Filmnamen.')
print('- Rahmen englisch, Motiv deutsch wörtlich aus der **Bild:**-Zeile des Drehbuchs.')
print('- Dateinamen: `bsNN_MM_…` (Kapitel, Level), Lösungsbild mit `b`; Ordner buecher/blindsicht/bilder/.')
print('- Keine Wunden, kein Blut, keine Schüsse. Tote nur zugedeckt oder als Umriss. Chelsea nie als Kranke. Sarasti ohne Umhang.')
print('- Referenzbilder zuerst erzeugen.\n')
print('## 1. Referenzen\n')
for k in REF:
    print(f'### {REF[k]}.png · Referenzbilder: {AUS.get(k, "keine")} · Blindsicht')
    print(f'Motiv: {REF_TEXT[k]}')
    art = ' The whole object, plain dark background, no people.' if k in ('theseus', 'rorschach') else ' Interior view, no people.' if k == 'trommel' else ' Reference sheet with one single view, whole figure, plain light paper background, no scenery.'
    gleich = ' Same person as in the uploaded image, same clothes, but without the visor.' if k in AUS else ''
    print('```\n' + f'{STIL_REF}{art} Vertical 9:16.{gleich} {FIG[k][0].upper() + FIG[k][1:]}. Avoid: {NEG}.' + '\n```\n')
anzahl = 0; gesehen = set()
for kap in range(1, 13):
    text = open(f'{TEXTE}/drehbuch-kapitel-{kap:02d}.md', encoding='utf-8').read()
    print(f'## Kapitel {kap} – ' + re.search(r'Drehbuch Kapitel \d+ „([^“]+)“', text).group(1) + '\n')
    for zeile in re.findall(r'\*\*Bild:\*\* (.+)', text):
        for name, motiv in re.findall(r'`(bs\d\d_\d\db?_[a-z0-9-]+)\.png` – (.+?)(?= · Lösungsbild |$)', zeile):
            motiv = re.sub(r' \(alle Fundstücke deutlich[^)]*\)', '', motiv.replace('†', '').replace('*', ''))
            print(prompt(name, motiv.rstrip('.') + '.', f'Blindsicht Kapitel {kap}')); anzahl += 1; gesehen.add(name[2:].split('_')[0] + '_' + name.split('_')[1])
fehlt = (set(FIGUREN) | set(SONDER) | set(SUCH) | OHNE_BORD) - gesehen
assert not fehlt, fehlt
assert anzahl == 120, anzahl
print(f'<!-- {anzahl} Szenen- und Lösungsbilder, {len(REF)} Referenzbilder -->')
