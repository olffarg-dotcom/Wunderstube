# Silbersee Kapitel 16: Spieldaten je Level. Texte stehen im Drehbuch.
from ss_mech import *
T = {}
T[1] = dict(schritte=[kurs('Der Kessel: Ziehe den Weg durch den Spalt, die Felsenfläche hinauf, in den Kessel und durch die Felsenenge. Im Geröll ermüden die Pferde.', 6, 9,
  [(2, 8, 'Spalt zwischen den Pfeilern'), (2, 6, 'Die Spalte wird breit'), (4, 3, 'Felsenfläche – oben die Kante'), (2, 1, 'Der runde Kessel'), (0, 0, 'Felsenenge zum Silbersee')],
  [(1, 7, 'F', 'Fels'), (3, 7, 'F', 'Fels'), (1, 8, 'F', 'Fels'), (3, 8, 'F', 'Fels'), (3, 5, 'R', 'Geröll – Pferde ermüden'), (2, 4, 'R', 'Geröll – Pferde ermüden'), (1, 2, 'R', 'Geröll – Pferde ermüden'), (3, 2, 'K', 'Steile Kante')],
  3, '† Weg vom Geröll, über die glatte Fläche.', '† Felsenkarte frei gezeichnet')])
T[2] = dict(schritte=[nirgends(brett('Silber, Gold und Wasser: Lege zu jeder Frage Butlers die Antwort. Eine Karte passt nirgends.',
  [('woher', 'Woher kommt Wasser?'), ('selbst', 'Fließt es von selbst?'), ('leitung', 'Wo läuft die Leitung?'), ('roehren', 'Woraus die Röhren?'), ('wohin', 'Wohin mit dem Wasser im Kessel?')],
  [('Aus dem Silbersee, zwei Stunden entfernt', 'woher'), ('Ja – der See liegt bedeutend höher', 'selbst'), ('Durch die Felsenenge, die nahe am See mündet', 'leitung'),
   ('Zuerst aus Holz – der See ist ganz von Wald umgeben', 'roehren'), ('Ein Pumpwerk hebt es hoch, dann läuft es durch die Spalte in den Canon', 'wohin')],
  '† Das Gestein wird mit Wasserspritzen bearbeitet.', art=St), '»Das Gestein wird mit Hacke und Schaufel abgebaut«')])
T[3] = dict(schritte=[
 wahl('Fremde Krieger umringen Ellen. Was tut sie?', 'Sie zeigt das Totem des kleinen Bären und sagt »Nintropan-homosch«.', ['Weglaufen', 'Um Hilfe schreien'], '† Das Totem schützt vor jeder Feindschaft.', aufgabe='Das Totem: Entscheide wie Ellen.'),
 wahl('Wem gibt sie das Totem?', 'Dem, der am grimmigsten aussieht und darum der Gefährlichste scheint.', ['Dem Jüngsten', 'Niemandem, sie hält es nur hoch'], '† Wer am gefährlichsten ist, muss es zuerst lesen.', aufgabe='Entscheide wie Ellen.'),
 wahl('Der Krieger fragt, wer bei ihr ist. Welche Namen nennt sie?', 'Winnetou, Old Firehand, Old Shatterhand', ['Den roten Cornel', 'Niemanden'], '† Die berühmtesten Namen helfen am meisten.', aufgabe='Entscheide wie Ellen.')])
T[4] = dict(schritte=[ue('Das „lange Ohr“ sagt zu allem »No!«. Stimme ihn um wie Droll.', 'Das lange Ohr', [
  ('»No!« – Kennst du mich nicht?', '»In Fort Defiance waren drei Weiße und elf Indianer; wir spielten Karten und tranken.«', ['»Gib es zu, oder es geht dir schlecht!«', 'Die Sachen still zurückstehlen und gehen.'], '»No!«'),
  ('»No!«', '»Am Morgen waren die Indianer fort – und mit ihnen mein Gewehr und meine Kugeltasche.«', ['»Gib es zu, oder es geht dir schlecht!«', '»Dann eben nicht.«'], '»No!«'),
  ('»No!«', '»Auf dem Lauf deines Gewehrs steht T. D. – Tante Droll. Und auf der Kugeltasche auch.«', ['»Du lügst!«', 'Die Sachen still zurückstehlen und gehen.'], 'Er schweigt.'),
  ('(Er schweigt.)', '»Sag die Wahrheit, und du darfst alles behalten.«', ['»Gib sofort alles zurück!«', '»Dann hole ich die anderen.«'], '»Yes!«')],
  '† Erinnern, beweisen – und dann großzügig sein.', stufen=('No†', 'schweigt†', 'Yes†'))])
T[5] = dict(schritte=[
 wahl('Die Navajos stehen gegen die Übermacht. Wer hat recht?', 'Frank: Sie müssen bleiben, bis das Gefecht steht – fliehen sie, reiten die Utahs sie nieder. Wir helfen ihnen.',
  ['Droll: sofort zurückziehen', 'Abwarten, bis Hilfe vom See kommt'], '† Wer flieht, wird niedergeritten.', aufgabe='Zwei laden, zwei schießen: Entscheide klug.'),
 wahl('Vier Weiße mit Gewehren. Wie schießen sie?', 'Zwei laden, zwei schießen – so entsteht nie eine Pause.', ['Alle zugleich', 'Nacheinander, bis die Munition leer ist'], '† Humply-Bill denkt an die Pause beim Laden.', aufgabe='Entscheide wie Humply-Bill.'),
 wahl('Die Utahs weichen zurück. Was jetzt?', 'Die Navajos ziehen sich hinter die Weißen zurück, dann alle Schritt für Schritt bis zu den Felsenlauben.', ['Die Utahs verfolgen', 'Stehen bleiben und warten'], '† In den Felsenlauben ist man vor jedem Geschoss sicher.', aufgabe='Entscheide wie Frank.')])
T[6] = dict(schritte=[
 leiste('Das Geheimnis des Damms: Lege Old Shatterhands Gedanken in die richtige Reihenfolge.',
  ['Mit Messer und Gewehr tötet man nicht tausend in Augenblicken – also durch eine Naturkraft', 'Sturm nicht, Feuer auch nicht – also Wasser',
   'Die Leute gehen nicht in den See – der See muss zu den Leuten gehen', 'Zwischen See und Canon liegt ein hoher Damm – früher floss der See nach Norden ab',
   'Auf dem Damm stehen uralte Bäume – er ist von Menschen gebaut', 'Man kann ihn plötzlich öffnen, und der Canon wird zum reißenden Strom'], [],
  '† Von der Naturkraft über das Wasser zum Damm.'),
 stroemung('Wozu wurde der Damm gebaut? Wische jede Karte in ihr Fach.',
  [('ja', 'Dazu', '✓'), ('nein', 'Nicht dazu', '✗')],
  [('Zur Verteidigung gegen Eroberer aus dem Norden', 'ja'), ('Damit der See als stummer Wächter einen Schatz bedeckt', 'ja'), ('Zum Fischen', 'nein')],
  '† Schutz und Versteck – nicht der Fang.', tempo=3)])
T[7] = dict(sternzeit=45, schritte=[suchbild('Der Keller der Insel: Finde die fünf Stellen im Halbdunkel.',
  [('Die Öffnung mit dem eingekerbten Baumstamm', 50, 12, 7), ('Die Luftziegelmauer ohne Tür, die hohl klingt', 85, 50, 8), ('Die Luftlöcher unter der Decke', 30, 18, 6),
   ('Die gefesselten Häuptlinge', 25, 65, 8), ('Die Stelle am Boden, die hohl klingt', 55, 85, 7)],
  [('Ein Wasserkrug', 70, 75, 5), ('Eine Fackel', 12, 35, 5)],
  '† Oben, an der Wand, am Boden – und die Gefangenen.', fehl='Hier klingt nichts hohl.')])
T[8] = dict(schritte=[ue('Der „alte Donner“ soll Frieden schließen. Sprich wie Old Shatterhand – und lass dich nicht hinreißen.', 'Der alte Donner', [
  ('»Ihr seid die Freunde unserer Feinde!«', '»Wir haben uns nur gewehrt. Der große Wolf hat uns ohne Grund gefangen und mehrfach sein Wort gebrochen.«', ['»Pshaw! Wozu die Worte, wenn wir Waffen haben!«', '»Das ist uns gleich.«'], '»Wo sind meine Häuptlinge?«'),
  ('»Wo sind meine Häuptlinge?«', '»Wir waren im Tal der Hirsche mitten unter euch. Hier sind drei Wampumgürtel.«', ['»Pshaw! Wozu die Worte, wenn wir Waffen haben!«', '»Das sagen wir nicht.«'], '»Uff! Der Wampum der gelben Sonne!«'),
  ('»Leben die drei Häuptlinge noch? Was wollt ihr mit ihnen tun?«', '»Leben gegen Leben: Frieden mit Navajos und Timbabatschen, dann geben wir die Gefangenen heraus.«', ['»Ergebt euch!«', '»Krieg oder Frieden? Schnell!«'], '»Auch wir haben Gefangene gemacht. Tauschen wir sie um, Mann für Mann.«'),
  ('»Auch wir haben Gefangene gemacht. Tauschen wir sie um, Mann für Mann.«', '»Hältst du mich für einen Knaben? Einen Häuptling tauscht man für wenigstens dreißig Krieger aus.«', ['»Pshaw! Wozu die Worte, wenn wir Waffen haben!«', '»Dann eben nicht.«'], '(Der alte Donner denkt nach.)')],
  '† Geduld und Beweise. Wer ungeduldig droht, verliert den Häuptling.', feste='Der alte Donner: finster')])
T[9] = dict(schritte=[
 nirgends(brett('Wo ist das lange Ohr? Lege jede Karte auf ihre Tafel. Eine Karte passt nirgends.',
  [('ohr', 'Das lange Ohr'), ('lage', 'Die Lage')],
  [('Er ist zu den Utahs gekrochen und nicht zurückgekehrt', 'ohr'), ('Er kennt den Weg über den Felsenkessel zum See', 'ohr'),
   ('Die Utahs sind ganz aus dem Canon verschwunden', 'lage'), ('Am See sind nur Butler und Ellen', 'lage')],
  '† Was weiß er – und wer ist am See allein?', art=St), '»Die Utahs sind nach Hause geritten«'),
 wahl('Was folgt daraus?', 'Er hat den Utahs den Weg verraten – in zwei Stunden sind sie am See. Sofort zurück!', ['Er ist auf der Jagd.', 'Die Gefahr ist vorbei.'], '† Wer kennt den Weg, und wo sind die Utahs hin?')])
T[10] = dict(schritte=[
 abfolge('Der Plan des großen Bären: Merke dir die Schritte.',
  ['Winnetou wartet am Damm bei einem zentnerschweren Felsblock', 'Der große Bär, Old Firehand und Old Shatterhand rudern mit einem Feuerbrand zur Insel',
   'Auf der Insel brennt der große Bär ein Feuer an – das Zeichen', 'Winnetou stößt an den Stein, der Felsen verschüttet den Gang zum Canon',
   'Der Bär öffnet den Weg für das Seewasser in den Gang'], [5],
  '† Erst die Plätze, dann das Zeichen, dann der Felsen, zuletzt das Wasser.'),
 wahl('Aus der Tiefe steigt das „lange Ohr“ mit einer Fackel. Der große Bär will ihn nicht heraufkommen lassen. Was sagt Old Firehand?', '»Lass ihn herauf! Es ist des Fürchterlichen genug geschehen.«',
  ['»Er hat es verdient.«', '»Das geht uns nichts an.«'], '† »Er wird seine Sünde eingestehen.«'),
 wahl('Und die gefangenen Häuptlinge im Keller nebenan?', 'Sofort herausholen, ehe die dünne Mauer bricht.', ['Sie sind dort sicher.', 'Morgen holen.'], '† Die Mauer hält nur eine Zeit lang.'),
 ue('Bei Tagesanbruch: Sprich mit dem Anführer der übrigen Utahs wie Old Shatterhand.', 'Der Anführer der Utahs', [
  ('»Ich weiß, dass unsere Häuptlinge eure Geiseln sind. Es sind die berühmtesten unserer Männer.«', '»Und weißt du, was mit euren Kriegern im Gang geschehen ist?«', ['»Ergebt euch, oder wir rächen uns!«', '»Ihr seht sie nie wieder.«'], '»Nein.«'),
  ('»Nein. Ich weiß nicht, was mit unseren Kriegern im Gang geschehen ist.«', '»Der Gang stürzte ein, und das Wasser kam. Sie sind alle ertrunken. Nur das lange Ohr ist entkommen.«', ['»Die kommen bald.«', '»Das sagen wir dir nicht.«'], '† (Er hört zu.)'),
  ('† (Er wartet, was Old Shatterhand noch sagt.)', '»Zweihundert Navajos sind eingetroffen. Wir sind euch weit überlegen, aber wir wünschen nicht euer Blut, sondern wir wollen euch Frieden geben.«', ['»Ergebt euch, oder wir rächen uns!«', '»Nun kämpfen wir.«'], '† (Er hört noch immer zu.)'),
  ('† (Wie gewinnst du sein Vertrauen?)', '»Geh jetzt mit mir. Sprich mit deinen Häuptlingen, und dann kannst du wieder hierher zurückkehren.«', ['»Das musst du eben glauben.«', '»Leg dich gefesselt zu ihnen.«'], '»Old Shatterhand kennt keine Hinterlist. Ich traue dir und gehe mit.«')],
  '† Ehrlich, stark – und friedlich.', stufen=('misstrauisch†', 'zögernd†', 'friedlich†'))])
# Tippflächen nach dem echten Bild
tippflaechen(T[7],
  [('Die Öffnung mit dem eingekerbten Baumstamm', [(15, 7, 42, 15), (12, 15, 30, 40), (24, 40, 50, 54.9), (34.1, 54.9, 50, 67.9)]), ('Die Luftziegelmauer ohne Tür, die hohl klingt', [(58, 20, 85, 76), (85, 36, 100, 76)]), ('Die Luftlöcher unter der Decke', (55, 12, 90, 20)), ('Die gefesselten Häuptlinge', (0, 55, 34, 78.9), (34, 68, 46, 78.9)), ('Die Stelle am Boden, die hohl klingt', (35, 79, 95, 96))],
  [('ein Wasserkrug', (6, 82, 22, 96)), ('eine Fackel', (85, 17, 97, 36))])
