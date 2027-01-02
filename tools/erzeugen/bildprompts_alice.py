# Bild-Prompts für „Alice im Wunderland“. Aufruf (nach alice.py):
# python3 tools/erzeugen/bildprompts_alice.py > /mnt/project-files/buecher/alice/texte/bildprompts-alice.md
from bildpaket import drucken, stil
STIL = stil('meadow green, soft sky blue, warm cream, playing-card heart red', 'Whimsical, dreamlike, funny mood, never frightening.')
ZEIT = 'Period: England about 1865, a dream world with talking animals and living playing cards.'
FIG = {
 'alice': "Alice, a curious girl of about seven with chin-length light brown hair with a fringe, lively brown eyes, moss green knee-length dress with short puffed sleeves and a cream collar, striped stockings, black ankle boots, no apron, no hair ribbon",
 'kaninchen': "the White Rabbit, a plump white rabbit with pink eyes walking upright, plum-coloured waistcoat, golden pocket watch on a chain",
 'maus': "the Mouse, a small brown mouse with a very long curly tail and an important expression",
 'dodo': "the Dodo, a big stout grey-brown flightless bird with a large hooked beak and small wings, dignified and friendly",
 'wabbel': "Wabbel, a small green lizard in a short patched brown waistcoat with a worried look",
 'raupe': "the Caterpillar, a large plump blue caterpillar with many little arms, sleepy eyes and a stern old-schoolmaster face",
 'herzogin': "the Duchess, a grumpy stout lady with a pointed chin, a huge old-fashioned pleated headdress and a mustard yellow gown",
 'katze': "the Grinning Cat, a very large tabby cat with grey and ginger stripes, big green eyes and an enormous wide friendly grin",
 'hutmacher': "the Hatter, a lanky man with a long nose and wild sandy hair, a very tall brown felt hat, a mustard check jacket and a big spotted bow tie",
 'hase': "the March Hare, a skinny brown hare with crooked long ears with straws of hay between them, wearing a crumpled green jacket",
 'murmeltier': "the Dormouse, a tiny round sleepy golden-brown dormouse with a fluffy tail and closed eyes",
 'koenigin': "the Queen of Hearts, a short, stout, furious queen whose flat body is a playing card with red heart shapes, red and cream robe, small golden crown",
 'koenig': "the King of Hearts, a small, timid, kind king whose flat body is a playing card with red heart shapes, golden crown, curly grey beard",
 'greif': "the Gryphon, a creature with the head and wings of an eagle and the body of a lion, golden brown, cheerful and a little cheeky",
 'schildkroete': "the Mock Turtle, a sad creature with a turtle's shell and front flippers but the head, hind hooves and tail of a calf, big tearful eyes",
 'bube': "the Knave of Hearts, a slim sad young page whose flat body is a playing card with red heart shapes, feathered cap",
}
REF_TEXT = {
 'alice': 'Buch: kleines Mädchen, glattes Haar (keine Locken), Rock. Alles andere †. Bewusst anders als bei Tenniel und in Filmen.', 'kaninchen': 'Buch: weiß, rote Augen, Weste, Uhr.', 'maus': 'Buch: langer, geringelter Schwanz.', 'dodo': 'Buch: feierlich. Aussehen nach dem echten Dodo †.',
 'wabbel': 'Buch: Eidechse. Weste †.', 'raupe': 'Buch: blau, groß, mürrisch. Ohne Wasserpfeife.', 'herzogin': 'Buch: hässlich, spitzes Kinn. Kleidung †. Komisch, nicht verletzend zeigen.', 'katze': 'Buch: groß, grinst, lange Krallen, viele Zähne. Fellfarbe †; nicht rosa oder lila.',
 'hutmacher': 'Buch: Hutmacher mit Teetasse. Aussehen †, ohne Preisschild am Hut.', 'hase': 'Buch: Hase im März. Kleidung †.', 'murmeltier': 'Buch: schläft immer. Im Englischen ein Siebenschläfer-Verwandter (Haselmaus), darum so gezeichnet.',
 'koenigin': 'Buch: Herzkönigin, Spielkarte, jähzornig.', 'koenig': 'Buch: Herzkönig, Spielkarte, mild.', 'greif': 'Buch: Greif. Farbe †.', 'schildkroete': 'Buch: traurig, tränende Augen. Kalbskopf nach der Falschen Schildkrötensuppe.', 'bube': 'Buch: Coeur-Bube aus Papier. Mütze †.',
}
NAMEN = [('alice', r'\bAlices?\b'), ('kaninchen', r'weiße Kaninchen|\bKaninchen\b'), ('maus', r'\bMaus\b'), ('dodo', r'\bDodo\b'), ('wabbel', r'\bWabbel\b|\bEidechse\b'), ('raupe', r'\bRaupe\b'), ('herzogin', r'\bHerzogin\b'),
         ('katze', r'\bKatze\b|Katzengrinsen'), ('hutmacher', r'\bHutmacher\b'), ('hase', r'\bFaselhase\b'), ('murmeltier', r'\bMurmeltier\b'), ('koenigin', r'\bKönigin\b|\bHerzkönigin\b'), ('koenig', r'\bKönig\b|\bHerzkönig\b'),
         ('greif', r'\bGreif\b'), ('schildkroete', r'\bFalschen? Schildkröte\b'), ('bube', r'\bHerzbube\b')]
FIGUREN = {'05_02': ['schildkroete', 'greif', 'alice'], '02_01b': ['dodo', 'alice', 'maus'], '02_02b': ['kaninchen'], '02_03': ['wabbel', 'kaninchen'], '03_04b': ['alice'], '06_01': ['koenig', 'kaninchen', 'bube', 'wabbel'], '03_03': ['herzogin', 'katze', 'alice']}
SONDER = {
 '01_01': 'She floats gently, not falling dangerously. The map and the picture show no writing.', '01_02': 'The paper label on the bottle is empty, no writing.', '01_02b': 'The cake shows only raisins, no writing.', '01_03': 'She looks amazed, not in pain.', '01_04': 'Alice is as small as the mouse.', '02_02': 'She looks annoyed and cramped, not in pain.',
 '02_03': 'Wabbel is unhurt and surprised, arms spread wide.', '02_04': 'The puppy is friendly and gigantic compared to Alice.', '03_01': 'No pipe, no smoke.', '03_02': 'Her neck is as long and flexible as a swan neck, funny, not frightening. Only her head and long neck are visible above the leaves; her body, arms and hands are hidden below.', '03_03': 'The baby is safe in the arms of the Duchess; the crockery flies far away from it.', '03_03b': 'The piglet wears a small lace bonnet.',
 '03_04b': 'Only the grin with teeth is visible, no eyes, no head.', 
 # Sitzordnung nach Buch Kap. 7: das Murmeltier sitzt ZWISCHEN Hutmacher und Faselhase; beim Rutschen geht der Hutmacher voran, dann Murmeltier, Hase, Alice. Die Seiten links/rechts sind † und in beiden Bildern gleich (Alice links, gerutscht wird nach rechts).
 '04_01': 'Exactly four figures. Many empty chairs and cups. SEATING ORDER, very important, from left to right in the picture: Alice, March Hare, Dormouse, Hatter. Alice sits alone in the large armchair at the left end of the table. The March Hare, the Dormouse and the Hatter sit close together side by side in one row behind the long side of the table, facing the viewer: the March Hare on the left, the small Dormouse squeezed in the MIDDLE directly between the two, the Hatter on the right. The Dormouse sits on its own chair at the table like the others, fast asleep, and the Hare and the Hatter each rest one elbow on it as if it were a cushion. Nobody sits in front of the table. To the right of the Hatter the next chair is empty, with a clean cup. The house stands in the background on the right.',
 '04_02': 'Exactly four figures. SEATING ORDER, very important, from left to right in the picture: Alice, March Hare, Dormouse, Hatter. All four are behind the long side of the table in one row, facing the viewer; everybody has just moved one chair to the RIGHT. The Hatter is furthest right and sits down at a fresh place with a clean cup, the small yawning Dormouse is directly between the Hatter and the March Hare, the March Hare sits to the left of the Dormouse, and Alice sits to the left of the March Hare on a plain chair, with the tipped-over milk jug and the puddle of milk on the table directly in front of her. The large armchair at the left end of the table, where Alice sat before, is now EMPTY. Nobody sits in front of the table. Same table, same tree, same house in the background on the right and same camera direction as in the picture aw04_01, not mirrored.',
 '04_02b': 'The Dormouse is unhurt and sleeps on.', '04_03': 'The gardeners are flat playing cards (Two, Five and Seven of Spades) shown only by the number of spade symbols, no digits.', '04_03b': 'The three gardeners in the flower pot are flat playing cards with black SPADE symbols; the soldiers are flat playing cards with club symbols; no digits.',
 '04_04': 'The hedgehog is alive and cheerful, nobody is hit.', '04_04b': 'The cat is only a floating head, no neck, no shoulders, no body. The executioner carries no weapon.', '05_03': 'The blackboard is empty.', '06_01': 'The Knave has a clearly visible iron chain around his wrists hanging down in front. The writing slates are empty. No weapons.', '06_03': 'The notebook is blank.', '06_04': 'The cards have only heart, spade, club and diamond symbols, no digits or letters.', '06_04b': 'Her older sister is about fourteen, in a cream summer dress with an open book beside her.',
}
drucken('alice', 'Alice im Wunderland', 'aw', 6, STIL, ZEIT, FIG, REF_TEXT, NAMEN, FIGUREN, SONDER, {},
        ['Eigene Figuren: nicht die Zeichnungen von John Tenniel nachahmen und nichts aus Filmen (kein hellblaues Kleid mit weißer Schürze, kein Haarband, keine rosa-lila Katze, kein Preisschild am Hut).', 'Spielkarten nur mit Farbzeichen, ohne Ziffern und Buchstaben.'],
        neg_dazu='light blue dress with white apron, black hair ribbon, pink or purple cat, price tag on the hat, digits on cards, hookah', erwartet=48)
