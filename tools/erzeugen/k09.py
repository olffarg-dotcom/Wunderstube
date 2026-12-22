# Erzeugt levels/k09_l01..08.json aus drehbuch-kapitel-9.md + Spieldaten. Danach: node tools/bundle.mjs
# † = ohne Buchgrundlage (im Spiel ausgeblendet). Buchstellen: Bd. 2, Kap. 6–8 (Hartleben).
from gemeinsam import leiste, brett, stroemung, zahl, schreibe
from k09_daten import BILD
BUCH = {1: 'Bd. 2, Kap. 6 (erster Teil)', 2: 'Bd. 2, Kap. 6 (zweiter Teil)', 3: 'Bd. 2, Kap. 6 (Schluss)', 4: 'Bd. 2, Kap. 7 (erster Teil)',
        5: 'Bd. 2, Kap. 7 (zweiter Teil)', 6: 'Bd. 2, Kap. 8 (erster Teil)', 7: 'Bd. 2, Kap. 8 (zweiter Teil)', 8: 'Bd. 2, Kap. 8 (Schluss)'}
W, St = 'widerlegt', 'stuetzt'
S = {}
S[1] = dict(sternzeit=35, schritte=[stroemung('Neds Plan: Wann schwimmen, wann das Boot? Wische jede Bedingung – oder tippe das Fach an.',
  [('schwimmen', 'Schwimmen', '🏊'), ('boot', 'Mit dem Boot', '⛵')],
  [('Das Ufer ist nahe genug', 'schwimmen'), ('Der Nautilus fährt an der Oberfläche', 'schwimmen'), ('Das Ufer ist zu fern', 'boot'),
   ('Der Nautilus fährt unter Wasser', 'boot'), ('Ned kann das Boot führen', 'boot'), ('Die Zapfen lösen, ohne dass der Steuermann es merkt', 'boot')],
  '† Nah und oben: schwimmen. Fern oder unten: das Boot.')])
S[2] = dict(schritte=[
 leiste('Die Nacht vor Kreta: Ordne, was Arronax sieht und hört. Eine Karte geschieht nicht.',
  ['Nicolas erscheint vor dem Fenster.', 'Nemo winkt, der Taucher erwidert.', 'Nemo füllt einen eisenbeschlagenen Koffer mit Goldstangen.',
   'Er schreibt eine Adresse in neugriechischer Schrift auf den Deckel.', 'Vier Männer schieben den Koffer hinaus.', 'Das Boot wird ins Meer gelassen.',
   'Zwei Stunden später wird es wieder heraufgezogen.'],
  ['Nemo erklärt Arronax, wohin das Gold geht.'], '† Erst der Taucher, dann das Gold, die Adresse, die Männer, das Boot hinab und wieder herauf. Erklären tut Nemo nichts.'),
 zahl('Arronax schätzt den Inhalt des Koffers.', 'Tausend Kilogramm Gold, fast fünf Millionen Franken. Wie viele Franken sind das für ein Kilogramm?', '5 000 000 : 1000 =', 'Franken', 5000,
      'Streiche bei fünf Millionen drei Nullen.')])
S[3] = dict(schritte=[
 leiste('Inseln aus Feuer: Lege jedes Ereignis bei Santorin auf seine Zeit.',
  ['Die Insel Theia taucht auf.', 'Theia erscheint wieder.', 'Die Georgsinsel taucht aus den Schwefeldämpfen.', 'Sie vereinigt sich mit Nea Kamenni.', 'Das Inselchen Reka erscheint.'],
  [], '† Theia zweimal in alter Zeit; 1866 erst die Georgsinsel, drei Tage später ihre Vereinigung, im März Reka.',
  labels=['Jahr 19', 'Jahr 69', '3. Februar 1866', '6. Februar 1866', '10. März 1866']),
 zahl('Nemo hat 1866 alles selbst beobachtet.', 'Sieben Tage nach dem 6. Februar erscheint das Inselchen Aphroessa. An welchem Februartag?', '6 + 7 =', '. Februar', 13,
      'Zähle vom 6. sieben Tage weiter.')])
S[4] = dict(sternzeit=40, schritte=[
 stroemung('Fisch oder Säugetier? Wische jedes Tier des Mittelmeers in sein Fach – oder tippe das Fach an.',
  [('fisch', 'Fische', '🐟'), ('saeuger', 'Seesäugetiere', '🐬')],
  [(t, 'fisch') for t in ['Lampreten', 'Rochen', 'Seefüchse', 'Goldbrassen']] + [(t, 'saeuger') for t in ['Pottwale', 'Kugelkopf-Delphine', 'Mönchsrobben']],
  '† Wale, Delphine und Robben sind Säugetiere; Lampreten, Rochen, Seefüchse und Brassen sind Fische.'),
 zahl('Zwischen Sizilien und Tunis muss der Nautilus vorsichtig fahren.', 'Über dem Kamm stehen nur 17 m Wasser, zu beiden Seiten ist es 170 m tief. Um wie viele Meter ragt der Kamm auf?', '170 − 17 =', 'Meter', 153,
      'Ziehe die geringe Tiefe von der großen ab.')])
S[5] = dict(schritte=[
 leiste('Die Eilfahrt durch das Mittelmeer: Ordne die Stationen.',
  ['Von Kap Matapan aus nach Westen.', 'Am Abend des 16. zwischen Sizilien und Tunis.', 'In der Nacht ins zweite Becken, 3000 m tief.',
   'Wracks, zahlreicher gegen Gibraltar.', '18. Februar, drei Uhr früh: Eingang der Meerenge.', 'Ruinen des Herkulestempels, dann der Atlantik.'],
  [], '† Von Osten nach Westen: Griechenland, Sizilien, das tiefe Becken, Gibraltar.'),
 brett('Zwei Strömungen bei Gibraltar: Lege jede Eigenschaft zu ihrer Strömung.', [('oben', 'Obere Strömung'), ('unten', 'Untere Strömung')],
  [('Führt Wasser aus dem Ozean ins Mittelmeer', 'oben'), ('Längst bekannt', 'oben'), ('Fließt in entgegengesetzter Richtung', 'unten'),
   ('Durch Folgerungen bewiesen', 'unten'), ('Trägt den Nautilus in den Atlantik', 'unten')],
  '† Oben herein und bekannt; unten hinaus und erschlossen. Der Nautilus fährt tief.', art=St)])
S[6] = dict(schritte=[
 dict(mechanik='abfolge', aufgabe='Die Bildnisse in Nemos Zimmer: Merke dir die Namen in ihrer Reihenfolge.', wort='Namen',
      bewegungen=['Kosciuszko', 'Botzaris', 'O’Connell', 'Washington', 'Manin', 'Lincoln', 'John Brown'], runden=[3, 5, 7], anzeigeMs=1100,
      tipps=['† Kosciuszko, Botzaris, O’Connell, Washington, Manin, Lincoln, John Brown.']),
 leiste('Der Abend der Flucht: Zuerst sieht Arronax nach dem Kurs. Ordne, was geschieht. Eine Karte geschieht nicht.',
  ['Zweimal prüft Arronax den Kompass: immer nördlich.', 'Um sieben steht er vom Essen auf.', 'Im leeren Zimmer Nemos sieht er die Bildnisse.',
   'Acht Uhr schlägt es, er stürzt hinaus.', 'Seestiefel, Ottermütze, Byssusrock mit Robbenfell.', 'In der dunklen Bibliothek wartet er auf das Zeichen.',
   'Die Schraube steht still, ein leichter Stoß: Der Nautilus liegt auf dem Grund.'],
  ['Ned gibt das Zeichen zur Flucht.'], '† Nach der Uhrzeit: Kompass, sieben Uhr, Bildnisse, acht Uhr, Kleidung, Warten, Stillstand. Ein Zeichen kommt nie.')])
S[7] = dict(schritte=[leiste('Nemos Geschichte von 1702: Ordne, was geschah. Eine Karte stimmt nicht.',
  ['Ludwig XIV. macht seinen Enkel zum König Philipp V. von Spanien.', 'Holland, Österreich und England verbünden sich gegen ihn.',
   'Die Galionen kommen unter französischem Schutz aus Amerika.', 'Weil die Engländer vor Cadix kreuzen, laufen sie in die Bucht von Vigo.',
   'Die Kaufleute von Cadix pochen auf ihr Vorrecht: nicht ausladen!', 'Am 22. Oktober 1702 erscheint die englische Flotte.',
   'Château-Renaud versenkt die Galionen samt ihrer Ladung.'],
  ['Die Engländer erbeuten das ganze Gold.'], '† Erst der neue König und seine Feinde, dann die Galionen, der Umweg nach Vigo, der Streit, die Flotte, das Versenken. Das Gold blieb im Meer.')])
S[8] = dict(schritte=[
 dict(mechanik='sortieren-b', aufgabe='Unfruchtbar? Lege jede Karte auf die Tafel, zu der sie gehört.',
      tafeln=[dict(id='vorwurf', name='Arronax’ Vorwurf: Die Schätze sind für alle verloren'), dict(id='aktionaere', name='Die Aktionäre der Suchgesellschaft')],
      karten=[dict(text='„Nicht für mich selbst gab ich mir die Mühe.“', passt=[dict(tafel='vorwurf', art=W)]),
              dict(text='„Woher wissen Sie, dass ich keinen guten Gebrauch davon mache?“', passt=[dict(tafel='vorwurf', art=W)]),
              dict(text='„Es gibt leidende Geschöpfe, unterdrückte Völker, Unglückliche zu unterstützen.“', passt=[dict(tafel='vorwurf', art=W)]),
              dict(text='Der Goldkoffer vor der aufständischen Insel Kreta', passt=[dict(tafel='vorwurf', art=W)]),
              dict(text='Sie bedauern meist mehr ihre törichten Hoffnungen als das Geld', passt=[dict(tafel='aktionaere', art=St)])],
      minZuege=5, zuglimitPuffer=2, tipps=['† Alles, was Nemo sagt oder tut, widerlegt den Vorwurf; nur die törichten Hoffnungen gehören zu den Aktionären.']),
 zahl('Eine Gesellschaft schätzt den Schatz von Vigo auf fünfhundert Millionen Franken.', 'Der Koffer vor Kreta hatte fast fünf Millionen. Wie viele solcher Koffer ergäbe der Schatz?', '500 : 5 =', 'Koffer', 100,
      'Rechne in Millionen: 500 geteilt durch 5.')])
WISSEN = {
 1: 'Neds Plan (Bd. 2, Kap. 6): Eine günstige Gelegenheit wäre eine dunkle Nacht nahe einer europäischen Küste. Schwimmen will Ned, wenn sie einem Ufer nahe genug sind und der Nautilus an der Oberfläche fährt. Sind sie zu fern oder fährt der Nautilus unter Wasser, will er das Boot nehmen; er versteht es zu führen. Sie würden sich hineinschleichen, die Zapfen lösen und auftauchen, ohne dass der Steuermann vorne es bemerkt.',
 2: 'Die Nacht vor Kreta (Bd. 2, Kap. 6): Mitten im Wasser erscheint der Taucher Nicolas vom Kap Matapan. Nemo winkt ihm, der Taucher erwidert und taucht auf. Dann öffnet Nemo einen eisenbeschlagenen Koffer mit der Kupferplatte „Mobilis in mobili“ und füllt ihn mit Goldstangen: mehr als tausend Kilogramm Gold, fast fünf Millionen Franken. Er schreibt eine Adresse in neugriechischer Schrift auf den Deckel. Vier Männer schieben den Koffer mühsam aus dem Salon. Nemo erklärt nichts und wünscht gute Nacht. Später wird das Boot ins Meer gelassen und zwei Stunden danach wieder heraufgezogen.',
 3: 'Santorin (Bd. 2, Kap. 6): Im Jahr 19 unserer Zeitrechnung zeigte sich die neue Insel Theia; sie versank und erschien im Jahr 69 wieder. Am 3. Februar 1866 tauchte die Georgsinsel aus den Schwefeldämpfen auf und vereinigte sich am 6. Februar mit Nea Kamenni. Sieben Tage danach erschien das Inselchen Aphroessa. Am 10. März zeigte sich noch das kleinere Inselchen Reka.',
 4: 'Tiere des Mittelmeers (Bd. 2, Kap. 7): Im Licht der Leuchte sieht Arronax Fische: Lampreten, Rochen, Seefüchse, Goldbrassen. Von Seesäugetieren bemerkt er Pottwale, Delphine mit kugeligem Kopf und Mönchsrobben.\n\nZwischen Kap Bon und der Straße von Messina erhebt sich der Grund zu einem Kamm, über dem nur siebzehn Meter Wasser stehen; auf beiden Seiten fällt er bis hundertsiebzig Meter ab.',
 5: 'Die Eilfahrt (Bd. 2, Kap. 6–7): Nach Kap Matapan geht es westwärts. Am Abend des 16. Februar fährt der Nautilus zwischen Sizilien und Tunis. In der Nacht vom 16. zum 17. erreicht er das zweite Becken mit Tiefen bis dreitausend Meter. Wracks werden zahlreicher, je näher Gibraltar kommt. Am 18. Februar um drei Uhr früh ist der Eingang der Meerenge erreicht; Arronax sieht die Ruinen des Herkulestempels, dann den Atlantik.\n\nDie Strömungen: Die obere, längst bekannte führt Wasser aus dem Ozean ins Mittelmeer. Eine tiefere fließt in entgegengesetzter Richtung; ihr Dasein ist durch Folgerungen bewiesen. Mit ihr fährt der Nautilus hinaus.',
 6: 'Die Bildnisse (Bd. 2, Kap. 8): In Nemos Zimmer hängen Kupferstiche: Kosciuszko, Botzaris, O’Connell, Washington, Manin, Lincoln und John Brown.\n\nDer Abend: Zweimal sieht Arronax nach dem Kompass; die Richtung bleibt nördlich. Um sieben Uhr steht er vom Essen auf. Er geht durch den Salon und findet Nemos Zimmer leer, mit den Bildnissen. Es schlägt acht Uhr; er stürzt hinaus. Er zieht Seestiefel, Ottermütze und den mit Robbenfell gefütterten Byssusrock an. Kurz vor neun stellt er sich in der dunklen Bibliothek an die Tür zur Mittelstiege. Die Schraube wird schwächer und steht still; ein leichter Stoß: Der Nautilus liegt auf dem Meeresgrund. Ein Zeichen von Ned kommt nicht.',
 7: 'Nemos Geschichte (Bd. 2, Kap. 8): 1702 hatte Ludwig XIV. seinen Enkel, den Herzog von Anjou, den Spaniern als König Philipp V. gegeben. Holland, Österreich und England schlossen im Haag ein Bündnis gegen ihn. Spanien erwartete eine reiche Sendung Gold aus Amerika unter dem Schutz einer französischen Flotte. Weil die englische Flotte vor Cadix kreuzte, liefen die Galionen in die Bucht von Vigo. Die Kaufleute von Cadix bestanden auf ihrem Vorrecht, also wurde das Gold nicht ausgeladen. Am 22. Oktober 1702 erschien die englische Flotte. Als Admiral Château-Renaud sah, dass die Schätze in die Hände der Feinde fallen mussten, versenkte er die Galionen samt ihrer reichen Ladung.',
 8: 'Wofür das Gold? (Bd. 2, Kap. 8): Arronax bedauert die Unglücklichen, denen die Schätze hätten nützen können, die nun aber unfruchtbar seien. Nemo antwortet lebhaft: „Glauben Sie, dass diese Schätze verloren sind, wenn ich sie hole? Nicht für mich selbst gab ich mir die Mühe. Woher wissen Sie, dass ich nicht einen guten Gebrauch davon mache? Glauben Sie, ich wisse nicht, dass es leidende Geschöpfe gibt, unterdrückte Völker, Unglückliche zu unterstützen?“ Arronax begreift nun, wofür die Millionen bestimmt waren, die vor der aufständischen Insel Kreta ausgeschifft wurden. Über die Aktionäre der Suchgesellschaft sagt Arronax: Sie bedauern meist weniger das Geld als ihre törichten Hoffnungen.\n\nDer Schatz wird auf fünfhundert Millionen Franken geschätzt; der Koffer vor Kreta enthielt fast fünf Millionen.'}
schreibe(9, 'Griechenland, Mittelmeer, Vigo', BUCH, S, WISSEN, BILD, titel_belohnung={8: 'Mitwisser von Vigo'})
