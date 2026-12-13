# Erzeugt levels/k13_l01..09.json aus drehbuch-kapitel-13.md + Spieldaten. Danach: node tools/bundle.mjs
# † = ohne Buchgrundlage (im Spiel ausgeblendet). Buchstellen: Bd. 2, Kap. 17–19 (Hartleben).
from gemeinsam import leiste, brett, stroemung, zahl, schreibe
from k13_daten import BILD, KURS2
from kurshilfe import min_zuege
BUCH = {1: 'Bd. 2, Kap. 17 (Anfang)', 2: 'Bd. 2, Kap. 17 (erster Teil)', 3: 'Bd. 2, Kap. 17 (zweiter Teil)', 4: 'Bd. 2, Kap. 17 (Schluss)',
        5: 'Bd. 2, Kap. 18 (erster Teil)', 6: 'Bd. 2, Kap. 18 (Schluss)', 7: 'Bd. 2, Kap. 19 (erster Teil)', 8: 'Bd. 2, Kap. 19 (zweiter Teil)', 9: 'Bd. 2, Kap. 19 (Schluss)'}
S = {}
S[1] = dict(sternzeit=40, schritte=[stroemung('Wohin fährt der Nautilus? Wische jede Karte – oder tippe das Fach an.', [('nord', 'Nach Norden', '⬆'), ('unklar', 'Unklar', '?')],
  [('Sie fahren der Sonne zu, und hier steht die Sonne im Norden', 'nord'), ('Der Polarkreis liegt bald hinter ihnen', 'nord'), ('Am 31. März sind sie der Spitze Amerikas gegenüber', 'nord'),
   ('Der Lieutenant trägt die Lage ein: durch den Atlantik nach Norden', 'nord'), ('Ob es in den Stillen oder den Atlantischen Ozean geht (am ersten Tag)', 'unklar'), ('Wohin der Nautilus am Ende fährt', 'unklar')],
  '† Was Arronax beobachtet, zeigt nach Norden. Was er nicht beantworten kann, bleibt unklar.')])
S[2] = dict(schritte=[dict(mechanik='kurs', aufgabe='An Südamerika entlang: Ziehe den Weg des Nautilus vom Kap Horn durch alle Wegpunkte bis zum Amazonas. Land und Inseln versperren den Weg.',
  **KURS2, zuglimitPuffer=4, rasterHinweis='Links Südamerika. Kap San Roque ist die östlichste Spitze.', tipps=['† Um die Falklands außen herum, dann nah an der Küste nach Norden und um Kap San Roque herum.'],
  minZuege=min_zuege(KURS2))])
S[3] = dict(schritte=[leiste('Conseils Einordnung: Lege jede Stufe auf ihren Platz. Eine Karte gehört nicht dazu.',
  ['Knorpelfische', 'Knorpelflosser mit festen Kiemen', 'Die Phosphoreszierenden', 'Rochen', 'Zitterfische'], ['Säugetiere'],
  '† Von groß nach klein: Klasse, Ordnung, Unterordnung, Familie, Gattung. Ein Rochen ist kein Säugetier.',
  labels=['Klasse', 'Ordnung', 'Unterordnung', 'Familie', 'Gattung'])])
S[4] = dict(schritte=[leiste('Was die Seekühe leisten: Lege Arronax’ Kette in die richtige Reihenfolge. Eine Karte stimmt nicht.',
  ['Die Manati weiden die Wiesen unter dem Meer ab', 'Die Menschen vernichten diese nützlichen Tiere fast ganz', 'Die Gewächse werden nicht mehr abgeweidet und verfaulen',
   'Die verfaulten Gewächse verpesten die Luft', 'Das gelbe Fieber verödet die herrlichen Küsten'],
  ['Die Manati fressen die Fische weg'], '† Erst ihre Aufgabe, dann ihr Verschwinden und was daraus folgt. Manati fressen Pflanzen.')])
S[5] = dict(sternzeit=40, schritte=[
 stroemung('Legende oder Tatsache? Wische jede Karte – oder tippe das Fach an.', [('legende', 'Legende', '📜'), ('tatsache', 'Tatsache', '✔')],
  [('Ein Polyp zieht ein großes Schiff in die Tiefe', 'legende'), ('Kraken so groß wie Wale', 'legende'), ('Fischer sehen oft fast zwei Meter lange Polypen', 'tatsache'),
   ('Die Museen in Triest und Montpellier haben zwei Meter große Polypen', 'tatsache'), ('1861 sieht die Mannschaft der „Alecton“ einen riesigen Kalmar', 'tatsache')],
  '† Das Kirchenbild und Wal-große Kraken sind Legende. Was Fischer, Museen und die Alecton gesehen haben, ist Tatsache.'),
 zahl('Ist der Kalmar vor dem Fenster der von der Alecton?', 'Die Alecton begegnete ihm 1861; seitdem sind sieben Jahre vergangen. Welches Jahr ist jetzt?', '1861 + 7 =', '', 1868, 'Zähle sieben Jahre weiter.')])
S[6] = dict(sternzeit=45, schritte=[
 stroemung('Stimmt Arronax’ Zeichnung? Wische jede Karte – oder tippe das Fach an.', [('ja', 'Stimmt', '✔'), ('nein', 'Stimmt nicht', '✘')],
  [(t, 'ja') for t in ['Acht Arme am Kopf', 'Graugrüne, sehr große Augen', 'Saugnäpfe an der Innenseite der Arme', 'Ein Schnabel wie ein Papageienschnabel', 'Drei Herzen']]
  + [(t, 'nein') for t in ['Die Arme sind kürzer als der Leib', 'Zehn Meter lang']],
  '† Die Arme sind doppelt so lang wie der Leib, und der Kalmar misst acht Meter.'),
 zahl('Arronax zählt die Saugnäpfe.', 'Zweihundert Saugnäpfe an acht Armen. Wie viele an jedem Arm, wenn alle gleich viele haben?', '200 : 8 =', 'Saugnäpfe', 25, '8 × 25 = 200.')])
S[7] = dict(schritte=[
 leiste('Der Weg des Golfstroms nach Maury: Ordne die Stationen. Eine Karte stimmt nicht.',
  ['Golf von Gascogne, die Quelle', 'Südwärts an der afrikanischen Küste', 'In der heißen Zone erwärmt', 'Quer durch den Atlantik zum Kap San Roque',
   'Teilung: ein Arm ins Antillenmeer', 'Aus dem Golf von Mexiko nordwärts bis Neufundland', 'Teilung unter dem 43. Grad: zu den Azoren und nach Spitzbergen'],
  ['Er versiegt im Pazifik'], '† Ein großer Kreis: von Europa nach Süden, quer hinüber nach Amerika, hinauf nach Norden und zurück.'),
 stroemung('Golfstrom oder umgebendes Meer? Wische jede Eigenschaft – oder tippe das Fach an.', [('golf', 'Golfstrom', '🌊'), ('meer', 'Umgebendes Meer', '〰')],
  [(t, 'golf') for t in ['Rein indigoblau', 'Salziger', 'Nachts stark leuchtend', 'Ragt über das kalte Wasser hinaus']] + [(t, 'meer') for t in ['Grün', 'Kälter']],
  '† Der Golfstrom ist blau, salzig, warm und leuchtet; das Meer ringsum ist grün und kälter.')])
S[8] = dict(schritte=[dict(mechanik='ueberzeugen', aufgabe='Stelle Nemo die Frage, so wie Arronax es tut. Antwortkarte antippen oder nach oben wischen.',
  gegenueber='Kapitän Nemo', anzeige='Arronax’ Entschlossenheit†', stufen=['zögernd†', 'entschlossen†', 'standhaft†'], festeHaltung='Kapitän Nemo: unerbittlich',
  reaktion='Nemo runzelt die Stirn.†',
  runden=[
   dict(einwand='Sie hier! Was wollen Sie von mir? Gönnen Sie mir doch die Freiheit, allein zu sein, die ich Ihnen lasse.',
        karten=[dict(text='Ich habe mit Ihnen etwas zu reden, was sich nicht aufschieben lässt.', richtig=True),
                dict(text='† Verzeihung, ich komme ein andermal wieder.'), dict(text='† Ich wollte nur ein Buch aus der Bibliothek holen.')]),
   dict(einwand='Hier ein Manuskript mit meinen Studien über das Meer. In einem unversenkbaren Gerät soll es ins Meer geworfen werden, von dem, der uns alle überlebt.',
        karten=[dict(text='Das Mittel scheint mir naiv. Wer weiß, in welche Hände es gerät? Wir sind bereit, es aufzubewahren, wenn Sie uns die Freiheit geben.', richtig=True),
                dict(text='† Ein vortrefflicher Gedanke, Kapitän. So soll es sein.'), dict(text='† Werfen Sie es lieber heute noch ins Meer.')]),
   dict(einwand='Ich antworte Ihnen heute wie vor sieben Monaten: Wer in den Nautilus hineinkommt, darf ihn nicht wieder verlassen.',
        karten=[dict(text='Überall bleibt dem Sklaven das Recht, sich seine Freiheit wieder zu verschaffen.', richtig=True),
                dict(text='† Dann füge ich mich und schweige für immer.'), dict(text='† Dann zwingen wir Sie mit Gewalt.')]),
   dict(einwand='Wer versagt Ihnen dieses Recht? Habe ich je daran gedacht, Sie durch einen Eid zu binden?',
        karten=[dict(text='Wir fühlen uns hier fremd in allem, was Sie betrifft. Das macht unsere Lage unerträglich, selbst für mich, geschweige für Ned Land.', richtig=True),
                dict(text='† Dann versprechen Sie uns, uns in Neuschottland abzusetzen.'), dict(text='† Ned Land wird Ihnen verzeihen, wenn Sie ihn gehen lassen.')],
        antwort='Lassen Sie dieses erste Wort, das Sie darüber sagten, auch das letzte sein.')],
  tipps=['† Arronax bleibt höflich, aber fest: Er will reden, bietet an, das Manuskript zu bewahren, beruft sich auf das Recht auf Freiheit und sagt, wie fremd sie sich fühlen.'])])
S[9] = dict(schritte=[
 leiste('Der Orkan am 18. Mai: Lege jedes Ereignis auf seine Zeit.',
  ['Wind aus Südwest, 15 Meter in der Sekunde', '25 Meter in der Sekunde: Sturm', 'Regen wie ein Bergstrom, der Orkan bricht los',
   'Das Barometer fällt auf 710 Millimeter, ein Dampfer kämpft am Horizont', 'Der Himmel in Feuer, Blitze, Funken am Sporn', 'Der Nautilus taucht, in fünfzig Meter Tiefe ist Ruhe'],
  [], '† Der Wind wird stärker, dann Regen, die Nacht mit dem Dampfer, um zehn die Blitze, um Mitternacht das Tauchen.',
  labels=['Anfangs', '3 Uhr', '5 Uhr', 'Nacht', '10 Uhr', 'Mitternacht']),
 zahl('Der Orkan bricht los.', 'Er weht 45 Meter in der Sekunde. Wie viele Meter in einer Minute?', '45 × 60 =', 'Meter', 2700, 'Eine Minute hat sechzig Sekunden: 45 × 6, dann eine Null.')])
WISSEN = {
 1: 'Die Richtung (Bd. 2, Kap. 17): „Fahren wir in guter Richtung?“, fragt Conseil. „Ja, weil wir der Sonne zufahren, und hier ist die Sonne im Norden.“ Ob es in den Stillen oder den Atlantischen Ozean geht, weiß Arronax zuerst nicht. Bald ist der Polarkreis überschritten. Am 31. März um sieben Uhr abends sind sie der Spitze Amerikas gegenüber. Weil der Lieutenant täglich die Lage auf die Karte einträgt, sieht Arronax: Es geht durch den Atlantik nach Norden. Wohin der Nautilus fährt, kann er nicht sagen.',
 2: 'Die Route (Bd. 2, Kap. 17): 31. März Kap Horn. 1. April Feuerland im Westen in Sicht. Gegen Abend die Falkland-Inseln. Bis 3. April an Patagonien entlang, über die Untiefe des La Plata; am 4. April Uruguay gegenüber. Dann der Wendekreis des Steinbocks bei Kap Frio. Am Abend Kap San Roque, die östlichste Spitze Südamerikas, in Sicht. Am 11. April die Mündung des Amazonas.',
 3: 'Conseils Einordnung (Bd. 2, Kap. 17): „Klasse der Knorpelfische, Ordnung der Knorpelflosser mit festen Kiemen, Unterordnung der Phosphoreszierenden, Familie der Rochen, Gattung der Zitterfische!“ In der Naturkunde geht die Einteilung von groß nach klein: Klasse, Ordnung, Unterordnung, Familie, Gattung.',
 4: 'Arronax über die Manati (Bd. 2, Kap. 17): Die Natur hat ihnen die Aufgabe gegeben, wie die Robben die Wiesen unter dem Meer abzuweiden. Seit die Menschen diese nützlichen Tiere fast ganz vernichtet haben, verfaulen die Gewächse, verpesten die Luft und erzeugen das gelbe Fieber, das die herrlichen Gegenden verödet. Manati sind Pflanzenfresser.',
 5: 'Polypen (Bd. 2, Kap. 18): Arronax: Das Gemälde in St. Malo, auf dem ein Polyp ein Schiff hinabzieht, stammt aus einer Legende. Riesige Polypen und Kalmare gibt es, doch sind sie nicht so groß wie Wale. Fischer sehen oft welche von fast zwei Metern; die Museen in Triest und Montpellier haben zwei Meter große. 1861 sah die Mannschaft der „Alecton“ bei Teneriffa einen riesigen Kalmar. Seither, sagt Arronax später, sind sieben Jahre vergangen.',
 6: 'Der Kalmar (Bd. 2, Kap. 18): acht Meter lang, mit riesigen graugrünen Augen. Seine acht Arme sitzen am Kopf und sind doppelt so lang wie der Leib. An ihrer Innenseite sitzen zweihundert Saugnäpfe. Sein Maul ist ein horniger Schnabel wie bei einem Papagei. Er hat drei Herzen.',
 7: 'Der Golfstrom (Bd. 2, Kap. 19): Nach Maury liegt seine Quelle im Golf von Gascogne. Er fließt südwärts an der afrikanischen Küste, erwärmt sich in der heißen Zone, quert den Atlantik bis Kap San Roque und teilt sich; ein Arm geht ins Antillenmeer. Aus dem Golf von Mexiko zieht er nordwärts bis Neufundland, teilt sich unter dem 43. Grad: Ein Arm kehrt zum Golf von Gascogne und den Azoren zurück, der andere zieht an Island und Norwegen vorbei bis über Spitzbergen.\n\nSein Wasser ist salziger als das Meer ringsum, rein indigoblau statt grün, nachts stark leuchtend, und ragt über das kalte Wasser hinaus. Es ist fast blutwarm.',
 8: 'Das Gespräch (Bd. 2, Kap. 19): Nemo: „Gönnen Sie mir die Freiheit, allein zu sein.“ Arronax: „Ich habe mit Ihnen etwas zu reden, was sich nicht aufschieben lässt.“ Nemo zeigt sein Manuskript, das in einem unversenkbaren Gerät ins Meer soll. Arronax nennt das Mittel naiv und bietet an, es aufzubewahren, wenn Nemo ihnen die Freiheit gibt. Nemo: „Wer in den Nautilus hineinkommt, darf ihn nicht wieder verlassen.“ Arronax: „Überall bleibt dem Sklaven das Recht, sich seine Freiheit wieder zu verschaffen.“ Nemo: „Habe ich Sie je durch einen Eid gebunden?“ Arronax: „Wir fühlen uns hier fremd in allem, was Sie betrifft; das macht unsere Lage unerträglich, selbst für mich, geschweige für Ned Land.“',
 9: 'Der Orkan (Bd. 2, Kap. 19): Der Wind aus Südwest weht anfangs fünfzehn Meter in der Sekunde und steigt gegen drei Uhr auf fünfundzwanzig: Sturm. Gegen fünf Uhr fällt Regen wie ein Bergstrom, der Orkan bricht los mit fünfundvierzig Meter in der Sekunde. Mit der Nacht sinkt das Barometer auf 710 Millimeter, am Horizont kämpft ein großer Dampfer. Um zehn Uhr steht der Himmel in Feuer, Funken sprühen vom Sporn. Gegen Mitternacht taucht der Nautilus; erst in fünfzig Meter Tiefe ist Ruhe.'}
schreibe(13, 'Riesenpolypen und Golfstrom', BUCH, S, WISSEN, BILD, titel_belohnung={9: 'Sturmfest'})
