# Erzeugt levels/k14_l01..08.json aus drehbuch-kapitel-14.md + Spieldaten. Danach: node tools/bundle.mjs
# † = ohne Buchgrundlage (im Spiel ausgeblendet). Buchstellen: Bd. 2, Kap. 20–23 (Hartleben).
from gemeinsam import leiste, brett, stroemung, zahl, schreibe
from k14_daten import BILD
BUCH = {1: 'Bd. 2, Kap. 20 (erster Teil)', 2: 'Bd. 2, Kap. 20 (zweiter Teil)', 3: 'Bd. 2, Kap. 20 (Schluss)', 4: 'Bd. 2, Kap. 21 (erster Teil)',
        5: 'Bd. 2, Kap. 21 (Schluss)', 6: 'Bd. 2, Kap. 22 (erster Teil)', 7: 'Bd. 2, Kap. 22 (zweiter Teil)', 8: 'Bd. 2, Kap. 22 (Schluss) und Kap. 23'}
S = {}
S[1] = dict(schritte=[
 leiste('Über den Atlantik: Lege jedes Ereignis auf seinen Tag.',
  ['Am Südende der Neufundlandbank', 'Das Kabel liegt in 2800 Meter Tiefe', 'Nur noch 150 Kilometer vor Irland', 'Land’s End und die Scilly-Inseln',
   'Den ganzen Tag Kreise, als suche er einen Ort', 'Nemo misst die Sonnenhöhe: „Hier!“'],
  [], '† Erst die Bank vor Neufundland, dann das Kabel, dann Irland und England, zuletzt die Kreise und Nemos Messung.',
  labels=['15. Mai', '17. Mai', '28. Mai', '30. Mai', '31. Mai', '1. Juni']),
 zahl('Kabeljau-Eier', 'Conseil rät 500 000 Eier in einem Weibchen; gezählt hat man 11 000 000. Wievielmal so viele sind es?', '11 000 000 : 500 000 =', 'mal', 22,
      'Streiche bei beiden Zahlen fünf Nullen: 110 : 5.')])
S[2] = dict(schritte=[leiste('Die Geschichte des Kabels: Lege jedes Ereignis auf sein Datum. Eine Karte stimmt nicht.',
  ['Das erste Kabel: nach etwa vierhundert Telegrammen verstummt es', 'Ein neues Kabel auf der Great Eastern reißt 638 Meilen vor Irland',
   'Die Great Eastern sticht mit einem verbesserten Kabel erneut in See', 'Von Irland kommt die Nachricht vom Waffenstillstand von Sadowa',
   'In Heart’s Content: die erste Depesche Amerikas an Europa'],
  ['Das Kabel wird aus Seetang geflochten'], '† Erst das verstummte Kabel, dann das gerissene, dann die neue Fahrt der Great Eastern und ihre Ankunft. Das Kabel ist mit Guttapercha umhüllt.',
  labels=['1857/58', '1863', '13. Juli 1866', '23. Juli 1866', '27. Juli 1866'])])
S[3] = dict(schritte=[
 leiste('Was Nemo erzählt: Lege jedes Ereignis auf sein Jahr. Eine Karte stimmt nicht.',
  ['Gebaut als „Le Marseillais“, mit vierundsiebzig Kanonen', 'Kampf gegen den „Preston“', 'Bei der Eroberung Granadas mit Admiral d’Estaing',
   'In der Bucht von Chesapeake mit dem Grafen de Grasse', 'Die Republik gibt ihm einen neuen Namen; Geleit für Getreide aus Amerika'],
  ['Es ergibt sich den Engländern'], '† Gebaut, dann drei Kämpfe in Amerika, zuletzt der neue Name. Das Schiff ergab sich nie.',
  labels=['1762', '1778', '1779', '1781', '1794']),
 zahl('Ein Jahrestag', 'Heute ist der 1. Juni 1868. Das Schiff sank am 1. Juni 1794. Wie viele Jahre ist das her?', '1868 − 1794 =', 'Jahre', 74, 'Von 1794 bis 1800 sind es 6 Jahre, dann noch 68.')])
S[4] = dict(sternzeit=45, schritte=[
 stroemung('Was erkennt Ned an dem Schiff? Wische jede Karte – oder tippe das Fach an.', [('ja', 'Erkennt er', '👁'), ('nein', 'Erkennt er nicht', '?')],
  [('Ein Kriegsschiff: ein langer Wimpel am Hauptmast', 'ja'), ('Ein gepanzerter Zweidecker mit Sporn', 'ja'), ('Zwei Schornsteine mit dichtem Rauch', 'ja'),
   ('Die Segel sind eingerollt', 'ja'), ('Welcher Nation es angehört', 'nein'), ('Die Farben seiner Wimpel', 'nein')],
  '† Form, Panzer, Schornsteine und Segel sieht Ned. Nation und Farben bleiben ihm verborgen.'),
 brett('Warum schießen sie? Lege jede Karte an die Vermutung, zu der sie passt.',
  [('schiffbruch', 'Sie halten uns für Schiffbrüchige'), ('jagd', 'Sie jagen ein gefährliches Unterseeboot')],
  [('„Sie schießen auf uns!“', 'schiffbruch'), ('Farragut hat beim Harpunenwurf erkannt, dass der Narwal ein Fahrzeug ist', 'jagd'),
   ('Man verfolgt jetzt auf allen Meeren das Zerstörungswerkzeug', 'jagd'), ('Conseil: „Sie haben den Narwal erkannt und schießen auf den Narwal.“', 'jagd')],
  '† Auf Schiffbrüchige schießt man nicht. Alles andere spricht für die Jagd.', art='widerlegt')])
for k in S[4]['schritte'][1]['karten']:
    if k['passt'][0]['tafel'] == 'jagd': k['passt'][0]['art'] = 'stuetzt'
S[5] = dict(schritte=[dict(mechanik='ueberzeugen', aufgabe='Arronax versucht, Nemo aufzuhalten. Antwortkarte antippen oder nach oben wischen.',
  gegenueber='Kapitän Nemo', anzeige='Arronax’ Mut†', stufen=['erschrocken†', 'gefasst†', 'standhaft†'], festeHaltung='Kapitän Nemo: unerbittlich',
  reaktion='Nemo wendet sich ab.†',
  runden=[
   dict(einwand='Gehen Sie hinab samt Ihren Genossen!',
        karten=[dict(text='Wollen Sie denn dieses Schiff angreifen?', richtig=True), dict(text='† Gern, Kapitän, wir gehen sofort.'),
                dict(text='† Wir bleiben hier und geben Zeichen.')]),
   dict(einwand='Ich werde es in den Grund bohren.',
        karten=[dict(text='Tun Sie das nicht!', richtig=True), dict(text='† Dann helfen wir Ihnen dabei.'), dict(text='† Es wird Ihnen nicht gelingen.')]),
   dict(einwand='Lassen Sie sich nicht einfallen, mein Richter zu sein. Der Zufall hat Sie sehen lassen, was Sie nicht sehen durften. Gehen Sie.',
        karten=[dict(text='Was ist es für ein Schiff?', richtig=True), dict(text='† Ich bin Ihr Richter, ob Sie wollen oder nicht.'),
                dict(text='† Gut, dann sehe ich nichts mehr.')]),
   dict(einwand='Ich bin im Recht, ich übe Gerechtigkeit! Ich bin unterdrückt, und hier ist der Unterdrücker! Durch ihn habe ich alles verloren: Vaterland, Frau, Kinder, Vater, Mutter. Schweigen Sie!',
        bedenkzeit=15,
        karten=[dict(text='Schweigen', richtig=True, stumm='(Arronax schweigt.)'), dict(text='† Dann rächen Sie sich eben.'),
                dict(text='† Das gibt Ihnen kein Recht, verstehen Sie?')])],
  tipps=['† Arronax fragt, bittet, fragt nach dem Schiff – und als Nemo „Schweigen Sie!“ ruft, schweigt er.'])])
S[6] = dict(schritte=[leiste('Der Tag der Flucht: Lege jedes Ereignis auf seine Zeit.',
  ['Ned sieht im Nebel Land, zwanzig Meilen östlich', 'Ned und Conseil reden nicht mit Arronax, um sich nicht zu verraten', 'Arronax isst ohne Hunger, um bei Kräften zu bleiben',
   'Ned: „Um zehn Uhr ist der Mond noch nicht auf. Kommen Sie zum Boot.“', 'Eine Stunde im Salon: der letzte Blick auf die Sammlung', 'Die Orgel beginnt zu spielen'],
  [], '† Morgens sieht Ned Land, tagsüber bleibt Arronax allein, um sechs das Essen, um halb sieben Neds Plan, dann der Salon, zuletzt die Orgel.',
  labels=['Am Morgen', 'Im Lauf des Tages', '6 Uhr', 'Halb sieben', 'Danach', 'Halb zehn'])])
S[7] = dict(schritte=[dict(mechanik='abfolge', aufgabe='Der Weg zum Boot: Merke dir Arronax’ Weg in seiner Reihenfolge.', wort='Stationen',
  bewegungen=['Die eigene Tür', 'Die dunklen Gänge', 'Die Ecktür des Salons', 'Über den Teppich, fünf Minuten lang', 'Die Tür zur Bibliothek',
              'Die Mitteltreppe hinauf', 'Der obere Gang', 'Die Öffnung zum Boot'],
  runden=[4, 6, 8], anzeigeMs=1100, tipps=['† Tür, Gänge, Salon, Teppich, Bibliothek, Treppe, oberer Gang, Boot.'])])
S[8] = dict(sternzeit=60, schritte=[
 leiste('Losmachen: Ordne, was in der Nacht geschieht. Eine Karte stimmt nicht.',
  ['Die Öffnung im Rumpf wird zugeschraubt', 'Die Öffnung des Bootes wird zugeschraubt', 'Ned löst die Schrauben am Nautilus',
   'Drinnen ruft es: „Maelstrom!“', 'Ned will die Schrauben wieder festmachen', 'Es kracht: Das Boot wird in den Strudel geschleudert'],
  ['Sie rudern ruhig an Land'], '† Erst beide Öffnungen schließen, dann losschrauben; der Ruf „Maelstrom!“ ändert alles.'),
 zahl('Der Sog', 'Der Sog des Maelstroms reicht fünfzehn Kilometer weit. Wie viele Meter sind das?', '15 × 1000 =', 'Meter', 15000, 'Ein Kilometer hat tausend Meter.'),
 stroemung('Weiß Arronax es – oder nicht? Wische jede Karte – oder tippe das Fach an.', [('ja', 'Weiß er', '✔'), ('nein', 'Weiß er nicht', '?')],
  [('Er ist mit Ned und Conseil gerettet', 'ja'), ('Er war zehn Monate unter dem Meer', 'ja'), ('Er hat zwanzigtausend Meilen zurückgelegt', 'ja'),
   ('Wie das Boot dem Strudel entkam', 'nein'), ('Ob der Nautilus den Maelstrom überstand', 'nein'), ('Nemos wahren Namen', 'nein')],
  '† Was er selbst erlebt hat, weiß er. Wie die Rettung geschah und was aus Nemo wurde, bleibt offen.')])
WISSEN = {
 1: 'Über den Atlantik (Bd. 2, Kap. 20): Am 15. Mai ist der Nautilus am Südende der Neufundlandbank. Am 17. Mai sieht Arronax in 2800 Meter Tiefe das Kabel über den Atlantik. Am 28. Mai ist der Nautilus nur noch 150 Kilometer von Irland entfernt; am 30. Mai fährt er an Land’s End und den Scilly-Inseln vorbei. Den ganzen 31. Mai beschreibt er Kreise, als suche er einen Ort. Am 1. Juni misst Nemo die Sonnenhöhe und sagt: „Hier!“\n\nKabeljau: Conseil rät, ein Weibchen trage fünfhunderttausend Eier. Arronax: „Elf Millionen.“',
 2: 'Das Kabel (Bd. 2, Kap. 20): Das erste Kabel, 1857 und 1858 gelegt, verstummte nach etwa vierhundert Telegrammen. 1863 wurde ein neues Kabel auf die Great Eastern geladen; es riss 638 Meilen vor Irland. Am 13. Juli 1866 stach die Great Eastern mit einem verbesserten Kabel erneut in See. Am 23. Juli kam von Irland die Nachricht vom Waffenstillstand nach der Schlacht von Sadowa. Am 27. Juli kam sie in Heart’s Content an: die erste Depesche Amerikas an Europa. Das Kabel ist mit Guttapercha umhüllt, einem Pflanzensaft, der hart wird und im Meerwasser noch besser hält.',
 3: 'Nemos Erzählung (Bd. 2, Kap. 20): Das Schiff wurde 1762 gebaut, hieß „Le Marseillais“ und trug vierundsiebzig Kanonen. 1778 kämpfte es gegen den „Preston“, 1779 half es mit Admiral d’Estaing, Granada zu erobern, 1781 war es mit dem Grafen de Grasse in der Bucht von Chesapeake. 1794 gab ihm die Republik einen neuen Namen und schickte es als Geleit für Getreide aus Amerika. Am 1. Juni 1794 sank es hier, lieber als sich zu ergeben. Heute ist der 1. Juni 1868.',
 4: 'Das Schiff (Bd. 2, Kap. 21): Ned sieht einen langen Wimpel am Hauptmast: ein Kriegsschiff. Es ist ein gepanzerter Zweidecker mit Sporn, aus zwei Schornsteinen quillt dichter Rauch, die Segel sind eingerollt. Welcher Nation es angehört und welche Farben seine Wimpel haben, kann Ned nicht erkennen.\n\nDann eine weiße Wolke am Bug: „Sie schießen auf uns!“ Arronax überlegt: Kommandant Farragut hat beim Harpunenwurf gemerkt, dass der Narwal ein Fahrzeug ist. Jetzt verfolgt man auf allen Meeren dieses Zerstörungswerkzeug. Conseil: „Sie haben den Narwal erkannt und schießen auf den Narwal.“',
 5: 'Auf der Plattform (Bd. 2, Kap. 21): Nemo: „Gehen Sie hinab samt Ihren Genossen!“ Arronax: „Wollen Sie denn dieses Schiff angreifen?“ Nemo: „Ich werde es in den Grund bohren.“ Arronax: „Tun Sie das nicht!“ Nemo: „Lassen Sie sich nicht einfallen, mein Richter zu sein … Gehen Sie.“ Arronax: „Was ist es für ein Schiff?“ Um vier Uhr nachmittags: Nemo: „Ich bin im Recht, ich übe Gerechtigkeit! … Schweigen Sie!“ Arronax schweigt.',
 6: 'Der Tag der Flucht (Bd. 2, Kap. 22): Am Morgen sieht Ned im Nebel Land, zwanzig Meilen östlich. Lebensmittel und Wasser hat er schon heimlich ins Boot gebracht. Im Lauf des Tages bleibt Arronax allein: Ned und Conseil reden nicht mit ihm, um sich nicht zu verraten. Um sechs Uhr isst Arronax ohne Hunger, um bei Kräften zu bleiben. Um halb sieben sagt Ned: „Um zehn Uhr ist der Mond noch nicht auf. Kommen Sie zum Boot.“ Danach geht Arronax eine Stunde in den Salon und wirft den letzten Blick auf die Sammlung. Um halb zehn beginnt die Orgel zu spielen.',
 7: 'Der Weg zum Boot (Bd. 2, Kap. 22): Arronax öffnet seine eigene Tür, schleicht durch die dunklen Gänge zur Ecktür des Salons, geht fünf Minuten lang über den Teppich zur Tür der Bibliothek, dann die Mitteltreppe hinauf und den oberen Gang entlang zur Öffnung, durch die man ins Boot steigt.',
 8: 'Die Nacht (Bd. 2, Kap. 22 und 23): Im Boot wird die Öffnung im Rumpf zugeschraubt, dann die des Bootes. Ned löst die Schrauben, die das Boot am Nautilus halten. Drinnen ruft es: „Maelstrom!“ Ned will die Schrauben wieder festmachen. Da kracht es: Das Boot wird in den Strudel geschleudert. Der Sog des Maelstroms reicht fünfzehn Kilometer weit.\n\nArronax erwacht in einer Fischerhütte auf den Lofoten, Ned und Conseil gesund bei ihm. Er war zehn Monate unter dem Meer und hat zwanzigtausend Meilen zurückgelegt. Wie das Boot dem Strudel entkam, weiß er nicht. Ob der Nautilus den Maelstrom überstand, weiß er nicht. Auch Nemos wahren Namen kennt er nicht. Er hofft, ihn noch zu erfahren.'}
schreibe(14, 'Der Vengeur, die Flucht und der Maelstrom', BUCH, S, WISSEN, BILD, titel_belohnung={8: 'Zwanzigtausend Meilen'})
