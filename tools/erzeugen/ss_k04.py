# Silbersee Kapitel 4: Spieldaten je Level. Texte stehen im Drehbuch.
from ss_mech import *
T = {}
T[1] = dict(schritte=[brett('Das Savannengericht: Lege jede Karte auf ihre Tafel.',
  [('baer', 'Der große Bär'), ('blenter', 'Blenter'), ('tramps', 'Die übrigen Tramps')],
  [('Wurde vom Cornel ins Gesicht geschlagen', 'baer'), ('Verlangt Blut', 'baer'), ('Muss zurücktreten, wenn ein anderer ältere Rache hat', 'baer'),
   ('Familie vor vielen Jahren getötet', 'blenter'), ('Verlangt Leben', 'blenter'), ('Erkennt das Gesicht sicher wieder', 'blenter'),
   ('Niemandem ein Leid nachzuweisen', 'tramps'), ('Strafe: ihre Wunden und der Verlust von Pferden und Waffen', 'tramps'), ('Werden morgen früh freigelassen', 'tramps')],
  '† Der Schlag gehört zum großen Bären, die alte Rache zu Blenter, die Freilassung zu den übrigen Tramps.', art=St)])
T[2] = dict(schritte=[
 brett('Ist er der Gesuchte? Lege jede Karte auf ihre Tafel.',
  [('dafuer', 'Spricht dafür'), ('dagegen', 'Spricht dagegen')],
  [('Fred erkennt das Gesicht', 'dafuer'), ('Blenter erkennt das Gesicht', 'dafuer'), ('Der Cornel sagte selbst, er kenne Blenter', 'dafuer'),
   ('Ein Fläschchen mit Raspelspänen in Spiritus', 'dafuer'), ('Eine winzige Raspel', 'dafuer'), ('Ein Aststück vom Zürgelbaum mit Rinde', 'dafuer'),
   ('Das Haar ist rot und schlicht statt schwarz und lockig', 'dagegen'), ('Das Haar ist echt, keine Perücke', 'dagegen')],
  '† Nur die Haare sprechen dagegen – und die kann man färben.', art=St),
 wahl('Womit kann man schwarzes Haar rot färben?', 'Mit geraspeltem Zürgelholz in Spiritus', ['Mit Ruß', 'Mit Rotwein'], '† Schau, was in der Tasche des Cornel war.')])
T[3] = dict(schritte=[abfolge('Hinter dem Rücken des Cornel: Merke dir, was nacheinander geschah.',
  ['Ein Tramp wird nur betäubt und stellt sich tot', 'Er versteckt sein Messer im Ärmel', 'Blenter hält ihn für tot und leert seine Taschen', 'Der Cornel wird auf ihn gelegt',
   'Der Tramp zerschneidet heimlich die Handfessel', 'Er schiebt dem Cornel den Messergriff in die Hand', 'Fred öffnet den Fußriemen', 'Der Cornel stößt Fred weg und springt auf'], [3, 6, 8],
  '† Erst stellt sich der Tramp tot, dann hilft er dem Cornel – und Fred öffnet ahnungslos den letzten Riemen.')])
T[4] = dict(schritte=[ue('Erkläre Droll wie Old Firehand, warum er hätte stehen bleiben sollen.', 'Tante Droll', [
  ('Warum soll ich nicht hinterherlaufen?', 'Wer selbst läuft, hört die Schritte des anderen nicht.', ['Du hättest ins Dunkle schießen sollen.', 'Lauf schneller, dann holst du ihn ein.'], 'Und wo war er?'),
  ('Wo ist der Cornel denn hin?', 'Sicher nicht weit, nur hinter einen Baum.', ['Längst über alle Berge.', 'Zurück auf den Dampfer.'], 'Und was hätte ich tun sollen?'),
  ('Was hätte ich tun sollen?', 'Sich hinlegen, mit dem Ohr an der Erde lauschen und ihn dann beschleichen.', ['Laut rufen, damit er sich ergibt.', 'Aufgeben, im Dunkeln findet man niemanden.'], 'Droll kratzt sich am Kopf.')],
  '† Stehen bleiben, lauschen, beschleichen.', feste='Old Firehand: geduldig')])
T[5] = dict(schritte=[
 wahl('Der Cornel will nach Norden ins Kansas. Wohin rudert er zuerst?', 'Flussabwärts', ['Flussaufwärts', 'Ans andere Ufer'], '† Er will Old Firehand irreführen.'),
 leiste('Der Plan des Cornel: Lege die Schritte in die richtige Reihenfolge.',
  ['Alle drei Kanus mitnehmen, damit niemand folgen kann', 'Im Schatten des Ufers am Feuerschein vorbei', 'Flussabwärts bis zur nächsten Prairie', 'Die Boote versenken',
   'Bei den Indianern dort Pferde stehlen', 'Rasch nach Norden zum Tramp-Meeting'], [],
  '† Erst die Boote, dann der Fluss, dann Pferde – und zuletzt nach Norden.')])
T[6] = dict(schritte=[
 brett('Was Old Firehand plant und was Nolley verrät: Lege jede Karte auf ihre Tafel.',
  [('plan', 'Old Firehands Plan'), ('nolley', 'Was Nolley über den Cornel weiß')],
  [('Alte Minen aus der Zeit vor den Indianern', 'plan'), ('Reiche Erzgänge, nie abgebaut', 'plan'), ('Ein tüchtiger Bergingenieur soll sie prüfen', 'plan'),
   ('Wasserkraft aus dem See', 'plan'), ('Eine Schar erfahrener Westmänner, gut bezahlt', 'plan'), ('Tramp-Meeting in Osage-nook hinter Harper', 'nolley'),
   ('Überfall auf die Bahnkasse am Eagle-tail', 'nolley'), ('Ein Schatz am Silbersee, von alten Völkern versenkt', 'nolley'), ('Ein genauer Plan des Ortes, vielleicht vergraben', 'nolley')],
  '† Minen und Ingenieur gehören zu Old Firehand; Meeting, Bahnkasse und Schatz zum Cornel.', art=St),
 leiste('Die Stationen des Cornel: Lege sie in die richtige Reihenfolge.', ['Osage-nook', 'Eagle-tail', 'Silbersee'], [], '† Erst das Meeting, dann die Bahnkasse, zuletzt der Schatz.'),
 wahl('Fred springt auf: Er kennt diesen Plan von zu Hause! Wem gehörte er?', 'Freds Vater', ['Dem Cornel', 'Old Firehand'], '† Fred erkennt den Cornel wieder.')])
