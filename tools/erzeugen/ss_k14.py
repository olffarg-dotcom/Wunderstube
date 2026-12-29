# Silbersee Kapitel 14: Spieldaten je Level. Texte stehen im Drehbuch.
from ss_mech import *
T = {}
T[1] = dict(schritte=[nirgends(brett('Der Wald des Wassers: Lege jede Ursache zu ihrer Wirkung. Eine Karte passt nirgends.',
  [('sturm', 'Die Stürme heulen darüber hin, ohne ihn zu treffen'), ('see', 'Es bildet sich eine Art See'), ('wurzel', 'Die Wurzeln finden fruchtbaren Boden'), ('utahs', 'Hier versammeln sich die Utahs aller Stämme')],
  [('Der Boden liegt in einer Senke', 'sturm'), ('Regen und Schnee sammeln sich in der Senke', 'see'), ('Das Wasser löst das Erdreich auf', 'wurzel'), ('Wald, Wasser und Schutz', 'utahs')],
  '† Senke → Schutz, Wasser → See, aufgelöste Erde → Wurzeln.', art=St), '»Die Utahs haben den Wald gepflanzt«')])
T[2] = dict(schritte=[
 wahl('Wie täuscht man die Nasen der Pferde?', 'Hände und Kleider mit Salbei einreiben, der hier in Massen wächst.', ['Die Pferde der Weißen zuerst stehlen', 'Sehr langsam gehen'], '† Was wächst hier überall?', aufgabe='Salbei gegen die Witterung: Denke wie der große Wolf.'),
 wahl('Der Luftzug kommt von unten herauf, vom Lager der Weißen her. Ist das gut für die Utahs?', 'Ja – er trägt ihren Geruch von den Pferden weg.', ['Nein', 'Es spielt keine Rolle'], '† Der Wind weht vom Lager zu den Utahs, nicht umgekehrt.', aufgabe='Denke wie der große Wolf.'),
 wahl('Welche Waffen nehmen sie mit?', 'Nur Messer – die Weißen sollen lebendig gefangen werden.', ['Gewehre', 'Gar keine'], '† Schüsse würden die Gefangenen töten.', aufgabe='Denke wie der große Wolf.')])
T[3] = dict(schritte=[
 abfolge('Der Überfall: Merke dir die Geräusche der Nacht, wie Droll und Frank sie hörten.',
  ['👣 Fußgetrampel vieler Menschen', '🗣 Stimmen der erwachenden Gefährten', '📣 Das Kriegsgeheul', '💥 Revolverschüsse', '🙌 Der hundertstimmige Siegesruf'], [5],
  '† Erst die Schritte, dann das Erwachen, dann Geheul und Schüsse, zuletzt der Siegesruf.'),
 wahl('Droll hat genau hingehört: Kein einziges Gewehr war dabei. Was folgert er aus den Schüssen?', 'Es waren nur Revolver – die Utahs schossen nicht, sie wollen die Weißen lebendig fangen.', ['Alle sind tot', 'Die Weißen haben gesiegt'], '† Wer hat geschossen – und wer nicht?')])
T[4] = dict(schritte=[ue('Frank ist empört. Beruhige ihn wie Droll.', 'Hobble-Frank', [
  ('»Wir hätten uns auf diese Utahs werfen müssen!«', '»Da hätten wir nichts erreicht, als dass wir auch gefangen worden wären.«', ['»Gegen dreihundert kann man nichts machen, also lassen wir sie.«', '»Die anderen sind selbst schuld.«'], '»Meinst du etwa, dass unsere Gefährten nur gefangen und nicht erschossen sind?«'),
  ('»Meinst du etwa, dass unsere Gefährten nur gefangen und nicht erschossen sind?«', '»Umgebracht hat man sie nicht, das steht fest. Ich weiß es genau.«', ['»Dann ist es eben so.«', '»Die anderen sind selbst schuld.«'], '»Das könnte mich beruhigen!«'),
  ('»Das könnte mich beruhigen!«', '»Frei können wir mehr für sie tun. Bei Tag suchen wir die Fährte.«', ['»Wir reiten heim.«', '»Gegen dreihundert kann man nichts machen.«'], '(Frank fällt ein Stein vom Herzen.)')],
  '† Mitgefangen hilft keinem; frei kann man retten.', stufen=('empört†', 'unsicher†', 'beruhigt†'))])
T[5] = dict(schritte=[kurs('Dem Mond nach: Ziehe den Weg den Hauptcanon hinab bis zur Biegung, über das Wasser ins Seitental und im Bachbett nach Westen zum Wald.', 7, 9,
  [(6, 0, 'Hauptcanon'), (6, 5, 'Biegung'), (3, 6, 'Über das Wasser ins Seitental'), (0, 6, 'Trockenes Bachbett'), (0, 2, 'Felsenecke – der Wald')],
  [(5, 0, 'F', 'Felswand'), (5, 1, 'F', 'Felswand'), (5, 2, 'F', 'Felswand'), (5, 3, 'F', 'Felswand'), (5, 4, 'F', 'Felswand'),
   (6, 7, 'U', 'Weiter im Hauptcanon – den Utahs voraus'), (6, 8, 'U', 'Weiter im Hauptcanon – den Utahs voraus'),
   (1, 5, 'F', 'Felswand'), (2, 5, 'F', 'Felswand'), (1, 3, 'F', 'Felswand'), (2, 3, 'F', 'Felswand'), (3, 3, 'F', 'Felswand'), (3, 2, 'F', 'Felswand')],
  3, '† Nicht im Hauptcanon bleiben: an der Biegung ins Seitental.', '† Felsenkarte frei gezeichnet')])
T[6] = dict(sternzeit=45, schritte=[suchbild('Oben im Baum: Finde die fünf Dinge im Bild.',
  [('Das Feuer der Häuptlinge am Westufer', 30, 55, 7), ('Der große Wolf mit Adlerfedern im Schopf', 38, 50, 5), ('Die gefangenen Gefährten am Feuer', 22, 60, 6),
   ('Die erbeuteten Waffen bei den Häuptlingen', 40, 62, 5), ('Der Platz im Wald mit kleinem Feuer und Wächtern', 75, 40, 7)],
  [('Der See', 55, 75, 8), ('Ein Pferd', 85, 70, 6), ('Der Mond', 80, 10, 6)],
  '† Erst das große Feuer, dann das kleine im Wald.', fehl='Das suchen wir nicht.')])
T[7] = dict(schritte=[
 wahl('Wann kriechen sie hinein?', 'Wenn die Flamme fast erlischt und der Wächter neues Holz auflegt, das noch nicht brennt.', ['Wenn das Feuer hell auflodert', 'Sofort'], '† Im Dunkeln sieht man sie nicht.', aufgabe='Zu den Gefangenen: Entscheide wie Droll und Frank.'),
 wahl('Was tut Frank bei Old Shatterhand?', 'Er legt sich steif daneben, als wäre er auch gefesselt, und schiebt ihm den Henrystutzen hin.', ['Er zerschneidet laut alle Riemen', 'Er ruft: »Hier bin ich!«'], '† Er darf nicht auffallen.', aufgabe='Entscheide wie Frank.'),
 wahl('Die Fesseln sind los. Was dann?', 'Sich hinter „Schilder“ stellen: die Häuptlinge ergreifen.', ['Zu den Waffen und Pferden rennen und fliehen', 'Sich verstecken'], '† Bei einer Flucht wären die Utahs über ihnen.', aufgabe='Entscheide wie Old Shatterhand.')])
T[8] = dict(schritte=[
 ue('Feuerherz soll Geiseln stellen. Überzeuge ihn wie Old Shatterhand.', 'Feuerherz', [
  ('»Das ist zu viel verlangt. Kein tapferer Krieger wird als Geisel mit den weißen Männern gehen.«', '»Eine Geisel, die freigelassen wird, ist weniger beschämt als ein Gefangener. Wir waren eure Gefangenen, und unsere Ehre hat nicht gelitten.«', ['»Das ist uns gleich.«', '»Sonst töten wir sie.«'], '»Es ist eine große Schande.«'),
  ('»Es ist eine große Schande. Nun sind wir die Gefesselten, und ihr schreibt uns Gesetze vor!«', '»Wird die Schande geringer, wenn es zum Kampf kommt? Eure Häuptlinge sterben von unseren ersten Schüssen. Denkt an meine Zauberbüchse!«', ['»Dann reiten wir ohne Geiseln.«', '»Die Schande ist uns gleich.«'], '»Wohin sollen wir euch begleiten?«'),
  ('»Wohin sollen wir euch begleiten? Nach welcher Gegend werdet ihr reiten?«', '»Ich sage es dir ehrlich: in die Book-Mountains, hinauf zum Silbersee.«', ['Eine falsche Richtung angeben.', '»Das geht dich nichts an.«'], '(Feuerherz willigt ein.)')],
  '† Ehre, Vorsicht und Ehrlichkeit. »Ich könnte dir eine Lüge sagen, aber ich verschmähe das.«', feste='Feuerherz: ernst'),
 brett('Das Lichtzeichen mit der Decke: Was bedeutet die Botschaft? Lege jede Karte auf ihre Tafel.',
  [('wer', 'Wer'), ('wo', 'Wo'), ('was', 'Was geschieht')],
  [('Zwei junge Häuptlinge der Sampitsche-Utahs raten Feuerherz, mitzureiten', 'wer'), ('Im Thal der Hirsche (Teywipah) lagern viele Krieger anderer Utah-Stämme', 'wo'),
   ('Boten werden gleich zu ihnen geschickt', 'was'), ('Die Utahs aus dem Wald folgen, damit die Weißen zwischen zwei Heere geraten', 'was')],
  '† Winnetou hat mitgelesen.', art=St),
 wahl('Feuerherz will den Frieden mit dem Calumet beschwören. Aus wessen Pfeife wird geraucht?', 'Aus Feuerherz’ eigener Pfeife', ['Aus Old Shatterhands Pfeife', 'Gar nicht'],
  '† Der große Wolf hatte behauptet, Old Shatterhands Pfeife binde nur Old Shatterhand.')])
# Tippflächen nach dem echten Bild
tippflaechen(T[6],
  [('Das Feuer der Häuptlinge am Westufer', (51, 71, 66, 83)), ('Der große Wolf mit Adlerfedern im Schopf', (66, 63, 79, 78)), ('Die gefangenen Gefährten am Feuer', (28, 70, 50, 93)), ('Die erbeuteten Waffen bei den Häuptlingen', (66, 84, 93, 94)), ('Der Platz im Wald mit kleinem Feuer und Wächtern', (3, 53, 28, 66))],
  [('der See', (55, 47, 100, 61)), ('ein Pferd', (39, 55, 52, 63)), ('der Mond', (67, 35, 78, 42))])
