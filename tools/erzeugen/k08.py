# Erzeugt levels/k08_l01..07.json aus drehbuch-kapitel-8.md + Spieldaten. Danach: node tools/bundle.mjs
# † = ohne Buchgrundlage (im Spiel ausgeblendet). Buchstellen: Bd. 2, Kap. 4–5 (Hartleben).
from gemeinsam import leiste, brett, stroemung, zahl, schreibe
from k08_daten import BILD, KURS1, KURS7
from kurshilfe import min_zuege
BUCH = {1: 'Bd. 2, Kap. 4 (erster Teil)', 2: 'Bd. 2, Kap. 4 (zweiter Teil)', 3: 'Bd. 2, Kap. 4 (dritter Teil)', 4: 'Bd. 2, Kap. 4 (Schluss)',
        5: 'Bd. 2, Kap. 5 (erster Teil)', 6: 'Bd. 2, Kap. 5 (zweiter Teil)', 7: 'Bd. 2, Kap. 5 (Schluss)'}
W, St = 'widerlegt', 'stuetzt'
def kurs(aufgabe, k, tipp, hinweis, puffer=4):
    return dict(mechanik='kurs', aufgabe=aufgabe, **k, zuglimitPuffer=puffer, rasterHinweis=hinweis, tipps=[tipp], minZuege=min_zuege(k))
S = {}
S[1] = dict(schritte=[kurs('Ins Rote Meer: Ziehe den Weg des Nautilus von den Lakkadiven durch alle Wegpunkte. Land und Riffe versperren den Weg.', KURS1,
  '† Erst nach Norden ins Meer von Oman bis Maskat, dann an der arabischen Küste nach Westen, hinunter nach Aden und durch die Enge nach Norden.',
  '† Seekarte vereinfacht, Norden oben; das Buch nennt nur die Folge der Orte.')])
S[2] = dict(sternzeit=45, schritte=[
 stroemung('Schwamm oder Fisch? Wische jede Karte – oder tippe das Fach an.', [('schwamm', 'Schwämme', '🧽'), ('fisch', 'Fische', '🐟')],
  [(t, 'schwamm') for t in ['Körbe', 'Kelche', 'Spindeln', 'Löwenfuß', 'Pfauenschweif', 'Neptunshandschuhe']] + [(t, 'fisch') for t in ['Stechrochen', 'Muräne', 'Streifdecke', 'Dromedar-Kofferfisch']],
  '† Die Fischer benennen Schwämme nach Dingen: Korb, Kelch, Spindel, Löwenfuß, Pfauenschweif, Handschuh.'),
 zahl('Das Rote Meer wird durch keinen Regen erfrischt.', 'Die Verdunstung nimmt ihm jedes Jahr anderthalb Meter Wasser. Wie viele Meter wären das in zehn Jahren?', '1,5 × 10 =', 'Meter', 15,
      'Zehnmal anderthalb.')])
S[3] = dict(schritte=[leiste('Der Kanal der Alten: Ordne die Geschichte des Kanals vom Nil zum Roten Meer. Eine Karte gehört nicht dazu.',
  ['Der Sage nach unter Sesostris begonnen.', 'Necho beginnt 615 vor Christus einen Kanal vom Nil durch die Ebene.', 'Darius führt ihn fort.',
   'Ptolemäus II. vollendet ihn wahrscheinlich.', 'Bis zu den Antoninen dient er dem Handel.', 'Kalif Omar stellt ihn wieder her.',
   'Kalif Almansor lässt ihn 761 oder 762 verschütten.', 'Bonaparte findet in der Wüste seine Spuren.'],
  ['Herr Lesseps gräbt den Nil-Kanal wieder aus.'], '† Erst die Pharaonen, dann Perser und Griechen, dann Römer, dann die Kalifen, zuletzt Bonaparte. Lesseps baut einen neuen Kanal ohne Nil.')])
S[4] = dict(schritte=[
 stroemung('Wo leben sie? Wische jede Art zu „In beiden Meeren“ oder „Nur Rotes und Indisches Meer“ – oder tippe das Fach an.',
  [('beide', 'In beiden Meeren', '⇄'), ('rot', 'Nur Rotes und Indisches Meer', '🔴')],
  [(t, 'beide') for t in ['Streifdecken', 'Schlangenfische', 'Meeradler', 'Barsche']] + [(t, 'rot') for t in ['Kalmar nach d’Orbigny', 'Kofferfische']],
  '† Nemos Beweisfische leben in beiden Meeren; Kalmar und Kofferfische nennt das Buch eigentümlich für Rotes und Indisches Meer.'),
 leiste('Nemos Beweis: Ordne, wie er die Durchfahrt fand. Eine Karte stimmt nicht.',
  ['Gleiche Fischarten im Roten Meer und im Mittelmeer bemerkt.', 'Frage: Gibt es eine Verbindung?', 'Die Strömung müsste vom Roten zum Mittelmeer gehen, wegen der Höhe des Meeresspiegels.',
   'Fische bei Suez gefangen, mit einem Kupferring am Schwanz wieder freigelassen.', 'Monate später beringte Fische an der Küste Syriens gefangen.', 'Mit dem Nautilus die Durchfahrt gesucht.'],
  ['Er fragt die Fischer von Suez nach dem Weg.'], '† Beobachten, fragen, überlegen, beringen, wiederfinden, suchen. Gefragt hat Nemo niemanden.')])
S[5] = dict(schritte=[dict(mechanik='sortieren-b', aufgabe='Was schwimmt da? Lege jede Beobachtung auf die Erklärung, die sie widerlegt oder stützt.',
  tafeln=[dict(id='wal', name='Ein Wal'), dict(id='sirene', name='Eine Sirene'), dict(id='manati', name='Ein Manati'), dict(id='dugong', name='Ein Dugong')],
  karten=[dict(text='Es hat nicht den gespaltenen Schwanz der Wale', passt=[dict(tafel='wal', art=W)]),
          dict(text='Ned kennt die Bewegungen der Wale – diese sind es nicht', passt=[dict(tafel='wal', art=W)]),
          dict(text='„Eine Sirene ist’s nicht“, sagt Arronax', passt=[dict(tafel='sirene', art=W)]),
          dict(text='Zwei lange, spitze Zähne im Oberkiefer', passt=[dict(tafel='manati', art=W), dict(tafel='dugong', art=St)]),
          dict(text='Die Seitenflossen enden in wirklichen Fingern', passt=[dict(tafel='dugong', art=St)]),
          dict(text='Im Roten Meer gibt es kaum noch Tiere dieser Art', passt=[dict(tafel='dugong', art=St)])],
  minZuege=6, zuglimitPuffer=2, tipps=['† Schwanz und Bewegung gegen den Wal, Arronax’ Satz gegen die Sirene, die Zähne gegen den Manati; Finger und Seltenheit für den Dugong.'])])
S[6] = dict(schritte=[leiste('Der Abend vor Suez: Ordne, was geschieht. Eine Karte geschieht nicht.',
  ['Gegen fünf Uhr: Kap Ras Mohammed im Norden.', 'Durch die Enge von Jubal in den Golf von Suez.', 'Sechs Uhr: an Tor vorbei, die Bucht schimmert rot.',
   'Acht bis neun Uhr: einige Meter unter Wasser, die Enge wird schmaler.', 'Viertel nach neun: auftauchen, ein blasses Licht im Nebel.', 'Nemo: „Der schwimmende Leuchtturm von Suez.“'],
  ['Der Nautilus legt im Hafen von Suez an.'], '† Nach der Uhrzeit ordnen. Anlegen will Nemo nirgends.')])
S[7] = dict(schritte=[kurs('Der Arabische Tunnel: Ziehe den Weg des Nautilus vom Leuchtturm durch alle Wegpunkte ins Mittelmeer.', KURS7,
  '† Erst nach links zur Felswand, dann hinauf zum Eingang der Galerie und geradeaus hindurch.', '† Raster vereinfacht, unten Suez, oben das Mittelmeer.', puffer=3)])
WISSEN = {
 1: 'Die Fahrt (Bd. 2, Kap. 4): Vom Archipel der Lakkadiven, an der Insel Kittan vorbei, fährt der Nautilus nordnordwestlich ins Meer von Oman. Beim Verlassen dieses Meeres ist einen Augenblick Maskat zu sehen. Dann fährt er sechs Meilen entfernt an den arabischen Küsten von Mahra und Hadramaut entlang, in den Golf von Aden, am 6. Februar vor Aden, und am 7. Februar durch die Straße Bab-el-Mandeb ins Rote Meer.',
 2: 'Schwämme (Bd. 2, Kap. 4): Die Fischer geben den Schwämmen Namen nach ihrer Form: Körbe, Kelche, Spindeln, Elendshorn, Löwenfuß, Pfauenschweif, Neptunshandschuhe. In den Netzen fängt der Nautilus Fische wie Stechrochen, Muränen, Streifdecken und Dromedar-Kofferfische.\n\nDas Rote Meer wird durch keinen Regen erfrischt; durch die Verdunstung verliert es jährlich eine Schicht Wasser von anderthalb Metern.',
 3: 'Der Kanal der Alten (Bd. 2, Kap. 4): Der Sage nach wurde der Kanal vom Nil zum Roten Meer unter Sesostris begonnen. Sicher ist, dass Necho 615 vor Christus einen Kanal begann, der, vom Nil gespeist, durch die Ebene führte. Darius führte ihn fort, wahrscheinlich vollendete ihn Ptolemäus II. Bis zur Zeit der Antonine diente er dem Handel, versandete dann und wurde vom Kalifen Omar wiederhergestellt; 761 oder 762 ließ ihn der Kalif Almansor verschütten. Bonaparte fand in der Wüste von Suez seine Spuren. Herr Lesseps baut einen ganz neuen Kanal, der die beiden Meere direkt verbindet.',
 4: 'Nemos Beweis (Bd. 2, Kap. 4): Nemo hatte bemerkt, dass es im Roten und im Mittelländischen Meer gewisse völlig gleiche Fischarten gibt: Streifdecken, Schlangenfische, Meeradler, Barsche. Daraus folgte die Frage, ob eine Verbindung bestehe. Wenn ja, musste die Strömung wegen der verschiedenen Höhe des Meeresspiegels vom Roten zum Mittelmeer gehen. Er fing bei Suez viele Fische, legte ihnen einen kupfernen Ring an den Schwanz und warf sie wieder ins Meer. Einige Monate später fing er an der syrischen Küste etliche beringte Fische wieder. Dann suchte er die Durchfahrt mit dem Nautilus.\n\nNach dem Buch sind der Kalmar nach d’Orbigny dem Roten Meer und die Kofferfische dem Roten und Indischen Meer eigentümlich.',
 5: 'Was ist es? (Bd. 2, Kap. 5): Ned: Es hat nicht den zweispaltigen Schwanz der Wale; er kennt die Bewegungen der Wale gut, und dies sind sie nicht. Conseil ruft „eine Sirene“; Arronax: „Eine Sirene ist’s nicht, aber ein merkwürdiges Geschöpf, von dem es kaum noch einige Exemplare im Roten Meer gibt: ein Dugong.“ Der Dugong ähnelt dem Manati; seine Seitenflossen enden in wirklichen Fingern. Vom Manati unterscheidet er sich durch zwei lange, spitze Zähne im Oberkiefer.',
 6: 'Der Abend (Bd. 2, Kap. 5): Gegen fünf Uhr abends liegt Kap Ras Mohammed im Norden. Der Nautilus fährt durch die Enge von Jubal in den Golf von Suez. Um sechs Uhr fährt er bei Tor vorbei, dessen Bucht rot gefärbt erscheint. Von acht bis neun Uhr bleibt er einige Meter unter Wasser; die Enge wird immer schmaler. Um Viertel nach neun taucht er auf; eine Meile entfernt ein blasses Licht im Nebel. Nemo: „Der schwimmende Pharus von Suez.“ Anlegen tut der Nautilus nicht; er taucht zehn Meter tief.',
 7: 'Im Tunnel (Bd. 2, Kap. 5): Eine Stunde lang fährt der Nautilus wenige Meter entfernt an einer hohen, sehr steilen Felswand entlang. Um Viertel nach zehn nimmt Nemo selbst das Steuer; eine breite, finstere, tiefe Galerie öffnet sich, und der Nautilus fährt hinein. Die Strömung reißt ihn ins Mittelländische Meer; der Tunnel endet im Golf von Pelusium.'}
schreibe(8, 'Rotes Meer und Arabischer Tunnel', BUCH, S, WISSEN, BILD, titel_belohnung={7: 'Durch den Arabischen Tunnel'})
