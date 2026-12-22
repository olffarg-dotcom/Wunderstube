# Silbersee Kapitel 1 „Der schwarze Panther“: Spieldaten je Level. Texte stehen im Drehbuch.
from ss_mech import *
T = {}
T[1] = dict(sternzeit=50, schritte=[stroemung('Wer ist wer an Bord? Wische jede Karte in ihr Fach – oder tippe das Fach an.',
  [('cornel', 'Der Cornel', '🟥'), ('bart', 'Der Mann mit dem Vollbart', '🧔'), ('baeren', 'Vater und Sohn', '🪶')],
  [('Roter Kehlbart und fuchsrotes Haar', 'cornel'), ('Rotes Fransentuch um die Hüften', 'cornel'), ('Messer und zwei Pistolen im Tuch', 'cornel'),
   ('Alte, fast kahle Bibermütze', 'bart'), ('Hohe Wasserstiefel', 'bart'), ('Doppelbüchse mit angebundenem Beil', 'bart'),
   ('Bunte Zunidecken', 'baeren'), ('Wangen mit Zinnober rot gefärbt', 'baeren'), ('Langes schwarzes Haar über dem Rücken', 'baeren')],
  '† Rot gehört zum Cornel, Leder und Stiefel zum Bärtigen, Decken und Farbe zu Vater und Sohn.', tempo=4)])
T[2] = dict(schritte=[ue('Antworte dem Cornel wie der Bärtige: freundlich, klug, ohne Streit.', 'Der Cornel', [
  ('Ihr da! Trinkt einen Drink mit uns!', 'Darf ich zuerst nach Eurem Namen fragen, Sir?', ['Ich trinke nicht mit Euch.', 'Lasst mich in Ruhe!'], 'Man nennt mich Cornel.'),
  ('Und wer seid Ihr?', 'Mein Name ist Großer, Thomas Großer. Auf Euer Wohl, Cornel!', ['Das geht Euch nichts an.', 'Ich habe keinen Namen.'], '(Er trinkt.)'),
  ('Ihr seid wohl ein verdammter Dutchman?', 'Nein, sondern ein German, Sir.', ['Und Ihr ein Halunke!', 'Ja, das bin ich.'], '(Der Cornel ärgert sich.)'),
  ('(Der Cornel sucht Streit.)', 'Ich danke und gehe meiner Wege. Streit will ich nicht.', ['Wollt Ihr Euch mit mir schlagen?', 'Gebt mir noch einen Drink!'], '(Großer geht rasch davon.)')],
  '† Erst trinken, dann ruhig bleiben und gehen. Wer streitet, verliert.', feste='Thomas Großer: ruhig')])
T[3] = dict(schritte=[nirgends(brett('Der Menageriebesitzer erklärt: Lege jede Karte auf ihre Tafel. Eine Karte passt nirgends.',
  [('tier', 'Das Tier'), ('sicher', 'Die Sicherheit'), ('geschaeft', 'Das Geschäft')],
  [('Drei Jahre alt', 'tier'), ('In New Orleans angekommen', 'tier'), ('Nachts mit einem ganzen Kalb gefüttert, damit er den Tag verschläft', 'tier'),
   ('Im Kasten steckt ein eiserner Käfig', 'sicher'), ('Der Kapitän verlangte, dass die Fahrgäste nichts erfahren', 'sicher'), ('Zehn Löwen könnten den Käfig nicht zertrümmern', 'sicher'),
   ('Plätze zu einem, einem halben und einem Viertel Dollar', 'geschaeft'), ('Nur erste Plätze', 'geschaeft'), ('Eine Fütterung als Schauspiel', 'geschaeft')],
  '† Alter und Futter gehören zum Tier, Käfig und Schweigen zur Sicherheit, Preise und Schau zum Geschäft.', art=St), 'Der Panther ist zahm.†')])
T[4] = dict(schritte=[ue('Der Kapitän fragt, wie er die Bande strafen soll. Rate ihm wie Old Firehand.', 'Der Kapitän', [
  ('Soll ich sie in Ketten legen und abliefern?', 'Nein.', ['Ja, sofort!', 'Werft sie über Bord!'], 'Dann setze ich sie ans Ufer.'),
  ('Dann setze ich sie ans Ufer?', 'Auch nicht.', ['Ja, mitten in der Wildnis.', 'Nur den Cornel.'], 'Aber Strafe muss doch sein!'),
  ('Aber Strafe muss doch sein!', 'Verzichtet darauf. Ihr fahrt noch lange auf dem Arkansas, und die Bande könnte sich heimlich rächen.', ['Ja, prügelt sie durch!', 'Gebt ihnen Waffen und lasst sie kämpfen.'], 'Der Kapitän gibt nach.')],
  '† Old Firehand denkt an später: Wer heimlich Rache nimmt, ist gefährlicher als ein offener Feind.', feste='Old Firehand: bedacht')])
T[5] = dict(schritte=[brett('In der Sprache der Tonkawa heißt »hauey« groß und »homosch« klein. Lege jeden Namen zu der Person, die ihn trägt.',
  [('vater', 'Der Vater'), ('sohn', 'Der Sohn'), ('bart', 'Der Bärtige'), ('riese', 'Der Riese'), ('cornel', 'Der Cornel')],
  [('Nintropan-hauey', 'vater'), ('Großer Bär', 'vater'), ('Nintropan-homosch', 'sohn'), ('Kleiner Bär', 'sohn'), ('Thomas Großer', 'bart'),
   ('Der schwarze Tom, ein Rafter', 'bart'), ('Winter', 'riese'), ('Old Firehand', 'riese'), ('Brinkley', 'cornel'), ('Der rote Brinkley', 'cornel')],
  '† Jeder hat zwei Namen: einen echten und einen, unter dem man ihn kennt.', art=St)])
T[6] = dict(schritte=[abfolge('Was in den nächsten Sekunden geschah: Merke dir die Reihenfolge.',
  ['Tom greift nach den Flinten der Indianer', 'Seine Schüsse gehen fehl', 'Der Panther springt auf eine Dame an der Treppe zu', 'Old Firehand hebt sie zum Kapitän hinauf',
   'Der Panther wendet sich nach einem Mädchen in hellem Kleid', 'Der kleine Bär packt das Mädchen am Gürtel', 'Er springt mit ihr über die Reling', 'Der Panther fliegt hinterher in den Fluss'],
  [3, 6, 8], '† Erst Tom, dann Old Firehand, zuletzt der kleine Bär.')])
T[7] = dict(schritte=blitz('Die Gestalt auf dem Floß ist kurz zu sehen. Merke dir, wie sie aussieht.',
  'Auf dem Floß: eine Haube wie eine alte Flatusenhaube, darunter ein volles, rotwangiges Gesicht mit kleinen Äuglein. Der Rest steckt in einem weiten Sack. Daneben ein Gewehr und ein Junge.',
  [('Was trägt die Gestalt auf dem Kopf?', 'Eine Haube wie eine alte Flatusenhaube', ['Eine Bibermütze', 'Einen Federschmuck']),
   ('Wie sieht das Gesicht aus?', 'Voll und rotwangig, mit kleinen Äuglein', ['Mit schwarzem Vollbart', 'Mit Zinnober bemalt'])],
  '† Haube, rote Wangen, ein weiter Sack: Das ist Tante Droll.') + [
 leiste('Wie Tante Droll dem Panther entkam: Lege die Schritte in die richtige Reihenfolge.',
  ['Rudert geschickt hin und her', 'Fragt, wohin man so ein Tier schießt', 'Old Firehand ruft: »Ins Auge!«', 'Greift zur Büchse', 'Treibt das Floß mit dem Ruder zurück'], [],
  '† Erst ausweichen, dann fragen, dann zielen.'),
 wahl('»Könnt Ihr Passage zahlen?«, fragt der Kapitän. Tante Droll ist reicher, als man denkt. Womit zahlt sie?', 'Mit gutem Geld oder gar mit Nuggets', ['Mit Biberfellen', 'Gar nicht, sie arbeitet an Bord'],
  '† Tante Droll ist nicht arm.')])
