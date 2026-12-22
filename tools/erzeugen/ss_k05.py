# Silbersee Kapitel 5: Spieldaten je Level. Texte stehen im Drehbuch.
from ss_mech import *
T = {}
T[1] = dict(schritte=[brett('Der Reiter mit dem Korkhut: Lege jede Karte auf ihre Tafel.',
  [('kleid', 'Kleidung'), ('gesicht', 'Gesicht'), ('aus', 'Ausrüstung')],
  [('Hose, Weste und Jacke aus wasserdichtem Gummistoff', 'kleid'), ('Korkhut mit Nackentuch', 'kleid'), ('Indianische Mokassins', 'kleid'),
   ('Die Nase links weiß und gebogen, rechts dick und bunt', 'gesicht'), ('Dünner Kehlbart', 'gesicht'), ('Zwei riesige Vatermörder aus Gummi', 'gesicht'),
   ('Rechts und links je ein Gewehr am Steigbügel', 'aus'), ('Fernrohr in einer Blechrolle quer vor dem Sattel', 'aus'),
   ('Ein breiter Gürtel mit Beuteln und zwei Taschen hinten', 'aus'), ('Eine sehr teure Decke auf dem Pferd', 'aus')],
  '† Was er trägt, was man im Gesicht sieht, und was er mitführt. Die Vatermörder sind hohe Kragen bis an die Wangen.', art=St)])
T[2] = dict(sternzeit=50, schritte=[stroemung('Wer ist wer? »Humply« heißt buckelig, »Gunstick« heißt Ladestock. Der Kleine mit der scharfen Nase redet für beide. Der Lange spricht wie auf der Bühne. Wische jede Karte in ihr Fach – oder tippe das Fach an.',
  [('bill', 'Humply-Bill', '🐪'), ('uncle', 'Gunstick-Uncle', '📏'), ('lord', 'Lord Castlepool', '🎩')],
  [('Buckelig', 'bill'), ('Eine Nase scharf wie ein Messer', 'bill'), ('Führt das Wort', 'bill'),
   ('Steif, als hätte er einen Ladestock verschluckt', 'uncle'), ('War Schauspieler', 'uncle'), ('Spricht fast nur in Reimen', 'uncle'),
   ('Wettet bei jeder Gelegenheit', 'lord'), ('Hat sein Pferd in Kurdistan gekauft', 'lord'), ('Will Abenteuer erleben und berühmte Jäger sehen', 'lord')],
  '† Humply heißt buckelig, Gunstick heißt Ladestock – und der Lord wettet.', tempo=4)])
T[3] = dict(schritte=[
 wahl('»Es tragen ihn die Flügel – fort über Thal und …«', 'Hügel', ['Berge', 'Wiesen'], '† Es muss sich auf „Flügel“ reimen.', aufgabe='Ergänze den Reim des Uncle.'),
 wahl('»Getroffen ist der Geier – der Schuss war ungeheuer – ich muss auf Ruhm verzichten –« Was ruft der Lord dazwischen?', '»Und höre auf, zu dichten!«', ['»Und gehe jetzt zu Bett!«', '»Und schieße noch einmal!«'], '† Es muss sich auf „verzichten“ reimen.', aufgabe='Ergänze den Reim.'),
 wahl('»Sei gegrüßt im Erdenthale – viele, viele tausend…«', '…male', ['…Grüße', '…Jahre'], '† Es muss sich auf „Erdenthale“ reimen.', aufgabe='Ergänze den Reim des Uncle.'),
 wahl('Uncle prahlt: »Jawohl, sie werden eingeschlossen – und miteinander …«', 'totgeschossen', ['eingefangen', 'fortgeschickt'], '† Es muss sich auf „eingeschlossen“ reimen. Es ist nur Prahlerei.', aufgabe='Ergänze den Reim des Uncle.')])
T[4] = dict(schritte=[brett('Was die gute Sonne erzählt: Lege jede Karte auf ihre Tafel.',
  [('warum', 'Warum die Osagen dort waren'), ('was', 'Was geschah'), ('vor', 'Was er jetzt vorhat')],
  [('Im Osage-nook, der „Ecke des Mordes“, liegen ihre gefallenen Helden', 'warum'), ('Alle dreizehn Monde tanzen dort einige Krieger den Tanz des Todes', 'warum'), ('Er kam mit zwölf Kriegern', 'warum'),
   ('Mehrere hundert Tramps überfielen sie beim Tanz', 'was'), ('Acht Osagen fielen, vier sind gefangen', 'was'), ('Sie sollen heute Abend verbrannt werden', 'was'),
   ('Er zerriss den Riemen und schlich davon', 'vor'), ('Er will nach Butlers Farm, wo ein Freund wohnt', 'vor'), ('Von dort will er Hilfe holen', 'vor')],
  '† Erst der Grund, dann der Überfall, dann seine Flucht und sein Ziel.', art=St)])
s = brett('Zwischen vier Hügeln: Wer liegt auf welchem Hügel? Lege jede Karte auf ihre Tafel.',
  [('anruf', 'Hügel, von dem man den Lord angerufen hatte'), ('rechts', 'Hügel rechts'), ('links', 'Hügel links'), ('vor', 'Vorstehender Hügel')],
  [('Humply-Bill', 'anruf'), ('Lord Castlepool', 'rechts'), ('Gunstick-Uncle', 'links'), ('Die gute Sonne', 'vor'), ('»Er redet die Verfolger an«', 'anruf')],
  '† Bill bleibt und redet; der Lord geht rechts, der Uncle links, der Häuptling nach vorn.', art=St)
s['zuglimitPuffer'] = 1
T[5] = dict(schritte=[mehrfach(s, '»Wir gehen einen Bogen, damit man unsere Spuren nicht sieht«', 'rechts', 'links', 'vor')])
T[6] = dict(schritte=[brett('Am kleinen Feuer: Lege jede Karte auf ihre Tafel.',
  [('rede', 'Die Rede des Cornel'), ('plan', 'Der Plan für Butlers Farm')],
  [('Reichtum sei Raub an den Armen', 'rede'), ('Der Staat dürfe keine Steuern nehmen', 'rede'), ('Die Tramps seien alle Brüder', 'rede'), ('Die volle Kasse einer Eisenbahn soll geleert werden', 'rede'),
   ('Vierhundert Tramps sind beisammen', 'plan'), ('Morgen Nachmittag brechen sie auf', 'plan'), ('Die Farm überfallen und ausrauben', 'plan'), ('Dort auf die Rafters und Old Firehand warten', 'plan')],
  '† Große Worte gehören zur Rede; Zahl, Zeit und Ziel zum Plan.', art=St)])
T[7] = dict(schritte=[
 abfolge('Indianisches Meisterstück: Merke dir, was nacheinander geschah.',
  ['Die Osagen verschwinden von den Bäumen', 'Schreckensruf auf der anderen Seite des Lagers', 'Schreie der Osagen', 'Stampfen und Wiehern der Pferde',
   'Der Cornel findet die Wächter', '»Indianer, Indianer! Zu den Pferden!«'], [3, 6],
  '† Erst verschwinden die Osagen, dann kommt der Lärm, zuletzt der Alarm.'),
 wahl('Warum muss der Cornel nun schon früh am Morgen aufbrechen?', 'Weil die Osagen den Plan für Butlers Farm gehört haben', ['Weil es regnet', 'Weil die fünf Verfolger fehlen'], '† Sie werden Butler warnen.'),
 wahl('Was wissen die Osagen nicht?', 'Vom Eagle-tail', ['Vom Überfall auf Butlers Farm', 'Von den vierhundert Tramps'], '† Davon sprach der Cornel an einem anderen Feuer.')])
