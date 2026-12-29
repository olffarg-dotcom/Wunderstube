# Silbersee Kapitel 7: Spieldaten je Level. Texte stehen im Drehbuch.
from ss_mech import *
T = {}
T[1] = dict(schritte=[brett('Eine Farm wie eine Festung: Lege jede Karte auf ihre Tafel.',
  [('schutz', 'Schutz gegen den Angriff'), ('vorrat', 'Wasser und Vorräte'), ('geheim', 'Das Geheimnis hinter dem Haus')],
  [('Hohe Adobemauer mit Schießscharten', 'schutz'), ('Breite Mauerbänke zum Hinüberschießen', 'schutz'), ('Die Furt mit Verhauen gesperrt', 'schutz'),
   ('Die Herden zum Nachbarn getrieben', 'vorrat'), ('Große Vorräte in den Kellern', 'vorrat'), ('Ein Brunnenloch im Keller für die Menschen', 'vorrat'),
   ('Eine hölzerne Falltür hinter dem Haus', 'geheim'), ('Ein überwölbter Kanal zum Fluss, das Wasser reicht bis an die Brust', 'geheim'), ('Die Mündung mit Büschen und Schlinggewächsen versteckt', 'geheim')],
  '† Mauer und Furt schützen, der Keller versorgt – und die Falltür führt heimlich zum Fluss.', art=St)])
T[2] = dict(schritte=[ue('Überführe den Mann an der Schießscharte wie Old Firehand.', 'Der fremde Arbeiter', [
  ('»Wir sind ehrliche und fleißige Arbeiter!«', 'Draußen hob einer den andern hoch, damit er durch eine Schießscharte in den Hof blicken konnte.', ['Ihr hattet Hunger.', 'Ihr kamt zu Fuß.'], '(Er tut schwer gekränkt.)'),
  ('»Wir suchen Beschäftigung!«', 'Ihr wolltet unbedingt nahe am Tor sitzen.', ['Ihr seht müde aus.', 'Ihr habt keine Pferde.'], '»Dort ist Schatten!«'),
  ('»Uns zu solchem Gesindel zu zählen, ist eine Beleidigung für uns!«', 'Ihr habt Haus und Hof scharf gemustert und euch bedeutungsvoll angesehen – und eben lugt einer zu den Reitern an der Furt hinaus.', ['Ihr esst zu viel.', 'Ihr seid zu dritt.'], '(Er greift in die Tasche.)')],
  '† Hunger und Fußmarsch beweisen nichts. Was sie heimlich taten, verrät sie.', feste='Der Tramp: leugnet')])
T[3] = dict(schritte=[abfolge('Der Angriff vom Fluss und aufs Tor: Merke dir, was nacheinander geschah.',
  ['Die Kundschafter werden abgewiesen', 'Die Tramps reiten ein Stück am Wasser hin, schwimmen herüber und werden zurückgeschlagen', 'Die Anführer beraten sich',
   'Die Tramps ziehen flussaufwärts, außer Schussweite, und kommen ans diesseitige Ufer', 'Die Verteidiger besetzen die Nordseite und ducken sich',
   'Die Tramps galoppieren auf das Tor zu', 'Auf achtzig Schritt zwei Salven, die Tramps fliehen'], [3, 5, 7],
  '† Erst der Versuch am Fluss, dann der Umweg flussaufwärts, dann der Sturm aufs Tor.')])
T[4] = dict(schritte=[kurs('Von Busch zu Busch: Führe den Trupp über das Weideland bis zur breiten Strauchgruppe im Rücken der Tramps. Wo die Tramps hinsehen, darfst du nicht hin.', 7, 9,
  [(0, 8, 'Aufbruch'), (2, 6, 'Buschinsel'), (1, 3, 'Buschinsel'), (4, 2, 'Buschinsel'), (6, 0, 'Breite Strauchgruppe')],
  [(4, 7, 'S', 'Sichtweite der Tramps'), (5, 7, 'S', 'Sichtweite der Tramps'), (6, 7, 'S', 'Sichtweite der Tramps'), (4, 6, 'S', 'Sichtweite der Tramps'), (5, 6, 'S', 'Sichtweite der Tramps'), (6, 6, 'S', 'Sichtweite der Tramps'),
   (3, 4, 'O', 'Offenes Grasland'), (2, 4, 'O', 'Offenes Grasland'), (5, 4, 'S', 'Sichtweite der Tramps'), (6, 4, 'S', 'Sichtweite der Tramps'), (1, 1, 'O', 'Offenes Grasland')],
  3, '† Bleib links, weit weg von den Tramps, und spring von Buschinsel zu Buschinsel.', '† Weideland frei gezeichnet')])
T[5] = dict(schritte=blitz('Das Bild im Fernrohr ist nur kurz zu sehen. Merke dir, was du siehst.',
  'Drei Reiter kommen über die Prairie. Einer davon ist eine Dame: langes Reitkleid, wehender Schleier. Die drei bemerken die Tramps nicht.',
  [('Wie viele Reiter kommen?', 'Drei', ['Zwei', 'Fünf']), ('Wer ist darunter?', 'Eine Dame', ['Ein Indianer', 'Ein Kind']),
   ('Woran erkennt man sie?', 'Langes Reitkleid und wehender Schleier', ['Ein großer Federhut', 'Ein roter Mantel']), ('Bemerken die drei die Tramps?', 'Nein', ['Ja', 'Nur die Dame'])],
  '† Der Lord beschreibt es so: das lange Reitkleid und den wehenden Schleier.', ms=6000))
T[6] = dict(schritte=[brett('Der Grizzlybär und die Präriehasen: Lege jede Karte auf ihre Tafel.',
  [('verlangt', 'Was der Cornel verlangt'), ('bietet', 'Was er dafür bietet'), ('antwort', 'Was Old Firehand antwortet')],
  [('Die eingefangenen Pferde zurück', 'verlangt'), ('Alle Waffen und Munition', 'verlangt'), ('Rinder für Proviant', 'verlangt'), ('Zwanzigtausend Dollar', 'verlangt'),
   ('Die Gefangenen ausliefern', 'bietet'), ('Abziehen', 'bietet'), ('Ein Ehrenwort, dass ihr uns nicht mehr verfolgt', 'verlangt'), ('»Ihr trollt Euch augenblicklich von dannen«', 'antwort')],
  '† Der Cornel verlangt viel und bietet wenig – Old Firehand schickt ihn fort.', art=St)])
T[6]['schritte'][0]['zuglimitPuffer'] = 1
T[7] = dict(schritte=[
 wahl('»Die Tramps sind von den Bäumen fort –«', '»nach einem völlig andern Ort.«', ['»und reiten nach dem Silbersee.«', '»sie haben Hunger, das tut weh.«'], '† Es muss sich auf „fort“ reimen.', aufgabe='Der Uncle meldet in Reimen. Ergänze die zweite Zeile.'),
 wahl('»Da draußen, im Gesträuch am Fluss –«', '»man sie von jetzt an suchen muss.«', ['»da sitzen sie und frieren sehr.«', '»nach einem völlig andern Ort.«'], '† Es muss sich auf „Fluss“ reimen.', aufgabe='Ergänze die zweite Zeile.'),
 wahl('»Die trieb man weislich unterdessen –«', '»auf die Prairie, um Gras zu fressen.«', ['»in den Stall, der ist recht warm.«', '»man sie von jetzt an suchen muss.«'], '† Es muss sich auf „unterdessen“ reimen. Gemeint sind die Pferde.', aufgabe='Ergänze die zweite Zeile.'),
 wahl('»Die wollten hinterher sich machen –«', '»um die Halunken zu bewachen!«', ['»und haben laut gelacht.«', '»auf die Prairie, um Gras zu fressen.«'], '† Es muss sich auf „machen“ reimen.', aufgabe='Ergänze die zweite Zeile.')])
T[8] = dict(schritte=[
 kurs('Durch den Kanal: Ziehe den Weg zum Boot, dann hart am Ufer entlang zum Lager der Gefangenen. Das offene Wasser und der Feuerschein verraten dich.', 6, 8,
  [(0, 7, 'Falltür'), (0, 4, 'Kanalmündung an den großen Steinen'), (2, 4, 'Boot – Laterne löschen'), (5, 1, 'Ufer beim Lager der Gefangenen')],
  [(1, 6, 'M', 'Mauer'), (2, 6, 'M', 'Mauer'), (3, 3, 'W', 'Offenes Wasser'), (4, 3, 'W', 'Offenes Wasser'), (2, 2, 'W', 'Offenes Wasser'), (3, 2, 'W', 'Offenes Wasser'), (5, 3, 'F', 'Feuerschein der Tramps')],
  2, '† Bleib unter den Bäumen am Ufer – dort ist das trübe Wasser nicht vom Boden zu unterscheiden.', '† Flussufer frei gezeichnet'),
 ue('Der Ingenieur Butler glaubt Droll nicht. Wähle, was Droll flüstert.', 'Ingenieur Butler', [
  ('»Ihr seid der Wächter selbst!«', '»Ihr kennt mich vom Arkansas her. Droll, den sie die Tante nennen.«', ['Laut rufen: „Ich bin es!“', 'Den Wächter holen, damit er es bezeugt.'], '»Mein Gott! Ist’s wahr?«'),
  ('»Mein Gott! Ist’s wahr?«', '»Leiser, leiser, Sir! Old Firehand ist auch da, und der schwarze Tom.«', ['»Die Tramps schicken mich.«', '»Das darf ich nicht sagen.«'], '(Butler kann Drolls Gesicht nicht sehen.)'),
  ('(Butler kann Drolls Gesicht nicht sehen.)', 'Droll schneidet die Fesseln durch.', ['Droll ruft laut nach Old Firehand.', 'Droll geht wieder fort.'], '(Nun glaubt man ihm.)')],
  '† Leise, mit Namen, die Butler kennt – und mit einer Tat.', feste='Droll: flüstert'),
 abfolge('Drolls Plan: Merke dir die Schritte.',
  ['Ellen ins Boot und zum Kanal', 'Die Butlers nehmen die Waffen der Tramps', 'Alle fünf suchen Deckung hinter Bäumen am Ufer', 'Droll gibt den Geierschrei', 'Rechts greifen die Rafters an, links der Osagenhäuptling mit seinen Kriegern'], [5],
  '† Erst Ellen in Sicherheit, dann Waffen und Deckung, dann das Zeichen.')])
