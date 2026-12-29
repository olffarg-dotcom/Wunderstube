# Silbersee Kapitel 6: Spieldaten je Level. Texte stehen im Drehbuch.
from ss_mech import *
T = {}
T[1] = dict(schritte=[brett('Ein Pferd, das den Weg kennt: Lege jede Karte auf ihre Tafel.',
  [('weg', 'Warum der Häuptling den Weg findet'), ('regen', 'Warum der Regen ihnen hilft'), ('bill', 'Was Bill selbst tun würde')],
  [('Er reitet die Fährte, die er am Nachmittag gelaufen ist', 'weg'), ('Sein eigenes Pferd weicht keinen Schritt von dieser Fährte ab', 'weg'), ('»Der Häuptling riecht die Richtung«', 'weg'),
   ('Das Gras richtet sich wieder auf', 'regen'), ('Die Tramps finden morgen ihre Spur nicht', 'regen'),
   ('Langsam reiten', 'bill'), ('Jede Krümmung der Täler prüfen', 'bill'), ('Und doch morgen an einer anderen Stelle ankommen', 'bill')],
  '† Der Häuptling kennt den Weg, der Regen löscht die Spur – und Bill wäre viel langsamer.', art=St)])
T[2] = dict(schritte=[abfolge('Was die Spuren erzählen: Merke dir, was Old Firehand gelesen hat.',
  ['Zwei Weiße lagerten hier, ein langer und ein kleiner', 'Ein dritter Weißer kam dazu und aß den Rest ihres Mahles', 'Ein Probeschießen, zwei Geier fielen',
   'Der dritte wurde in die Gesellschaft aufgenommen', 'Ein Indianer kam in eiligem Lauf vom Osage-nook', 'Fünf Verfolger wurden aufgehalten',
   'Die drei Weißen und der Indianer ritten auf einem Umweg zum Osage-nook'], [3, 5, 7],
  '† Erst zwei, dann drei, dann der Indianer – und zuletzt der Umweg.')])
T[3] = dict(schritte=[brett('Das Land ohne Gesetz: Lege jede Karte auf ihre Tafel.',
  [('groesse', 'Größe und Lage'), ('warum', 'Warum es so ist'), ('wer', 'Wer dort lebt')],
  [('40 Meilen breit und 150 Meilen lang', 'groesse'), ('Beinahe 4 Millionen Acres', 'groesse'), ('Zwischen Indianerterritorium und New Mexiko, nördlich von Texas, südlich von Kansas und Colorado', 'groesse'),
   ('Bei der Vermessung übersehen', 'warum'), ('Ein Fehler bei den Grenzlinien', 'warum'), ('Keinem Gericht unterworfen, Gesetz und Steuern unbekannt', 'warum'),
   ('Sehr fruchtbar, gut für Viehzucht und Ackerbau', 'wer'), ('Banden von Pferdedieben und flüchtigen Verbrechern', 'wer'), ('Schrecken der Viehzüchter in der Nachbarschaft', 'wer')],
  '† Zahlen und Grenzen gehören zur Lage; der Vermessungsfehler zum Grund; die Banden zu den Bewohnern.', art=St)])
T[4] = dict(schritte=[ue('Old Firehand fragt. Antworte wie Humply-Bill.', 'Old Firehand', [
  ('Wo waren die gefangenen Osagen angebunden?', 'In der Nähe des Feuers, an dem der Cornel saß.', ['Weit draußen bei den Pferden.', 'Im Wald, wo niemand sprach.'], 'Haben sie gehört, was gesprochen wurde?'),
  ('Haben sie gehört, was gesprochen wurde?', 'Ja, auch dass Butlers Farm überfallen werden soll.', ['Nein, sie schliefen.', 'Nur vom Wetter.'], 'Und jetzt sind sie entflohen.'),
  ('Jetzt sind sie entflohen. Muss der Cornel da nicht denken, dass sie zu Butler eilen, um ihn zu benachrichtigen?', 'Teufel, das ist richtig! Das versteht sich ja von selbst!', ['Nein, er denkt, sie reiten nach Hause.', 'Nein, er hat sie längst vergessen.'], 'Um den Schaden zu verringern, werden sie also zeitiger aufbrechen.')],
  '† Die Osagen haben alles gehört und sind fort. Also eilt der Cornel.', feste='Old Firehand: ernst', anzeige='Old Firehands Schluss†', stufen=('offen†', 'fast klar†', 'klar†'), reaktion='† Er fragt weiter.')])
T[5] = dict(schritte=[
 wahl('Was hängt an Old Firehands Biberhut herab?', 'Ein Biberschwanz', ['Eine Adlerfeder', 'Ein Fuchsschwanz'], '† Er schützt den Nacken.', aufgabe='Old Firehand kommt herein. Merke dir, wie er aussieht.',
  merktext='Biberhut mit breiter Krempe und herabhängendem Biberschwanz. Weste aus weißgegerbtem Rehleder, kurze Jagdjacke aus Hirschleder, Rock aus Büffelbauch mit Grislykrallen an den Nähten, breiter Ledergürtel mit den kurzen Waffen. Bestickte Leggins bis ans Knie, hohe Aufschlagstiefel. Um den Hals eine Kette aus Bärenzähnen und eine Friedenspfeife aus heiligem Ton.', merkMs=9000),
 brett('Old Firehands Jägeranzug: Lege jede Karte auf ihre Tafel.',
  [('kopf', 'Kopf'), ('ober', 'Oberkörper'), ('beine', 'Beine'), ('hals', 'Um den Hals')],
  [('Biberhut mit breiter Krempe und Biberschwanz', 'kopf'), ('Weste aus weißgegerbtem Rehleder', 'ober'), ('Kurze Jagdjacke aus Hirschleder', 'ober'),
   ('Rock aus Büffelbauch, die Nähte mit Grislykrallen besetzt', 'ober'), ('Breiter Ledergürtel mit den kurzen Waffen', 'ober'),
   ('Ausgefranste, bestickte Leggins bis ans Knie', 'beine'), ('Hohe Aufschlagstiefel', 'beine'), ('Kette aus Bärenzähnen', 'hals'), ('Friedenspfeife aus heiligem Ton', 'hals')],
  '† Von oben nach unten: Hut, Leder am Körper, Leggins und Stiefel – Kette und Pfeife am Hals.', art=St)])
T[6] = dict(schritte=[
 leiste('Die Wette: Lege die Schritte in die richtige Reihenfolge.',
  ['Der Lord packt Droll an den Hüften', 'Droll rührt sich keinen Zoll', 'Droll springt auf den Tisch', 'Er hebt den Lord an den Achseln hoch',
   'Der Lord hängt mit dem Gürtel am Eisenhaken der Decke', 'Droll hebt ihn wieder herunter'], [],
  '† Erst versucht es der Lord, dann ist Droll dran.'),
 stroemung('Was war Drolls Vater? Wische jede Karte in ihr Fach.',
  [('ja', 'Stimmt', '✓'), ('nein', 'Stimmt nicht', '✗')],
  [('Hochzeits-, Kindtaufs- und Leichenbitter', 'ja'), ('Glöckner und Kirchner', 'ja'), ('Totengräber', 'ja'), ('Sensenschleifer und Obsthüter', 'ja'),
   ('Bürgergardenfeldwebel', 'ja'), ('Lord†', 'nein'), ('Kapitän†', 'nein'), ('Pfarrer†', 'nein')],
  '† Drolls Vater hatte viele kleine Ämter in seinem Ort – aber kein hohes.', tempo=3),
 wahl('Warum kann Droll nicht nach Deutschland zurück?', 'Sein Dialekt würde ihn wieder einholen', ['Er hat kein Geld', 'Er hat dort Feinde'], '† Er nennt ihn seinen Teufel.')])
