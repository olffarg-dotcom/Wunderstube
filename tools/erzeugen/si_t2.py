# Schatzinsel Teil II „Der Schiffskoch“ (Buchkapitel 7–12): Spieldaten je Level.
from si_mech import *

T = {}
T[1] = dict(schritte=[nirgends(brett('Der Brief des Squire: Lege jede Nachricht auf ihre Tafel. Eine Karte passt nirgends.',
  [('schiff', 'Das Schiff'), ('silver', 'Long John Silver'), ('mannschaft', 'Die übrige Mannschaft')],
  [('Ein Schoner von zweihundert Tonnen', 'schiff'), ('Blandly hat ihn gefunden', 'schiff'),
   ('Hat ein Bein verloren', 'silver'), ('Hat eine Gastwirtschaft und ein Bankguthaben', 'silver'), ('Seine Frau führt die Wirtschaft', 'silver'),
   ('Ein Steuermann namens Arrow', 'mannschaft'), ('Ein Bootsmann, der die Pfeifensignale kennt', 'mannschaft'), ('Zwei Süßwassermatrosen wieder fortgeschickt', 'mannschaft')],
  '† Silver hat Arrow gefunden und zwei Matrosen fortgeschickt: Das gehört zur Mannschaft.', art=St), 'Die genaue Lage der Insel')])

T[2] = dict(schritte=[kurs('Zum „Fernrohr“: Ziehe den Weg an den Kais entlang. Karren, Warenballen und Gedränge versperren den Weg.', 7, 11,
  [(1, 10, 'Gasthof am Dock'), (5, 6, 'An den Kais entlang'), (2, 1, 'Taverne mit dem Messingfernrohr')],
  [(1, 8, 'K', 'Karren'), (2, 8, 'W', 'Warenballen'), (3, 7, 'G', 'Gedränge'), (4, 8, 'K', 'Karren'), (5, 4, 'W', 'Warenballen'), (3, 3, 'G', 'Gedränge'), (2, 3, 'K', 'Karren')],
  4, '† Erst hinüber an die Kais, dann an den Schiffen entlang bis zum Messingfernrohr.', '† Hafenplan frei gezeichnet')])

T[3] = dict(sternzeit=30, schritte=[
 suchbild('In der Schenkstube: Tippe den Mann an, der gerade zur Tür hinausläuft.',
  [('Der Schwarze Hund (blass, zwei Finger fehlen)', 9, 46, 9)],
  [('Long John an der Krücke', 60, 45, 12), ('Ein Seemann am Tisch', 39, 44, 5), ('Ein Seemann mit Pfeife', 96, 47, 5)],
  '† Gesucht ist ein blasser Mann mit käsigem Gesicht, an dessen linker Hand zwei Finger fehlen.', fehl='Den kennt Jim nicht.'),
 auswahl('Silver lacht Tränen', 'Der Gast lief hinaus, ohne zu zahlen. Was hat Silver bei all der Aufregung vergessen?', 'Die Zeche: drei Lagen Rum', ['Seinen Dreispitz', 'Den Zettel des Squire'],
  '† Er hatte geschrien, der Kerl habe seine Zeche nicht bezahlt.')])

T[4] = dict(schritte=[brett('Der Kapitän spricht offen: Lege jede Karte auf ihre Tafel.',
  [('missfaellt', 'Was dem Kapitän missfällt'), ('verlangt', 'Was er verlangt')],
  [('Jeder Matrose weiß mehr über die Fahrt als er', 'missfaellt'), ('Die Schatzsuche erfuhr er von seinen Leuten', 'missfaellt'),
   ('Die Mannschaft hat er nicht selbst ausgesucht', 'missfaellt'), ('Arrow ist zu vertraulich mit den Leuten', 'missfaellt'),
   ('Die Leute kennen Länge und Breite der Insel', 'missfaellt'), ('Pulver und Waffen unter die Kajüte', 'verlangt'),
   ('Die Leute des Squire neben der Kajüte schlafen lassen', 'verlangt'), ('Die Karte geheim halten, sogar vor ihm', 'verlangt')],
  '† Klagen über das, was schon geschehen ist, und drei Vorsichtsmaßregeln für das Schiff.', art=St)])

T[5] = dict(sternzeit=60, schritte=[stroemung('Wer ist gemeint? Wische jede Karte in ihr Fach – oder tippe das Fach an.',
  [('arrow', 'Arrow', '🍾'), ('anderson', 'Hiob Anderson', '📯'), ('hands', 'Israel Hands', '⚓'), ('silver', 'Long John Silver', '🦜')],
  [('Ringe in den Ohren, ein schielendes Auge', 'arrow'), ('Verschwand in einer dunklen Nacht', 'arrow'), ('Der Bootsmann', 'anderson'),
   ('Versah danach den Dienst des Steuermanns', 'anderson'), ('Der Schaluppmeister', 'hands'), ('Eng befreundet mit Silver', 'hands'),
   ('Krücke an einem Bindfaden um den Hals', 'silver'), ('Tauringe an Deck: „Ohrringe“', 'silver'), ('Ein Papagei namens Käpp\'n Flint', 'silver'),
   ('Von den Leuten „Barbecue“ genannt', 'silver')],
  '† Arrow trank und verschwand. Der Bootsmann übernahm seinen Dienst. Hands ist Silvers Freund.', tempo=2.5)])

T[6] = dict(schritte=[
 brett('Was Jim in der Apfeltonne hört: Lege jede Karte auf ihre Tafel.',
  [('frueher', 'Silvers Vergangenheit'), ('plan', 'Silvers Plan'), ('leute', 'Wer schon zu Silver gehört')],
  [('Schiemann bei Flint', 'frueher'), ('Verlor sein Bein bei derselben Breitseite wie Pew die Augen', 'frueher'), ('Flint hatte Angst vor ihm', 'frueher'),
   ('Abwarten, bis der Schatz gefunden ist', 'plan'), ('Erst wenn der Schatz an Bord ist, zuschlagen', 'plan'), ('Seine Frau hat das Geld, das „Fernrohr“ ist verkauft', 'plan'),
   ('Israel Hands', 'leute'), ('Der junge Dick', 'leute'), ('Flints alte Leute an Bord', 'leute')],
  '† Was war, was kommen soll – und wer schon mitmacht.', art=St),
 zahl('Silvers Ersparnisse', 'Unter England sparte Silver 900 Pfund, bei Flint bekam er 2000. Wie viel zusammen?', '900 + 2000 =', 'Pfund', 2900, 'Zähle beide Summen zusammen.')])

T[7] = dict(schritte=[
 leiste('Die drei Berge: Ordne sie von Norden nach Süden. Eine Karte ist kein Berg.',
  ['Fockmast-Berg', 'Hauptmast-Berg, genannt das Fernrohr', 'Besanmast-Berg'], ['Skelettinsel'],
  '† Wie die Masten eines Schiffes von vorn nach hinten. Die Skelettinsel ist kein Berg.', schluss='Süden'),
 auswahl('Silvers Enttäuschung', 'Von Flints Schatz soll niemand etwas merken. Was fehlt auf der Karte, die der Kapitän Silver zeigt?', 'Die roten Kreuze und die handschriftlichen Erläuterungen',
  ['Die Namen der Berge', 'Die Tiefenlotungen'], '† Es ist eine genaue Abschrift, aber ohne das, was den Schatz verrät.')])
T[7]['schritte'][0]['plaetze'][0]['label'] = 'Norden'

T[8] = dict(schritte=[
 brett('Wer ist auf welcher Seite, soweit man es weiß? Lege jede Karte auf ihre Tafel.',
  [('treu', 'Sicher treu'), ('silver', 'Bei Silver')],
  [('Kapitän Smollett', 'treu'), ('Der Squire', 'treu'), ('Doktor Livesey', 'treu'), ('Jim Hawkins', 'treu'), ('Redruth', 'treu'), ('Joyce', 'treu'), ('Hunter', 'treu'),
   ('Long John Silver', 'silver'), ('Israel Hands', 'silver'), ('Der junge Dick', 'silver')],
  '† Die vier in der Kajüte und die drei Diener des Squire sind sicher treu.', art=St),
 zahl('Sieben gegen …', 'Sechsundzwanzig Menschen sind an Bord, sieben sind sicher treu. Wie viele stehen ihnen gegenüber?', '26 − 7 =', '', 19, 'Ziehe die Treuen von allen ab.')])
tippflaechen(T[3],
  [('Der Schwarze Hund (blass, zwei Finger fehlen)', (0, 33, 22, 62))],
  [('Long John an der Krücke', (48, 20, 92, 90)), ('Jim', (21, 37, 45, 92)), ('ein Seemann am Tisch', (34, 40, 44, 49)), ('ein Seemann mit Pfeife', (91, 38, 100, 52))])
