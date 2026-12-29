# Silbersee Kapitel 3: Spieldaten je Level. Texte stehen im Drehbuch.
from ss_mech import *
T = {}
T[1] = dict(sternzeit=50, schritte=[stroemung('Farmer, Rafter oder Trapper? Wische jede Karte in ihr Fach – oder tippe das Fach an.',
  [('farmer', 'Farmer', '🌾'), ('rafter', 'Rafter', '🪓'), ('trapper', 'Trapper', '🪤')],
  [('Ist sesshaft', 'farmer'), ('Steht der Zivilisation am nächsten', 'farmer'), ('Rodet und sät', 'farmer'),
   ('Schlägt Holz auf Land, das ihm nicht gehört', 'rafter'), ('Nimmt nur die besten Stämme und lässt die Kronen liegen', 'rafter'), ('Verbindet die Stämme zu Flößen und verkauft sie flussabwärts', 'rafter'),
   ('Stellt Fallen', 'trapper'), ('Führt ein fast ganz wildes Leben', 'trapper'), ('Zieht allein durch die Wildnis†', 'trapper')],
  '† Der Farmer bleibt, der Rafter fällt Bäume, der Trapper jagt mit Fallen.', tempo=3)])
T[2] = dict(schritte=[ue('Antworte wie der alte Blenter.', 'Ein Rafter', [
  ('Ich hasse die Indianer doppelt, wenn ich an den Marterpfahl denke.', 'Wenn jetzt jemand käme, um uns von hier zu vertreiben, was würdest du tun?', ['Das kann ich verstehen.', 'Das ist mir gleich.'], 'Mich wehren, und sollte es mein Leben kosten.'),
  ('Mich wehren, und sollte es mein Leben kosten.', 'Und ist dieser Ort etwa dein Eigentum?', ['Das würde ich nicht wagen.', 'Dann gehört er also dir.'], 'Weiß nicht, wem er gehört. Ich habe ihn gewiss nicht bezahlt.'),
  ('Weiß nicht, wem er gehört. Ich habe ihn gewiss nicht bezahlt.', 'Den Indianern gehörte alles Land. Es ist ihnen von uns genommen worden. Und wenn sie sich wehren, verurteilst du sie?', ['Er gehört dem, der die Bäume fällt.', 'Niemandem, das Land war leer.'], 'Ist schon richtig, was du sagst, aber sie müssen fort.'),
  ('Ist schon richtig, was du sagst, aber sie müssen fort.', '»Schickst du einen sechsjährigen Jungen in die Schule und schlägst ihn, wenn er nach einer Viertelstunde noch kein Professor ist?«', ['Da hast du recht, man muss sie vertreiben.', 'Davon verstehe ich nichts.'], '† (Der Rafter hört zu.)')],
  '† Blenter verteidigt die Indianer: Das Land war ihres, und Lernen braucht Zeit.', feste='Blenter: ruhig')])
T[3] = dict(sternzeit=45, schritte=[stroemung('Wie man im Wald lagert: Wische jede Karte in ihr Fach – oder tippe das Fach an.',
  [('rafters', 'Wie die Rafters es machten', '🔥'), ('baer', 'Wie der große Bär es macht', '🪶')],
  [('Großes Feuer', 'rafters'), ('Laut reden', 'rafters'), ('Man sieht das Feuer weit und riecht es noch weiter', 'rafters'), ('Sich ganz sicher fühlen', 'rafters'),
   ('Nur eine kleine Flamme mit wenig Rauch', 'baer'), ('Leise sprechen', 'baer'), ('Erst lange hinter einem Baum stehen und zuhören', 'baer'), ('Die Pferde ein Stück entfernt lassen', 'baer')],
  '† Groß und laut verrät; klein und leise schützt.', tempo=4)])
T[4] = dict(schritte=[leiste('Die Fährte der Tramps und der beiden Bären: Lege die Schritte in die richtige Reihenfolge.',
  ['Im kleinen Boot ans Ufer des Arkansas', 'Bis zum Morgengrauen warten', 'Die Spur meidet Fort Gibson', 'Zwischen Canadian und Red-fork nach Westen, dann nach Norden',
   'Die Tramps rauben Pferde in einem Dorf der Creek', 'Die Bären kaufen zwei Pferde von Choctaw-Kriegern', 'Über den Red-fork und die Prairie zum Black-bear-Fluss'], [],
  '† Erst an Land, dann am Fort vorbei, dann Pferde – und zuletzt zum Black-bear-Fluss.')])
T[5] = dict(schritte=[kurs('Durch das Schilf: Ziehe den Weg vom Waldrand über das Schilf bis hinter den Busch am Feuer. Der Lichtkreis und die stampfenden Pferde verraten dich.', 6, 8,
  [(0, 7, 'Waldrand'), (1, 4, 'Schilf am Bach'), (1, 1, 'Busch am Feuer')],
  [(3, 1, 'F', 'Feuer'), (2, 1, 'L', 'Lichtkreis'), (2, 2, 'L', 'Lichtkreis'), (3, 2, 'L', 'Lichtkreis'), (4, 2, 'L', 'Lichtkreis'), (4, 1, 'L', 'Lichtkreis'),
   (4, 5, 'P', 'Pferde'), (5, 5, 'P', 'Pferde'), (4, 6, 'P', 'Pferde'), (2, 5, 'O', 'Offene Lichtung')],
  3, '† Bleib links im Schilf, weit weg von den Pferden, und meide den hellen Lichtkreis.', '† Lagerplatz frei gezeichnet')])
T[6] = dict(schritte=[ue('Antworte dem Cornel wie Blenter – ohne dich zu verraten.', 'Der Cornel', [
  ('Gehörst du zu den Rafters?', 'Ja.', ['Nein, ich bin Old Firehand.', 'Das geht dich nichts an, Halunke!'], 'Warum schleichst du dann hier herum?'),
  ('Warum belauschst du uns?', 'Im Westen muss man sich die Leute ansehen, ehe man zu ihnen tritt.', ['Der große Bär hat mich geschickt.', 'Um euch alle zu fangen!'], 'Hast du gehört, was wir sprachen?'),
  ('Hast du gehört, was wir sprachen?', 'Kein Wort.', ['Alles, auch das vom Eagle-tail.', 'Ja, und ich verrate es den Rafters.'], 'Wie heißt du?'),
  ('Wie heißt du?', '»Adams.«', ['Blenter.', 'Das sage ich dir nie, Mörder!'], 'Der Cornel denkt nach.')],
  '† Blenter bleibt ruhig, verrät nichts und nennt einen falschen Namen.', feste='Der Cornel: misstrauisch')])
T[7] = dict(schritte=[
 wahl('Die Halme sind vor einer halben Stunde getreten. Wie weit sind die Tramps voraus?', 'Eine englische Meile', ['Zehn Meilen', 'Einen Tag'],
  '† Eine halbe Stunde zu Pferd im Wald ist nicht weit.', merktext='Die Grashalme richten sich langsam wieder auf. Die Fährte wurde vor einer halben Stunde getreten. Gras zeigt mehr als Moos.'),
 kurs('Im Dunkeln: Reite rechts vom Fluss weg und dann dem Rauchgeruch nach links zurück. So liegen die Tramps zwischen euch und dem Wasser.', 6, 8,
  [(1, 7, 'Fährte'), (5, 4, 'Rechts vom Fluss weg'), (2, 1, 'Rauchgeruch')],
  [(0, 1, 'W', 'Fluss'), (0, 2, 'W', 'Fluss'), (0, 3, 'W', 'Fluss'), (0, 4, 'W', 'Fluss'), (0, 5, 'W', 'Fluss'), (0, 6, 'W', 'Fluss'),
   (1, 4, 'T', 'Fährte – zu nah an den Tramps'), (2, 4, 'T', 'Fährte – zu nah an den Tramps'), (1, 3, 'T', 'Fährte – zu nah an den Tramps')],
  3, '† Nicht der Fährte nach: erst nach rechts weg, dann im Bogen zurück.', '† Wald frei gezeichnet'),
 wahl('Old Firehand packt im Dunkeln einen Mann. Er ruft: »Schai nek-enokh, schai kopeia!« Wer ist es?', 'Der große Bär', ['Ein Tramp', 'Blenter'],
  '† Wer erschrickt, ruft in seiner Muttersprache. Das ist Tonkawa.')])
